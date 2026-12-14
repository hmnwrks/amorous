def I(n): return '<i class="am-ico" data-icon="%s"></i>' % n
AI = '<span class="am-ai">%sAI</span>' % I("spark")
AIL = '<span class="am-ai am-ai--lg">%sAI-generated</span>' % I("spark")
P = {}  # name -> (group, height, body, readme)

P["Button"] = ("Actions", 300, f'''
<div class="am-col" style="max-width:340px">
  <button class="am-btn am-btn--primary am-btn--block">Find matches</button>
  <button class="am-btn am-btn--primary am-btn--block">Subscribe <span class="am-btn__price">$19.99/mo</span></button>
  <div class="am-row"><button class="am-btn am-btn--secondary am-btn--md">Follow</button><button class="am-btn am-btn--outline am-btn--md">{I("chat")}Message</button><button class="am-btn am-btn--ghost am-btn--md">Skip</button></div>
  <div class="am-row"><button class="am-btn am-btn--primary am-btn--sm">{I("plus")}Follow</button><button class="am-btn am-btn--secondary am-btn--sm">View</button><button class="am-btn am-btn--outline am-btn--sm">Not now</button></div>
  <button class="am-btn am-btn--block" disabled>Next</button>
</div>''', """# Button

Pill buttons in four styles; **primary** (hot pink, glow) appears at most once per screen, for the step the screen exists for.

- `am-btn--primary` — pink fill, white 17px/800 label. White on pink is only legible at 17px+ bold, so the small size (`am-btn--sm`) switches its label to black (`on-accent`).
- `am-btn--secondary` — white fill, black label. Follow, View, the second strongest action.
- `am-btn--outline` — 1.5px `line-strong` ring. Message, Not now.
- `am-btn--ghost` — text only, `text-muted`. Skip, Cancel.
- Disabled: `disabled` attribute → `surface-3` fill, `text-subtle` label. Onboarding Next/Find matches stay disabled until a choice or text is present, then turn primary.
- Sizes: default 56px (full-width with `am-btn--block` on onboarding/paywall), `am-btn--md` 44px, `am-btn--sm` 34px.
- Prices ride inside the button in `am-btn__price` ("$19.99/mo", "99 coins").
- Labels: verb first, Title case only on the first word ("Find matches"). No Share button anywhere in the product.
""")

P["ActionRail"] = ("Actions", 330, f'''
<div class="am-row" style="gap:40px;align-items:flex-start">
 <div class="am-ph am-ph--dog" style="width:120px;height:300px;border-radius:16px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:12px">
  <div class="am-rail">
   <span class="am-avatar am-avatar--sm"><span class="am-avatar__img am-ph am-ph--dog2"></span><button class="am-avatar__follow">{I("plus")}</button></span>
   <button class="am-rail__item is-on" style="margin-top:6px">{I("heart")}925K</button>
   <button class="am-rail__item">{I("chat")}25K</button>
   <button class="am-rail__item">{I("gift")}Gift</button>
  </div>
 </div>
 <div class="am-col">
  <p class="am-label-s">Icon buttons</p>
  <div class="am-row"><button class="am-icon-btn">{I("back")}</button><button class="am-icon-btn am-icon-btn--glass">{I("search")}</button><button class="am-icon-btn am-icon-btn--glass">{I("volume-off")}</button><button class="am-icon-btn am-icon-btn--pink">{I("video")}</button></div>
 </div>
</div>''', """# ActionRail

The vertical stack of actions on the right edge of a video: model avatar with follow "+", like, comments, gift.

- Icons 32px, white with a soft drop shadow so they read on any video; count underneath in 12px/700.
- Liked state: `is-on` fills the heart in `pink`.
- Order is fixed: avatar → like → comments → gift. **No Share.**
- `am-icon-btn` (44px circle) for standalone icon actions; `--glass` over video, `--pink` for the one key action (video call).
""")

P["AIBadge"] = ("Status", 150, f'''
<div class="am-row" style="gap:20px">
 <div class="am-ph am-ph--cat" style="width:150px;height:100px;border-radius:12px;padding:8px">{AI}</div>
 <div class="am-col"><div class="am-row">{AI}{AIL}</div><div class="am-row"><span class="am-ai am-ai--solid">{I("spark")}AI</span><span class="am-ai am-ai--solid am-ai--lg">{I("spark")}AI-generated</span></div></div>
</div>''', """# AIBadge

Mandatory disclosure: **every** AI character, AI video, AI photo and AI chat carries this badge. It is never hidden, cropped or covered.

- `am-ai` — glass pill with a cyan spark, for over video and photos (top-left of cards, next to names in the feed, in chat headers).
- `am-ai--lg` with the text "AI-generated" — on full-screen media, match cards and the first message of a chat.
- `am-ai--solid` — white pill for flat surfaces (profile header, lists).
- Placement: next to the character's name wherever the name appears; top-left on any media thumbnail.
- All characters are fictional adults (18+); copy never implies a real person ("real partners", "verified" and similar are banned).
""")

