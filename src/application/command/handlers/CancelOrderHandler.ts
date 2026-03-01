import { CommandHandler } from "../CommandHandler";
import { CancelOrderCommand } from "../commands/CancelOrderCommand";
import { ProductRepository } from "../../../domain/repository/ProductRepository";
import { OrderRepository } from "../../../domain/repository/OrderRepository";
import { OrderStatus } from "../../../domain/order/OrderStatus";

export class CancelOrderHandler implements CommandHandler<CancelOrderCommand> {
  constructor(
    private readonly productRepo: ProductRepository,
    private readonly orderRepo: OrderRepository,
  ) {}

  handle(command: CancelOrderCommand): void {
    const order = this.orderRepo.findById(command.orderId);
    if (!order) throw new Error("Order not found");

    const expectedOrderVersion = order.getVersion();

    if (order.getStatus() === OrderStatus.RESERVED) {
      const product = this.productRepo.findById(order.getProductId());
      if (!product) throw new Error("Product not found");

      const expectedProductVersion = product.getVersion();

      product.release(order.getQuantity());

      this.productRepo.save(product, expectedProductVersion);
    }

    order.cancel();

    this.orderRepo.save(order, expectedOrderVersion);
  }
}
