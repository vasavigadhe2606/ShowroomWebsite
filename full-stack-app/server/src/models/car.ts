export interface Car {
  id?: number;
  name: string;
  brand: string;
  model: string;
  price: number;
  image_url: string;
  rating: number;
  status: 'available' | 'sold';
}