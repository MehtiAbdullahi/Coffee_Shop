export interface MoreInfoItem {
  title: string;
  text: string;
}

export interface MoreInfoSection {
  title: string;
  item: MoreInfoItem[];
}

export interface ProductsType {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  images: string[];
  price: string;
  rate: number;
  SKU: string;
  more_information: MoreInfoSection;
  created_at: string;
  stock: number;
  is_available: boolean;
  updated_at: string;
}
