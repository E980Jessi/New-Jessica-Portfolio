import galleryAssets from 'virtual:gallery-images';

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  src?: string;
  filename?: string;
  isPlaceholder?: boolean;
}

export const GALLERY_UPLOAD_PATH = 'public/assets/gallery/';

/**
 * Optional metadata overrides keyed by filename (e.g. "01-poster.png").
 * Uploaded files in public/assets/gallery/ are picked up automatically,
 * and you can optionally customize their display title or category here.
 */
const GALLERY_METADATA_OVERRIDES: Record<string, { title?: string; category?: string }> = {};

const PLACEHOLDER_SLOTS: GalleryItem[] = [
  {
    id: 'placeholder-1',
    title: 'Brand Identity & Visual Systems',
    category: 'Branding',
    isPlaceholder: true,
  },
  {
    id: 'placeholder-2',
    title: 'Social Media & Launch Campaigns',
    category: 'Marketing Design',
    isPlaceholder: true,
  },
  {
    id: 'placeholder-3',
    title: 'Editorial Posters & Print Layouts',
    category: 'Print & Editorial',
    isPlaceholder: true,
  },
  {
    id: 'placeholder-4',
    title: 'Event Visuals & Promotional Assets',
    category: 'Graphic Design',
    isPlaceholder: true,
  },
  {
    id: 'placeholder-5',
    title: 'Typography & Illustration Studies',
    category: 'Visual Craft',
    isPlaceholder: true,
  },
];

export const UPLOADED_GALLERY_ITEMS: GalleryItem[] = galleryAssets.map((asset, index) => {
  const override = GALLERY_METADATA_OVERRIDES[asset.filename];
  return {
    id: `gallery-${index}-${asset.filename}`,
    title: override?.title ?? asset.title,
    category: override?.category ?? 'Graphic & Marketing Design',
    src: asset.src,
    filename: asset.filename,
    isPlaceholder: false,
  };
});

export const GALLERY_ITEMS: GalleryItem[] =
  UPLOADED_GALLERY_ITEMS.length > 0 ? UPLOADED_GALLERY_ITEMS : PLACEHOLDER_SLOTS;

export const HAS_UPLOADED_GALLERY_IMAGES = UPLOADED_GALLERY_ITEMS.length > 0;
