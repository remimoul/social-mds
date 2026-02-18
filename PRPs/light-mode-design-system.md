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
7. **Animations** - Variables de durée/easing, transition light/dark, entrée/sortie glass, micro-interactions (hover/focus), respect de `prefers-reduced-motion`
8. **Accessibilité (partielle)** - Contraste texte ≥ 4.5:1 (muted ≥ 3:1 si possible), focus visible au clavier (ring/outline), reduced motion déjà couvert par les animations

### Scope - Nice to Have

- **Scroll to top** — Bouton flottant « remonter en haut » affiché après un seuil de scroll, scroll fluide au clic, style et animations alignés sur le design system, accessible (focus, aria-label)
- Hover states light mode encore plus raffinés (détails)

### Out of Scope

- Changement du dark mode (on ne touche pas au dark mode)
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
- **Background/Surface** : gris très clair dérivé du neutre `#3c3c3b` (désaturé, 95–98 % luminosité) — pas blanc pur
- Cards : blanc pur (légèrement plus clair que le fond, comme en dark)
- **Neutres** : texte et structure en `#3c3c3b` et déclinaisons ; muted et borders en gris dérivés
- **Primaire** : bleu `#007aff` pour identité et actions ; **secondaires** (rose, turquoise, violet) pour accents

### Palette sémantique

- **Primaires** (identité & actions principales) : Bleu `#007aff`
- **Secondaires** (accent, différenciation visuelle) :
  - Rose `#e71d73`
  - Turquoise `#2db8c5`
  - Violet `#4a1a60`
- **Neutres** (structure & lisibilité) : Gris `#3c3c3b` (+ déclinaisons pour texte, bordures, muted)
- **Background / Surface** : Blanc légèrement teinté — gris très clair dérivé de `#3c3c3b` (désaturé et fortement éclairci). En pratique : **95–98 % de luminosité**, nommé *Background* ou *Surface* dans le design system.

### Nouvelle Palette Light Mode (variables CSS)

