/// <reference types="vite/client" />

declare module 'virtual:gallery-images' {
  export interface GalleryAssetEntry {
    filename: string;
    src: string;
    title: string;
  }

  const galleryImages: GalleryAssetEntry[];
  export default galleryImages;
}
