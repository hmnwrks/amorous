# ActionRail

The vertical stack of actions on the right edge of a video: model avatar with follow "+", like, comments, gift.

- Icons 32px, white with a soft drop shadow so they read on any video; count underneath in 12px/700.
- Liked state: `is-on` fills the heart in `pink`.
- Order is fixed: avatar → like → comments → gift. **No Share.**
- `am-icon-btn` (44px circle) for standalone icon actions; `--glass` over video, `--pink` for the one key action (video call).