```
:root {
  /* Background / Surface - Gris très clair dérivé de #3c3c3b (95–98% luminosité) */
  --background:           rgb(246, 246, 245);    /* ~96% - Surface principale */
  --foreground:           rgb(60, 60, 59);        /* #3c3c3b - Neutre principal (texte) */

  /* Cards - Légèrement plus clair que le fond */
  --card:                 rgb(255, 255, 255);     /* #FFFFFF - Blanc pur */
  --card-foreground:      rgb(60, 60, 59);        /* #3c3c3b */

  /* Popover */
  --popover:              rgb(255, 255, 255);     /* #FFFFFF */
  --popover-foreground:   rgb(60, 60, 59);        /* #3c3c3b */

  /* Primary - Bleu (identité & actions principales) */
  --primary:              rgb(0, 122, 255);       /* #007aff */
  --primary-foreground:   rgb(255, 255, 255);     /* #FFFFFF */
  --primary-dark:         rgb(0, 98, 204);        /* Assombri pour hover/active */
  --primary-dark-foreground: rgb(255, 255, 255);

  /* Secondary - Accents (rose par défaut, déclinaisons disponibles) */
  --secondary:            rgb(231, 29, 115);      /* #e71d73 - Rose */
  --secondary-foreground: rgb(255, 255, 255);
  /* Secondaires optionnels : Turquoise #2db8c5, Violet #4a1a60 */

  /* Muted - Déclinaisons du neutre #3c3c3b */
  --muted:                rgb(242, 242, 241);     /* Gris très clair (surface secondaire) */
  --muted-foreground:     rgb(100, 100, 99);      /* Gris moyen dérivé de #3c3c3b */

  /* Accent - Aligné primary ou secondaire selon usage */
  --accent:               rgb(0, 122, 255);       /* #007aff - Primary */
  --accent-foreground:    rgb(255, 255, 255);

  /* Destructive */
  --destructive:          rgb(220, 38, 38);       /* #DC2626 - Red-600 */
  --destructive-foreground: rgb(255, 255, 255);

  /* Borders - Gris dérivé du neutre */
  --border:               rgb(228, 228, 227);     /* #E4E4E3 */
  --input:                rgb(242, 242, 241);     /* Aligné muted */
  --ring:                 rgb(0, 122, 255);       /* Primary */

  /* Charts - Primaires + secondaires */
  --chart-1:              rgb(0, 122, 255);       /* Bleu - Primary */
  --chart-2:              rgb(231, 29, 115);      /* Rose */
  --chart-3:              rgb(45, 184, 197);      /* Turquoise #2db8c5 */
  --chart-4:              rgb(74, 26, 96);        /* Violet #4a1a60 */
  --chart-5:              rgb(60, 60, 59);        /* Neutre #3c3c3b */

  /* Sidebar */
  --sidebar:              rgb(250, 250, 249);     /* Surface légèrement distincte */
  --sidebar-foreground:   rgb(60, 60, 59);        /* #3c3c3b */
  --sidebar-primary:      rgb(0, 122, 255);       /* #007aff */
  --sidebar-primary-foreground: rgb(255, 255, 255);
  --sidebar-accent:       rgb(242, 242, 241);     /* Hover state */
  --sidebar-accent-foreground: rgb(60, 60, 59);
  --sidebar-border:       rgb(228, 228, 227);
  --sidebar-ring:         rgb(0, 122, 255);

  /* Glassmorphisme */
  --glass-bg:             rgba(255, 255, 255, 0.72);
  --glass-bg-strong:      rgba(255, 255, 255, 0.88);
  --glass-border:         rgba(255, 255, 255, 0.65);
  --glass-border-subtle:   rgba(255, 255, 255, 0.4);
  --glass-blur:           12px;
  --glass-blur-strong:    20px;

  /* Animations */
  --duration-fast:       150ms;
  --duration-normal:     250ms;
  --duration-slow:       400ms;
  --ease-out:             cubic-bezier(0.33, 1, 0.68, 1);
  --ease-in-out:          cubic-bezier(0.65, 0, 0.35, 1);
  --ease-spring:          cubic-bezier(0.34, 1.56, 0.64, 1);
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

### Glassmorphisme (Light et Dark Mode)

Surfaces type « verre » : fond semi-transparent + flou d’arrière-plan + bordure légère. Même logique en **light** et **dark** ; seules les valeurs des variables changent selon le thème. À utiliser pour cards flottantes, modals, sidebar, overlays — sans en abuser pour garder l’interface lisible.

**Principes (commun aux deux modes) :**
- **Fond** : teinte du thème (blanc en light, noir/gris foncé en dark) avec opacité modérée (ex. 70–88 %) pour laisser voir le contenu derrière.
- **Backdrop blur** : `backdrop-blur-md` à `backdrop-blur-xl` pour un effet verre net (même intensité possible en light et dark).
- **Bordure** : filet semi-transparent qui contraste avec le fond — clair en light (blanc/gris clair), très discret en dark (blanc/gris à faible opacité).
- **Ombres** : légères en light (ultra-subtiles) ; en dark, ombres plus marquées possibles si cohérent avec le reste du thème.

**Variables CSS — Light (`:root`) et Dark (`.dark`) :**

```css
/* Light mode - déjà dans le :root principal */
:root {
  --glass-bg:             rgba(255, 255, 255, 0.72);   /* Fond verre (~72% opacité) */
  --glass-bg-strong:      rgba(255, 255, 255, 0.88);   /* Verre plus opaque (modals) */
  --glass-border:         rgba(255, 255, 255, 0.65);   /* Bordure claire */
  --glass-border-subtle:  rgba(255, 255, 255, 0.4);    /* Bordure très légère */
  --glass-blur:           12px;                         /* blur par défaut */
  --glass-blur-strong:    20px;                         /* blur plus marqué */
}

