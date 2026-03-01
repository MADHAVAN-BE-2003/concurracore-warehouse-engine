import { CommandHandler } from "../CommandHandler";
import { PlaceOrderCommand } from "../commands/PlaceOrderCommand";
import { ProductRepository } from "../../../domain/repository/ProductRepository";
import { OrderRepository } from "../../../domain/repository/OrderRepository";
import { RetryPolicy } from "../../retry/RetryPolicy";
import { EventPublisher } from "../../event/EventPublisher";
import { Order } from "../../../domain/order/Order";
import { InventoryReservedEvent } from "../../../domain/event/InventoryReservedEvent";

export class PlaceOrderHandler implements CommandHandler<PlaceOrderCommand> {
  constructor(
    private readonly productRepo: ProductRepository,
    private readonly orderRepo: OrderRepository,
    private readonly retryPolicy: RetryPolicy,
    private readonly eventPublisher: EventPublisher,
  ) {}

  handle(command: PlaceOrderCommand): void {
    this.retryPolicy.execute(() => {
      const product = this.productRepo.findById(command.productId);
      if (!product) throw new Error("Product not found");

      const expectedProductVersion = product.getVersion();

      product.reserve(command.quantity);

      this.productRepo.save(product, expectedProductVersion);

      const order = new Order(
        command.orderId,
        command.productId,
        command.quantity,
      );

      const expectedOrderVersion = order.getVersion();

      order.reserve();

      this.orderRepo.save(order, expectedOrderVersion);

      this.eventPublisher.publish(
        new InventoryReservedEvent(command.productId, command.quantity),
      );
    });
  }
}
