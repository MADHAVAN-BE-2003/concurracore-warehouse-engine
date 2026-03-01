import { CommandHandler } from "../CommandHandler";
import { ShipOrderCommand } from "../commands/ShipOrderCommand";
import { OrderRepository } from "../../../domain/repository/OrderRepository";
import { EventPublisher } from "../../event/EventPublisher";
import { OrderShippedEvent } from "../../../domain/event/OrderShippedEvent";

export class ShipOrderHandler implements CommandHandler<ShipOrderCommand> {
  constructor(
    private readonly orderRepo: OrderRepository,
    private readonly eventPublisher: EventPublisher,
  ) {}

  handle(command: ShipOrderCommand): void {
    const order = this.orderRepo.findById(command.orderId);
    if (!order) throw new Error("Order not found");

    const expectedVersion = order.getVersion();

    order.ship();

    this.orderRepo.save(order, expectedVersion);

    this.eventPublisher.publish(new OrderShippedEvent(command.orderId));
  }
}