P["Badge"] = ("Status", 120, f'''
<div class="am-col">
 <div class="am-row"><span class="am-badge am-badge--new">New</span><span class="am-badge am-badge--top">Top</span><span class="am-badge am-badge--hot">Hot</span><span class="am-badge am-badge--live">Live</span></div>
 <div class="am-row"><span class="am-count">3</span><span class="am-count">99+</span><span class="am-views" style="background:#333">{I("eye")}609</span><span class="am-coins">{I("coin")}99</span></div>
</div>''', """# Badge

Short uppercase labels and counters.

- `am-badge--new` lime, `--top` yellow, `--hot` orange, `--live` pink with a dot. Black text on all of them.
- `am-count` — pink pill for unread messages and notifications (tab bar, chat list, filters).
- `am-views` — glass pill with eye icon for view counts on thumbnails.
- `am-coins` — yellow coin amount for prices in coins.
""")

P["KinkTag"] = ("Tags", 260, f'''
<div class="am-row" style="gap:24px;align-items:flex-start">
 <div class="am-ph am-ph--cat2 am-shade" style="width:170px;height:230px;border-radius:16px;position:relative">
  <div style="position:absolute;left:12px;top:14px;display:flex;flex-direction:column;align-items:flex-start;gap:8px;z-index:1">
   <span class="am-tag am-tag--pink am-tag--tilt-l">#Dominant</span><span class="am-tag am-tag--lime am-tag--tilt-r">#Roleplay</span><span class="am-tag am-tag--cyan">#Teasing</span>
  </div>
 </div>
 <div class="am-col"><div class="am-row"><span class="am-tag am-tag--pink">#Dominant</span><span class="am-tag am-tag--violet">#Submissive</span><span class="am-tag am-tag--lime">#Roleplay</span></div>
 <div class="am-row"><span class="am-tag am-tag--cyan">#Teasing</span><span class="am-tag am-tag--orange">#Power games</span><span class="am-tag am-tag--yellow">#Sensual</span></div>
 <div class="am-row"><span class="am-tag am-tag--sm am-tag--violet">#Toys</span><span class="am-tag am-tag--sm am-tag--orange">#Fetish</span></div></div>
</div>''', """# KinkTag

Bright sticker-like pills that sit **on top of video** and say what the clip is about. Tapping one boosts that tag in the recommendations and opens its feed.

- Six fills: pink, violet, lime, cyan, orange, yellow — always black text (`on-accent`), 13px/800, leading `#`.
- A tag keeps the same colour everywhere (hash the tag name to one of the six), so people learn them.
- Over video: max 3 tags, stacked top-left, optional ±3° tilt (`am-tag--tilt-l/-r`) for a hand-placed feel.
- `am-tag--sm` (24px) on cards and profile.
- Tag names describe adult themes only; never anything suggesting minors (no "schoolgirl", "teen" and the like).
""")

P["FilterChip"] = ("Tags", 170, f'''
<div class="am-col">
 <div class="am-row"><button class="am-chip is-on">All</button><button class="am-chip">Sensual</button><button class="am-chip">Submissive</button><button class="am-chip">Dominant <span class="am-count">4</span></button></div>
 <div class="am-row"><button class="am-chip am-chip--suggest">Office romance</button><button class="am-chip am-chip--suggest">Beach date</button></div>
 <div class="am-row"><span class="am-chip am-chip--picked">Power games{I("close")}</span><span class="am-chip am-chip--picked">Toys{I("close")}</span></div>
</div>''', """# FilterChip

Pills for filtering and quick picks on flat surfaces (Explore, onboarding, chat suggestions).

- `am-chip` — outline; `is-on` turns it white with black text. Tap toggles.
- `am-chip--suggest` — grey fill, for "Quick start" / recent-request examples above the fantasy input. Tap pastes the text.
- `am-chip--picked` — pink with ✕, for categories already chosen in onboarding (shown under the title).
- Horizontal scroll row, 8px gap, 16px screen margin.
""")

