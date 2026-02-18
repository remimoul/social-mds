# Performance Optimization PRP

## Goal
Reduire le temps de chargement des pages de 3s+ a <500ms en parallelisant les requetes Supabase et en convertissant les pages client inutilement en server components.

## Why
L'application est lente (3s+ en moyenne par page). La cause principale : toutes les requetes Supabase sont executees sequentiellement (waterfall) au lieu d'etre parallelisees. De plus, 4 pages utilisent `'use client'` avec des requetes dans `useEffect`, ajoutant des allers-retours client-serveur inutiles.

## What

### Scope
- Paralleliser les requetes independantes avec `Promise.all()` sur **toutes les pages**
- Convertir 4 pages client en server components (manager/analytics, manager/collaborateurs, superadmin/analytics, superadmin/collaborateurs)
- Optimiser les requetes N+1 et sur-fetching
- Ajouter le refresh de session dans le middleware (evite un auth check lent par page)

### Hors scope
- Caching layer (Redis, unstable_cache)
- Index base de donnees (migration Supabase separee)
- React Query / SWR
- Refacto Clean Architecture

---

## Diagnostic detaille

### Probleme 1 : Requetes sequentielles (impact ~70% du temps de chargement)

| Page | Requetes seq. | Temps estime | Apres fix |
|------|--------------|--------------|-----------|
| Manager Dashboard | 6 seq. | ~600ms | ~200ms |
| Manager Analytics | 5 seq. (client!) | ~800ms | ~200ms |
| Manager Collaborateurs | 4 seq. (client!) | ~600ms | ~200ms |
| Manager Tickets | 4 seq. | ~400ms | ~150ms |
| Manager Onboarding | 5 seq. | ~500ms | ~200ms |
| Employee Dashboard | 6 seq. | ~600ms | ~250ms |
| Employee Onboarding | 5 seq. | ~500ms | ~200ms |
| SuperAdmin Dashboard | 3 seq. | ~300ms | ~150ms |
| SuperAdmin Analytics | 3 seq. (client!) | ~500ms | ~200ms |
| SuperAdmin Collaborateurs | 5 seq. (client!) | ~700ms | ~200ms |

### Probleme 2 : Pages `'use client'` inutilement

Ces pages font des requetes Supabase dans `useEffect` alors qu'elles pourraient etre des server components :

1. **`/manager/analytics/page.tsx`** - `'use client'` + `createClient` (browser) + 5 queries dans useEffect
2. **`/manager/collaborateurs/page.tsx`** - `'use client'` + client-side pagination
3. **`/superadmin/analytics/page.tsx`** - `'use client'` + `createClient` (browser)
4. **`/superadmin/collaborateurs/page.tsx`** - `'use client'` + client-side filtering

**Impact** : Chaque requete client ajoute ~50-100ms de latence reseau supplementaire vs server-side.

### Probleme 3 : Requetes sous-optimales

- **Manager Tickets** : Recupere TOUTES les lignes `issue_messages` pour compter les messages (devrait utiliser un GROUP BY ou une vue)
- **Employee Dashboard** : 2 requetes chainees (team -> manager) au lieu d'une seule avec join
- **Manager Onboarding** : 3 requetes pour templates+steps+documents au lieu d'un join

### Probleme 4 : Middleware no-op

Le middleware actuel ne fait rien. Il devrait refresher la session Supabase pour eviter les tokens expires qui causent des re-auth lentes.

---

## Implementation

### Phase 1 : Paralleliser les requetes (pages server-side existantes)

**Fichiers a modifier :**

#### 1. `src/app/manager/dashboard/page.tsx`
- **Avant** : 6 await sequentiels apres le auth check + user data
- **Apres** : 1 await auth, 1 await user, puis `Promise.all([...4 requetes])` pour totalEmployees, onboardingEmployees, upcomingHires, dailyMetrics, pendingCount

```typescript
// AVANT (waterfall)
const { count: totalEmployees } = await supabase.from('users').select(...)
const { data: onboardingEmployees } = await supabase.from('users').select(...)
const { data: upcomingHires } = await supabase.from('users').select(...)
const { data: dailyMetrics } = await supabase.from('daily_metrics').select(...)
const { count: pendingCount } = await supabase.from('issues').select(...)

// APRES (parallel)
const [
  { count: totalEmployees },
  { data: onboardingEmployees },
  { data: upcomingHires },
  { data: dailyMetrics },
  { count: pendingCount },
] = await Promise.all([
  supabase.from('users').select('id', { count: 'exact' }).eq(...),
  supabase.from('users').select(`...`).eq(...),
  supabase.from('users').select(`...`).eq(...),
  supabase.from('daily_metrics').select('metric_name, value').eq(...),
  supabase.from('issues').select('id', { count: 'exact' }).eq(...),
])
```

#### 2. `src/app/manager/tickets/page.tsx`
- Apres user data : `Promise.all([ticketsQuery, employeesQuery])` (message counts peut etre combine avec tickets via un RPC ou garde en parallele)
- Remplacer le fetch de toutes les `issue_messages` par une requete plus ciblee (seulement les issue_id des tickets retournes)

#### 3. `src/app/manager/onboarding/page.tsx`
- Paralleliser : templates + documents en un seul `Promise.all`
- Combiner template + steps en une seule requete (deja un join Supabase)

#### 4. `src/app/employee/dashboard/page.tsx`
- Combiner la requete team+manager : utiliser un join Supabase `teams(name, users!teams_manager_user_id_fkey(full_name, email, phone_number))`
- Paralleliser onboarding + tickets count + team/manager

