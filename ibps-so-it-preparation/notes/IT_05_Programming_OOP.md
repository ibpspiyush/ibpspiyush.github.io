# IT_05 - Programming and Object-Oriented Programming

**Exam:** IBPS SO IT Officer  
**Stage:** Prelims  
**Day:** 6  
**Topic ID:** IT_05  
**Purpose:** Concise exam-focused notes for programming concepts, OOP, overloading, overriding, exceptions, and output-based MCQs.

---

## 1. Programming Fundamentals

A **program** is a sequence of instructions written to solve a problem. A programming language provides syntax and rules for expressing those instructions.

### Language Levels

| Language type | Key characteristic | Example |
|---|---|---|
| Machine language | Binary instructions executed directly by CPU | 0 and 1 |
| Assembly language | Uses mnemonic instructions | MOV, ADD |
| High-level language | Human-readable and machine-independent | C, C++, Java, Python |

### Translator Programs

| Translator | Function |
|---|---|
| **Assembler** | Converts assembly language into machine code |
| **Compiler** | Translates the complete source program before execution |
| **Interpreter** | Translates and executes one statement at a time |

### Compiler vs Interpreter

| Compiler | Interpreter |
|---|---|
| Translates the entire program together | Translates one statement at a time |
| Compilation errors are generally reported after compilation | Stops when it encounters an error |
| Compiled execution is generally faster | Interpreted execution is generally slower |
| Usually creates object or executable code | Usually does not create a separate executable |
| Examples include traditional C and C++ implementations | Examples include traditional Python and JavaScript implementations |

> **Exam trap:** A language is not always purely compiled or interpreted. Java compiles source code into bytecode, which the JVM interprets or JIT-compiles.

---

## 2. Programming Paradigms

A **programming paradigm** is a general style of designing programs.

| Paradigm | Main idea | Examples |
|---|---|---|
| Procedural | Program organized around procedures or functions | C, Pascal |
| Object-oriented | Program organized around objects and classes | Java, C++ |
| Functional | Computation through functions and immutable data | Haskell, Lisp |
| Logic | Rules and facts used to derive results | Prolog |
| Event-driven | Execution controlled by events | GUI and browser applications |

### Procedural vs Object-Oriented Programming

| Procedural programming | Object-oriented programming |
|---|---|
| Focuses on functions and procedures | Focuses on objects and classes |
| Commonly follows a top-down approach | Commonly follows a bottom-up approach |
| Data and functions are generally separate | Data and methods are bundled together |
| Data hiding is limited | Supports encapsulation and data hiding |
| Reuse mainly occurs through functions | Reuse occurs through inheritance and composition |

---

## 3. Basic Programming Elements

### Variables and Constants

- A **variable** is a named memory location whose value can change.
- A **constant** is a value that should not change during program execution.
- A **literal** is a fixed value directly written in code, such as `10`, `'A'`, or `"IBPS"`.

### Common Data Types

| Category | Examples |
|---|---|
| Integer | `byte`, `short`, `int`, `long` |
| Floating-point | `float`, `double` |
| Character | `char` |
| Boolean | `true`, `false` |
| Derived or reference | Arrays, strings, objects |

### Scope

**Scope** determines where a variable can be accessed.

- **Local variable:** Declared inside a method or block.
- **Instance variable:** Belongs to an object.
- **Class/static variable:** Shared by all objects of a class.
- **Global variable:** Accessible across a broad program area where the language supports it.

### Type Conversion

- **Implicit conversion:** Automatically performed, usually from a smaller compatible type to a larger type.
- **Explicit conversion or casting:** Programmer manually converts one type into another.
- **Widening:** Smaller type to larger compatible type; usually safer.
- **Narrowing:** Larger type to smaller type; may lose data.

```java
int number = 10;
double widened = number;        // Implicit widening
int narrowed = (int) 10.75;     // Explicit narrowing: 10
```

---

## 4. Operators and Control Flow

### Operator Categories

| Operator type | Common operators |
|---|---|
| Arithmetic | `+`, `-`, `*`, `/`, `%` |
| Relational | `==`, `!=`, `<`, `>`, `<=`, `>=` |
| Logical | `&&`, `||`, `!` |
| Assignment | `=`, `+=`, `-=`, `*=`, `/=` |
| Increment/decrement | `++`, `--` |
| Bitwise | `&`, `|`, `^`, `~`, `<<`, `>>` |
| Conditional | `condition ? value1 : value2` |

### Short-Circuit Evaluation

- In `A && B`, **B is not evaluated** if A is false.
- In `A || B`, **B is not evaluated** if A is true.

```java
int x = 0;

if (x != 0 && 10 / x > 1) {
    System.out.println("Valid");
}
```

The division is not evaluated because the first condition is false.

### Pre-Increment vs Post-Increment

```java
int a = 5;
int b = ++a;  // a = 6, b = 6

int x = 5;
int y = x++;  // y = 5, x = 6
```

- `++x`: Increment first, then use the value.
- `x++`: Use the current value, then increment.

### Selection Statements

- `if`
- `if-else`
- `switch`

### Iteration Statements

- `for`
- `while`
- `do-while`

### Loop Difference

| Loop | Condition checked | Minimum executions |
|---|---|---:|
| `for` | Before body | 0 |
| `while` | Before body | 0 |
| `do-while` | After body | 1 |

