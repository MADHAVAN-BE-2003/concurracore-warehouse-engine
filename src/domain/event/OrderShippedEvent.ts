import { DomainEvent } from "./DomainEvent";

export class OrderShippedEvent implements DomainEvent {
  readonly occurredAt: Date = new Date();
  readonly eventName = "OrderShipped";

  constructor(public readonly orderId: string) {}
}
