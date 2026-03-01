import { AggregateRoot } from "../aggregate/AggregateRoot";
import { OrderStatus } from "./OrderStatus";

export class Order extends AggregateRoot {
  private readonly id: string;
  private readonly productId: string;
  private readonly quantity: number;
  private status: OrderStatus;

  constructor(id: string, productId: string, quantity: number) {
    super();

    if (quantity <= 0) {
      throw new Error("Order quantity must be positive");
    }

    this.id = id;
    this.productId = productId;
    this.quantity = quantity;
    this.status = OrderStatus.PENDING;
  }

  public getId(): string {
    return this.id;
  }

  public getProductId(): string {
    return this.productId;
  }

  public getQuantity(): number {
    return this.quantity;
  }

  public getStatus(): OrderStatus {
    return this.status;
  }

  public reserve(): void {
    if (this.status !== OrderStatus.PENDING) {
      throw new Error("Only pending orders can be reserved");
    }

    this.status = OrderStatus.RESERVED;
    this.incrementVersion();
  }

  public ship(): void {
    if (this.status !== OrderStatus.RESERVED) {
      throw new Error("Only reserved orders can be shipped");
    }

    this.status = OrderStatus.SHIPPED;
    this.incrementVersion();
  }

  public cancel(): void {
    if (this.status === OrderStatus.SHIPPED) {
      throw new Error("Cannot cancel a shipped order");
    }

    if (this.status === OrderStatus.CANCELLED) {
      throw new Error("Order already cancelled");
    }

    this.status = OrderStatus.CANCELLED;
    this.incrementVersion();
  }

  public static rehydrate(
    id: string,
    productId: string,
    quantity: number,
    status: OrderStatus,
    version: number,
  ): Order {
    const order = new Order(id, productId, quantity);
    order.status = status;
    order.version = version;
    return order;
  }
}
