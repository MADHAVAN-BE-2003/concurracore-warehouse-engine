import { OrderRepository } from "../../domain/repository/OrderRepository";
import { Order } from "../../domain/order/Order";
import { VersionConflictError } from "../../domain/repository/VersionConflictError";

export class InMemoryOrderRepository implements OrderRepository {
  private readonly store: Map<string, Order> = new Map();

  public findById(id: string): Order | null {
    const order = this.store.get(id);
    if (!order) return null;

    return this.clone(order);
  }

  public save(order: Order, expectedVersion: number): void {
    const current = this.store.get(order.getId());

    if (current && current.getVersion() !== expectedVersion) {
      throw new VersionConflictError();
    }

    this.store.set(order.getId(), this.clone(order));
  }

  private clone(order: Order): Order {
    return Order.rehydrate(
      order.getId(),
      order.getProductId(),
      order.getQuantity(),
      order.getStatus(),
      order.getVersion(),
    );
  }
}
