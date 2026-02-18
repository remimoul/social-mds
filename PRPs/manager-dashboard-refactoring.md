# Manager Dashboard Refactoring PRP

## Goal

Refondre complètement le dashboard manager pour offrir une vue locale focalisée sur l'équipe du manager, avec gestion avancée des onboardings, actions en attente, et satisfaction employé.

## Why

- Les managers ont besoin d'une vue centrée sur leur équipe (pas une vue globale)
- Le dashboard actuel manque de KPIs essentiels et de fonctionnalités de création d'onboarding
- L'alignement avec le design DRH SuperAdmin assure une cohérence UX
- Les recommandations IA permettent des actions proactives

## What

### Scope - Must Have

1. **KPIs Header** - Même structure que DRH, échelle équipe
2. **Section Team Onboarding** - Current + Upcoming + IA Recommendations
3. **Section Create Onboarding** - Écran séparé avec templates et personnalisation
4. **Section Pending Actions** - Actions en attente avec priorités
5. **Section Satisfaction Employé** - Indicateurs locaux vs groupe

### Scope - Nice to Have

- Facilitation prise de RDV (email pré-rempli)
- Envoi direct depuis JumpBoard

### Out of Scope

- Intégration calendrier externe (Google Calendar, Outlook)
- Notifications push temps réel
- Dashboard mobile natif

---

## Technical Context

### Files to Reference (read-only)

| File | Raison |
|------|--------|
| `web/src/app/superadmin/analytics/page.tsx` | Structure KPIs et charts DRH à répliquer |
| `web/src/components/analytics/kpi-card.tsx` | Composant KPI réutilisable |
| `web/src/components/analytics/compact-section-card.tsx` | Cards compactes avec charts |
| `web/src/components/manager/IntegrationsCard.tsx` | Liste onboardings actuelle |
| `web/src/components/manager/AddCollaborateurModal.tsx` | Pattern modal création |
| `web/src/components/manager/CollaborateurActions.tsx` | Actions dropdown pattern |
| `web/src/app/manager/collaborateurs/actions.ts` | Server actions pattern |
| `web/src/lib/supabase/server.ts` | Client Supabase server-side |

### Files to Implement/Modify

| File | Action | Description |
|------|--------|-------------|
| `web/src/app/manager/dashboard/page.tsx` | **REWRITE** | Nouvelle architecture avec 4 sections |
| `web/src/app/manager/onboarding/create/page.tsx` | **CREATE** | Écran création onboarding |
| `web/src/components/manager/TeamOnboardingSection.tsx` | **CREATE** | Section Current + Upcoming |
| `web/src/components/manager/OnboardingCard.tsx` | **CREATE** | Card employé en onboarding |
| `web/src/components/manager/UpcomingHireCard.tsx` | **CREATE** | Card arrivée future |
| `web/src/components/manager/PendingActionsSection.tsx` | **CREATE** | Section actions en attente |
| `web/src/components/manager/PendingActionItem.tsx` | **CREATE** | Item action avec deadline |
| `web/src/components/manager/SatisfactionSection.tsx` | **CREATE** | Section satisfaction employé |
| `web/src/components/manager/CreateOnboardingWizard.tsx` | **CREATE** | Wizard création onboarding |
| `web/src/components/manager/OnboardingStepEditor.tsx` | **CREATE** | Éditeur étape onboarding |
| `web/src/components/manager/AIRecommendationCard.tsx` | **CREATE** | Card recommandation IA |
| `web/src/app/manager/onboarding/create/actions.ts` | **CREATE** | Server actions création onboarding |
| `supabase/migrations/YYYYMMDD_onboarding_templates.sql` | **CREATE** | Tables templates onboarding |

### Existing Patterns to Follow

```typescript
// Server Component Pattern (from manager pages)
export default async function Page() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: userData } = await supabase
    .from('users')
    .select('*, organizations(*)')
    .eq('id', user.id)
    .single()

  if (!['manager', 'admin', 'superadmin'].includes(userData.role))
    redirect('/login')

  // Fetch organization-scoped data
  const { data } = await supabase
    .from('table')
    .select('*')
    .eq('organization_id', userData.organization_id)

  return <Component data={data} />
}
```

```typescript
// Server Action Pattern (from collaborateurs/actions.ts)
'use server'
import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function actionName(id: string, data: DataType) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Non authentifié')

  // Mutation
  const { error } = await supabase
    .from('table')
    .update(data)
    .eq('id', id)

  if (error) throw new Error(error.message)
  revalidatePath('/manager/dashboard')
}
```