### Jump Statements

- `break` terminates the nearest loop or switch.
- `continue` skips the current iteration.
- `return` exits a function or method and may return a value.

---

## 5. Functions and Parameter Passing

A **function** or **method** is a reusable block of code that performs a task.

### Function Components

- Function name
- Parameters
- Return type
- Function body
- Return value

### Actual and Formal Parameters

- **Actual parameters or arguments:** Values supplied during the function call.
- **Formal parameters:** Variables declared in the function definition.

### Call by Value

A copy of the value is passed. Changes to the formal parameter do not directly change the caller's variable.

### Call by Reference

A reference or address is passed. Changes made through it can affect the caller's data.

> **Java trap:** Java is always **pass-by-value**. For an object, the value being copied is the object reference. A method may modify the referenced object's state, but it cannot replace the caller's reference variable itself.

```java
class Box {
    int value;
}

class Demo {
    static void update(Box box) {
        box.value = 20;
    }

    public static void main(String[] args) {
        Box box = new Box();
        box.value = 10;
        update(box);
        System.out.println(box.value); // 20
    }
}
```

### Recursion

**Recursion** occurs when a function calls itself.

Every correct recursive solution needs:

1. A **base case** to stop recursion.
2. A **recursive case** that moves toward the base case.

```java
static int factorial(int n) {
    if (n <= 1) {
        return 1;
    }
    return n * factorial(n - 1);
}
```

> **Exam trap:** Missing or unreachable base cases can cause infinite recursion and stack overflow.

---

## 6. Class and Object

A **class** is a blueprint defining data and behavior. An **object** is a runtime instance of a class.

```java
class Account {
    private double balance;

    void deposit(double amount) {
        balance += amount;
    }

    double getBalance() {
        return balance;
    }
}
```

```java
Account account = new Account();
account.deposit(500);
```

| Term | Meaning |
|---|---|
| Class | Logical blueprint |
| Object | Instance of a class |
| State | Values stored in fields |
| Behavior | Operations defined by methods |
| Identity | Unique existence of an object |

### Object Creation

Object creation generally involves:

1. **Declaration** of a reference variable.
2. **Instantiation** using an allocation mechanism such as `new`.
3. **Initialization** through a constructor.

---

## 7. Constructor

A **constructor** initializes an object when it is created.

### Constructor Properties in Java

- Has the same name as the class.
- Has no return type, not even `void`.
- Is invoked automatically during object creation.
- Can be overloaded.
- Is not inherited.
- Cannot be overridden.

```java
class Employee {
    String name;
    int id;

    Employee() {
        name = "Unknown";
    }

    Employee(String employeeName, int employeeId) {
        name = employeeName;
        id = employeeId;
    }
}
```

### Constructor Types

| Type | Meaning |
|---|---|
| Default constructor | Supplied by compiler only if no constructor is declared |
| No-argument constructor | Explicit constructor with no parameters |
| Parameterized constructor | Accepts parameters |
| Copy constructor | Creates an object using another object; built-in concept in C++, manually defined in Java |

> **Exam trap:** In Java, if any constructor is explicitly declared, the compiler does not automatically provide a default constructor.

### Constructor vs Method

| Constructor | Method |
|---|---|
| Initializes an object | Performs an operation |
| Same name as class in Java | May have any valid name |
| No return type | May return a value or `void` |
| Called automatically during object creation | Called explicitly |
| Cannot be overridden | May be overridden when eligible |

---

# 8. Four Pillars of OOP

The four fundamental OOP principles are:

1. **Encapsulation**
2. **Abstraction**
3. **Inheritance**
4. **Polymorphism**

---

## 9. Encapsulation

**Encapsulation** bundles data and methods inside a class and controls access to internal state.

It is commonly implemented using:

- Private fields
- Public methods
- Getters and setters
- Validation methods

```java
class BankAccount {
    private double balance;

    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }

    public double getBalance() {
        return balance;
    }
}
```

### Advantages

- Protects data from invalid modification.
- Reduces coupling.
- Improves maintainability.
- Allows controlled access.
- Supports data hiding.

> **Key distinction:** **Encapsulation** is the bundling and access-control mechanism. **Data hiding** is one of its outcomes.

---

## 10. Abstraction

**Abstraction** exposes essential behavior while hiding unnecessary implementation details.

Example: A user invokes `withdraw()` without needing to know every internal verification step.

### Abstract Class

An **abstract class** is a class that cannot be instantiated directly and may contain abstract as well as concrete methods.

```java
abstract class Payment {
    abstract void pay(double amount);

    void printReceipt() {
        System.out.println("Receipt generated");
    }
}
```

### Interface

An **interface** specifies a contract that implementing classes must follow.

```java
interface Transferable {
    void transfer(double amount);
}

class NEFTTransfer implements Transferable {
    @Override
    public void transfer(double amount) {
        System.out.println("Transferred: " + amount);
    }
}
```

### Abstract Class vs Interface

| Abstract class | Interface |
|---|---|
| Used for a shared base with related behavior | Used primarily to define a contract or capability |
| Can have instance state | Interface fields in Java are implicitly public, static, and final |
| Can have constructors | Cannot have constructors |
| A class can extend only one class in Java | A class can implement multiple interfaces |
| May contain abstract and concrete methods | Modern Java interfaces may contain abstract, default, static, and private methods |

