import { CommandHandler } from "../CommandHandler";
import { RestockProductCommand } from "../commands/RestockProductCommand";
import { ProductRepository } from "../../../domain/repository/ProductRepository";

export class RestockProductHandler implements CommandHandler<RestockProductCommand> {
  constructor(private readonly productRepo: ProductRepository) {}

  handle(command: RestockProductCommand): void {
    const product = this.productRepo.findById(command.productId);
    if (!product) throw new Error("Product not found");

    const expectedVersion = product.getVersion();

    product.restock(command.quantity);

    this.productRepo.save(product, expectedVersion);
  }
}
