# Product photos

To add a real photo for a sneaker:

1. Put a high-resolution, licensed photo here named `<product-id>-1.jpg` (primary)
   and optionally `<product-id>-2.jpg` (same model + colourway, different angle).
   Use square (1:1) crops with a clean background.
2. Open the file and confirm it shows that exact model.
3. In `src/data/imageMap.js`, set `verified: true` for that entry.

Until `verified: true`, the site shows a labelled placeholder and the hover image is disabled.
Product ids: aj1-retro-high-001, dunk-low-panda-002, nb-550-003, forum-low-004,
aj4-retro-005, af1-low-006, yeezy-350-007, converse-hi-008.
