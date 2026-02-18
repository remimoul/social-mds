# Light Mode Design System - PRP

## Goal

Retravailler entièrement le design system du light mode pour obtenir un rendu **magnifiquement épuré et clean**, avec des fonds en gris très clair et une inversion intelligente des couleurs du dark mode.

## Why

- Le light mode actuel est fade : fond off-white chaud (`rgb(250,250,248)`) et peu de personnalité
- Le dark mode est bien travaillé (profond, contrasté, moderne) mais le light mode ne reflète pas ce même niveau de soin
- L'objectif est un light mode aussi distinctif que le dark mode : **Swiss Minimalism** avec des gris froids très clairs, des ombres ultra-subtiles, et un contraste impeccable
- Les utilisateurs manager utilisent principalement le light mode - c'est l'expérience principale pour eux

## What

### Scope - Must Have

1. **Nouvelles CSS Variables Light Mode** - Palette gris froid très clair inversée du dark mode
2. **Shadows Light Mode** - Ombres beaucoup plus subtiles et douces (le dark mode a des ombres fortes qui ne fonctionnent pas en light)
3. **Composants UI mis à jour** - Card, Button, Badge, Glass Card, Input, Select, etc.
4. **Sidebar Light Mode** - Fond gris très clair avec contraste propre
5. **Pages Manager** - Vérifier que toutes les pages manager rendent bien en light mode
6. **Grain/Patterns** - Adapter les textures grain pour le light mode (actuellement blanc sur fond clair = invisible)

### Scope - Nice to Have

- Micro-animations de transition light/dark plus fluides
- Hover states spécifiques light mode plus raffinés

### Out of Scope

- Changement du dark mode (on ne touche pas au dark mode)
- Changement des couleurs primary/secondary (emerald green + indigo restent)
- Refactoring des composants (structure JSX inchangée)
- Changement de typographie

---

## Design System - Light Mode

### Philosophie : "Inversion Intelligente"

Le dark mode utilise :
- Fond : `rgb(20, 20, 20)` → très sombre
- Cards : `rgb(26, 26, 26)` → légèrement plus clair que le fond
- Muted : `rgb(42, 42, 42)` → surfaces secondaires
- Borders : `rgb(42, 42, 42)` → subtiles

**L'inversion** pour le light mode :
- Fond : gris très clair froid (pas blanc pur, pas warm)
- Cards : blanc pur (légèrement plus clair que le fond, comme en dark)
- Muted : gris un peu plus soutenu
- Borders : gris doux visible mais discret

### Nouvelle Palette Light Mode

```
:root {
  /* Backgrounds - Gris froids très clairs */
  --background:           rgb(245, 245, 247);    /* #F5F5F7 - Gris très clair froid (Apple-like) */
  --foreground:           rgb(15, 15, 15);        /* #0F0F0F - Noir profond (inchangé) */

  /* Cards - Blanc pur pour contraster avec le fond gris */
  --card:                 rgb(255, 255, 255);     /* #FFFFFF - Blanc pur */
  --card-foreground:      rgb(15, 15, 15);        /* #0F0F0F */

  /* Popover */
  --popover:              rgb(255, 255, 255);     /* #FFFFFF */
  --popover-foreground:   rgb(15, 15, 15);        /* #0F0F0F */

  /* Primary - Emerald Green (légèrement plus saturé pour le light) */
  --primary:              rgb(22, 163, 74);       /* #16A34A - Green-600 (plus foncé pour contraste sur blanc) */
  --primary-foreground:   rgb(255, 255, 255);     /* #FFFFFF */
  --primary-dark:         rgb(21, 128, 61);       /* #15803D - Green-700 */
  --primary-dark-foreground: rgb(255, 255, 255);

  /* Secondary - Indigo (légèrement plus foncé) */
  --secondary:            rgb(79, 70, 229);       /* #4F46E5 - Indigo-600 */
  --secondary-foreground: rgb(255, 255, 255);

  /* Muted - Gris intermédiaire froid */
  --muted:                rgb(235, 235, 240);     /* #EBEBF0 - Gris froid moyen */
  --muted-foreground:     rgb(100, 100, 115);     /* #646473 - Gris bleuté */

  /* Accent */
  --accent:               rgb(22, 163, 74);       /* Aligné avec primary */
  --accent-foreground:    rgb(255, 255, 255);

  /* Destructive */
  --destructive:          rgb(220, 38, 38);       /* #DC2626 - Red-600 (plus foncé) */
  --destructive-foreground: rgb(255, 255, 255);

  /* Borders - Gris doux visible */
  --border:               rgb(228, 228, 233);     /* #E4E4E9 - Gris froid border */
  --input:                rgb(235, 235, 240);     /* Aligné avec muted */
  --ring:                 rgb(22, 163, 74);       /* Primary */

  /* Charts */
  --chart-1:              rgb(22, 163, 74);       /* Green-600 */
  --chart-2:              rgb(21, 128, 61);       /* Green-700 */
  --chart-3:              rgb(79, 70, 229);       /* Indigo-600 */
  --chart-4:              rgb(99, 102, 241);      /* Indigo-500 */
  --chart-5:              rgb(129, 140, 248);     /* Indigo-400 */

  /* Sidebar */
  --sidebar:              rgb(250, 250, 252);     /* #FAFAFC - Presque blanc, légèrement distinct */
  --sidebar-foreground:   rgb(15, 15, 15);
  --sidebar-primary:      rgb(22, 163, 74);
  --sidebar-primary-foreground: rgb(255, 255, 255);
  --sidebar-accent:       rgb(240, 240, 245);     /* #F0F0F5 - Hover state */
  --sidebar-accent-foreground: rgb(15, 15, 15);
  --sidebar-border:       rgb(235, 235, 240);
  --sidebar-ring:         rgb(22, 163, 74);
}
```

