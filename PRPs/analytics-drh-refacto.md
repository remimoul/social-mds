# Refacto Analytics DRH - PRP

> Refonte complète de la page Analytics SuperAdmin avec 4 sections : Global View, Onboarding, Feedback Collaborateurs, Offboarding.

## Goal

Refactorer la page `/superadmin/analytics` pour afficher des KPIs structurés en 4 sections distinctes avec visualisations par site, codes couleurs (rouge/orange/vert) et recommandations IA.

## Why

**Business Justification:**
- Les DRH ont besoin d'une vue consolidée et actionnable de leurs KPIs RH
- La vue actuelle est trop générique et ne permet pas d'identifier rapidement les sites en difficulté
- Les recommandations IA guident les actions à prendre

**Priority:** High

## What

### Structure de la Page (4 sections verticales)

#### 1. Global View (en-tête)
5 KPI cards en ligne horizontale :
| KPI | Description | Couleur trend |
|-----|-------------|---------------|
| Engagement | Score d'engagement global | Vert si positif |
| Onboarding | Taux de complétion moyen | Vert si positif |
| eNPS | Employee Net Promoter Score | Vert si positif |
| Turnover regrettable | Départs non souhaités | Rouge si positif (mauvais) |
| Turnover global | Tous les départs | Rouge si positif (mauvais) |

#### 2. Section Onboarding
- **Titre** : "Onboarding" avec bouton "Voir les détails"
- **Contenu** :
  - Bar chart "Taux de complétion par site" avec barres colorées selon performance :
    - Rouge : < 50%
    - Orange : 50-79%
    - Vert : >= 80%
  - Encart "Recommandation" avec suggestion IA

#### 3. Section Feedback Collaborateurs
- **Titre** : "Feedback Collaborateurs" avec bouton "Voir les détails"
- **Contenu** :
  - Donut chart "Thème" (répartition des feedbacks par catégorie)
  - Bar chart "Morale des collaborateurs par site" (même code couleur)
  - Encart "Recommandation" avec suggestion IA

#### 4. Section Offboarding
- **Titre** : "Offboarding" avec bouton "Voir les détails"
- **Contenu** :
  - Donut chart "Raison des départs" (répartition par motif)
  - Bar chart "Turnover par site" (même code couleur)
  - Encart "Recommandation" avec suggestion IA

### Scope

**In Scope:**
- Refonte complète de la page analytics SuperAdmin
- Nouveaux composants : KPICard, SiteBarChart, SectionCard, RecommendationCard
- Données mockées réalistes basées sur les sites existants
- Codes couleurs rouge/orange/vert pour indicateurs visuels
- Design aligné avec le design system existant (dark theme)

