# Brand sources

- `logo-concepts/t-*.svg` are the current direction: crafted hammer and screwdriver, with the measured wordmark.
- `logo-concepts/c*.svg` are round-1 explorations, parked.
- `build.py` and `build2.py` regenerate the SVGs. They need Zodiak and General Sans TTFs from Fontshare (ITF Free Font License; credit ITF) and the `fonttools` and `uharfbuzz` packages:

  python3 build2.py <font-dir> <out-dir>

  Font files are not committed. Text in the SVGs is already converted to outlines.