---

## Implementation Details

### Section 1: KPIs Header

**5 KPIs en ligne** (même structure que DRH)

| KPI | Source | Calcul |
|-----|--------|--------|
| Engagement équipe | `daily_metrics` | avg_trust_score pour organization_id |
| Onboarding en cours | `onboardings` | COUNT WHERE status = 'in_progress' |
| Taux complétion onboarding | `onboardings` | AVG(progress) * 100 |
| Satisfaction employé | `daily_metrics` | Nouveau metric ou trust_score |
| Turnover équipe | `daily_metrics` | turnover_rate pour organization_id |

**Composant**: Réutiliser `KPICard` de analytics

```tsx
<div className="grid grid-cols-5 gap-4">
  <KPICard label="Engagement" value="82%" trend={3.5} />
  <KPICard label="Onboarding en cours" value="5" trend={2} />
  <KPICard label="Complétion" value="78%" trend={-1.2} />
  <KPICard label="Satisfaction" value="85%" trend={4.1} />
  <KPICard label="Turnover" value="8%" trend={-2.3} trendInverted />
</div>
```

---

### Section 2: Team Onboarding

**Layout**: 2 colonnes (Current | Upcoming + IA)

#### Current Onboarding (gauche)

```tsx
interface OnboardingEmployee {
  id: string
  full_name: string
  avatar_url: string | null
  role: string // metadata.profession
  start_date: string // hire_date
  progress: number // 0-100
  status: 'not_started' | 'behind' | 'on_track'
  onboarding_id: string
}
```

**Barre de progression avec code couleur**:
- 🔴 Rouge (`bg-red-500`): progress = 0 (Pas commencé)
- 🟠 Orange (`bg-orange-500`): behind schedule (calculé via dates)
- 🟢 Vert (`bg-green-500`): on track

**Calcul "behind"**:
```typescript
function isOnboardingBehind(startDate: Date, progress: number, expectedDuration: number = 30): boolean {
  const daysSinceStart = differenceInDays(new Date(), startDate)
  const expectedProgress = Math.min((daysSinceStart / expectedDuration) * 100, 100)
  return progress < expectedProgress - 10 // 10% de marge
}
```

#### Upcoming Hires (droite haut)

```tsx
interface UpcomingHire {
  id: string
  full_name: string
  avatar_url: string | null
  role: string
  start_date: string // future hire_date
  has_onboarding: boolean
}
```

**CTA**: "Créer onboarding" → `/manager/onboarding/create?employee=${id}`

#### IA Recommendations (droite bas)

```tsx
interface AIRecommendation {
  id: string
  type: 'meeting' | 'document' | 'followup'
  message: string
  action_label: string
  action_url: string
  employee_id: string
}
```

**Exemples de recommendations** (générées côté serveur):
- "Sarah n'a toujours pas RDV avec le responsable Finance → Aide-la à prendre RDV"
- "Marc n'a pas complété le document sécurité → Relancer"
- "Julie termine son onboarding vendredi → Planifier point bilan"

---

### Section 3: Create Onboarding (Écran séparé)

**Route**: `/manager/onboarding/create`

#### Database Schema - Templates

```sql
-- Migration: onboarding_templates.sql

-- Templates d'onboarding par profil
CREATE TABLE onboarding_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
  name TEXT NOT NULL, -- "Commercial", "Comptable", "Manager"
  description TEXT,
  estimated_duration_days INTEGER DEFAULT 30,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Étapes template
CREATE TABLE onboarding_template_steps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  template_id UUID REFERENCES onboarding_templates(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  step_type TEXT NOT NULL, -- 'formation', 'visite', 'document', 'meeting', 'task'
  duration_minutes INTEGER,
  order_index INTEGER NOT NULL,
  is_required BOOLEAN DEFAULT true,
  document_id UUID REFERENCES documents(id), -- Si type = 'document'
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Documents RH pré-chargés
CREATE TABLE documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  file_url TEXT NOT NULL,
  category TEXT, -- 'rh', 'securite', 'formation'
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS Policies
ALTER TABLE onboarding_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE onboarding_template_steps ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY templates_org ON onboarding_templates
  FOR ALL USING (organization_id = public.user_organization_id());

CREATE POLICY template_steps_org ON onboarding_template_steps
  FOR ALL USING (template_id IN (
    SELECT id FROM onboarding_templates WHERE organization_id = public.user_organization_id()
  ));

CREATE POLICY documents_org ON documents
  FOR ALL USING (organization_id = public.user_organization_id());
```

