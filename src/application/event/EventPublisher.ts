import { DomainEvent } from "../../domain/event/DomainEvent";

export interface EventPublisher {
  publish(event: DomainEvent): void;
}