> **Exam-focused rule:** Java does not support multiple inheritance of classes, but it supports multiple inheritance of type through interfaces.

---

## 11. Inheritance

**Inheritance** allows a new class to acquire accessible properties and methods of an existing class.

- **Superclass, base class, or parent:** Existing class.
- **Subclass, derived class, or child:** New class that inherits.

```java
class Account {
    void open() {
        System.out.println("Account opened");
    }
}

class SavingsAccount extends Account {
    void addInterest() {
        System.out.println("Interest added");
    }
}
```

### Types of Inheritance

| Type | Structure |
|---|---|
| Single | One child inherits from one parent |
| Multilevel | Class C inherits from B, which inherits from A |
| Hierarchical | Multiple children inherit from one parent |
| Multiple | One child inherits from multiple parents |
| Hybrid | Combination of inheritance forms |

### Java Support

| Inheritance type | Through classes in Java |
|---|---|
| Single | Supported |
| Multilevel | Supported |
| Hierarchical | Supported |
| Multiple | Not supported |
| Hybrid involving multiple class inheritance | Not supported directly |

### IS-A and HAS-A

- **IS-A relationship:** Inheritance. Example: SavingsAccount **is an** Account.
- **HAS-A relationship:** Composition or aggregation. Example: Bank **has an** Account.

### Advantages and Risks

**Advantages:**

- Code reuse
- Extensibility
- Runtime polymorphism

**Risks:**

- Tight coupling
- Fragile class hierarchies
- Misuse where composition would be better

---

## 12. Polymorphism

**Polymorphism** means one interface or operation can take multiple forms.

### Types

| Type | Resolution | Main mechanism |
|---|---|---|
| Compile-time polymorphism | During compilation | Method or operator overloading |
| Runtime polymorphism | During execution | Method overriding |

---

## 13. Method Overloading

**Overloading** means declaring multiple methods with the same name but different parameter lists in the same class or inheritance hierarchy.

A parameter list may differ by:

- Number of parameters
- Parameter types
- Parameter order

```java
class Calculator {
    int add(int a, int b) {
        return a + b;
    }

    double add(double a, double b) {
        return a + b;
    }

    int add(int a, int b, int c) {
        return a + b + c;
    }
}
```

### Overloading Rules

- The method name remains the same.
- The parameter list must differ.
- Return type alone cannot distinguish overloaded methods.
- Access modifier may differ.
- Checked exceptions may differ.
- Static methods can be overloaded.
- Constructors can be overloaded.

```java
int calculate(int x) {
    return x;
}

// Invalid: return type alone does not create overloading.
// double calculate(int x) {
//     return x;
// }
```

---

## 14. Method Overriding

**Overriding** occurs when a subclass provides a new implementation of an inherited instance method.

```java
class Payment {
    void process() {
        System.out.println("Generic payment");
    }
}

class UPI extends Payment {
    @Override
    void process() {
        System.out.println("UPI payment");
    }
}
```

### Overriding Rules in Java

- Requires inheritance.
- Method name and parameter list must be the same.
- Return type must be the same or covariant.
- Access level cannot be more restrictive.
- A broader checked exception cannot be introduced.
- `final` methods cannot be overridden.
- `private` methods are not inherited and therefore are not overridden.
- Static methods are hidden, not overridden.
- Constructors cannot be overridden.

### Runtime Dispatch

```java
Payment payment = new UPI();
payment.process();
```

Output:

```text
UPI payment
```

The reference type is `Payment`, but the actual object is `UPI`. The overridden instance method is selected using the object's runtime type.

---

## 15. Overloading vs Overriding

| Feature | Overloading | Overriding |
|---|---|---|
| Meaning | Same method name, different parameters | Subclass redefines inherited method |
| Inheritance required | No | Yes |
| Parameter list | Must differ | Must be the same |
| Return type alone sufficient | No | No |
| Binding | Compile time | Runtime |
| Polymorphism | Compile-time | Runtime |
| Static methods | Can be overloaded | Hidden, not overridden |
| Final methods | Can participate in overloading | Cannot be overridden |
| Private methods | Can be overloaded | Cannot be overridden |
| Constructors | Can be overloaded | Cannot be overridden |

> **Rapid rule:** Different parameters mean **overloading**. Same signature in parent and child means **overriding**.

---

## 16. Static, Final and This

### `static`

A static member belongs to the **class**, not to an individual object.

- A static variable is shared by all instances.
- A static method can be called using the class name.
- A static method cannot directly access instance members without an object.
- Static methods participate in method hiding, not runtime overriding.

```java
class Counter {
    static int count = 0;

    Counter() {
        count++;
    }
}
```

### `final`

The effect of `final` depends on where it is used.

| Usage | Effect |
|---|---|
| Final variable | Cannot be reassigned after initialization |
| Final method | Cannot be overridden |
| Final class | Cannot be inherited |

> **Exam trap:** A final object reference cannot point to another object, but the object's mutable state may still change.

```java
final StringBuilder value = new StringBuilder("IBPS");
value.append(" SO"); // Valid
// value = new StringBuilder("New"); // Invalid
```

### `this`

`this` refers to the current object.

