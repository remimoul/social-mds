# KPI Map Integration - PRP

> Connecter les cartes KPI du dashboard Analytics à la carte interactive pour permettre au DRH de visualiser chaque KPI par site géographiquement.

## Goal

Permettre au DRH de cliquer sur n'importe quelle carte KPI/section du dashboard Analytics pour basculer vers la carte interactive avec une visualisation géographique du KPI sélectionné, site par site.

## Why

**Business Justification:**
- Quand un DRH gère 10+ sites, les bar charts deviennent illisibles - la carte est le moyen naturel de comparer géographiquement
- Aujourd'hui la carte (`/superadmin/dashboard`) et les analytics (`/superadmin/analytics`) sont déconnectés - pas de navigation fluide entre les deux
- Le DRH a besoin de repérer visuellement et rapidement les sites en difficulté sur un KPI spécifique (ex: taux de complétion < 50% affiché en rouge sur la carte)

**Utilisateurs cibles:** SuperAdmin (DRH) uniquement

## What

### User Flow

1. **Sur `/superadmin/analytics`** : Le DRH survole une carte KPI → la carte se met en surbrillance avec un lien "Voir la carte →" qui apparaît
2. **Clic sur "Voir la carte"** → Redirige vers `/superadmin/dashboard?kpi=completion-rate` (ou autre KPI)
3. **Sur `/superadmin/dashboard`** : La carte affiche les marqueurs colorés selon la valeur du KPI sélectionné (rouge/orange/vert)
4. **Clic sur un marqueur** → Le SiteDetailPanel affiche les détails du KPI pour ce site
5. **Sélecteur de KPI** sur la carte permet de changer de métrique sans revenir aux analytics
6. **Clic sur un site depuis la carte** → Peut aussi naviguer vers `/superadmin/analytics?site={siteId}` pour voir le détail complet

### KPIs disponibles sur la carte

| KPI ID | Label | Source données | Seuils couleur |
|--------|-------|---------------|----------------|
| `completion-rate` | Taux de complétion onboarding | `onboardings.progress` (avg) | ≥80% vert, 50-79% orange, <50% rouge |
| `engagement` | Score d'engagement | Mock (SITE_DATA) | ≥80% vert, 60-79% orange, <60% rouge |
| `enps` | eNPS | Mock (SITE_DATA) | ≥40 vert, 20-39 orange, <20 rouge |
| `turnover` | Turnover global | Mock (SITE_DATA) | ≤10% vert, 11-20% orange, >20% rouge (inversé) |
| `morale` | Morale collaborateurs | Mock (SITE_DATA) | ≥80% vert, 50-79% orange, <50% rouge |

### Interactions détaillées

#### A. Hover des cartes Analytics (nouveau)
- Quand on hover une `SectionCard` ou un `SiteBarChart` → léger effet de surbrillance (`ring-1 ring-primary/30` + `shadow-lg`)
- À l'opposé du titre, affichage de **"Voir la carte →"** (texte + icône MapPin + flèche)
- Transition douce (200ms)

#### B. Carte Interactive enrichie (modification majeure)
- **KPI Selector** : Dropdown/tabs en overlay sur la carte pour choisir quel KPI visualiser
- **Marqueurs colorés** : La couleur du CircleMarker change selon la valeur du KPI sélectionné (et non plus le statut global)
- **Tooltip enrichi** : Au survol d'un marqueur → nom du site + valeur du KPI + tendance
- **SiteDetailPanel enrichi** : Affiche le KPI sélectionné en priorité + tous les autres KPIs en dessous
- **Légende dynamique** : Change selon le KPI sélectionné (ex: "Complétion: ≥80% | 50-79% | <50%")

#### C. Navigation bidirectionnelle
- Analytics → Carte : via "Voir la carte" sur les cards
- Carte → Analytics : via "Voir les analytics" dans le SiteDetailPanel

### Scope

**In Scope:**
- Hover effect + lien "Voir la carte" sur les SectionCards et KPICards pertinents
- Sélecteur de KPI sur la page carte (`/superadmin/dashboard`)
- Marqueurs colorés selon le KPI sélectionné
- SiteDetailPanel enrichi avec les données du KPI
- Légende dynamique
- Navigation via query params (`?kpi=xxx`, `?site=xxx`)
- Tooltips enrichis sur les marqueurs

