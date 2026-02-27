export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: 'Burgers' | 'Pasta' | 'Snacks' | 'Drinks';
  alt: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  alt: string;
}