P["Tabs"] = ("Navigation", 170, f'''
<div class="am-col" style="gap:28px">
 <div class="am-toptabs"><button class="am-toptabs__tab is-on">For You</button><button class="am-toptabs__tab">Following</button><button class="am-toptabs__tab">Live</button></div>
 <div class="am-row" style="gap:24px"><div class="am-toptabs am-toptabs--sm"><button class="am-toptabs__tab">Following</button><button class="am-toptabs__tab is-on">For You</button></div>
 <div class="am-seg"><button class="am-seg__opt is-on">Members</button><button class="am-seg__opt">Fantasies</button></div></div>
</div>''', """# Tabs

- `am-toptabs` — big bold screen tabs (title-1, 28px/800). Active white with a short pink bar; inactive `text-muted`. Used for For You / Following / Live, Chats / Calls.
- `am-toptabs--sm` — 17px version over video.
- `am-seg` — segmented control (Members / Fantasies on Explore); active segment is a white pill.
""")

P["TabBar"] = ("Navigation", 120, f'''
<div style="max-width:360px">
<nav class="am-tabbar">
 <button class="am-tabbar__item is-on">{I("home")}Feed</button>
 <button class="am-tabbar__item">{I("explore")}Explore</button>
 <button class="am-tabbar__center" aria-label="Fantasy">{I("spark")}</button>
 <button class="am-tabbar__item">{I("chat")}Chats<span class="am-count">2</span></button>
 <button class="am-tabbar__item">{I("user")}Profile</button>
</nav></div>''', """# TabBar

Floating bottom navigation: a dark rounded bar 12px above the safe area, 5 slots.

- Feed · Explore · **centre pink button** (Fantasy — set what you want to see) · Chats · Profile.
- Thin 26px icons with 10px captions; active slot in `pink`.
- Unread count on Chats with `am-count`.
- Hidden on full-screen moments (ad, paywall, onboarding).
""")

P["ProgressBar"] = ("Navigation", 110, f'''
<div class="am-col" style="max-width:340px;gap:20px">
 <div class="am-steps"><button class="am-icon-btn" style="width:36px;height:36px">{I("back")}</button><div class="am-progress" style="flex:1"><span class="am-progress__seg is-done"></span><span class="am-progress__seg is-now"></span><span class="am-progress__seg"></span></div><span class="am-steps__txt">2 / 3</span></div>
 <div class="am-progress"><span class="am-progress__seg is-done"></span><span class="am-progress__seg is-done"></span><span class="am-progress__seg is-done"></span><span class="am-progress__seg"></span><span class="am-progress__seg"></span></div>
</div>''', """# ProgressBar

Segmented onboarding progress: one segment per step, done segments pink, the current one half-filled.

- Row: back button · segments · "2 / 3".
- 4px tall, 6px gaps. Also used as the story-style progress across match cards (1/3, 1/5).
""")

P["Avatar"] = ("Media", 170, f'''
<div class="am-row" style="gap:28px;align-items:flex-end">
 <span class="am-avatar am-avatar--xl am-avatar--ring"><span class="am-avatar__img am-ph am-ph--cat"></span><span class="am-avatar__ai">{AI.replace('am-ai"','am-ai am-ai--solid"')}</span></span>
 <span class="am-avatar am-avatar--lg am-avatar--ring"><span class="am-avatar__img am-ph am-ph--dog"></span><button class="am-avatar__follow">{I("plus")}</button></span>
 <span class="am-avatar am-avatar--story"><span class="am-avatar__img am-ph am-ph--cat2"></span></span>
 <span class="am-avatar"><span class="am-avatar__img am-ph am-ph--dog2"></span><span class="am-avatar__dot"></span></span>
 <span class="am-stack"><span class="am-avatar am-avatar--sm"><span class="am-avatar__img am-ph am-ph--cat"></span></span><span class="am-avatar am-avatar--sm"><span class="am-avatar__img am-ph am-ph--dog"></span></span><span class="am-avatar am-avatar--sm"><span class="am-avatar__img am-ph am-ph--cat2"></span></span></span>
</div>''', """# Avatar

Round character portrait.

- `am-avatar--ring` — pink ring: followed character / profile header. `--story` violet ring: has new videos.
- `am-avatar__follow` — pink "+" under the avatar (feed rail); turns white with a check when followed.
- `am-avatar__dot` — online dot (`online`).
- `am-avatar__ai` — the AI badge on the profile avatar (required on profile headers).
- Sizes: sm 40 · default 56 · lg 96 · xl 120. `am-stack` overlaps avatars (match notifications).
""")

