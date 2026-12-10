# Clino photo credits

The site now separates photos supplied by Clino from generated illustrative images:

- **Clino photos:** optimized WebP copies of the supplied WhatsApp images in `assets/real-work/`. The original JPEG files in `image/` remain untouched; the source-to-copy mapping is in `assets/real-work/README.md`.
- **Illustrations:** 38 new WebP images in `assets/illustrative/`, generated from the natural, candid style of the supplied photos. They show new home-cleaning scenes and yacht-care scenes; they are not photos of completed Clino jobs. Their mapping and intended uses are in `assets/illustrative/README.md`.
- **Yacht service cards:** use individual marine illustrations because no yacht photos were included among the supplied photos.

Every photo shown in a page, the eight-frame home carousel, and the six-scene promotional film has its own image file. The checked inventory contains 72 unique visible sources with no repeated image file or content. See `PHOTO_INVENTORY.csv` for the per-slot list.

The former Pexels files remain as unused legacy assets. Public page image elements and active image scripts no longer reference them. Social sharing metadata may reuse a default preview image; those metadata images do not appear as page content.
