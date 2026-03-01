import { DomainEvent } from "./DomainEvent";

export class InventoryReservedEvent implements DomainEvent {
  readonly occurredAt: Date = new Date();
  readonly eventName = "InventoryReserved";

  constructor(
    public readonly productId: string,
    public readonly quantity: number,
  ) {}
}
