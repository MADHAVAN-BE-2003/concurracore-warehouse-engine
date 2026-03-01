import { Product } from "../product/Product";

export interface ProductRepository {
  findById(id: string): Product | null;
  save(product: Product, expectedVersion: number): void;
}
