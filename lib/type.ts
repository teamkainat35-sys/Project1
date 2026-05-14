export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  imagePublicId?: string | null;
}

export interface Product {
  id: string;
  name: string;
  description?: string | null;
  price: number;
  imagePublicId: string;
  stock: number;
  categoryId: string;
  category: Category;
}