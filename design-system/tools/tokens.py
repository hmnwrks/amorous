import json
COLORS = [
 ("bg", "#000000", "App background behind every screen and the video feed."),
 ("surface-1", "#0e0e10", "Cards and list rows on bg."),
 ("surface-2", "#18181b", "Inputs, bottom sheets, the floating tab bar, incoming chat bubbles."),
 ("surface-3", "#232327", "Pressed/raised state on surface-2; skeletons."),
 ("line", "#2e2e34", "Hairlines and outline-card borders on bg and surfaces."),
 ("line-strong", "#55555e", "Control borders (outline button, unselected choice card) — 3:1 on bg."),
 ("text", "#ffffff", "Primary text and icons on bg, surfaces, glass and video."),
 ("text-muted", "#a1a1aa", "Secondary text, inactive tabs, timestamps. 8.2:1 on bg, 6.9:1 on surface-2."),
 ("text-subtle", "#8a8a93", "Placeholders and hints. 6.1:1 on bg, 5.2:1 on surface-2."),
 ("pink", "#ff1f7a", "THE brand accent (hot pink). Primary buttons, active tab, like, unread counts, progress. As text on bg: 5.7:1."),
 ("pink-pressed", "#e8106e", "Pressed/hover of pink fills."),
 ("pink-soft", "#ff1f7a29", "Pink tint behind selected chips and focus halos."),
 ("on-pink", "#ffffff", "Label on a pink fill — ONLY at 17px+ bold (3.7:1, large text). Smaller text on pink uses on-accent."),
 ("on-accent", "#000000", "Text on every bright accent fill (pink chips, violet, lime, cyan, orange, yellow)."),
 ("violet", "#9d6bff", "Kink-tag accent; second stop of the hot gradient. Black text on it 6.0:1."),
 ("lime", "#c6ff3d", "Kink-tag accent; NEW badge; success."),
 ("cyan", "#2ee6ff", "Kink-tag accent; the spark inside the AI badge."),
 ("orange", "#ff7a1a", "Kink-tag accent; HOT/intensity; gradient end on selected choice cards."),
 ("yellow", "#ffe14d", "Kink-tag accent; TOP badge; coins."),
 ("online", "#3dff8b", "Online dot on avatars."),
 ("danger", "#ff453a", "Errors and destructive actions. 6.2:1 on bg."),
 ("glass", "#0000008c", "Translucent pills over video (views, AI badge, rail backgrounds). Always with backdrop blur."),
 ("glass-line", "#ffffff40", "1px border on glass pills."),
 ("scrim", "#000000b3", "Dim behind bottom sheets, paywall and ads."),
]
def tokens():
    return {
     "name": "Amorous", "version": 1,
     "color": {"themes": [{"id": "dark", "name": "Dark"}],
               "tokens": [{"name": n, "value": {"dark": v}, "usage": u} for n, v, u in COLORS]},
     "type": {
        "fonts": [],
        "families": {"sans": "\"Plus Jakarta Sans\", system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"},
        "groups": [
          {"name": "Display", "family": "sans", "styles": [
            {"name": "display-xl", "fontSize": "44px", "lineHeight": "46px", "fontWeight": 800, "letterSpacing": "-0.02em", "sample": "Set your fantasy", "usage": "Onboarding promises, welcome screen. One per screen."},
            {"name": "display", "fontSize": "34px", "lineHeight": "38px", "fontWeight": 800, "letterSpacing": "-0.02em", "sample": "What makes you curious?", "usage": "Onboarding question titles, paywall title."},
            {"name": "title-1", "fontSize": "28px", "lineHeight": "32px", "fontWeight": 800, "letterSpacing": "-0.01em", "sample": "For You", "usage": "Screen titles and top tabs (inactive tab in text-muted)."},
            {"name": "title-2", "fontSize": "22px", "lineHeight": "28px", "fontWeight": 700, "sample": "You may also like", "usage": "Section headers, sheet titles, model name on profile."}]},
          {"name": "Text", "family": "sans", "styles": [
            {"name": "body-lg", "fontSize": "17px", "lineHeight": "24px", "fontWeight": 500, "sample": "Write your fantasy and we'll find matches.", "usage": "Lead text under titles, chat messages."},
            {"name": "body", "fontSize": "15px", "lineHeight": "22px", "fontWeight": 500, "sample": "Last seen 5 minutes ago", "usage": "Default UI text, card subtitles, list previews."},
            {"name": "body-strong", "fontSize": "15px", "lineHeight": "22px", "fontWeight": 700, "sample": "Luna Whiskers, 24", "usage": "Names in lists and cards."}]},
          {"name": "Labels", "family": "sans", "styles": [
            {"name": "button", "fontSize": "17px", "lineHeight": "20px", "fontWeight": 800, "sample": "Find matches", "usage": "Large buttons. 17px+ bold is what lets white sit on pink."},
            {"name": "label", "fontSize": "13px", "lineHeight": "16px", "fontWeight": 700, "sample": "Following", "usage": "Small buttons, chips, tab-bar captions."},
            {"name": "tag", "fontSize": "13px", "lineHeight": "16px", "fontWeight": 800, "sample": "#Dominant", "usage": "Kink tags over video — black on a bright fill."},
            {"name": "caption", "fontSize": "12px", "lineHeight": "16px", "fontWeight": 500, "sample": "2:38 PM", "usage": "Timestamps, counters, helper text."},
            {"name": "micro", "fontSize": "11px", "lineHeight": "14px", "fontWeight": 800, "letterSpacing": "0.06em", "sample": "AI · NEW · TOP", "usage": "Badges, uppercase only."}]}]},
     "spacing": {"tokens": [
        {"name": "space-1", "value": "4px", "usage": "Icon-to-count gap, badge padding."},
        {"name": "space-2", "value": "8px", "usage": "Chip gap, inner gaps."},
        {"name": "space-3", "value": "12px", "usage": "Card inner padding (small), list row gap."},
        {"name": "space-4", "value": "16px", "usage": "Screen side margin, default card padding."},
        {"name": "space-5", "value": "20px", "usage": "Sheet padding."},
        {"name": "space-6", "value": "24px", "usage": "Gap between sections."},
        {"name": "space-8", "value": "32px", "usage": "Title-to-content gap on onboarding."},
        {"name": "space-12", "value": "48px", "usage": "Top/bottom breathing room on hero screens."}]},
     "radius": {"tokens": [
        {"name": "radius-xs", "value": "6px", "usage": "Micro badges."},
        {"name": "radius-sm", "value": "10px", "usage": "Thumbnails, locked media tiles."},
        {"name": "radius-md", "value": "16px", "usage": "Cards, inputs, chat bubbles."},
        {"name": "radius-lg", "value": "24px", "usage": "Large cards, category cards."},
        {"name": "radius-xl", "value": "32px", "usage": "Bottom sheet top corners, floating tab bar."},
        {"name": "radius-pill", "value": "999px", "usage": "Buttons, chips, tags, badges — the brand shape."}]},
     "shadow": {"tokens": [
        {"name": "shadow-card", "value": "0 8px 24px rgba(0,0,0,0.55)", "usage": "Floating cards and the tab bar."},
        {"name": "shadow-sheet", "value": "0 -12px 40px rgba(0,0,0,0.6)", "usage": "Bottom sheets and paywall."},
        {"name": "shadow-glow", "value": "0 8px 28px rgba(255,31,122,0.45)", "usage": "Primary pink button and the centre tab-bar button only."}]},
     "size": {"tokens": [
        {"name": "size-tap", "value": "44px", "usage": "Minimum tap target."},
        {"name": "size-button-lg", "value": "56px", "usage": "Primary full-width buttons."},
        {"name": "size-button-md", "value": "44px", "usage": "Inline buttons (Follow, Message)."},
        {"name": "size-tabbar", "value": "68px", "usage": "Floating bottom tab bar height."},
        {"name": "size-icon", "value": "24px", "usage": "Default icon size; 28–32px on the video action rail."}]},
    }
def fallback_css():
    t = tokens(); out = []
    for c in t["color"]["tokens"]: out.append("--%s:%s;" % (c["name"], c["value"]["dark"]))
    for fam in ("spacing", "radius", "shadow", "size"):
        for x in t[fam]["tokens"]: out.append("--%s:%s;" % (x["name"], x["value"]))
    out.append("--font-sans:%s;" % t["type"]["families"]["sans"])
    return ":where(html){" + "".join(out) + "}\n"