Common uses:

- Distinguish instance fields from parameters.
- Call another constructor using `this(...)`.
- Pass or return the current object.

```java
class User {
    String name;

    User(String name) {
        this.name = name;
    }
}
```

### `super`

`super` refers to the immediate parent-class portion of the current object.

Common uses:

- Access a parent member.
- Call a parent method.
- Invoke a parent constructor using `super(...)`.

> A constructor call using `this(...)` or `super(...)` must be the first statement in a Java constructor.

---

## 17. Access Modifiers

Access modifiers control visibility.

| Modifier | Same class | Same package | Subclass outside package | Unrelated outside package |
|---|---:|---:|---:|---:|
| `private` | Yes | No | No | No |
| Default/package-private | Yes | Yes | No | No |
| `protected` | Yes | Yes | Yes, through inheritance rules | No |
| `public` | Yes | Yes | Yes | Yes |

### Visibility Order

From most restrictive to least restrictive:

```text
private -> default -> protected -> public
```

> **Overriding rule:** An overriding method may keep or widen access, but it cannot reduce access.

---

## 18. Association, Aggregation and Composition

### Association

A general relationship between independent objects.

Example: A customer uses a bank.

### Aggregation

A weak **HAS-A** relationship in which the contained object can exist independently.

Example: A department has employees, but employees may exist independently of that department.

### Composition

A strong **HAS-A** relationship in which the contained object's lifecycle strongly depends on the container.

Example: A house contains rooms.

| Relationship | Strength | Lifecycle dependency |
|---|---|---|
| Association | General | Independent |
| Aggregation | Weak whole-part | Part can exist independently |
| Composition | Strong whole-part | Part generally depends on whole |

---

## 19. Binding

**Binding** connects a method call to the method body that will execute.

### Static or Early Binding

Resolved during compilation.

Commonly associated with:

- Overloaded methods
- Static methods
- Private methods
- Final methods

### Dynamic or Late Binding

Resolved at runtime according to the actual object's type.

Commonly associated with:

- Overridden instance methods
- Runtime polymorphism

```java
class Parent {
    void show() {
        System.out.println("Parent");
    }
}

class Child extends Parent {
    @Override
    void show() {
        System.out.println("Child");
    }
}

Parent reference = new Child();
reference.show(); // Child
```

---

## 20. Exception Handling

An **exception** is an event that interrupts the normal flow of a program.

### Error vs Exception

| Error | Exception |
|---|---|
| Usually represents a serious system or JVM problem | Represents a condition a program may handle |
| Generally not intended to be recovered from | Often recoverable |
| Example: `OutOfMemoryError` | Example: `IOException` |

### Java Exception Hierarchy

```text
Object
  -> Throwable
      -> Error
      -> Exception
          -> RuntimeException
          -> Other checked exceptions
```

### Checked vs Unchecked Exceptions

| Checked exception | Unchecked exception |
|---|---|
| Checked by compiler | Not checked at compile time |
| Must be caught or declared | Catching or declaring is not compulsory |
| Subclasses of `Exception`, excluding `RuntimeException` | Subclasses of `RuntimeException` |
| Examples: `IOException`, `SQLException` | Examples: `NullPointerException`, `ArithmeticException` |

### Common Exceptions

| Exception | Typical cause |
|---|---|
| `ArithmeticException` | Illegal arithmetic operation such as integer division by zero |
| `NullPointerException` | Accessing a member through a null reference |
| `ArrayIndexOutOfBoundsException` | Invalid array index |
| `NumberFormatException` | Invalid string-to-number conversion |
| `ClassCastException` | Invalid object type cast |
| `IOException` | Input/output failure |
| `SQLException` | Database access error |

---

## 21. `try`, `catch`, `finally`, `throw` and `throws`

### `try`

Contains code that may generate an exception.

### `catch`

Handles a matching exception.

### `finally`

Contains cleanup code and normally executes whether an exception occurs or not.

### `throw`

Explicitly throws an exception object.

### `throws`

Declares possible exceptions in a method signature.

```java
static void validateAge(int age) {
    if (age < 18) {
        throw new IllegalArgumentException("Age must be at least 18");
    }
}
```

```java
static void readFile() throws java.io.IOException {
    // Method may pass IOException to its caller.
}
```

### `throw` vs `throws`

| `throw` | `throws` |
|---|---|
| Explicitly throws an exception | Declares possible exceptions |
| Used inside a method or block | Used in a method signature |
| Followed by an exception object | Followed by exception class names |
| Throws one object at a time | Can declare multiple exception types |

### Multiple `catch` Blocks

More specific exceptions must appear before broader exceptions.

```java
try {
    int result = 10 / 0;
} catch (ArithmeticException exception) {
    System.out.println("Arithmetic problem");
} catch (Exception exception) {
    System.out.println("General problem");
}
```

Reversing these blocks would make the specific catch unreachable.

### `finally` Behavior

`finally` usually executes:

- When no exception occurs.
- When an exception is caught.
- When an exception remains uncaught.
- Even when `return` occurs inside `try` or `catch`.

It may not execute in unusual termination conditions, such as forced JVM termination.

> **Exam trap:** A return inside `finally` can suppress an earlier return or exception, but this is poor programming practice.

---

## 22. User-Defined Exceptions

