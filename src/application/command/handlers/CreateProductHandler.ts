import { CommandHandler } from "../CommandHandler";
import { CreateProductCommand } from "../commands/CreateProductCommand";
import { ProductRepository } from "../../../domain/repository/ProductRepository";
import { Product } from "../../../domain/product/Product";

export class CreateProductHandler implements CommandHandler<CreateProductCommand> {
  constructor(private readonly productRepo: ProductRepository) {}

  handle(command: CreateProductCommand): void {
    const product = new Product(
      command.productId,
      command.name,
      command.initialStock,
    );

    this.productRepo.save(product, 0);
  }
}
