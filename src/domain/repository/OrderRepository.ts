import { Order } from "../order/Order";

export interface OrderRepository {
  findById(id: string): Order | null;
  save(order: Order, expectedVersion: number): void;
}