A custom exception is created by extending an exception class.

```java
class InsufficientBalanceException extends Exception {
    InsufficientBalanceException(String message) {
        super(message);
    }
}
```

```java
class Account {
    private double balance = 500;

    void withdraw(double amount) throws InsufficientBalanceException {
        if (amount > balance) {
            throw new InsufficientBalanceException(
                "Insufficient balance"
            );
        }
        balance -= amount;
    }
}
```

- Extend `Exception` for a **checked** custom exception.
- Extend `RuntimeException` for an **unchecked** custom exception.

---

## 23. Garbage Collection and Memory

### Stack Memory

Generally stores:

- Method call frames
- Local variables
- References local to methods

### Heap Memory

Generally stores:

- Objects
- Arrays
- Instance data

### Garbage Collection

An object becomes **eligible for garbage collection** when it is no longer reachable through any live reference.

> **Exam trap:** Eligibility does not guarantee immediate destruction. Calling `System.gc()` only requests garbage collection.

### Common Causes of Eligibility

- Reference assigned `null`
- Reference reassigned to another object
- Object created without storing its reference
- Isolated group of mutually referencing objects with no external live reference

---

## 24. String Concepts

### String Immutability

In Java, `String` objects are **immutable**. Once created, their contents cannot be changed.

```java
String text = "IBPS";
text.concat(" SO");
System.out.println(text); // IBPS
```

The result of `concat()` was not reassigned.

```java
text = text.concat(" SO");
System.out.println(text); // IBPS SO
```

### String vs StringBuilder vs StringBuffer

| Type | Mutable | Synchronized | Typical use |
|---|---:|---:|---|
| `String` | No | Not applicable | Fixed or rarely changed text |
| `StringBuilder` | Yes | No | Fast single-threaded modifications |
| `StringBuffer` | Yes | Yes | Thread-safe mutable text |

### `==` vs `equals()`

- `==` compares primitive values or object references.
- `equals()` generally compares logical content when the class overrides it.

```java
String first = new String("IT");
String second = new String("IT");

System.out.println(first == second);      // false
System.out.println(first.equals(second)); // true
```

---

## 25. Output-Based Concepts

### Integer Division

```java
System.out.println(7 / 2);
```

Output:

```text
3
```

Both operands are integers, so the fractional part is discarded.

```java
System.out.println(7 / 2.0);
```

Output:

```text
3.5
```

### Loop Trace

```java
int total = 0;

for (int i = 1; i <= 4; i++) {
    total += i;
}

System.out.println(total);
```

Output:

```text
10
```

### Static Variable

```java
class Test {
    static int count = 0;

    Test() {
        count++;
    }

    public static void main(String[] args) {
        new Test();
        new Test();
        System.out.println(count);
    }
}
```

Output:

```text
2
```

### Runtime Polymorphism

```java
class A {
    void display() {
        System.out.println("A");
    }
}

class B extends A {
    @Override
    void display() {
        System.out.println("B");
    }
}

A object = new B();
object.display();
```

Output:

```text
B
```

### Static Method Hiding

```java
class Parent {
    static void show() {
        System.out.println("Parent");
    }
}

class Child extends Parent {
    static void show() {
        System.out.println("Child");
    }
}

Parent reference = new Child();
reference.show();
```

Output:

```text
Parent
```

Static methods are selected using the **reference type**, not the runtime object type.

### Exception Flow

```java
try {
    System.out.print("A");
    int value = 10 / 0;
    System.out.print("B");
} catch (ArithmeticException exception) {
    System.out.print("C");
} finally {
    System.out.print("D");
}
```

Output:

```text
ACD
```

`B` is skipped after the exception.

---

## 26. Common IBPS Exam Traps

1. A constructor has **no return type**. Writing `void ClassName()` creates a method, not a constructor.
2. **Return type alone** cannot overload a method.
3. A `final` method cannot be overridden, but a different parameter list may still create an overload.
4. A `private` method is not overridden because it is not inherited.
5. A static method is **hidden**, not overridden.
6. Java does not support multiple inheritance through classes.
7. An abstract class cannot be instantiated, but it can have a constructor.
8. An interface cannot have a constructor.
9. Java is always pass-by-value.
10. `finally` normally executes even when `return` is used.
11. Checked exceptions must be caught or declared.
12. `Error` and `Exception` both inherit from `Throwable`.
13. A class can implement multiple interfaces.
14. `String` is immutable; `StringBuilder` and `StringBuffer` are mutable.
15. `==` and `equals()` are not automatically equivalent for objects.
16. A default constructor is supplied only when no constructor is explicitly declared.
17. Overloading is generally compile-time polymorphism; overriding is runtime polymorphism.
18. A subclass cannot reduce an overridden method's visibility.
19. Constructors are not inherited and cannot be overridden.
20. An unreachable object is only eligible for garbage collection; collection time is not guaranteed.

---

## 27. Rapid-Recall Tables

### OOP Pillars

| Pillar | One-line recall | Typical implementation |
|---|---|---|
| Encapsulation | Bundle data and methods; control access | Private fields and public methods |
| Abstraction | Show essential behavior; hide implementation | Abstract classes and interfaces |
| Inheritance | Acquire behavior from an existing class | `extends` |
| Polymorphism | One interface, multiple forms | Overloading and overriding |