P["ModelCard"] = ("Cards", 330, f'''
<div class="am-grid2" style="max-width:340px">
 <a class="am-mcard"><span class="am-ph am-ph--cat am-shade"></span><div class="am-mcard__top"><span class="am-views">{I("eye")}609</span>{AI}</div><div class="am-mcard__bot"><div class="am-mcard__name">Luna Whiskers, 24</div><div class="am-mcard__sub">Playful · online</div><span class="am-tag am-tag--sm am-tag--pink">#Teasing</span></div></a>
 <a class="am-mcard"><span class="am-ph am-ph--dog am-shade"></span><div class="am-mcard__top"><span class="am-badge am-badge--new">New</span>{AI}</div><div class="am-mcard__bot"><div class="am-mcard__name">Max Barkley, 29</div><div class="am-mcard__sub">Dominant · 1.2K followers</div><span class="am-tag am-tag--sm am-tag--violet">#Power games</span></div></a>
</div>''', """# ModelCard

A character tile in grids (For You, Following, "You may also like", Explore). 3:4, `radius-md`.

- Top row: views or a NEW/TOP badge on the left, **AI badge on the right (required)**.
- Bottom: name + age (always 18+, e.g. "Luna Whiskers, 24"), one muted line, one small kink tag.
- Bottom gradient shade keeps white text legible on any media.
- 2-column grid, 12px gap. Tapping opens the character profile.
""")

P["MatchCard"] = ("Cards", 520, f'''
<div style="width:300px">
 <div class="am-progress" style="margin-bottom:10px"><span class="am-progress__seg is-done"></span><span class="am-progress__seg"></span><span class="am-progress__seg"></span></div>
 <div class="am-match"><span class="am-ph am-ph--cat2 am-shade"></span>
  <div style="position:absolute;top:14px;left:14px;z-index:1">{AIL}</div>
  <div class="am-match__play">{I("play")}</div>
  <div class="am-match__bot"><div class="am-title-2">Mia Purr, 26</div><p class="am-match__quote">"I read your fantasy. Let me show you how I'd play it out."</p>
  <div class="am-row" style="flex-wrap:nowrap"><button class="am-btn am-btn--outline am-btn--md" style="flex:1">Skip</button><button class="am-btn am-btn--primary am-btn--md" style="flex:1.4">Connect</button></div></div>
 </div>
</div>''', """# MatchCard

Full-height card that presents one match after onboarding ("You have 3 matches"): greeting video, name + age, one line in the character's voice, Skip / Connect.

- Segmented progress on top shows 1/3.
- `am-ai--lg` "AI-generated" in the top-left corner — required; the greeting is an AI video, never called "verification".
- Connect opens the chat with that character.
""")

P["CategoryCard"] = ("Cards", 330, f'''
<div class="am-grid2" style="max-width:340px">
 <div class="am-ccard is-on" data-toggle><span class="am-ph am-ph--cat"></span><span class="am-ccard__check">{I("check")}</span><span class="am-ccard__label">Power games</span></div>
 <div class="am-ccard" data-toggle><span class="am-ph am-ph--dog"></span><span class="am-ccard__check">{I("check")}</span><span class="am-ccard__label">Toys</span></div>
 <div class="am-ccard" data-toggle><span class="am-ph am-ph--dog2"></span><span class="am-ccard__check">{I("check")}</span><span class="am-ccard__label">Role games</span></div>
 <div class="am-ccard is-on" data-toggle><span class="am-ph am-ph--cat2"></span><span class="am-ccard__check">{I("check")}</span><span class="am-ccard__label">Fetish</span></div>
</div>''', """# CategoryCard

Big picture tile for picking interests in onboarding ("What makes you curious?") and Explore.

- Unselected: black-and-white image, neon pink label with glow, empty circle top-right.
- Selected (`is-on`, tap toggles): full colour, 3px pink ring, white circle with pink check.
- 2×2 grid or a horizontal carousel of single large cards (same component, `aspect-ratio` 4:5).
- Art: clearly adult characters or abstract art; no school uniforms or anything suggesting minors.
""")

