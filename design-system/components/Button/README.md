# Button

Pill buttons in four styles; **primary** (hot pink, glow) appears at most once per screen, for the step the screen exists for.

- `am-btn--primary` — pink fill, white 17px/800 label. White on pink is only legible at 17px+ bold, so the small size (`am-btn--sm`) switches its label to black (`on-accent`).
- `am-btn--secondary` — white fill, black label. Follow, View, the second strongest action.
- `am-btn--outline` — 1.5px `line-strong` ring. Message, Not now.
- `am-btn--ghost` — text only, `text-muted`. Skip, Cancel.
- Disabled: `disabled` attribute → `surface-3` fill, `text-subtle` label. Onboarding Next/Find matches stay disabled until a choice or text is present, then turn primary.
- Sizes: default 56px (full-width with `am-btn--block` on onboarding/paywall), `am-btn--md` 44px, `am-btn--sm` 34px.
- Prices ride inside the button in `am-btn__price` ("$19.99/mo", "99 coins").
- Labels: verb first, Title case only on the first word ("Find matches"). No Share button anywhere in the product.