/* Dark mode - à définir dans .dark (ne pas écraser le reste du dark, uniquement les tokens glass) */
.dark {
  --glass-bg:             rgba(26, 26, 26, 0.72);      /* Fond verre sombre (~72%) */
  --glass-bg-strong:      rgba(26, 26, 26, 0.88);      /* Verre plus opaque (modals) */
  --glass-border:         rgba(255, 255, 255, 0.1);    /* Bordure claire très subtile */
  --glass-border-subtle:  rgba(255, 255, 255, 0.06);   /* Bordure très légère */
  /* --glass-blur et --glass-blur-strong : identiques (12px / 20px) ou laisser hériter de :root */
}
```

Un seul composant utilise `var(--glass-bg)`, `var(--glass-border)`, etc. : il s’adapte automatiquement au thème (light ou dark) sans classe `dark:`.

**Usage (exemple composant Glass Card) :**

```css
.glass-card {
  background: var(--glass-bg);
  backdrop-filter: blur(var(--glass-blur));
  -webkit-backdrop-filter: blur(var(--glass-blur));
  border: 1px solid var(--glass-border);
  box-shadow: var(--shadow-sm);
}
```

**Où l’utiliser :**
- Cards flottantes (dashboard, stats)
- Modals / dialogs
- Sidebar (optionnel : fond glass au lieu de fond plein)
- Dropdowns / popovers
- Bandeaux ou barres fixes (header, sticky filters)

**À éviter :** trop de couches glass superposées (lisibilité et perfs), et glass sur de grandes surfaces sans contraste derrière.

### Animations

Animations discrètes et cohérentes : transitions de thème (light/dark), apparition des surfaces glass, micro-interactions (hover, focus). Toujours respecter `prefers-reduced-motion` pour l’accessibilité.

**Variables CSS (durées & easing) :**

```css
:root {
  --duration-fast:        150ms;    /* Hover, focus, petits feedbacks */
  --duration-normal:       250ms;    /* Transitions courantes (couleur, opacity) */
  --duration-slow:        400ms;    /* Theme switch, modals */
  --ease-out:              cubic-bezier(0.33, 1, 0.68, 1);
  --ease-in-out:           cubic-bezier(0.65, 0, 0.35, 1);
  --ease-spring:           cubic-bezier(0.34, 1.56, 0.64, 1);   /* Léger rebond (entrance) */
}
```

**1. Transition light / dark**

- Appliquer sur les propriétés qui changent avec le thème : `background`, `color`, `border-color`, `box-shadow`.
- Durée : `var(--duration-slow)` (ex. 400 ms).
- Easing : `var(--ease-in-out)`.
- Cible : le conteneur racine ou les éléments qui utilisent les variables (pas besoin d’animer chaque enfant si les variables sont sur `:root` / `.dark`).

```css
body, .theme-aware {
  transition: background-color var(--duration-slow) var(--ease-in-out),
              color var(--duration-slow) var(--ease-in-out),
              border-color var(--duration-slow) var(--ease-in-out);
}
```

**2. Glass / modals — entrée et sortie**

- **Entrée** : fade-in + léger scale (ex. `opacity` 0→1, `transform: scale(0.98)` → `scale(1)`) ou fade seul. Durée ~250–300 ms, `var(--ease-spring)` ou `var(--ease-out)`.
- **Sortie** : fade-out court (150–200 ms), pas de scale nécessaire.
- Backdrop (overlay) : fade-in/fade-out avec la même durée que le contenu.

```css
.glass-card[data-state="open"] {
  animation: glass-in var(--duration-normal) var(--ease-out) forwards;
}
@keyframes glass-in {
  from { opacity: 0; transform: scale(0.98); }
  to   { opacity: 1; transform: scale(1); }
}
```

**3. Micro-interactions (hover, focus)**

- Boutons / cards / liens : transition sur `background-color`, `border-color`, `box-shadow`, `transform` (ex. léger translateY ou scale).
- Durée : `var(--duration-fast)` (150 ms), easing `var(--ease-out)`.
- Éviter les mouvements amples ; privilégier des changements de couleur/ombre.

**4. Reduced motion**

- Si `prefers-reduced-motion: reduce` : désactiver ou raccourcir fortement les animations (durée ≤ 0 ou transition immédiate).
- Garder uniquement les transitions indispensables (ex. thème) en les raccourcissant (ex. 100 ms).

```css
@media (prefers-reduced-motion: reduce) {
  :root {
    --duration-fast: 0ms;
    --duration-normal: 0ms;
    --duration-slow: 100ms;  /* optionnel : garder un minimum pour le theme switch */
  }
}
```

**Récap :**
- **Thème** : ~400 ms, ease-in-out.
- **Glass / modal** : entrée ~250 ms (fade + léger scale), sortie ~150 ms (fade).
- **Hover / focus** : ~150 ms, ease-out.
- **Reduced motion** : durées à 0 (ou 100 ms pour le thème uniquement).

**5. Scroll to top (remonter en haut)**

- **Comportement** : un contrôle (bouton flottant type FAB) apparaît lorsque l’utilisateur a scrollé au-delà d’un seuil (ex. 300–400 px) ; au clic, la page remonte en haut avec un scroll fluide.
- **Affichage** : position fixe (ex. bas-droite), au-dessus du contenu. Style cohérent avec le design system (glass optionnel, ou primary/secondary) ; taille suffisante pour le touch (min ~44 px).
- **Animation** : apparition/disparition en fade + léger `translateY` (ex. 8px), durée `var(--duration-normal)`, easing `var(--ease-out)`. Si `prefers-reduced-motion: reduce`, pas d’animation ou fade seul.
- **Scroll** : `window.scrollTo({ top: 0, behavior: 'smooth' })` (ou équivalent) ; durée du smooth cohérente avec `--duration-slow` (~400 ms).
- **Accessibilité** : `aria-label` explicite (ex. « Remonter en haut »), focus visible au clavier (ring), et le bouton doit être atteignable au Tab quand il est visible.

### Accessibilité (partielle)

Périmètre **volontairement partiel** pour ce PRP : viser les gains essentiels (contraste, focus, mouvement) sans engagement sur un niveau WCAG complet. L’objectif est d’intégrer quelques bonnes pratiques dans le design system et les composants concernés par le light mode.

**In scope (à traiter) :**

1. **Contraste des couleurs**
   - Texte principal sur fond clair : ratio **≥ 4.5:1** (équivalent WCAG AA).
   - Texte secondaire (muted) : au minimum lisible ; viser **≥ 3:1** si possible.
   - Boutons primary/secondary : contraste du texte sur le fond du bouton **≥ 4.5:1**.
   - Les couleurs du PRP (foreground `#3c3c3b`, primary `#007aff`, background ~96 %) sont choisies pour atteindre ces ratios ; les vérifier sur les écrans réels (badges, liens, états disabled).

