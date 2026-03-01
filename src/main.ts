import { InMemoryProductRepository } from "./infrastructure/repository/InMemoryProductRepository";
import { InMemoryOrderRepository } from "./infrastructure/repository/InMemoryOrderRepository";

import { RetryPolicy } from "./application/retry/RetryPolicy";
import { CommandBus } from "./application/command/CommandBus";

import { ConsoleEventPublisher } from "./application/event/ConsoleEventPublisher";

import { CommandParser } from "./interface/console/CommandParser";
import { ConsoleInterface } from "./interface/console/ConsoleInterface";

import { CreateProductHandler } from "./application/command/handlers/CreateProductHandler";
import { RestockProductHandler } from "./application/command/handlers/RestockProductHandler";
import { PlaceOrderHandler } from "./application/command/handlers/PlaceOrderHandler";
import { CancelOrderHandler } from "./application/command/handlers/CancelOrderHandler";
import { ShipOrderHandler } from "./application/command/handlers/ShipOrderHandler";
import { CommandHandlerRegistry } from "./application/command/CommandHandlerRegistry";

// ===============================
// Infrastructure
// ===============================

const productRepo = new InMemoryProductRepository();
const orderRepo = new InMemoryOrderRepository();

// ===============================
// Application
// ===============================

const retryPolicy = new RetryPolicy(3);
const eventPublisher = new ConsoleEventPublisher();
const registry = new CommandHandlerRegistry();

registry.register("CREATE_PRODUCT", new CreateProductHandler(productRepo));
registry.register("RESTOCK_PRODUCT", new RestockProductHandler(productRepo));
registry.register(
  "PLACE_ORDER",
  new PlaceOrderHandler(productRepo, orderRepo, retryPolicy, eventPublisher),
);
registry.register(
  "CANCEL_ORDER",
  new CancelOrderHandler(productRepo, orderRepo),
);
registry.register(
  "SHIP_ORDER",
  new ShipOrderHandler(orderRepo, eventPublisher),
);

const commandBus = new CommandBus(registry);

// ===============================
// Interface Layer
// ===============================

const parser = new CommandParser();
const consoleInterface = new ConsoleInterface(parser, commandBus);

consoleInterface.start();