P["ChoiceCard"] = ("Cards", 300, f'''
<div class="am-col" style="max-width:340px">
 <button class="am-choice is-on" data-toggle><span class="am-choice__body"><span class="am-choice__title">Yes, I have one</span><span class="am-choice__sub" style="display:block">Describe it and we'll find matches</span></span><span class="am-choice__check">{I("check")}</span></button>
 <button class="am-choice" data-toggle><span class="am-choice__body"><span class="am-choice__title">No, I want to explore</span><span class="am-choice__sub" style="display:block">Answer 3 quick questions</span></span><span class="am-choice__check">{I("check")}</span></button>
 <button class="am-choice" data-toggle><span class="am-choice__body"><span class="am-choice__title">Slow tease</span><span class="am-choice__sub" style="display:block">Build-up, eye contact, whispers</span></span><span class="am-choice__check">{I("check")}</span></button>
</div>''', """# ChoiceCard

Outline card with a title, a subtitle and a check circle. Single choice (Do you have a specific fantasy?) or multi-choice (What would you like to do?).

- Unselected: 1.5px `line-strong` outline.
- Selected (`is-on`): hot gradient pink → orange, black text, black check circle.
- The screen's Next button stays disabled until at least one card is selected.
""")

P["TextField"] = ("Inputs", 260, f'''
<div class="am-col" style="max-width:340px;gap:16px">
 <label class="am-field"><span class="am-field__label">Your nickname</span><input class="am-input" placeholder="e.g. NightOwl" value="NightOwl"></label>
 <label class="am-field"><input class="am-input is-error" placeholder="Email" value="nightowl@"><span class="am-field__help is-error">Enter a valid email</span></label>
 <label class="am-check"><input type="checkbox" checked> I confirm I am 18 or older</label>
</div>''', """# TextField

Single-line input on `surface-2`, 56px, `radius-md`, 17px text.

- Focus: pink ring + soft pink halo. Error: `danger` ring + help text in `danger`.
- Label above in 13px/700 `text-muted`; helper text below in 12px.
- `am-check` — 24px rounded checkbox, pink when checked; used for the 18+ confirmation on the welcome step.
""")

P["FantasyInput"] = ("Inputs", 270, f'''
<div style="max-width:350px">
 <div class="am-row" style="margin-bottom:12px"><button class="am-chip am-chip--suggest">Massage after work</button><button class="am-chip am-chip--suggest">Strict boss</button></div>
 <div class="am-fantasy" data-fantasy><textarea maxlength="500" placeholder="Write your deepest fantasy…"></textarea>
  <div class="am-fantasy__bar"><span class="am-fantasy__count">0/500</span><button class="am-icon-btn">{I("mic")}</button><button class="am-icon-btn am-fantasy__send">{I("send")}</button></div></div>
</div>''', """# FantasyInput

The big free-text field where the user writes a fantasy (onboarding and the home "Your fantasy" screen).

- Multi-line, grows with text, 500 characters max with a live "0/500" counter.
- Mic button for dictation, send button grey until there is text, then pink.
- Suggestion chips (`am-chip--suggest`) above it paste an example.
- Type in the preview — the counter and the send button are live.
""")

P["Slider"] = ("Inputs", 230, f'''
<div class="am-slider" data-slider style="max-width:340px">
 <div class="am-slider__level">Spicy</div>
 <input type="range" min="0" max="3" step="1" value="2">
 <div class="am-slider__ends"><span>Light</span><span>Hard</span></div>
 <div class="am-bubble am-bubble--in" style="max-width:100%;margin-top:6px" data-slider-quote>"I'll take the lead — and you'll love every minute."</div>
</div>''', """# Slider

Intensity picker (How far would you go?): 4 stops Light → Hard on a lime → yellow → orange → pink track, white thumb.

- The current level name sits above in 22px/800; a sample line in the character's voice sits below in a chat bubble and changes with the level.
- Drag in the preview — level and line are live.
""")

P["BottomSheet"] = ("Overlays", 420, f'''
<div class="am-phone" style="height:400px"><span class="am-ph am-ph--dog" style="position:absolute;inset:0"></span><div class="am-scrim"></div>
 <div class="am-sheet"><div class="am-sheet__grab"></div><button class="am-icon-btn am-sheet__close">{I("close")}</button>
  <div class="am-sheet__icon">{I("bell")}</div>
  <h3 class="am-sheet__title">Get notified!</h3><p class="am-sheet__text">We'll tell you the moment your matches are ready and when characters you follow post.</p>
  <button class="am-btn am-btn--primary am-btn--block">Turn on</button><button class="am-btn am-btn--ghost am-btn--block" style="margin-top:4px">Not now</button></div>
</div>''', """# BottomSheet

Sheet that slides up over a `scrim`. Grab handle, optional close, centred title (24px/800) and text, then actions.

- `surface-2`, top corners `radius-xl`, `shadow-sheet`.
- One primary button, one ghost escape. Swipe down or tap the scrim to close (except paywall, see Paywall).
- Used for: notifications opt-in, Send gift, Request a video, chat & comments panel.
""")

