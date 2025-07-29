export interface ProductRow {
  key: string;
  id: number;
  productName: string;
  brand: string;
  quantity: string;
  price: string;
  eta: string;
  total: string;
  hsCode: string;
  coo: string;
  weight: string;
  isProductValid?: boolean;
  similarProducts: string[];
}