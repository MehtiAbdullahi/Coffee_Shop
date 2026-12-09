import { MoreInformation } from "./acordion";

export interface ProductsType {
  id?: number;
  title?: string;
  description?: string;
  thumbnail?: string;
  images?: string[];
  price?: string;
  rate?: number;
  category?: string;
  sub_category?: string[];
  brand?: string;
  SKU?: string;
  more_information?: MoreInformation[];
  created_at?: string;
  stock?: number;
  is_available?: boolean;
  updated_at?: string;
}
