# Sunwen West Road

A single English webpage introducing Sunwen West Road Pedestrian Street in Zhongshan.

## Local preview

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

## Public hosting

Live page: https://almlm-bot.github.io/faroe-cn/sunwen-west-road/

The page is served from the existing Faroe GitHub Pages site as `/sunwen-west-road/`. Anyone can open it without a GitHub login. The Faroe homepage is unchanged.

## Edit copy later

All visible wording lives in `content.js`. The page structure in `index.html` stays the same.

To add photos or video later:

- Qilou comparison: set `street.beforeSrc` and `street.afterSrc`
- Building photos: set `buildings.items[].image`
- Construction video: set `video.src` to a file under `assets/`