**Out of Scope:**
- Données réelles pour engagement/eNPS/turnover/morale (reste mock, seul completion-rate est réel)
- Filtrage par période sur la carte (reste statique)
- Animations de transition entre les deux pages
- Responsive mobile (la carte est desktop-first)

## Technical Context

### Files to Reference (Read-Only)

| File | Raison |
|------|--------|
| `web/src/app/superadmin/analytics/page.tsx` | Page analytics actuelle - comprendre les KPI cards, SITE_DATA, structure |
| `web/src/app/superadmin/dashboard/page.tsx` | Page carte actuelle - comprendre le fetch server-side |
| `web/src/components/superadmin/FranceMap.tsx` | Composant carte Leaflet - comprendre Site interface, markers, interactions |
| `web/src/components/superadmin/InteractiveMapSection.tsx` | Wrapper carte - comprendre le fetch de métriques, statut, coordonnées |
| `web/src/components/superadmin/SiteDetailPanel.tsx` | Panel de détail - comprendre KPI affichés, navigation links |
| `web/src/components/analytics/section-card.tsx` | Container section - comprendre le pattern header + bouton |
| `web/src/components/analytics/kpi-card.tsx` | Card KPI - comprendre le pattern d'affichage |
| `web/src/components/analytics/site-bar-chart.tsx` | Bar chart - comprendre le code couleur |
| `web/src/components/analytics/compact-section-card.tsx` | Section compacte - comprendre le pattern single-site |
| `web/src/components/superadmin/SiteSelector.tsx` | Dropdown site - comprendre le pattern sélection |

### Files to Modify

| File | Action | Description |
|------|--------|-------------|
| `web/src/app/superadmin/analytics/page.tsx` | MODIFY | Ajouter hover effects sur les cards + liens "Voir la carte" avec query params KPI |
| `web/src/app/superadmin/dashboard/page.tsx` | MODIFY | Lire le query param `?kpi=xxx` et le passer à InteractiveMapSection |
| `web/src/components/superadmin/InteractiveMapSection.tsx` | MODIFY | Ajouter le state KPI, KPI selector, adapter le calcul de couleur des marqueurs |
| `web/src/components/superadmin/FranceMap.tsx` | MODIFY | Adapter la couleur des marqueurs selon le KPI, enrichir les tooltips, légende dynamique |
| `web/src/components/superadmin/SiteDetailPanel.tsx` | MODIFY | Afficher le KPI sélectionné en priorité, enrichir les données |
| `web/src/components/analytics/section-card.tsx` | MODIFY | Ajouter prop `mapLink` pour afficher "Voir la carte →" au hover |
| `web/src/components/analytics/kpi-card.tsx` | NO CHANGE | Pas de lien carte sur les KPI cards du Global View |
| `web/src/components/analytics/site-bar-chart.tsx` | MODIFY | Ajouter hover effect parent (surbrillance) |

### Existing Patterns to Follow

```typescript
// Pattern navigation via query params (déjà utilisé pour TimeRangeSelector)
const searchParams = useSearchParams()
const period = searchParams.get('period') || '6m'

// Pattern router push
import { useRouter } from 'next/navigation'
const router = useRouter()
router.push('/superadmin/dashboard?kpi=completion-rate')

// Pattern couleur par seuil (existant dans site-bar-chart.tsx)
function getBarColor(value: number): string {
  if (value >= 80) return '#22C55E'  // vert
  if (value >= 50) return '#F59E0B'  // orange
  return '#EF4444'                    // rouge
}

// Pattern Site interface (existant dans FranceMap.tsx)
export interface Site {
  id: string; name: string; slug: string;
  latitude: number | null; longitude: number | null;
  status: 'healthy' | 'warning' | 'critical';
  employeeCount?: number; completionRate?: number;
  trustScore?: number; turnover?: number;
}

// Pattern SITE_DATA dans analytics (données mock par site slug)
const SITE_DATA: Record<string, { engagement: number; onboarding: number; ... }> = { ... }
```

## Implementation Details

### Étape 1 : Types et constantes partagées

Créer les types KPI dans `InteractiveMapSection.tsx` (pas de nouveau fichier) :

