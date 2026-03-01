import { ProductRepository } from "../../domain/repository/ProductRepository";
import { Product } from "../../domain/product/Product";
import { VersionConflictError } from "../../domain/repository/VersionConflictError";

export class InMemoryProductRepository implements ProductRepository {
  private readonly store: Map<string, Product> = new Map();

  public findById(id: string): Product | null {
    const product = this.store.get(id);
    if (!product) return null;

    // Return snapshot clone
    return this.clone(product);
  }

  public save(product: Product, expectedVersion: number): void {
    const current = this.store.get(product.getId());

    if (current && current.getVersion() !== expectedVersion) {
      throw new VersionConflictError();
    }

    this.store.set(product.getId(), this.clone(product));
  }

  private clone(product: Product): Product {
    return Product.rehydrate(
      product.getId(),
      product.getName(),
      product.getAvailable(),
      product.getReserved(),
      product.getVersion(),
    );
  }
}