### Java Keyword Recall

| Keyword | Meaning |
|---|---|
| `class` | Defines a class |
| `new` | Creates an object |
| `this` | Refers to current object |
| `super` | Refers to immediate parent |
| `extends` | Establishes class inheritance |
| `implements` | Implements interface contracts |
| `abstract` | Marks incomplete class or method |
| `final` | Prevents reassignment, overriding, or inheritance depending on context |
| `static` | Associates member with class |
| `try` | Contains exception-prone code |
| `catch` | Handles an exception |
| `finally` | Executes cleanup code |
| `throw` | Explicitly throws an exception |
| `throws` | Declares possible exceptions |
| `class` | Defines a class |
| `new` | Creates an object |
| `this` | Refers to the current object |
| `super` | Refers to the immediate parent |
| `extends` | Establishes class inheritance |
| `implements` | Implements interface contracts |
| `abstract` | Marks an incomplete class or method |
| `final` | Prevents reassignment, overriding, or inheritance depending on context |
| `static` | Associates a member with the class |
| `try` | Contains exception-prone code |
| `catch` | Handles an exception |
| `finally` | Executes cleanup code |
| `throw` | Explicitly throws an exception |
| `throws` | Declares possible exceptions |

### Exception Recall

| Concept | Recall point |
|---|---|
| Checked exception | Compiler enforces catch or declaration |
| Unchecked exception | Subclass of `RuntimeException` |
| `throw` | Throws an exception object |
| `throws` | Declares possible exception classes |
| `finally` | Normally executes regardless of exception |
| Multiple catches | Specific exception before general exception |
| Custom checked exception | Extend `Exception` |
| Custom unchecked exception | Extend `RuntimeException` |

---

## 28. Closed-Book Active Recall

Notes band karke in questions ka answer bolo ya likho:

1. Compiler aur interpreter mein kya difference hai?
2. Procedural programming aur OOP mein kya difference hai?
3. Class aur object ko example ke saath define karo.
4. Constructor ki four properties batao.
5. Default constructor aur no-argument constructor mein kya difference hai?
6. OOP ke four pillars explain karo.
7. Encapsulation aur abstraction mein kya difference hai?
8. Abstract class aur interface compare karo.
9. Java multiple class inheritance support kyon nahi karta?
10. IS-A aur HAS-A relationship mein kya difference hai?
11. Compile-time aur runtime polymorphism kya hain?
12. Overloading ke valid parameter changes kaun se hain?
13. Return type alone overloading kyon nahi bana sakta?
14. Overriding ke five important rules batao.
15. Static method override hota hai ya hide?
16. Private aur final methods override kyon nahi hote?
17. `this` aur `super` ke uses batao.
18. Association, aggregation aur composition compare karo.
19. Checked aur unchecked exception mein kya difference hai?
20. `throw` aur `throws` mein kya difference hai?
21. `finally` kab execute hota hai?
22. Java pass-by-value hai ya pass-by-reference?
23. Stack aur heap memory mein kya store hota hai?
24. Garbage collection eligibility ka kya meaning hai?
25. `String`, `StringBuilder` aur `StringBuffer` compare karo.
26. Objects ke context mein `==` aur `equals()` kya compare karte hain?
27. Pre-increment aur post-increment ka output difference explain karo.
28. Short-circuit evaluation kya hota hai?

### Active-Recall Gate

Aage MCQs tab start karo jab:

- Kam se kam **24 of 28** answers bina notes ke sahi de sako.
- OOP ke four pillars ko examples ke saath explain kar sako.
- Overloading aur overriding ko bina table dekhe compare kar sako.
- Checked aur unchecked exceptions correctly classify kar sako.
- Programming-output questions mein increment, division aur polymorphism trace kar sako.

---

## 29. Programming-Output Solving Method

Har output-based question ke liye yahi order follow karo:

1. **Compilation check:** Syntax, access, types aur exception rules valid hain ya nahi?
2. **Initialization:** Variables aur objects ki initial values note karo.
3. **Reference vs object:** Reference type aur actual object type alag mark karo.
4. **Binding check:** Method overloaded, overridden, static ya private hai?
5. **Expression order:** Operator precedence aur increment side effects trace karo.
6. **Control flow:** Loop, condition, `break`, `continue` aur `return` follow karo.
7. **Exception flow:** Exception ke baad remaining `try` statements skip karo.
8. **Final output:** Har print operation ko exact sequence mein combine karo.

### Trace Table Template

| Step | Statement | Variable/object state | Output |
|---:|---|---|---|
| 1 | Initialization | Record values | None |
| 2 | Expression or call | Apply side effects | Record printed text |
| 3 | Branch or loop | Update state | Record printed text |
| 4 | Final statement | Final values | Final output |

> **Accuracy rule:** Mental shortcut use karne se pehle at least one written trace banao, especially `++`, inheritance aur exception-flow questions mein.

---

## 30. Practice MCQs

### Q1. Which OOP principle bundles data and the methods operating on that data?

A. Inheritance  
B. Encapsulation  
C. Polymorphism  
D. Recursion

### Q2. Which change creates valid method overloading?

A. Changing only the return type  
B. Changing only the access modifier  
C. Changing the parameter list  
D. Changing only the method body