P["Paywall"] = ("Overlays", 640, f'''
<div class="am-phone" style="height:620px"><span class="am-ph am-ph--cat" style="position:absolute;inset:0;filter:blur(8px)"></span><div class="am-scrim"></div>
 <div class="am-sheet"><div class="am-sheet__grab"></div>
  <h3 class="am-sheet__title">Go Premium to continue</h3><p class="am-sheet__text" style="margin-bottom:16px">You've watched your free videos for today.</p>
  <ul class="am-perks"><li>{I("check")}Unlimited feed, no ads</li><li>{I("check")}Unlimited chats with AI characters</li><li>{I("check")}Unlock all photos & videos</li></ul>
  <div class="am-plans"><button class="am-plan">{''}<div class="am-plan__name">Weekly</div><div class="am-plan__price">$6.99</div><div class="am-plan__per">per week</div></button><button class="am-plan is-on"><span class="am-badge am-badge--top">Best</span><div class="am-plan__name">Monthly</div><div class="am-plan__price">$19.99</div><div class="am-plan__per">per month</div></button></div>
  <button class="am-btn am-btn--primary am-btn--block">Subscribe</button>
  <button class="am-btn am-btn--outline am-btn--block am-btn--md" style="margin-top:10px">{I("play")}Watch an ad to keep scrolling</button>
  <p class="am-fine">All characters and media are AI-generated. Cancel anytime.</p></div>
</div>''', """# Paywall

Appears after N swipes in the feed (or at a chat limit). Two ways forward: subscribe, or watch an unskippable ad to keep scrolling for free.

- Title + one-line reason, 3 benefits with lime checks, 2 plan cards (selected = pink ring + tint, "Best" badge), primary Subscribe, outline "Watch an ad…".
- No close/✕ in the feed variant: the only exits are Subscribe or the ad. The chat variant may be closed.
- Footer fine print states that content is AI-generated. Benefit copy never mentions "real" people.
""")

P["AdInterstitial"] = ("Overlays", 640, f'''
<div class="am-phone" style="height:620px"><div class="am-ad">
 <div class="am-ad__media am-ph am-ph--dog2"><div class="am-ad__top"><span class="am-ad__label">AD</span>
  <div class="am-ad__timer"><svg width="48" height="48"><circle cx="24" cy="24" r="21" fill="rgba(0,0,0,.55)" stroke="rgba(255,255,255,.2)" stroke-width="3"/><circle cx="24" cy="24" r="21" fill="none" stroke="#ffe14d" stroke-width="3" stroke-linecap="round" stroke-dasharray="132" stroke-dashoffset="79" data-ring/></svg><b data-sec>9</b></div></div></div>
 <div class="am-ad__bar"><i data-bar></i></div>
 <div class="am-ad__foot"><button class="am-btn am-btn--block" disabled data-continue>Continue in 9s</button><p class="am-ad__note">Watch to the end to unlock 10 more videos</p></div>
</div></div>''', """# AdInterstitial

Full-screen, **unskippable** ad: the free alternative to the paywall.

- Yellow "AD" label top-left, countdown ring top-right (yellow progress), thin progress bar under the media.
- No skip and no close while it runs. The bottom button stays disabled ("Continue in 9s") and turns primary "Continue" at 0.
- Tab bar hidden. The note under the button says what the user gets ("10 more videos").
- The preview counts down live.
""")

P["Toast"] = ("Overlays", 190, f'''
<div class="am-col" style="gap:16px">
 <div class="am-toast"><span class="am-stack"><span class="am-avatar am-avatar--sm"><span class="am-avatar__img am-ph am-ph--cat"></span></span><span class="am-avatar am-avatar--sm"><span class="am-avatar__img am-ph am-ph--dog"></span></span><span class="am-avatar am-avatar--sm"><span class="am-avatar__img am-ph am-ph--cat2"></span></span></span>
  <div class="am-toast__body"><div class="am-toast__title">Matches found!</div><div class="am-toast__text">3 AI matches are ready for you</div></div>
  <button class="am-btn am-btn--secondary am-btn--sm">View</button><button class="am-icon-btn" style="width:32px;height:32px;background:none">{I("close")}</button></div>
 <div class="am-toast am-toast--mini">{I("heart")}Added to favorites</div>
</div>''', """# Toast

In-app notification that drops in from the top over any screen.

- Rich: avatars stack · title + one line · View button · ✕. Auto-hides after 5 s; swipe up to dismiss.
- Mini: a single pill for confirmations (liked, followed, sent), 2 s.
""")