```typescript
type KpiId = 'completion-rate' | 'engagement' | 'enps' | 'turnover' | 'morale'

interface KpiConfig {
  id: KpiId
  label: string
  unit: string
  getValue: (site: Site) => number
  getColor: (value: number) => string
  thresholds: { good: string; medium: string; bad: string }
  inverted?: boolean // true pour turnover
}

const KPI_CONFIGS: Record<KpiId, KpiConfig> = {
  'completion-rate': {
    id: 'completion-rate',
    label: 'Taux de complétion',
    unit: '%',
    getValue: (site) => site.completionRate || 0,
    getColor: (v) => v >= 80 ? '#22C55E' : v >= 50 ? '#F59E0B' : '#EF4444',
    thresholds: { good: '≥ 80%', medium: '50-79%', bad: '< 50%' },
  },
  'engagement': {
    id: 'engagement',
    label: 'Engagement',
    unit: '%',
    getValue: (site) => site.engagement || 0,
    getColor: (v) => v >= 80 ? '#22C55E' : v >= 60 ? '#F59E0B' : '#EF4444',
    thresholds: { good: '≥ 80%', medium: '60-79%', bad: '< 60%' },
  },
  // ... etc
}
```

### Étape 2 : Enrichir l'interface Site

Ajouter les champs manquants à l'interface `Site` dans `FranceMap.tsx` :

```typescript
export interface Site {
  // ... existant ...
  engagement?: number
  engagementTrend?: number
  eNPS?: number
  eNPSTrend?: number
  morale?: number
  moraleTrend?: number
  turnoverTrend?: number
}
```

### Étape 3 : Modifier les cartes Analytics (hover + lien carte)

**`section-card.tsx`** - Ajouter prop `mapKpi` :

```typescript
interface SectionCardProps {
  title: string
  onViewDetails?: () => void
  headerAction?: React.ReactNode
  children: React.ReactNode
  mapKpi?: string // ex: 'completion-rate'
}
```

Au hover de la carte :
- `group` class sur le container parent
- "Voir la carte →" visible sur `group-hover` à droite du titre
- Légère surbrillance : `group-hover:ring-1 group-hover:ring-primary/20 group-hover:shadow-lg transition-all duration-200`

**`kpi-card.tsx`** - Pas de modification. Les 5 KPI cards du Global View n'ont PAS le lien "Voir la carte". Seules les SectionCards des 3 sections (Onboarding, Feedback, Offboarding) ont ce comportement.

### Étape 4 : Page carte avec KPI selector

**`InteractiveMapSection.tsx`** - Nouveaux props et state :

```typescript
interface InteractiveMapSectionProps {
  initialSites: Array<{ id: string; name: string; slug: string; latitude?: number | null; longitude?: number | null }>
  companyId: string
  initialKpi?: KpiId // depuis query param
}

// State
const [selectedKpi, setSelectedKpi] = useState<KpiId>(initialKpi || 'completion-rate')
```

**KPI Selector UI** - Dropdown en overlay en haut à gauche de la carte :
- Composant `Select` (shadcn/ui) avec les options KPI
- Chaque option : label du KPI
- Le KPI actif est affiché dans le trigger
- Position : `absolute top-4 left-4 z-[1001]`
- Style : fond semi-transparent avec backdrop-blur, cohérent avec le dark theme

### Étape 5 : Marqueurs dynamiques dans FranceMap

**`FranceMap.tsx`** - Nouvelles props :

```typescript
interface FranceMapProps {
  sites: Site[]
  selectedSiteId: string | null
  onSiteSelect: (site: Site | null) => void
  className?: string
  isLoading?: boolean
  selectedKpi?: KpiId          // NOUVEAU
  kpiConfig?: KpiConfig        // NOUVEAU
}
```

La couleur du marqueur change :
```typescript
// Avant : statusColors[site.status]
// Après :
const markerColor = kpiConfig
  ? kpiConfig.getColor(kpiConfig.getValue(site))
  : statusColors[site.status]
```

Tooltip enrichi :
```typescript
<Tooltip>
  <strong>{site.name}</strong>
  {kpiConfig && (
    <div>{kpiConfig.label}: {kpiConfig.getValue(site)}{kpiConfig.unit}</div>
  )}
</Tooltip>
```