### Q3. Runtime polymorphism in Java is primarily achieved through:

A. Constructor overloading  
B. Method overriding  
C. Static method hiding  
D. Variable shadowing

### Q4. Which method cannot be overridden?

A. Public instance method  
B. Protected instance method  
C. Final method  
D. Abstract method

### Q5. Java supports multiple inheritance directly through:

A. Classes only  
B. Constructors  
C. Interfaces  
D. Packages

### Q6. Which statement about constructors is correct?

A. Constructors are inherited.  
B. Constructors can be overridden.  
C. Constructors may be overloaded.  
D. Constructors must return `void`.

### Q7. What happens if a Java class declares a parameterized constructor but no no-argument constructor?

A. Compiler always adds a no-argument constructor.  
B. Objects cannot be created using a no-argument call unless one is explicitly added.  
C. Parameterized constructor becomes the default constructor.  
D. Class becomes abstract.

### Q8. Which relationship represents inheritance?

A. HAS-A  
B. USES-A  
C. IS-A  
D. PART-OF only

### Q9. Which option best describes composition?

A. Weak whole-part relationship  
B. Strong whole-part relationship with lifecycle dependency  
C. Method-name reuse  
D. Multiple inheritance

### Q10. What is the result?

```java
int x = 5;
int y = x++;
System.out.println(x + " " + y);
```

A. `5 5`  
B. `5 6`  
C. `6 5`  
D. `6 6`

### Q11. What is printed?

```java
System.out.println(9 / 2);
```

A. `4`  
B. `4.0`  
C. `4.5`  
D. Compilation error

### Q12. What is printed?

```java
class Parent {
    void show() {
        System.out.print("P");
    }
}

class Child extends Parent {
    @Override
    void show() {
        System.out.print("C");
    }
}

Parent value = new Child();
value.show();
```

A. `P`  
B. `C`  
C. `PC`  
D. Compilation error

### Q13. What is selected for an overridden instance method?

A. Method based only on reference type  
B. Method based on runtime object type  
C. Parent method in every case  
D. Method with the smallest return type

### Q14. Static methods with the same signature in parent and child classes demonstrate:

A. Runtime overriding  
B. Constructor chaining  
C. Method hiding  
D. Dynamic binding

### Q15. Which keyword explicitly generates an exception?

A. `throws`  
B. `throw`  
C. `catch`  
D. `finally`

### Q16. Which keyword declares potential exceptions in a method signature?

A. `throws`  
B. `throw`  
C. `try`  
D. `final`

### Q17. Which is an unchecked exception?

A. `IOException`  
B. `SQLException`  
C. `ArithmeticException`  
D. `ClassNotFoundException`

### Q18. In multiple `catch` blocks, which order is correct?

A. General exception before specific exception  
B. Specific exception before general exception  
C. Order never matters  
D. Checked exception must always be last

### Q19. What is printed?

```java
try {
    System.out.print("A");
    int x = 5 / 0;
    System.out.print("B");
} catch (ArithmeticException exception) {
    System.out.print("C");
} finally {
    System.out.print("D");
}
```

A. `ABCD`  
B. `ACD`  
C. `ADC`  
D. `CD`

### Q20. Which statement about Java parameter passing is correct?

A. Primitives use pass-by-value, while objects use pass-by-reference.  
B. Java always uses pass-by-reference.  
C. Java always uses pass-by-value.  
D. Java uses pass-by-name.

### Q21. Which object is eligible for garbage collection?

A. An object referenced by a live static field  
B. An object reachable from a live thread  
C. An object with no reachable live reference  
D. Every object after a method call

### Q22. Which class is mutable and generally preferred for single-threaded string modification?

A. `String`  
B. `StringBuilder`  
C. `StringBuffer`  
D. `Character`

### Q23. For ordinary objects, `==` generally compares:

A. Logical content  
B. Reference identity  
C. Hash-code equality only  
D. Object fields recursively

### Q24. Which statement about abstract classes is correct?

A. They cannot have constructors.  
B. They can be instantiated directly.  
C. They may contain abstract and concrete methods.  
D. All their methods must be static.

### Q25. What happens in short-circuit `A || B` when A is true?

A. B is always evaluated.  
B. B is not evaluated.  
C. Compilation fails.  
D. A becomes false.

---

## 31. MCQ Answer Key and Explanations

| Q | Answer | Explanation |
|---:|:---:|---|
| 1 | B | Encapsulation bundles data and behavior while controlling access. |
| 2 | C | Overloading requires a different parameter list. |
| 3 | B | Overridden instance methods provide runtime polymorphism. |
| 4 | C | A final method cannot be overridden. |
| 5 | C | A class can implement multiple interfaces. |
| 6 | C | Constructors can have different parameter lists. |
| 7 | B | The compiler adds no default constructor once any constructor is declared. |
| 8 | C | Inheritance represents an IS-A relationship. |
| 9 | B | Composition is a strong whole-part relationship. |
| 10 | C | Post-increment assigns 5 to `y`, then changes `x` to 6. |
| 11 | A | Integer division discards the fractional part. |
| 12 | B | Dynamic dispatch selects `Child.show()`. |
| 13 | B | Overridden instance methods are selected through runtime object type. |
| 14 | C | Static methods are hidden rather than overridden. |
| 15 | B | `throw` explicitly throws an exception object. |
| 16 | A | `throws` declares possible exceptions. |
| 17 | C | `ArithmeticException` extends `RuntimeException`. |
| 18 | B | A broad catch first would make a narrower catch unreachable. |
| 19 | B | `B` is skipped; the catch prints C and `finally` prints D. |
| 20 | C | Java always passes a copied value, including copied object-reference values. |
| 21 | C | Unreachable objects become eligible for garbage collection. |
| 22 | B | `StringBuilder` is mutable and unsynchronized. |
| 23 | B | For references, `==` generally checks whether both refer to the same object. |
| 24 | C | Abstract classes may contain both abstract and implemented methods. |
| 25 | B | Once A is true, the OR expression is already true. |