P["Chat"] = ("Chat", 560, f'''
<div style="max-width:360px">
 <div class="am-chathead"><button class="am-icon-btn" style="background:none">{I("back")}</button><span class="am-avatar am-avatar--sm"><span class="am-avatar__img am-ph am-ph--cat"></span><span class="am-avatar__dot"></span></span>
  <div class="am-chathead__who"><div class="am-chathead__name">Luna Whiskers <span class="am-ai">{I("spark")}AI</span></div><div class="am-chathead__status">Online</div></div>
  <button class="am-btn am-btn--primary am-btn--sm">{I("video")}<span class="am-coins" style="color:inherit">80/min</span></button></div>
 <div class="am-strip" style="margin:8px 0 14px"><div class="am-locked"><span class="am-ph am-ph--cat"></span><div class="am-locked__veil"><span class="am-locked__lock">{I("lock")}</span></div></div><div class="am-locked"><span class="am-ph am-ph--dog"></span><div class="am-locked__veil"><span class="am-locked__lock">{I("lock")}</span></div></div><div class="am-locked"><span class="am-ph am-ph--cat2"></span><div class="am-locked__veil"><span class="am-locked__lock">{I("lock")}</span></div></div><div class="am-locked"><span class="am-ph am-ph--dog2"></span><div class="am-locked__veil"><span class="am-locked__lock">{I("lock")}</span></div></div></div>
 <div class="am-msgs">
  <div class="am-bubble am-bubble--in">Hey you 😉 I saw your fantasy. Want me to make a video just for you?</div><div class="am-bubble__time">2:38 PM</div>
  <div class="am-bubble am-bubble--out">Yes! Something slow and teasing</div><div class="am-bubble__time am-bubble__time--out">2:39 PM</div>
  <div class="am-bubble am-bubble--media"><div class="am-locked" style="aspect-ratio:4/3;border-radius:20px"><span class="am-ph am-ph--cat"></span><div class="am-locked__veil"><span class="am-locked__lock">{I("lock")}</span><span class="am-locked__cta">Tap to open · 99 coins</span></div><span class="am-ai">{I("spark")}AI</span></div></div>
 </div>
 <div class="am-offer" style="margin:12px 0">{I("video")}<div class="am-offer__txt"><b>Exclusive!</b>Get a personal video made for your fantasy</div><button class="am-btn am-btn--secondary am-btn--sm">Request</button></div>
 <div class="am-compose"><button class="am-icon-btn">{I("image")}</button><button class="am-icon-btn">{I("gift")}</button><div class="am-compose__field">Message…</div><button class="am-icon-btn am-icon-btn--pink">{I("send")}</button></div>
</div>''', """# Chat

The conversation with an AI character.

- Header: back · avatar with online dot · name + **AI badge** · paid video-call button with price in coins.
- Strip of locked photos under the header (blurred + lock); tap → paywall or coin purchase.
- Bubbles: incoming `surface-2`, outgoing `pink` with black text, 20px radius with a 6px "tail" corner, time under each group.
- Media from the character arrives blurred with "Tap to open · 99 coins" and an AI badge.
- Offer strip: "Exclusive! Get a personal video…" → Request a video sheet (Standard free / Premium 99 coins).
- Composer: photo, gift, auto-growing field (multi-line with keyboard), send. Messages stick to the bottom.
""")

P["ChatListItem"] = ("Chat", 230, f'''
<div style="max-width:360px">
 <div class="am-chatrow is-unread"><span class="am-avatar"><span class="am-avatar__img am-ph am-ph--cat"></span><span class="am-avatar__dot"></span></span><div class="am-chatrow__body"><div class="am-chatrow__name">Luna Whiskers <span class="am-ai am-ai--solid">{I("spark")}AI</span></div><div class="am-chatrow__prev">Sent you a photo 📷</div></div><div class="am-chatrow__meta">2:38 PM<span class="am-count">2</span></div></div>
 <div class="am-chatrow"><span class="am-avatar"><span class="am-avatar__img am-ph am-ph--dog"></span></span><div class="am-chatrow__body"><div class="am-chatrow__name">Max Barkley <span class="am-ai am-ai--solid">{I("spark")}AI</span></div><div class="am-chatrow__prev">Are you new here? I've got an idea for you…</div></div><div class="am-chatrow__meta">Yesterday</div></div>
</div>''', """# ChatListItem

Row in the Chats list: avatar (online dot), bold name + AI badge, one-line preview, time, pink unread count. Unread rows show the preview in white.
""")