#### Wizard Flow

**Step 1**: Sélection employé
- Dropdown des employees sans onboarding actif
- Ou pré-rempli si `?employee=id` dans URL

**Step 2**: Sélection template
- Cards avec templates disponibles (Commercial, Comptable, Manager, etc.)
- Preview des étapes incluses

**Step 3**: Personnalisation
- Liste des étapes avec:
  - ✅ Toggle pour activer/désactiver
  - ✏️ Bouton éditer (ouvre modal)
  - ➕ Bouton ajouter étape custom
- Pour chaque étape modifiable:
  - Titre
  - Description
  - Interlocuteur (recherche dans users de l'org)
  - Date souhaitée
  - Durée estimée
  - Document associé (dropdown des documents RH)

**Step 4**: Confirmation
- Résumé de l'onboarding
- Date de début
- Bouton "Créer l'onboarding"

#### Server Actions

```typescript
// app/manager/onboarding/create/actions.ts

export async function createOnboardingFromTemplate(
  employeeId: string,
  templateId: string,
  customizations: StepCustomization[]
): Promise<{ success: boolean; onboardingId?: string; error?: string }> {
  const supabase = await createClient()

  // 1. Créer l'onboarding
  const { data: onboarding, error: onboardingError } = await supabase
    .from('onboardings')
    .insert({
      user_id: employeeId,
      organization_id: userData.organization_id,
      status: 'not_started',
      progress: 0,
      started_at: new Date().toISOString()
    })
    .select()
    .single()

  // 2. Créer les étapes à partir du template + customizations
  const { data: templateSteps } = await supabase
    .from('onboarding_template_steps')
    .select('*')
    .eq('template_id', templateId)
    .order('order_index')

  const stepsToCreate = templateSteps
    .filter(step => {
      const customization = customizations.find(c => c.templateStepId === step.id)
      return customization?.enabled !== false
    })
    .map((step, index) => {
      const customization = customizations.find(c => c.templateStepId === step.id)
      return {
        onboarding_id: onboarding.id,
        title: customization?.title || step.title,
        description: customization?.description || step.description,
        status: 'pending',
        order_index: index,
        due_date: customization?.dueDate,
        assignee_id: customization?.assigneeId,
        // ...autres champs
      }
    })

  await supabase.from('onboarding_steps').insert(stepsToCreate)

  revalidatePath('/manager/dashboard')
  return { success: true, onboardingId: onboarding.id }
}
```

---

### Section 4: Pending Actions

**Layout**: Liste scrollable avec priorité visuelle

```tsx
interface PendingAction {
  id: string
  type: 'validate_step' | 'review_document' | 'schedule_meeting' | 'respond_ticket'
  title: string
  description: string
  priority: 'high' | 'medium' | 'low'
  deadline: string | null
  related_employee_id: string
  related_employee_name: string
  action_url: string
}
```

**Sources de données**:
1. `onboarding_steps` où `status = 'pending_validation'` et assignee = manager
2. `issues` où `assigned_to = manager_id` et `status = 'open'`
3. Custom `pending_actions` table (optionnel)

**Affichage**:
- Tri par deadline (plus urgent en premier)
- Badge priorité coloré (high=red, medium=orange, low=gray)
- Bouton action direct

---

### Section 5: Satisfaction Employé

**Layout**: 2 colonnes (Score + Thématiques | Actions résolues)

#### Score satisfaction

```tsx
// Comparaison équipe vs groupe
<div className="flex items-center gap-4">
  <div>
    <span className="text-4xl font-bold text-green-500">90%</span>
    <span className="text-sm text-muted-foreground">Ton équipe</span>
  </div>
  <span className="text-2xl text-muted-foreground">vs</span>
  <div>
    <span className="text-2xl text-white">85%</span>
    <span className="text-sm text-muted-foreground">Groupe</span>
  </div>
</div>
```

#### Thématiques à risque

```tsx
interface RiskTheme {
  theme: string
  severity: 'high' | 'medium' | 'low'
  message: string
  affected_count: number
}

// Exemples:
const riskThemes = [
  { theme: 'Horaires', severity: 'high', message: 'Nouveaux horaires génèrent insatisfaction', affected_count: 3 },
  { theme: 'Charge', severity: 'medium', message: 'Charge de travail élevée signalée', affected_count: 2 }
]
```

#### Problèmes résolus (historique)

```tsx
interface ResolvedIssue {
  id: string
  title: string
  resolved_at: string
  resolution_time_days: number
}
```

#### IA Suggestions

- Basées sur les patterns de l'équipe
- Actions recommandées avec boutons directs

---

## UI/UX Specifications

### Theme

- **Background**: `#111111` (dark mode comme DRH)
- **Cards**: `bg-[#1E1E1E]` avec `border border-[#2A2A2A]`
- **Rounded**: `rounded-2xl` pour les cards principales

### Responsive

- **Desktop**: 2-3 colonnes selon la section
- **Tablet**: 2 colonnes, stack vertical pour certaines sections
- **Mobile**: 1 colonne, navigation simplifiée

### Progress Bar Component

```tsx
function OnboardingProgressBar({ progress, status }: { progress: number; status: string }) {
  const getColor = () => {
    if (progress === 0) return 'bg-red-500'
    if (status === 'behind') return 'bg-orange-500'
    return 'bg-green-500'
  }

  return (
    <div className="h-2 bg-[#2A2A2A] rounded-full overflow-hidden">
      <div
        className={`h-full ${getColor()} transition-all duration-300`}
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}
```

### Status Badge Component

```tsx
function OnboardingStatusBadge({ status }: { status: 'not_started' | 'behind' | 'on_track' }) {
  const config = {
    not_started: { label: 'Non commencé', color: 'bg-red-500/20 text-red-400' },
    behind: { label: 'En retard', color: 'bg-orange-500/20 text-orange-400' },
    on_track: { label: 'On track', color: 'bg-green-500/20 text-green-400' }
  }

  return (
    <span className={`px-2 py-0.5 rounded-full text-xs ${config[status].color}`}>
      {config[status].label}
    </span>
  )
}
```

---

## Validation Criteria

### Functional Requirements

- [ ] 5 KPIs affichés avec tendances (données réelles)
- [ ] Liste des onboardings en cours avec progression colorée
- [ ] Liste des arrivées futures avec CTA création
- [ ] Écran création onboarding fonctionnel avec templates
- [ ] Personnalisation des étapes (ajouter, supprimer, éditer)
- [ ] Recherche interlocuteurs depuis base de données
- [ ] Sélection documents pré-chargés
- [ ] Liste actions en attente avec priorités
- [ ] Section satisfaction avec comparaison groupe
- [ ] Recommandations IA affichées

### Technical Requirements

- [ ] TypeScript compile sans erreurs
- [ ] RLS policies en place pour nouvelles tables
- [ ] Server components pour data fetching
- [ ] Server actions pour mutations
- [ ] Pas d'erreurs console navigateur
- [ ] Responsive (desktop, tablet, mobile)

### Performance Requirements

- [ ] First Contentful Paint < 1.5s
- [ ] Time to Interactive < 3s
- [ ] Pas de layout shift visible

### Testing Steps

1. **KPIs**: Vérifier que les 5 KPIs reflètent les données de l'organisation du manager
2. **Onboardings**: Créer un onboarding, vérifier qu'il apparaît dans la liste
3. **Progression**: Modifier le progress d'un onboarding, vérifier le changement de couleur
4. **Templates**: Vérifier que les templates sont chargés et personnalisables
5. **Actions**: Valider une action, vérifier qu'elle disparaît de la liste
6. **Satisfaction**: Comparer les scores équipe vs groupe
7. **Mobile**: Tester la responsivité sur différentes tailles d'écran

---

## Migration Plan

### Phase 1: Database (Day 1)
1. Créer migration pour `onboarding_templates`, `onboarding_template_steps`, `documents`
2. Ajouter RLS policies
3. Seed data: 3-5 templates par défaut

### Phase 2: Components (Days 2-3)
1. Créer tous les nouveaux composants
2. Tests unitaires basiques

### Phase 3: Dashboard Refactoring (Day 4)
1. Réécrire `page.tsx` avec nouvelle architecture
2. Intégrer les sections

### Phase 4: Create Onboarding (Days 5-6)
1. Implémenter le wizard
2. Server actions
3. Tests E2E

### Phase 5: Polish (Day 7)
1. Animations et transitions
2. Responsive fixes
3. Performance optimization

---

## Decisions (Confirmed)

1. **Templates**: Templates par défaut en seed + Admin peut créer/modifier
2. **Documents**: À créer - système d'upload pour les documents RH
3. **IA Recommendations**: Règles statiques à définir (pas de Groq)
4. **Notifications**: Oui - les pending actions génèrent des notifications
5. **Email RDV**: Reporté à une phase ultérieure