2. **Focus visible**
   - Tous les contrôles interactifs (boutons, liens, inputs, selects) doivent avoir un **indicateur de focus visible** au clavier (tab).
   - Utiliser le token `--ring` (couleur primary) avec un outline ou box-shadow (ex. `ring-2 ring-primary ring-offset-2` ou équivalent) — pas de `outline: none` sans remplacement.
   - Les composants listés dans « Files to Review » (button, input, select, etc.) doivent être vérifiés pour le focus clavier.

3. **Réduction des animations**
   - Déjà couvert dans **Animations** : respect de `prefers-reduced-motion: reduce` (durées à 0 ou très courtes).
   - Pas d’animation obligatoire pour comprendre le contenu ou accomplir une action.

**Hors scope explicite (pour ce PRP) :**

- Niveau WCAG AAA, audit complet, parcours screen reader, traduction des textes, tailles de zone de clic/touch dédiées, mode contraste élevé système. Ces sujets peuvent faire l’objet d’un PRP ou d’un scope ultérieur.

**Récap :**
- **Contraste** : texte ≥ 4.5:1, muted ≥ 3:1 si possible, boutons vérifiés.
- **Focus** : indicateur visible au clavier sur tous les interactifs, via `--ring` / ring-offset.
- **Mouvement** : réduit ou désactivé selon `prefers-reduced-motion`.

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
| `--background` | `rgb(20,20,20)` | `rgb(246,246,245)` | Background/Surface : gris très clair dérivé de #3c3c3b (~96% luminosité) |
| `--foreground` | — | `rgb(60,60,59)` (#3c3c3b) | Neutre principal pour le texte |
| `--card` | `rgb(26,26,26)` | `rgb(255,255,255)` | Un cran plus clair que le fond |
| `--muted` | `rgb(42,42,42)` | `rgb(242,242,241)` | Déclinaison claire du neutre |
| `--border` | `rgb(42,42,42)` | `rgb(228,228,227)` | Gris dérivé du neutre |
| `--primary` | (emerald) | `rgb(0,122,255)` (#007aff) | Bleu — identité & actions principales |
| `--secondary` | (indigo) | `rgb(231,29,115)` (#e71d73) | Rose — accent ; turquoise/violet disponibles |
| `--muted-fg` | `rgb(163,163,163)` | `rgb(100,100,99)` | Gris moyen dérivé de #3c3c3b |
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
4. **Ne PAS toucher** aux variables `.dark` (sauf ajout des tokens `--glass-*` dans `.dark` pour le glassmorphisme)

### Step 2 - Audit Visuel

1. Lancer le dev server et passer en light mode
2. Vérifier chaque page manager : dashboard, collaborateurs, tickets, analytics, jumpy
3. Vérifier les modals : settings, add collaborateur, send message
4. Vérifier la sidebar collapsed et expanded
5. **Accessibilité (partielle)** : parcours au clavier (Tab) — focus visible sur boutons, inputs, selects, liens ; vérifier contrastes texte (4.5:1+)
6. Noter les composants qui ne rendent pas bien

### Step 3 - Fix Composants (si nécessaire)

1. Corriger les classes `bg-white/10`, `border-white/10` dans la sidebar
2. Vérifier les glass cards en light mode
3. Ajuster les hover states si nécessaire
4. Vérifier les contrastes (minimum 4.5:1 pour le texte, muted ≥ 3:1 si possible)
5. Corriger le focus visible (ring/outline avec `--ring`) sur les interactifs qui n’en ont pas

---

## Acceptance Criteria

- [ ] Le fond de page (Background/Surface) est un gris très clair dérivé de `#3c3c3b` (~95–98 % luminosité), pas blanc pur
- [ ] Les cards sont en blanc pur et se détachent nettement du fond
- [ ] Les ombres sont ultra-subtiles et propres (pas de shadows forts du dark mode)
- [ ] Le primary bleu (`#007aff`) et le texte neutre (`#3c3c3b`) respectent le contraste sur fond clair (ratio 4.5:1+)
- [ ] La sidebar est propre avec une teinte légèrement distincte du fond
- [ ] Les textures grain sont visibles en light mode (noir subtil au lieu de blanc subtil)
- [ ] Le glassmorphisme (glass cards, modals, etc.) utilise les tokens `--glass-*` avec backdrop-blur et bordures légères en light et dark (variables `--glass-*` définies dans `:root` et dans `.dark`), sans surcharger l’interface
- [ ] Les animations sont définies via les tokens `--duration-*` et `--ease-*` : transition thème (~400 ms), entrée/sortie glass, hover/focus (~150 ms) ; `prefers-reduced-motion` est respecté
- [ ] **Accessibilité (partielle)** : contraste texte principal ≥ 4.5:1 (muted ≥ 3:1 si possible) ; focus visible au clavier sur tous les interactifs (ring/outline, token `--ring`) ; reduced motion respecté
- [ ] Les bordures sont visibles mais discrètes en gris froid
- [ ] Tous les textes respectent le ratio de contraste WCAG AA (4.5:1 minimum)
- [ ] Le dark mode est **inchangé** et fonctionne toujours parfaitement
- [ ] Le toggle light/dark fonctionne sans artifacts visuels
- [ ] (Nice to have) Scroll to top : bouton « remonter en haut » apparaît après un seuil de scroll, scroll fluide au clic, animations et accessibilité (focus, aria-label) conformes au design system

## Visual Reference

L'esthétique visée est similaire à :
- **Apple.com** (fond `#F5F5F7`, cards blanches, ombres minimales)
- **hoyolab.com**
- **x.com**
- **instagram.com**
- **Linear.app** en light mode (gris neutres, accent couleur unique, très épuré)
- **Vercel Dashboard** en light mode (gris froids, typographie forte, espaces généreux)