**Out of Scope:**
- Pages de détail ("Voir les détails" → future feature)
- Données réelles depuis la BDD (mock pour l'instant)
- Logique IA pour générer les recommandations (texte statique pour l'instant)

## Technical Context

### Files to Reference (Read-Only)

| File | Purpose |
|------|---------|
| `web/src/app/superadmin/analytics/page.tsx` | Page actuelle à remplacer |
| `web/src/components/analytics/donut-chart.tsx` | Composant donut existant à adapter |
| `web/src/components/analytics/progress-ring.tsx` | Pattern de composant analytics |
| `web/src/components/superadmin/DRHHeader.tsx` | Header à conserver |
| `web/src/components/superadmin/SiteSelector.tsx` | Sélecteur de site à conserver |
| `web/src/components/ui/card.tsx` | Composant Card de base |
| `screens/maquettes/analytics-drh/*.png` | Maquettes de référence |

### Files to Implement/Modify

| File | Action | Description |
|------|--------|-------------|
| `web/src/app/superadmin/analytics/page.tsx` | MODIFY | Refonte complète de la page |
| `web/src/components/analytics/kpi-card.tsx` | CREATE | Card KPI pour Global View |
| `web/src/components/analytics/site-bar-chart.tsx` | CREATE | Bar chart coloré par site |
| `web/src/components/analytics/section-card.tsx` | CREATE | Container de section avec titre |
| `web/src/components/analytics/recommendation-card.tsx` | CREATE | Encart recommandation IA |
| `web/src/components/analytics/themed-donut-chart.tsx` | CREATE | Donut chart avec titre configurable |

### Existing Patterns to Follow

```typescript
// Pattern Card avec dark theme
<Card className="bg-[#232323] border-[#333] p-6">
  {/* content */}
</Card>

// Pattern couleurs selon seuil
const getBarColor = (value: number) => {
  if (value >= 80) return '#22C55E' // vert
  if (value >= 50) return '#F59E0B' // orange
  return '#EF4444' // rouge
}

// Pattern trend (inversé pour turnover)
const getTrendColor = (trend: number, isNegativeGood: boolean) => {
  const isGood = isNegativeGood ? trend < 0 : trend > 0
  return isGood ? 'text-green-400' : 'text-red-400'
}
```

## Implementation Details

### Composant KPICard

```typescript
interface KPICardProps {
  label: string
  value: string | number
  trend: number
  trendInverted?: boolean // true pour turnover (positif = mauvais)
}
```

**Design:**
- Background: `#232323`
- Border radius arrondi
- Label en haut, valeur grande en bas
- Badge trend à droite de la valeur

### Composant SiteBarChart

```typescript
interface SiteBarChartProps {
  title: string
  data: { site: string; value: number }[]
}
```

**Design:**
- Barres verticales avec coins arrondis
- Couleur selon seuil (rouge < 50, orange 50-79, vert >= 80)
- Axe Y avec pourcentages (0%, 20%, 40%, 60%, 80%, 100%)
- Labels sites en bas

### Composant SectionCard

```typescript
interface SectionCardProps {
  title: string
  onViewDetails?: () => void
  children: React.ReactNode
}
```

**Design:**
- Titre en haut à gauche
- Bouton "Voir les détails" en haut à droite
- Background: `#1E1E1E`
- Padding généreux

### Composant RecommendationCard

```typescript
interface RecommendationCardProps {
  recommendation: string
}
```

**Design:**
- Background légèrement différent: `#2A2A2A`
- Badge "Recommandation" à gauche
- Texte en italique
- Icône IA optionnelle

### Données Mock

```typescript
const MOCK_DATA = {
  globalKPIs: {
    engagement: { value: 82, trend: 3.4 },
    onboarding: { value: 93, trend: 3.4 },
    eNPS: { value: 42, trend: 3.4 },
    turnoverRegrettable: { value: 8, trend: 3.4 },
    turnoverGlobal: { value: 49, trend: 3.4 },
  },
  sites: ['Paris', 'Lille', 'Marseille', 'Strasbourg', 'Lyon'],
  onboarding: {
    completionBySite: [
      { site: 'Paris', value: 35 },
      { site: 'Lille', value: 55 },
      { site: 'Marseille', value: 92 },
      { site: 'Strasbourg', value: 48 },
      { site: 'Lyon', value: 78 },
    ],
    recommendation: "Fixer un point hebdomadaire avec les managers en difficulté"
  },
  feedback: {
    themes: [
      { label: 'Charge de travail', percentage: 18, color: '#3B82F6' },
      { label: 'Management', percentage: 49, color: '#22C55E' },
      { label: 'Ambiance', percentage: 21, color: '#A855F7' },
      { label: 'Autre', percentage: 12, color: '#6B7280' },
    ],
    moraleBySite: [
      { site: 'Paris', value: 35 },
      { site: 'Lille', value: 52 },
      { site: 'Marseille', value: 88 },
      { site: 'Strasbourg', value: 45 },
      { site: 'Lyon', value: 72 },
    ],
    recommendation: "Fixer un point hebdomadaire avec les managers en difficulté"
  },
  offboarding: {
    reasons: [
      { label: 'Charge de travail', percentage: 18, color: '#3B82F6' },
      { label: 'Salaire', percentage: 49, color: '#22C55E' },
      { label: 'Équilibre pro/perso', percentage: 21, color: '#A855F7' },
      { label: 'Autre', percentage: 12, color: '#6B7280' },
    ],
    turnoverBySite: [
      { site: 'Paris', value: 35 },
      { site: 'Lille', value: 58 },
      { site: 'Marseille', value: 85 },
      { site: 'Strasbourg', value: 42 },
      { site: 'Lyon', value: 75 },
    ],
    recommendation: "Fixer un point hebdomadaire avec les managers en difficulté"
  }
}
```

### Layout de la Page

```tsx
<div className="min-h-screen bg-[#1a1a1a] flex flex-col">
  <DRHHeader user={user} companyName={company?.name}>
    <SiteSelector ... />
    <TimeRangeSelector />
  </DRHHeader>

  <div className="p-8 space-y-6 max-w-[1800px] mx-auto w-full">
    {/* Global View - 5 KPIs en ligne */}
    <div className="grid grid-cols-5 gap-4">
      <KPICard label="Engagement" value="82%" trend={3.4} />
      <KPICard label="Onboarding" value="93%" trend={3.4} />
      <KPICard label="eNPS" value="+42" trend={3.4} />
      <KPICard label="Turnover regrettable" value="8%" trend={3.4} trendInverted />
      <KPICard label="Turnover global" value="49%" trend={3.4} trendInverted />
    </div>

    {/* Section Onboarding */}
    <SectionCard title="Onboarding" onViewDetails={() => {}}>
      <div className="flex gap-6">
        <div className="flex-1">
          <SiteBarChart title="Taux de complétion par site" data={...} />
        </div>
        <RecommendationCard recommendation="..." />
      </div>
    </SectionCard>

    {/* Section Feedback */}
    <SectionCard title="Feedback Collaborateurs" onViewDetails={() => {}}>
      <div className="flex gap-6">
        <ThemedDonutChart title="Thème" segments={...} />
        <div className="flex-1">
          <SiteBarChart title="Morale des collaborateurs par site" data={...} />
        </div>
      </div>
      <RecommendationCard recommendation="..." />
    </SectionCard>

    {/* Section Offboarding */}
    <SectionCard title="Offboarding" onViewDetails={() => {}}>
      <div className="flex gap-6">
        <ThemedDonutChart title="Raison des départs" segments={...} />
        <div className="flex-1">
          <SiteBarChart title="Turnover par site" data={...} />
        </div>
      </div>
      <RecommendationCard recommendation="..." />
    </SectionCard>
  </div>
</div>
```

## Validation Criteria

### Functional Requirements
- [ ] 5 KPIs affichés en ligne dans Global View
- [ ] Chaque KPI affiche valeur + trend avec couleur appropriée
- [ ] Section Onboarding avec bar chart par site
- [ ] Section Feedback avec donut + bar chart
- [ ] Section Offboarding avec donut + bar chart
- [ ] Barres colorées selon seuils (rouge < 50, orange 50-79, vert >= 80)
- [ ] Encarts recommandation dans chaque section
- [ ] Header conservé avec SiteSelector et TimeRangeSelector

### Technical Requirements
- [ ] TypeScript compile sans erreur (`pnpm build`)
- [ ] ESLint passe (`pnpm lint`)
- [ ] Composants réutilisables et bien typés
- [ ] Responsive sur grands écrans (1200px+)
- [ ] Dark theme cohérent (#1a1a1a, #232323, #2A2A2A)

### Design Requirements
- [ ] Structure des maquettes respectée
- [ ] Design system existant utilisé (Card, Button, etc.)
- [ ] Codes couleurs rouge/orange/vert respectés
- [ ] Espacements cohérents (gap-4, gap-6, p-6, p-8)

### Testing Steps
1. Naviguer vers `/superadmin/analytics` en tant que SuperAdmin
2. Vérifier que les 5 KPIs Global View sont visibles
3. Vérifier que chaque section (Onboarding, Feedback, Offboarding) est présente
4. Vérifier les couleurs des barres selon les valeurs
5. Vérifier que le SiteSelector et TimeRangeSelector sont fonctionnels
6. Tester le responsive sur différentes largeurs d'écran

## External Resources

- Maquettes : `screens/maquettes/analytics-drh/`
- Design System : `web/src/components/ui/`

---

**Created:** 2026-01-29
**Status:** Ready
