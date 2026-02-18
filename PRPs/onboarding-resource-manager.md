# Onboarding Resource Manager PRP

## Goal

Creer une page `/manager/onboarding/resources` permettant aux managers de gerer visuellement les templates d'onboarding, leurs etapes, et les documents/ressources associes, avec le design grid unifie du dashboard manager.

## Why

- Les managers n'ont **aucune interface** pour visualiser/modifier les templates d'onboarding existants
- La page `/manager/onboarding` est actuellement un placeholder vide ("Aucun onboarding assigne")
- Les documents (contrats, reglements, livrets) existent en base mais ne sont pas consultables cote manager
- Le wizard `/manager/onboarding/create` permet de creer un onboarding mais pas de gerer les templates/ressources en amont
- Besoin d'une vue centralisee claire pour preparer les onboardings avant l'arrivee des saisonniers

## What

### Scope - Must Have

1. **Section Templates** - Liste des templates d'onboarding de l'organisation
   - Carte par template : nom, profession, duree estimee, nombre d'etapes, statut actif/inactif
   - Badge "Par defaut" sur le template marque `is_default`
   - Clic pour ouvrir le detail des etapes

2. **Section Etapes du Template** (panneau detail ou vue expandee)
   - Liste ordonnee des etapes avec : titre, type (icone), duree, obligatoire/optionnel
   - Types visuels : formation, visite, document, meeting, task
   - Indication du document lie (si type = document)
   - Assignee par defaut (role)

3. **Section Documents & Ressources**
   - Grille de tous les documents de l'organisation
   - Filtrage par categorie : RH, Securite, Formation, Legal, General
   - Info par document : nom, description, type fichier, taille, requis/optionnel
   - Indication des templates/etapes qui utilisent chaque document

4. **KPIs Header**
   - Total templates actifs
   - Total documents
   - Total etapes (across all templates)
   - Documents requis non assignes (alerte)

### Scope - Nice to Have

- Edition inline des titres/descriptions d'etapes
- Drag-and-drop pour reordonner les etapes
- Upload de nouveaux documents
- Creation de nouveau template depuis zero
- Duplication d'un template existant

### Out of Scope

- Gestion des professions (existe deja via la base)
- Notifications automatiques lors de modifications
- Versioning des templates
- Preview du parcours cote employe

---

## Technical Context

### Files to Reference (read-only)

| File | Raison |
|------|--------|
| `web/src/app/manager/dashboard/page.tsx` | Structure grid unifiee a repliquer |
| `web/src/components/manager/dashboard/KPICards.tsx` | Composant KPI reutilisable |
| `web/src/components/manager/dashboard/OnboardingTable.tsx` | Pattern table avec pagination |
| `web/src/components/manager/dashboard/SatisfactionSection.tsx` | Layout multi-colonnes |
| `web/src/components/manager/dashboard/index.ts` | Pattern d'export barrel |
| `web/src/app/manager/onboarding/create/page.tsx` | Wizard existant + fetch templates |
| `web/src/modules/onboarding/domain/entities/StepTemplate.ts` | Entite domaine StepTemplate |
| `web/src/modules/onboarding/domain/entities/Onboarding.ts` | Entite domaine Onboarding |
| `supabase/migrations/20260210000001_onboarding_templates_documents.sql` | Schema tables |
| `supabase/migrations/20260210000002_seed_onboarding_templates.sql` | Templates seeds |

### Files to Implement/Modify

| File | Action |
|------|--------|
| `web/src/app/manager/onboarding/page.tsx` | **Remplacer** - Transformer le placeholder en page de gestion des ressources |
| `web/src/components/manager/onboarding/TemplateCard.tsx` | **Creer** - Carte template dans la grille |
| `web/src/components/manager/onboarding/TemplateStepsList.tsx` | **Creer** - Liste des etapes d'un template |
| `web/src/components/manager/onboarding/DocumentsGrid.tsx` | **Creer** - Grille de documents filtrable |
| `web/src/components/manager/onboarding/ResourceKPICards.tsx` | **Creer** - KPIs specifiques ressources |
| `web/src/components/manager/onboarding/index.ts` | **Creer** - Barrel export |
| `web/src/components/layout/sidebar.tsx` | **Modifier** - S'assurer que le lien "Onboarding" pointe bien vers `/manager/onboarding` |

### Existing Patterns to Follow