### Shadows Light Mode

Le dark mode a des ombres fortes (0.3-0.5 opacity). Le light mode doit avoir des ombres **beaucoup plus subtiles** :

```
:root {
  --shadow-2xs: 0 1px 2px 0px hsl(0 0% 0% / 0.03);
  --shadow-xs:  0 1px 3px 0px hsl(0 0% 0% / 0.04);
  --shadow-sm:  0 1px 4px 0px hsl(0 0% 0% / 0.05), 0 1px 2px -1px hsl(0 0% 0% / 0.03);
  --shadow:     0 2px 6px 0px hsl(0 0% 0% / 0.06), 0 1px 3px -1px hsl(0 0% 0% / 0.04);
  --shadow-md:  0 4px 12px 0px hsl(0 0% 0% / 0.07), 0 2px 4px -2px hsl(0 0% 0% / 0.04);
  --shadow-lg:  0 8px 20px 0px hsl(0 0% 0% / 0.08), 0 4px 8px -2px hsl(0 0% 0% / 0.05);
  --shadow-xl:  0 16px 32px 0px hsl(0 0% 0% / 0.10), 0 8px 16px -4px hsl(0 0% 0% / 0.06);
  --shadow-2xl: 0 24px 48px 0px hsl(0 0% 0% / 0.12);
}
```

### Grain/Patterns Light Mode

Actuellement les patterns utilisent `rgba(255,255,255,0.03)` ce qui est invisible sur fond clair. Il faut inverser :

```css
/* Light mode grain = noir subtil au lieu de blanc subtil */
:root .grain::before {
  background-image: repeating-linear-gradient(
    45deg,
    transparent,
    transparent 2px,
    rgba(0, 0, 0, 0.015) 2px,
    rgba(0, 0, 0, 0.015) 4px
  );
}
```

---

## Technical Context

### Mapping Dark → Light (Inversion Reference)

| Token | Dark Mode (actuel) | Light Mode (nouveau) | Logique |
|-------|-------------------|---------------------|---------|
| `--background` | `rgb(20,20,20)` | `rgb(245,245,247)` | Inverse : très sombre → très clair froid |
| `--card` | `rgb(26,26,26)` | `rgb(255,255,255)` | Inverse : un cran plus clair que bg |
| `--muted` | `rgb(42,42,42)` | `rgb(235,235,240)` | Inverse : surface secondaire |
| `--border` | `rgb(42,42,42)` | `rgb(228,228,233)` | Inverse : bordure subtile |
| `--primary` | `rgb(74,222,128)` | `rgb(22,163,74)` | Plus foncé en light pour contraste |
| `--secondary` | `rgb(129,140,248)` | `rgb(79,70,229)` | Plus foncé en light pour contraste |
| `--muted-fg` | `rgb(163,163,163)` | `rgb(100,100,115)` | Gris moyen lisible |
| Shadows | 0.3-0.5 opacity | 0.03-0.12 opacity | Ultra-subtiles en light |