Légende dynamique :
```typescript
{kpiConfig ? (
  // Légende basée sur les seuils du KPI
  <>
    <span style={{ color: '#22C55E' }}>● {kpiConfig.thresholds.good}</span>
    <span style={{ color: '#F59E0B' }}>● {kpiConfig.thresholds.medium}</span>
    <span style={{ color: '#EF4444' }}>● {kpiConfig.thresholds.bad}</span>
  </>
) : (
  // Légende existante (healthy/warning/critical)
  ...
)}
```

### Étape 6 : SiteDetailPanel enrichi

Quand un KPI est sélectionné, le panel met en avant ce KPI :

```typescript
interface SiteDetailPanelProps {
  site: Site | null
  onClose: () => void
  selectedKpi?: KpiId    // NOUVEAU
  kpiConfig?: KpiConfig  // NOUVEAU
}
```

- Le KPI sélectionné apparaît en premier avec une mise en avant visuelle (bordure primary, fond légèrement différent)
- Les autres KPIs restent affichés en dessous
- Lien "Voir les analytics détaillés" passe aussi le KPI : `/superadmin/analytics?site={siteId}`

### Étape 7 : Navigation query params

**`/superadmin/dashboard/page.tsx`** (server component) :
- Lire `searchParams.kpi` et le passer à `InteractiveMapSection`

**`/superadmin/analytics/page.tsx`** (client component) :
- Liens "Voir la carte" pointent vers `/superadmin/dashboard?kpi={kpiId}`
- Déjà gère `?site=xxx` pour filtrer par site

## Validation Criteria

### Functional Requirements
- [ ] Au hover d'une SectionCard (Onboarding, Feedback, Offboarding) : surbrillance + "Voir la carte →" apparaît
- [ ] Clic sur "Voir la carte" redirige vers `/superadmin/dashboard?kpi=xxx`
- [ ] La carte affiche les marqueurs colorés selon le KPI sélectionné
- [ ] Le KPI selector sur la carte permet de changer de métrique
- [ ] Les tooltips des marqueurs affichent la valeur du KPI
- [ ] La légende de la carte s'adapte au KPI sélectionné
- [ ] Le SiteDetailPanel met en avant le KPI sélectionné
- [ ] Navigation bidirectionnelle fonctionne (Analytics ↔ Carte)
- [ ] Sans query param `?kpi`, la carte garde le comportement actuel (statut global)

### Technical Requirements
- [ ] TypeScript compile sans erreur
- [ ] Pas de nouveau fichier créé (modifications uniquement)
- [ ] L'interface Site est rétrocompatible (champs ajoutés optionnels)
- [ ] Les query params sont lus côté server pour la page dashboard
- [ ] Les transitions/animations sont fluides (200ms)

### Design Requirements
- [ ] Hover effect subtil (ring + shadow, pas agressif)
- [ ] "Voir la carte →" avec icône MapPin, texte muted qui devient visible au hover
- [ ] KPI selector intégré visuellement à la carte (overlay semi-transparent, backdrop blur)
- [ ] Couleurs des marqueurs cohérentes avec les bar charts (même palette rouge/orange/vert)
- [ ] Dark theme cohérent

### Testing Steps
1. Se connecter en tant que SuperAdmin (drh@exemple.fr / Superadmin123!)
2. Naviguer vers `/superadmin/analytics`
3. Hover sur la section "Onboarding" → vérifier surbrillance + "Voir la carte"
4. Cliquer sur "Voir la carte" → vérifier redirection vers `/superadmin/dashboard?kpi=completion-rate`
5. Vérifier que les marqueurs sont colorés selon le taux de complétion
6. Changer le KPI via le sélecteur → vérifier que les couleurs des marqueurs changent
7. Cliquer sur un marqueur → vérifier que le panel affiche le KPI en priorité
8. Cliquer "Voir les analytics" dans le panel → vérifier retour vers analytics avec site sélectionné
9. Accéder à `/superadmin/dashboard` sans query param → vérifier le comportement par défaut (statut global)

---

## Decisions

- **KPI Selector** : Dropdown (Select shadcn/ui), pas des chips/tabs
- **KPI Cards Global View** : PAS de "Voir la carte" dessus, uniquement sur les 3 SectionCards (Onboarding, Feedback, Offboarding)
- **Scope** : Validé tel quel

---

**Created:** 2026-02-11
**Status:** Ready