**Grid Container (from dashboard):**
```tsx
<div className="mx-6 mb-6 flex-1 border border-border bg-muted/40 dark:bg-muted/50 overflow-visible">
  {/* KPIs */}
  {/* Section spacer: h-px bg-border + h-3 */}
  {/* Section header: px-5 py-3.5 bg-background + colored dot */}
  {/* Section content: flex flex-col lg:flex-row + flex-1 p-4 cells */}
</div>
```

**Section Header:**
```tsx
<div className="px-5 py-3.5 bg-background flex items-center gap-3">
  <div className="w-1.5 h-1.5 rounded-full bg-[color]-500" />
  <h2 className="text-base font-bold text-foreground tracking-tight">Titre</h2>
</div>
<div className="h-px bg-border" />
```

**Card Inside Section:**
```tsx
<div className="bg-card rounded-lg border border-border overflow-hidden h-full">
  <div className="px-5 h-12 border-b border-border flex items-center justify-between">
    <h3 className="text-sm font-semibold text-foreground">{title}</h3>
  </div>
  {/* content */}
</div>
```

**Data Fetching (Server Component):**
```tsx
const supabase = await createClient()
const { data: { user } } = await supabase.auth.getUser()
if (!user) redirect('/login')
// Fetch avec RLS automatique
const { data: templates } = await supabase
  .from('onboarding_templates')
  .select('*, onboarding_template_steps(*)')
  .eq('organization_id', userData.organization_id)
```

---

## Implementation Details

### Page Structure

```
/manager/onboarding/page.tsx (Server Component)
|
|-- ManagerHeader (existant)
|
|-- Unified Grid Container
|   |
|   |-- ResourceKPICards (4 KPIs en flex row)
|   |   |-- Templates actifs
|   |   |-- Documents total
|   |   |-- Etapes total
|   |   |-- Docs requis non assignes
|   |
|   |-- h-px + h-3 (spacer)
|   |
|   |-- Section "Templates d'Onboarding" (dot: bg-indigo-500, tint: rgba(99,102,241,0.05))
|   |   |-- Cell 1: TemplatesList (liste cliquable des templates)
|   |   |-- w-px separator
|   |   |-- Cell 2: TemplateStepsList (etapes du template selectionne)
|   |
|   |-- h-px + h-3 (spacer)
|   |
|   |-- Section "Documents & Ressources" (dot: bg-teal-500, tint: rgba(20,184,166,0.05))
|   |   |-- Category filter tabs
|   |   |-- DocumentsGrid (grille responsive de cartes document)
```

### Color Assignments

| Section | Dot Color | Hex | Background tint |
|---------|-----------|-----|-----------------|
| Templates d'Onboarding | `bg-indigo-500` | `#6366f1` | `rgba(99, 102, 241, 0.05)` |
| Documents & Ressources | `bg-teal-500` | `#14b8a6` | `rgba(20, 184, 166, 0.05)` |

### Data Queries

**Templates avec etapes et documents:**
```sql
SELECT t.*,
  (SELECT count(*) FROM onboarding_template_steps WHERE template_id = t.id) as step_count,
  ts.id as step_id, ts.title as step_title, ts.step_type, ts.duration_minutes,
  ts.is_required, ts.order_index, ts.document_id, ts.default_assignee_role,
  d.name as doc_name, d.file_type as doc_file_type
FROM onboarding_templates t
LEFT JOIN onboarding_template_steps ts ON ts.template_id = t.id
LEFT JOIN documents d ON d.id = ts.document_id
WHERE t.organization_id = user_organization_id()
  AND t.is_active = true
ORDER BY t.is_default DESC, t.name ASC, ts.order_index ASC
```

**Documents avec usage:**
```sql
SELECT d.*,
  count(ts.id) as usage_count,
  array_agg(DISTINCT t.name) FILTER (WHERE t.name IS NOT NULL) as used_in_templates
FROM documents d
LEFT JOIN onboarding_template_steps ts ON ts.document_id = d.id
LEFT JOIN onboarding_templates t ON t.id = ts.template_id
WHERE d.organization_id = user_organization_id()
GROUP BY d.id
ORDER BY d.category, d.name
```

### Component Interfaces

