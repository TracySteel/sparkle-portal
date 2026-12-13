# art

Source files for images that aren't served directly.

## og-home.html → public/og-image.png

The homepage's link-preview picture (1200×630), shown when someone shares
shimmergirlsparklebutt.com. It's a plain HTML page that uses the game
previews in `public/og/` and the bunny favicon. To re-render it after
editing (from the `portal` folder):

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new \
  --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 \
  --virtual-time-budget=8000 --allow-file-access-from-files \
  --screenshot="$PWD/public/og-image.png" "file://$PWD/art/og-home.html"
```

It deliberately doesn't say how many worlds there are, so it never goes
out of date.

## Colourinjen banners

`public/colourinjen/<season>.webp` are 1600x600 screenshots of the gallery itself: start `python3 ~/colourinjen/studio.py`, then photograph `http://localhost:8377/?poster&season=winter` (and so on) with headless Chrome. Retake them when new pictures should show.
