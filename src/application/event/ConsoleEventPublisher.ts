import { EventPublisher } from "./EventPublisher";
import { DomainEvent } from "../../domain/event/DomainEvent";

export class ConsoleEventPublisher implements EventPublisher {
  publish(event: DomainEvent): void {
    console.log(
      `[EVENT] ${event.eventName} at ${event.occurredAt.toISOString()}`,
    );
  }
}