```typescript
// TemplateCard
interface TemplateCardProps {
  template: {
    id: string
    name: string
    description: string | null
    profession: string | null
    estimated_duration_days: number
    is_default: boolean
    step_count: number
  }
  isSelected: boolean
  onClick: () => void
}

// TemplateStepsList
interface TemplateStepsListProps {
  steps: {
    id: string
    title: string
    description: string | null
    step_type: 'formation' | 'visite' | 'document' | 'meeting' | 'task'
    duration_minutes: number
    is_required: boolean
    order_index: number
    document_name: string | null
    default_assignee_role: string | null
  }[]
  templateName: string
}

// DocumentCard
interface DocumentCardProps {
  document: {
    id: string
    name: string
    description: string | null
    file_type: string | null
    file_size: number | null
    category: 'rh' | 'securite' | 'formation' | 'legal' | 'general'
    is_required: boolean
    usage_count: number
    used_in_templates: string[]
  }
}

// ResourceKPICards
interface ResourceKPICardsProps {
  activeTemplates: number
  totalDocuments: number
  totalSteps: number
  unassignedRequiredDocs: number
}
```

### Step Type Icons

| Type | Icone (Lucide) | Couleur |
|------|----------------|---------|
| formation | `GraduationCap` | `text-blue-500` |
| visite | `MapPin` | `text-green-500` |
| document | `FileText` | `text-orange-500` |
| meeting | `Users` | `text-purple-500` |
| task | `CheckSquare` | `text-gray-500` |

### Category Filter

| Categorie | Label FR | Icone | Couleur badge |
|-----------|----------|-------|---------------|
| all | Tous | `LayoutGrid` | - |
| rh | RH | `UserCog` | `bg-blue-100 text-blue-700` |
| securite | Securite | `Shield` | `bg-red-100 text-red-700` |
| formation | Formation | `BookOpen` | `bg-green-100 text-green-700` |
| legal | Legal | `Scale` | `bg-purple-100 text-purple-700` |
| general | General | `FolderOpen` | `bg-gray-100 text-gray-700` |

---

## State Management

La page principale est un Server Component. Pour la selection de template et le filtrage des documents, utiliser un **Client Component wrapper** avec `useState`:

```tsx
// Dans page.tsx (Server Component) - fetch toutes les donnees
// Passer les donnees a un Client Component pour l'interactivite

'use client'
export function OnboardingResourcesView({ templates, documents, kpis }: Props) {
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(
    templates.find(t => t.is_default)?.id ?? templates[0]?.id ?? null
  )
  const [categoryFilter, setCategoryFilter] = useState<string>('all')

  // ... render grid with state
}
```

---

## Validation Criteria

### Functional Requirements
- [ ] La page affiche les 4 KPIs correctement calcules
- [ ] Les templates actifs de l'organisation sont listes
- [ ] Cliquer sur un template affiche ses etapes dans le panneau droit
- [ ] Le template par defaut est pre-selectionne et badge "Par defaut"
- [ ] Les etapes affichent l'icone du type, la duree, et le statut requis/optionnel
- [ ] Les etapes liees a un document affichent le nom du document
- [ ] La section Documents affiche tous les documents de l'organisation
- [ ] Le filtre par categorie fonctionne correctement
- [ ] Chaque document indique dans quels templates il est utilise
- [ ] La page est responsive (stacked sur mobile, colonnes sur desktop)

### Technical Requirements
- [ ] TypeScript compile sans erreurs
- [ ] RLS respecte le multi-tenancy (seuls les templates/docs de l'organisation sont visibles)
- [ ] Server Component pour le fetch initial, Client Component uniquement pour l'interactivite
- [ ] Aucune erreur console dans le navigateur
- [ ] Design grid unifie coherent avec le dashboard manager
- [ ] Framer Motion pour les animations d'entree (stagger)

### Design Requirements
- [ ] Respect du design system grid (border, bg-muted/40, sections avec dots colores)
- [ ] Cards `bg-card rounded-lg border border-border`
- [ ] Separateurs verticaux `w-px bg-border` entre les colonnes
- [ ] Tints de section avec rgba subtil
- [ ] Typographie coherente (text-base font-bold pour titres section, text-sm pour contenu)

### Testing Steps
1. Se connecter en tant que manager@exemple.fr
2. Naviguer vers `/manager/onboarding`
3. Verifier les 4 KPIs en haut
4. Verifier que les templates sont listes (Parcours Receptionniste devrait etre "Par defaut")
5. Cliquer sur differents templates et verifier que les etapes changent
6. Scroller vers la section Documents
7. Tester chaque filtre de categorie
8. Verifier le responsive en redimensionnant la fenetre
9. Se connecter en tant que drh@exemple.fr et verifier que les templates de la bonne organisation s'affichent