### Practice Accuracy Gate

| Score | Action |
|---:|---|
| 22-25 correct | Proceed to timed question bank |
| 19-21 correct | Review wrong concepts, then retest |
| 15-18 correct | Repeat active recall and examples |
| Below 15 | Revisit OOP, overriding and exceptions before testing |

---

## 32. Error Classification

Har wrong aur guessed-correct answer ko ek category do:

| Error type | Meaning | Repair action |
|---|---|---|
| Concept gap | Rule ya definition nahi aati thi | Relevant note revise karke explain karo |
| Rule confusion | Similar rules mix hue | Comparison table bina notes recreate karo |
| Output-tracing error | State ya control flow galat trace hua | Step-by-step trace table banao |
| Language trap | Java-specific rule miss hua | Java traps rapid-recall list revise karo |
| Exception-flow error | `try-catch-finally` sequence galat | Execution path manually mark karo |
| Careless reading | `not`, `except`, output ya modifier miss hua | Stem ke command word ko underline karo |
| Guessing | Evidence ke bina option choose kiya | Blind guessing avoid karke elimination reason likho |
| Time-pressure error | Correct concept tha, application slow thi | Same pattern ke five timed questions karo |

### Error-Log Entry Template

```markdown
## Error ID: D6-IT05-001

- Question ID:
- Subtopic:
- Attempted answer:
- Correct answer:
- Confidence: Low / Medium / High
- Error type:
- Why my answer was wrong:
- Correct rule:
- Similar trap:
- Repair action:
- Retest date:
- Retest result:
```

> **Mandatory:** Guessed-correct answers ko bhi error log mein add karo. Correct answer with incorrect reasoning mastery nahi hoti.

---

## 33. Day 6 IT_05 Execution Checklist

1. **Diagnostic recall - 15 minutes**
   - OOP pillars
   - Overloading vs overriding
   - Constructors
   - Access modifiers
   - Exception keywords

2. **Concise-notes pass - 60 to 75 minutes**
   - Programming fundamentals
   - OOP concepts
   - Exception handling
   - Output traps

3. **Closed-book recall - 25 minutes**
   - Complete the 28 recall questions.
   - Target at least 24 correct.

4. **Programming/OOP MCQs - 30 questions**
   - Recommended time: 24 minutes.
   - Do not use notes during the attempt.

5. **Wrong and guessed-correct review - 25 to 35 minutes**
   - Classify every error.
   - Write the exact governing rule.

6. **Weak-area retest - 10 questions**
   - Target at least 9 correct.
   - Use new questions, not immediate memorized repetitions.

### IT_05 Completion Gate

- [ ] Four OOP pillars examples ke saath explain kiye.
- [ ] Overloading aur overriding ka difference bina notes recall kiya.
- [ ] Constructor, method aur abstract-class rules clear hain.
- [ ] Static hiding aur dynamic overriding differentiate kiya.
- [ ] Checked aur unchecked exceptions classify kiye.
- [ ] `throw`, `throws` aur `finally` correctly explain kiye.
- [ ] At least 30 Programming/OOP questions attempt kiye.
- [ ] Har wrong aur guessed-correct answer review kiya.
- [ ] Direct Programming/OOP accuracy at least **80%** hai.

---

## 34. Final One-Minute Revision

```text
Class = blueprint; object = instance.
Encapsulation = bundling plus controlled access.
Abstraction = essential interface, hidden implementation.
Inheritance = IS-A and code acquisition.
Polymorphism = one interface, multiple forms.

Overloading:
- Same name
- Different parameters
- Compile-time
- Return type alone insufficient

Overriding:
- Parent-child relationship
- Same signature
- Runtime
- Access cannot be reduced
- Final/private methods are not overridden
- Static methods are hidden
- Constructors cannot be overridden

Exception:
- Checked = catch or declare
- Unchecked = RuntimeException
- throw = throw object
- throws = declare classes
- finally = normally executes

Java:
- Always pass-by-value
- String is immutable
- StringBuilder is mutable and unsynchronized
- == usually compares object references
- equals() may compare logical content
- Unreachable object becomes GC-eligible
```

---

## 35. Notes Completion Status

| Requirement | Status |
|---|---|
| Programming fundamentals | Complete |
| OOP pillars | Complete |
| Overloading and overriding | Complete |
| Constructors and inheritance | Complete |
| Abstraction and interfaces | Complete |
| Exception handling | Complete |
| Output-based concepts | Complete |
| Active-recall prompts | Complete |
| Practice MCQs | Complete |
| Error-review framework | Complete |