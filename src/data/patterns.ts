
import type { Pattern } from "@/types/pattern";

export const patterns: Pattern[] = [
  // ==========================================
  // CREATIONAL PATTERNS
  // ==========================================

  {
    slug: "singleton",
    title: "Singleton",
    category: "creational",

    description:
      "Singleton is a creational design pattern that ensures a class has only one instance and provides a globally accessible point to access that instance.",

    problem:
      "Some application resources should have only one shared instance. Creating multiple instances of a configuration manager, for example, can lead to inconsistent application settings and unnecessary resource usage.",

    principle:
      "The Singleton pattern controls object creation by keeping the constructor inaccessible from outside the class. It stores its single instance internally and exposes a static method that returns that instance whenever it is requested.",

    example: `class AppConfig {
  private static instance: AppConfig;

  private constructor(
    public readonly appName: string
  ) {}

  static getInstance(): AppConfig {
    if (!AppConfig.instance) {
      AppConfig.instance = new AppConfig("CodeBlueprint");
    }

    return AppConfig.instance;
  }
}

// Access the shared instance
const config1 = AppConfig.getInstance();
const config2 = AppConfig.getInstance();

console.log(config1 === config2); // true
console.log(config1.appName); // CodeBlueprint`,

    advantages: [
      "Guarantees that only one instance is created through the class interface.",
      "Provides a single access point to shared resources.",
      "Avoids unnecessary object creation.",
      "Allows centralized management of application state."
    ],

    limitations: [
      "Introduces global state, which can make dependencies less explicit.",
      "Can make unit testing more difficult because multiple parts of the application share the same instance.",
      "Can become a bottleneck when many parts of the application depend on the same resource.",
      "Requires additional consideration in concurrent or distributed environments."
    ],

    useCases: [
      "Managing application-wide configuration.",
      "Providing a shared logging service.",
      "Managing a single in-memory cache within an application process.",
      "Controlling access to a shared resource."
    ]
  },

  {
    slug: "factory-method",
    title: "Factory Method",
    category: "creational",

    description:
      "Factory Method is a creational design pattern that defines an interface for creating objects while allowing subclasses to decide which concrete class should be instantiated.",

    problem:
      "When a class directly creates specific objects, it becomes tightly coupled to their concrete implementations. Adding new product types can require modifying existing creation logic, making the application harder to extend.",

    principle:
      "The pattern introduces a creator that declares a factory method. Concrete creators implement that method and decide which product to return. The application works with the product interface instead of depending on specific implementations.",

    example: `interface Notification {
  send(message: string): void;
}

class EmailNotification implements Notification {
  send(message: string): void {
    console.log("Email:", message);
  }
}

class SMSNotification implements Notification {
  send(message: string): void {
    console.log("SMS:", message);
  }
}

abstract class NotificationCreator {
  abstract createNotification(): Notification;

  notify(message: string): void {
    const notification = this.createNotification();
    notification.send(message);
  }
}

class EmailCreator extends NotificationCreator {
  createNotification(): Notification {
    return new EmailNotification();
  }
}

class SMSCreator extends NotificationCreator {
  createNotification(): Notification {
    return new SMSNotification();
  }
}

// Choose the concrete creator
const creator: NotificationCreator = new EmailCreator();

creator.notify("Welcome to CodeBlueprint!");`,

    advantages: [
      "Reduces direct coupling between clients and concrete product classes.",
      "Makes it easier to introduce new product implementations.",
      "Centralizes object creation decisions.",
      "Supports the Open/Closed Principle when new concrete creators are added."
    ],

    limitations: [
      "Introduces additional classes and abstractions.",
      "Can increase the complexity of simple object creation.",
      "Each new product type may require a corresponding concrete creator.",
      "May be unnecessary when object creation is straightforward and unlikely to change."
    ],

    useCases: [
      "Creating different notification providers.",
      "Supporting multiple document formats.",
      "Creating different payment processing implementations.",
      "Building applications where subclasses need different product creation behavior."
    ]
  },

  // ==========================================
  // STRUCTURAL PATTERNS
  // ==========================================

  {
    slug: "adapter",
    title: "Adapter",
    category: "structural",

    description:
      "Adapter is a structural design pattern that allows two incompatible interfaces to work together by converting the interface of an existing class into the interface expected by the client.",

    problem:
      "An application may need to use an external service or legacy class whose methods do not match the interface expected by the application. Modifying that external implementation may be impossible or undesirable.",

    principle:
      "The Adapter implements the interface expected by the client and internally delegates operations to the incompatible service. It translates the client's requests into the format understood by that service.",

    example: `// Interface expected by the application
interface PaymentProcessor {
  pay(amount: number): void;
}

// Existing external service
class ExternalPaymentService {
  makePayment(amountInCents: number): void {
    console.log(
      "Payment processed:",
      amountInCents,
      "cents"
    );
  }
}

// Adapter translates the expected interface
class PaymentAdapter implements PaymentProcessor {
  constructor(
    private service: ExternalPaymentService
  ) {}

  pay(amount: number): void {
    const amountInCents = amount * 100;
    this.service.makePayment(amountInCents);
  }
}

// Client uses the expected interface
const externalService = new ExternalPaymentService();

const processor: PaymentProcessor =
  new PaymentAdapter(externalService);

processor.pay(25); // Payment processed: 2500 cents`,

    advantages: [
      "Allows incompatible interfaces to work together.",
      "Avoids modifying existing or third-party classes.",
      "Separates interface conversion from business logic.",
      "Makes external integrations easier to replace."
    ],

    limitations: [
      "Introduces additional classes and abstraction layers.",
      "Can make the architecture harder to follow when too many adapters are used.",
      "May require complex conversions when the interfaces differ significantly.",
      "Does not solve incompatibilities that cannot be translated meaningfully."
    ],

    useCases: [
      "Integrating third-party payment providers.",
      "Connecting legacy systems to modern applications.",
      "Adapting external APIs to internal application interfaces.",
      "Using libraries with interfaces different from those expected by existing code."
    ]
  },

  {
    slug: "decorator",
    title: "Decorator",
    category: "structural",

    description:
      "Decorator is a structural design pattern that dynamically adds responsibilities or behaviors to an object by wrapping it in another object that follows the same interface.",

    problem:
      "Adding optional features directly to an existing class can make it complicated and difficult to maintain. Creating subclasses for every possible combination of features can also lead to an excessive number of classes.",

    principle:
      "The Decorator implements the same interface as the original component and contains a reference to another component. It delegates existing operations to that component while adding additional behavior before or after the delegation.",

    example: `interface DataService {
  getData(): string;
}

class BasicDataService implements DataService {
  getData(): string {
    return "Application data";
  }
}

// Decorator adds logging behavior
class LoggingDecorator implements DataService {
  constructor(
    private service: DataService
  ) {}

  getData(): string {
    console.log("Fetching data...");

    const result = this.service.getData();

    console.log("Data fetched successfully");

    return result;
  }
}

// Decorator adds caching behavior
class CachingDecorator implements DataService {
  private cachedData: string | null = null;

  constructor(
    private service: DataService
  ) {}

  getData(): string {
    if (this.cachedData !== null) {
      return this.cachedData;
    }

    this.cachedData = this.service.getData();

    return this.cachedData;
  }
}

// Combine decorators
let service: DataService = new BasicDataService();

service = new LoggingDecorator(service);
service = new CachingDecorator(service);

console.log(service.getData());`,

    advantages: [
      "Adds functionality without modifying the original component.",
      "Allows multiple behaviors to be combined dynamically.",
      "Avoids creating numerous subclasses for different feature combinations.",
      "Follows the Open/Closed Principle."
    ],

    limitations: [
      "Creates additional wrapper objects.",
      "Multiple decorators can make the execution flow harder to understand.",
      "The order of decorators can affect the final behavior.",
      "Debugging can become more difficult when many layers are involved."
    ],

    useCases: [
      "Adding logging or monitoring to services.",
      "Adding caching to existing operations.",
      "Adding authentication or authorization behavior around operations.",
      "Extending objects with optional features without modifying their original classes."
    ]
  },

  // ==========================================
  // BEHAVIORAL PATTERNS
  // ==========================================

  {
    slug: "observer",
    title: "Observer",
    category: "behavioral",

    description:
      "Observer is a behavioral design pattern that establishes a one-to-many relationship between objects so that when one object's state changes, its registered dependents are automatically notified.",

    problem:
      "Multiple parts of an application may need to react when a particular event or state change occurs. Directly connecting the source object to every dependent object creates tight coupling and makes it difficult to add or remove subscribers.",

    principle:
      "The pattern introduces a subject that maintains a collection of observers. Observers register themselves with the subject and are notified whenever an event occurs. The subject does not need to know the concrete implementation of its observers.",

    example: `interface Observer {
  update(message: string): void;
}

class Subscriber implements Observer {
  constructor(
    private name: string
  ) {}

  update(message: string): void {
    console.log(this.name, "received:", message);
  }
}

class NotificationPublisher {
  private observers: Observer[] = [];

  subscribe(observer: Observer): void {
    this.observers.push(observer);
  }

  unsubscribe(observer: Observer): void {
    this.observers = this.observers.filter(
      (item) => item !== observer
    );
  }

  notify(message: string): void {
    for (const observer of this.observers) {
      observer.update(message);
    }
  }
}

// Create subscribers
const publisher = new NotificationPublisher();

const user1 = new Subscriber("Alice");
const user2 = new Subscriber("Bob");

// Register observers
publisher.subscribe(user1);
publisher.subscribe(user2);

// Notify all subscribers
publisher.notify("A new course is available!");

// Remove one subscriber
publisher.unsubscribe(user1);

publisher.notify("A new pattern has been published!");`,

    advantages: [
      "Reduces direct coupling between the subject and its observers.",
      "Allows observers to subscribe and unsubscribe dynamically.",
      "Makes it easy to introduce new subscribers without modifying the subject.",
      "Supports event-driven application architectures."
    ],

    limitations: [
      "A large number of observers can affect application performance.",
      "Notification order may become important when observers depend on one another.",
      "Unexpected notification chains can make debugging difficult.",
      "Observers must be properly unsubscribed when they are no longer needed to avoid memory leaks."
    ],

    useCases: [
      "Event notification systems.",
      "User interface state updates.",
      "Real-time notification systems.",
      "Event-driven applications where multiple components react to the same event."
    ]
  },

  {
    slug: "strategy",
    title: "Strategy",
    category: "behavioral",

    description:
      "Strategy is a behavioral design pattern that defines a family of interchangeable algorithms, encapsulates each one, and allows the application to select an algorithm independently of the code that uses it.",

    problem:
      "When a class supports several ways of performing an operation, implementing all the alternatives using conditional statements can make the class difficult to maintain. Adding new algorithms also requires modifying existing logic.",

    principle:
      "The pattern defines a common interface for algorithms and implements each algorithm in a separate class. A context receives a strategy and delegates the operation to it. The strategy can be changed without modifying the context.",

    example: `interface PaymentStrategy {
  pay(amount: number): void;
}

class CreditCardPayment implements PaymentStrategy {
  pay(amount: number): void {
    console.log(
      "Paid",
      amount,
      "using credit card"
    );
  }
}

class PayPalPayment implements PaymentStrategy {
  pay(amount: number): void {
    console.log(
      "Paid",
      amount,
      "using PayPal"
    );
  }
}

class CashPayment implements PaymentStrategy {
  pay(amount: number): void {
    console.log(
      "Paid",
      amount,
      "using cash"
    );
  }
}

// Context delegates payment to the selected strategy
class PaymentService {
  constructor(
    private strategy: PaymentStrategy
  ) {}

  setStrategy(strategy: PaymentStrategy): void {
    this.strategy = strategy;
  }

  checkout(amount: number): void {
    this.strategy.pay(amount);
  }
}

// Select a payment method
const payment = new PaymentService(
  new CreditCardPayment()
);

payment.checkout(100);

// Change the algorithm at runtime
payment.setStrategy(new PayPalPayment());

payment.checkout(200);`,

    advantages: [
      "Separates algorithms from the code that uses them.",
      "Makes it easy to introduce new algorithms without modifying the context.",
      "Eliminates complex conditional logic for selecting algorithms.",
      "Allows strategies to be changed at runtime."
    ],

    limitations: [
      "Introduces additional strategy classes and interfaces.",
      "Clients may need to understand the available strategies to select the appropriate one.",
      "Can be unnecessary when there is only one simple algorithm.",
      "The application must manage strategy selection and configuration."
    ],

    useCases: [
      "Supporting multiple payment methods.",
      "Implementing different sorting or searching algorithms.",
      "Selecting different pricing or discount calculation methods.",
      "Supporting multiple shipping cost calculation methods."
    ]
  }
];
