# ConcurraCore Warehouse Engine

A clean, layered, domain-driven TypeScript console application demonstrating enterprise-grade architecture patterns including Command Bus, Strategy Pattern, Repository Pattern, Optimistic Locking, Retry Strategy, and Dependency Injection.

This project is intentionally designed as an **architecture showcase**, not a full backend system.

---

## 🧱 Architecture Overview

This project follows a layered, Clean Architecture–inspired structure:

```
Interface → Application → Domain ← Infrastructure
```

### High-Level Design (HLD)

![HLD](docs/hld.png)

### Low-Level Design (LLD)

![LLD](docs/lld.png)

### Sequence Diagram

![Sequence](docs/sequence.png)

---

## 🏗 Project Structure

```
src/
├── main.ts                  → Composition Root
│
├── interface/
│   └── console/             → Input parsing layer
│
├── application/
│   ├── command/             → Command Bus + Handlers
│   ├── retry/               → Retry strategy
│   └── event/               → Event publishing abstraction
│
├── domain/
│   ├── aggregate/           → Aggregate root base
│   ├── product/             → Product aggregate
│   ├── order/               → Order aggregate
│   ├── event/               → Domain events
│   └── repository/          → Repository interfaces
│
└── infrastructure/
    └── repository/          → In-memory implementations
```

---

## 🧠 Design Principles Applied

### 1️⃣ Clean Architecture

- Dependency direction always points inward.
- Domain layer does not depend on infrastructure.
- Infrastructure implements domain interfaces.

### 2️⃣ Dependency Injection

All dependencies are wired manually in `main.ts` (composition root).

### 3️⃣ Strategy Pattern

Command handling is implemented via:

- `CommandHandlerRegistry`
- Individual handler classes
- Dynamic resolution in `CommandBus`

No switch-case exists.

### 4️⃣ Repository Pattern

Domain defines repository interfaces.
Infrastructure implements in-memory persistence.

### 5️⃣ Optimistic Locking

Each aggregate maintains a version.
Repositories validate `expectedVersion` during save.
`VersionConflictError` is thrown if mismatch occurs.

### 6️⃣ Retry Strategy

`RetryPolicy` automatically retries on version conflict.

### 7️⃣ Open/Closed Principle

Adding a new command requires:

- New Command class
- New Handler class
- One registry registration

No existing logic modification required.

---

## 📦 Domain Model

### Product Aggregate

- Tracks available and reserved quantity
- Supports:
  - `reserve()`
  - `release()`
  - `restock()`

- Maintains version for optimistic locking

### Order Aggregate

- Tracks status:
  - PENDING
  - RESERVED
  - SHIPPED
  - CANCELLED

- Supports:
  - `reserve()`
  - `ship()`
  - `cancel()`

- Maintains version

---

## 🖥 How To Run

### Install Dependencies

```bash
npm install
```

---

### Development Mode

```bash
npm run dev
```

Uses `ts-node` to execute TypeScript directly.

---

### Build

```bash
npm run build
```

Compiles TypeScript into `dist/`.

---

### Run Production Build

```bash
npm start
```

---

## 🧪 Console Commands

Commands are typed in the console after starting the app.

---

### 1️⃣ Create Product

```
create-product <productId> <name> <initialStock>
```

Example:

```
create-product P1 Laptop 10
```

---

### 2️⃣ Restock Product

```
restock <productId> <quantity>
```

Example:

```
restock P1 5
```

---

### 3️⃣ Place Order

```
place-order <orderId> <productId> <quantity>
```

Example:

```
place-order O1 P1 3
```

---

### 4️⃣ Cancel Order

```
cancel-order <orderId>
```

Example:

```
cancel-order O1
```

If order was RESERVED, product quantity is released.

---

### 5️⃣ Ship Order

```
ship-order <orderId>
```

Example:

```
ship-order O1
```

---

## 🔄 Execution Flow

1. User enters command.
2. `ConsoleInterface` parses input.
3. `CommandBus` dispatches command.
4. `CommandHandlerRegistry` resolves handler.
5. `RetryPolicy` wraps execution.
6. Aggregate is loaded from repository.
7. Business logic executes.
8. Repository saves with version check.
9. Event is published.

---

## ⚙️ Persistence Strategy

Currently:

- In-memory repository
- Deep cloning via rehydration factory
- Version-based optimistic locking

This design allows easy upgrade to:

- PostgreSQL
- MongoDB
- Event store
- ORM-based persistence

Without changing domain or application layers.

---

## 🚀 Extensibility

To add a new command:

1. Create new Command class.
2. Create corresponding Handler.
3. Register handler in `main.ts`.

No modification of existing handlers required.

---

## 📌 Why This Project Exists

This is not a production warehouse system.

It is a **clean architectural sample** demonstrating:

- Layered architecture
- Dependency inversion
- Domain modeling
- Command bus pattern
- Optimistic locking
- Strategy-based extensibility

It is suitable for:

- Architecture discussions
- Interviews
- Design pattern demonstrations
- Clean architecture reference implementations

---

## 🔮 Possible Extensions

- REST API layer (Express / Fastify)
- Database-backed repository
- Event Store
- CQRS read model
- Unit of Work pattern
- Dependency Injection container
- Test suite (Jest)

---

## 🏁 Final State

This project represents a stable, clean, and extensible architectural core.

No artificial concurrency.
No overengineering.
No unused abstractions.

A focused, clean, and professional architecture example.

---

**Author:** Madhavan V
**Language:** TypeScript
**Runtime:** Node.js
**Architecture Style:** Clean Architecture + DDD-inspired

---