### Files to Modify

| File | Modification |
|------|-------------|
| `web/src/app/globals.css` | **Principal** - Mettre à jour `:root` CSS variables (couleurs + shadows + grain patterns) |

### Files to Review (vérifier le rendu)

| File | Raison |
|------|--------|
| `web/src/components/ui/card.tsx` | Vérifier les variantes glass/transparent en light |
| `web/src/components/ui/button.tsx` | Vérifier les variantes ghost/outline en light |
| `web/src/components/ui/glass-card.tsx` | `bg-card/80 backdrop-blur` peut nécessiter ajustement |
| `web/src/components/ui/badge.tsx` | Contraste des badges |
| `web/src/components/ui/input.tsx` | Bordures et focus states |
| `web/src/components/ui/select.tsx` | Dropdown styling |
| `web/src/components/layout/sidebar.tsx` | Classes `bg-white/10` et `border-white/10` à vérifier |
| `web/src/components/settings-modal.tsx` | Glass card en light mode |
| `web/src/app/manager/dashboard/page.tsx` | Page principale manager |
| `web/src/app/manager/collaborateurs/page.tsx` | Tables et filtres |
| `web/src/app/manager/tickets/page.tsx` | Cards et timeline |
| `web/src/components/manager/*.tsx` | Tous les composants manager |

### Composants avec `dark:` hardcoded à auditer

Les composants qui utilisent `dark:` directement en plus des CSS variables pourraient avoir des classes light mode à ajuster. Les principaux patterns à chercher :

- `bg-white/10` → Fonctionne en dark, invisible en light → Remplacer par `bg-black/5` en light
- `border-white/10` → Même problème → `border-black/5` en light
- `text-white/60` → Devrait être `text-foreground/60` ou un token

---

## Implementation Steps

### Step 1 - CSS Variables (globals.css uniquement)

1. Mettre à jour les variables `:root` avec la nouvelle palette gris froid
2. Mettre à jour les shadows `:root` avec des valeurs ultra-subtiles
3. Ajouter les patterns grain/diagonal inversés pour le light mode
4. **Ne PAS toucher** aux variables `.dark`

### Step 2 - Audit Visuel

1. Lancer le dev server et passer en light mode
2. Vérifier chaque page manager : dashboard, collaborateurs, tickets, analytics, jumpy
3. Vérifier les modals : settings, add collaborateur, send message
4. Vérifier la sidebar collapsed et expanded
5. Noter les composants qui ne rendent pas bien

### Step 3 - Fix Composants (si nécessaire)

1. Corriger les classes `bg-white/10`, `border-white/10` dans la sidebar
2. Vérifier les glass cards en light mode
3. Ajuster les hover states si nécessaire
4. Vérifier les contrastes (minimum 4.5:1 pour le texte)

---

## Acceptance Criteria

- [ ] Le fond de page en light mode est un gris très clair froid (`#F5F5F7`), pas blanc pur
- [ ] Les cards sont en blanc pur et se détachent nettement du fond gris
- [ ] Les ombres sont ultra-subtiles et propres (pas de shadows forts du dark mode)
- [ ] Le primary green est suffisamment foncé pour le contraste sur fond blanc (ratio 4.5:1+)
- [ ] La sidebar est propre avec une teinte légèrement distincte du fond
- [ ] Les textures grain sont visibles en light mode (noir subtil au lieu de blanc subtil)
- [ ] Les bordures sont visibles mais discrètes en gris froid
- [ ] Tous les textes respectent le ratio de contraste WCAG AA (4.5:1 minimum)
- [ ] Le dark mode est **inchangé** et fonctionne toujours parfaitement
- [ ] Le toggle light/dark fonctionne sans artifacts visuels

## Visual Reference

L'esthétique visée est similaire à :
- **Apple.com** (fond `#F5F5F7`, cards blanches, ombres minimales)
- **Linear.app** en light mode (gris neutres, accent couleur unique, très épuré)
- **Vercel Dashboard** en light mode (gris froids, typographie forte, espaces généreux)
