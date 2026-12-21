# Brand sources

- `logo-concepts/k-*.svg` are the current direction (round 3): a geometric hammer, screwdriver and drill emblem in flat two-tone brushed gold, with the measured wordmark.
- `logo-concepts/c*.svg` are round-1 explorations, parked.
- `build.py` and `build3.py` regenerate the SVGs. They need Zodiak and General Sans TTFs from Fontshare (ITF Free Font License; credit ITF) and the `fonttools` and `uharfbuzz` packages:

  python3 build3.py <font-dir> <out-dir>

  Font files are not committed. Text in the SVGs is already converted to outlines.