P["LockedMedia"] = ("Media", 230, f'''
<div class="am-row" style="align-items:flex-start;gap:16px">
 <div class="am-locked" style="width:120px"><span class="am-ph am-ph--cat"></span><div class="am-locked__veil"><span class="am-locked__lock">{I("lock")}</span><span class="am-locked__cta">Subscribe to open</span></div><span class="am-ai">{I("spark")}AI</span></div>
 <div class="am-locked" style="width:120px"><span class="am-ph am-ph--dog2"></span><div class="am-locked__veil"><span class="am-locked__lock">{I("lock")}</span><span class="am-locked__cta"><span class="am-coins">{I("coin")}99</span></span></div><span class="am-ai">{I("spark")}AI</span></div>
 <div class="am-mcard" style="width:120px"><span class="am-ph am-ph--cat2 am-shade"></span><div class="am-mcard__top"><span class="am-views">{I("eye")}609</span></div></div>
</div>''', """# LockedMedia

Paid content preview: the media blurred (14px) under a light veil, a glass lock in the centre and the price or reason below ("Subscribe to open", "99 coins").

- Always carries the AI badge top-left.
- Used in profile grids (3 columns), the chat photo strip, and in chat bubbles.
- Unlocked tiles are plain media with the views pill.
""")

P["FeedOverlay"] = ("Screens", 660, f'''
<div class="am-phone"><div class="am-feed"><span class="am-ph am-ph--cat am-shade"></span>
 <div class="am-feed__top"><div class="am-toptabs am-toptabs--sm"><button class="am-toptabs__tab is-on">For You</button><button class="am-toptabs__tab">Following</button><button class="am-toptabs__tab">Live</button></div><button class="am-icon-btn am-icon-btn--glass" style="width:40px;height:40px">{I("search")}</button></div>
 <div class="am-feed__tags"><span class="am-tag am-tag--pink am-tag--tilt-l">#Dominant</span><span class="am-tag am-tag--lime am-tag--tilt-r">#Roleplay</span><span class="am-tag am-tag--cyan">#Teasing</span></div>
 <div class="am-feed__rail"><div class="am-rail"><span class="am-avatar am-avatar--sm"><span class="am-avatar__img am-ph am-ph--cat"></span><button class="am-avatar__follow">{I("plus")}</button></span><button class="am-rail__item is-on" style="margin-top:6px">{I("heart")}925K</button><button class="am-rail__item">{I("chat")}25K</button><button class="am-rail__item">{I("gift")}Gift</button></div></div>
 <div class="am-feed__info"><div class="am-feed__name">Luna Whiskers <span class="am-ai">{I("spark")}AI</span></div><div class="am-row" style="gap:8px"><button class="am-btn am-btn--secondary am-btn--sm">Follow</button><button class="am-btn am-btn--primary am-btn--sm">{I("chat")}Chat</button></div></div>
 <nav class="am-feed__nav am-tabbar"><button class="am-tabbar__item is-on">{I("home")}Feed</button><button class="am-tabbar__item">{I("explore")}Explore</button><button class="am-tabbar__center">{I("spark")}</button><button class="am-tabbar__item">{I("chat")}Chats<span class="am-count">2</span></button><button class="am-tabbar__item">{I("user")}Profile</button></nav>
</div></div>''', """# FeedOverlay

How the pieces sit on a full-screen video in the feed. Reference composition, not a separate component.

- Top: small top tabs (For You / Following / Live) + glass search.
- Top-left: up to 3 kink tags.
- Right: action rail (avatar + follow, like, comments, gift). No Share.
- Bottom-left: character name + **AI badge**, Follow (white) and Chat (pink).
- Floating tab bar at the bottom. Swipe left/right = next video, swipe up = chat & comments sheet.
""")

P["Icon"] = ("Foundations", 260, '<div class="am-row" data-icon-grid style="gap:6px"></div>', """# Icon

Thin line icons, 24px grid, 1.75px stroke, round caps and joins, `currentColor`. 32px on the video rail, 26px in the tab bar, 22px in buttons. Filled only for an active state (liked heart).

Use `Amorous.icon(name, size)` for an SVG string, or `<i class="am-ico" data-icon="name"></i>` + `Amorous.hydrate()`. The same SVGs are in the Icons asset group.
""")