#### 5. `src/app/employee/onboarding/page.tsx`
- Meme pattern que employee dashboard : paralleliser team+manager et onboarding

#### 6. `src/app/superadmin/dashboard/page.tsx`
- Paralleliser user data + sites (deja quasi-optimal, 2 requetes)

### Phase 2 : Convertir les pages client en server components

**Strategie** : Extraire les parties interactives (filtres, selectors, pagination) en petits composants client, garder le data-fetching en server component.

#### 7. `src/app/manager/analytics/page.tsx`
- Supprimer `'use client'`, useState, useEffect, useRouter
- Deplacer les requetes dans le body du server component
- Extraire `TimeRangeSelector` et la logique de filtre temporel dans un composant client wrapper si necessaire
- Paralleliser les 3 requetes data (onboardings, trustScore, turnover en une seule requete metrics)

#### 8. `src/app/manager/collaborateurs/page.tsx`
- Supprimer `'use client'`
- Server-side pagination via searchParams
- Extraire `CollaborateurFilters` + pagination buttons en composants client
- `Promise.all` pour user + collaborateurs + onboardings

#### 9. `src/app/superadmin/analytics/page.tsx`
- Supprimer `'use client'`
- Deplacer requetes dans le server component
- Extraire `SiteSelector` + `TimeRangeSelector` en composants client wrapper
- `Promise.all` pour user + sites

#### 10. `src/app/superadmin/collaborateurs/page.tsx`
- Supprimer `'use client'`
- Server-side pagination via searchParams
- `Promise.all` pour user + sites + collaborateurs + count

### Phase 3 : Middleware session refresh

#### 11. `src/middleware.ts`
- Ajouter le refresh de session Supabase dans le middleware
- Suit le pattern recommande par `@supabase/ssr`

```typescript
import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return request.cookies.getAll() },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  await supabase.auth.getUser()
  return supabaseResponse
}
```

---

## Files to Reference (read-only)
- `src/lib/supabase/server.ts` - Pattern de creation du client Supabase server
- `src/lib/supabase/client.ts` - Client browser (a supprimer des pages converties)
- `src/components/analytics/time-range-selector.tsx` - Composant interactif a garder client
- `src/components/manager/CollaborateurFilters.tsx` - Composant interactif a garder client
- `src/components/superadmin/SiteSelector.tsx` - Composant interactif a garder client

## Files to Modify
| # | Fichier | Action |
|---|---------|--------|
| 1 | `src/app/manager/dashboard/page.tsx` | Promise.all sur 5 requetes |
| 2 | `src/app/manager/tickets/page.tsx` | Promise.all + optimiser message counts |
| 3 | `src/app/manager/onboarding/page.tsx` | Promise.all sur templates+docs |
| 4 | `src/app/employee/dashboard/page.tsx` | Join team+manager + Promise.all |
| 5 | `src/app/employee/onboarding/page.tsx` | Join team+manager + Promise.all |
| 6 | `src/app/superadmin/dashboard/page.tsx` | Promise.all user+sites |
| 7 | `src/app/manager/analytics/page.tsx` | Convertir en server component + Promise.all |
| 8 | `src/app/manager/collaborateurs/page.tsx` | Convertir en server component + server-side pagination + Promise.all |
| 9 | `src/app/superadmin/analytics/page.tsx` | Convertir en server component + Promise.all |
| 10 | `src/app/superadmin/collaborateurs/page.tsx` | Convertir en server component + server-side pagination + Promise.all |
| 11 | `src/middleware.ts` | Ajouter session refresh Supabase |

---

## Validation Criteria

### Functional Requirements
- [ ] Toutes les pages chargent les memes donnees qu'avant (pas de regression)
- [ ] La pagination fonctionne sur collaborateurs (manager + superadmin)
- [ ] Les filtres fonctionnent (tickets, collaborateurs, analytics)
- [ ] L'authentification fonctionne toujours correctement
- [ ] Le middleware refresh la session sans casser la navigation

### Technical Requirements
- [ ] Aucune page ne fait de requetes sequentielles quand elles peuvent etre parallelisees
- [ ] Les 4 pages converties n'utilisent plus `'use client'` au top level
- [ ] Les 4 pages converties importent `createClient` depuis `@/lib/supabase/server` (pas client)
- [ ] TypeScript compile sans erreurs
- [ ] Pas de console errors dans le navigateur

### Performance Targets
- [ ] Manager Dashboard : <500ms (vs ~1.5s actuel)
- [ ] Manager Analytics : <500ms (vs ~2s actuel)
- [ ] Manager Collaborateurs : <500ms (vs ~1.5s actuel)
- [ ] Employee Dashboard : <500ms (vs ~1.5s actuel)
- [ ] SuperAdmin pages : <500ms (vs ~2s actuel)

### Testing Steps
1. Lancer `pnpm dev` et naviguer sur chaque page
2. Verifier dans le Network tab du DevTools que les requetes Supabase sont bien paralleles
3. Mesurer le temps de chargement de chaque page (TTFB + LCP)
4. Verifier que les filtres, pagination et interactions fonctionnent
5. Tester la deconnexion/reconnexion (middleware session refresh)
6. Tester en mode incognito (pas de session cached)

---

## Ordre d'implementation recommande

1. **Middleware** (Phase 3) - Quick win, beneficie a toutes les pages
2. **Manager Dashboard** (Phase 1) - Page la plus utilisee
3. **Employee Dashboard** (Phase 1) - 2eme page la plus utilisee
4. **Manager Analytics** (Phase 2) - Conversion client -> server
5. **Manager Collaborateurs** (Phase 2) - Conversion client -> server
6. **Reste des pages** (Phase 1 + 2) - Par ordre d'importance
