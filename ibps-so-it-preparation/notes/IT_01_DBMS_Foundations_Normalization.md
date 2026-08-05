# DBMS Foundations, Functional Dependencies and Normalization

**Topic ID:** `IT_01`  
**Covered subtopics:** `IT_01_01` to `IT_01_07`  
**Exam:** IBPS SO IT Officer Scale-I  
**Purpose:** Concise first-pass notes for conceptual MCQs, dependency analysis and normalization problems.

---

## 1. DBMS Fundamentals

A **Database Management System (DBMS)** is software used to define, create, store, retrieve, update and control access to data.

A database stores related data systematically, while a DBMS provides the mechanisms needed to manage that data.

### DBMS responsibilities

- **Data definition:** Creating schemas, tables, constraints and relationships.
- **Data manipulation:** Inserting, updating, deleting and retrieving records.
- **Security:** Controlling access through authentication and authorization.
- **Integrity:** Ensuring that stored data follows defined rules.
- **Concurrency control:** Coordinating simultaneous database operations.
- **Recovery:** Restoring consistent data after a failure.
- **Data independence:** Allowing changes at one schema level without unnecessarily affecting higher levels.

### DBMS versus file system

| Basis | File system | DBMS |
|---|---|---|
| Redundancy | Usually higher | Controlled |
| Consistency | Difficult to maintain | Enforced using centralized rules |
| Concurrency | Limited control | Transaction and locking support |
| Security | Primarily file-level | Fine-grained access control |
| Integrity | Application-dependent | Constraints supported |
| Recovery | Usually manual or limited | Backup, logging and recovery mechanisms |
| Data independence | Weak | Supported through schema levels |
| Query capability | Custom programs required | Declarative query languages available |

**Exam trap:** A DBMS reduces redundancy, but it does not necessarily eliminate every duplicate value. Some redundancy may be intentional for performance or availability.

---

## 2. Data Abstraction

Data abstraction hides unnecessary implementation details from users.

The three principal abstraction levels are:

1. **Physical level**
2. **Logical level**
3. **View level**

### Physical or internal level

The physical level describes **how data is actually stored**.

It may include:

- File organization
- Record placement
- Indexes
- Storage blocks
- Access paths
- Compression and partitioning details

### Logical or conceptual level

The logical level describes **what data is stored and how different data items are related**.

It includes:

- Entities
- Attributes
- Relationships
- Tables
- Constraints
- Overall database structure

### View or external level

The view level describes the **portion of the database visible to a particular user or application**.

Different users may have different views of the same conceptual database.

### Quick comparison

| Level | Main question | Example |
|---|---|---|
| Physical | How is data stored? | Index, data page, file organization |
| Logical | What is stored? | Employee relation and its attributes |
| View | What can a user see? | Payroll view visible only to HR |

**Memory rule:** Physical means *how*, logical means *what*, and view means *which portion*.

---

## 3. Three-Schema Architecture

The ANSI/SPARC architecture separates a database into three schemas.

```text
External schemas
       |
       v
Conceptual schema
       |
       v
 Internal schema
       |
       v
 Physical storage
```

### External schema

An external schema defines a user-specific database view. A database may have multiple external schemas.

### Conceptual schema

The conceptual schema defines the complete logical structure of the database. There is normally one global conceptual schema for the database.

### Internal schema

The internal schema defines storage structures, file organizations and access paths.

### Mappings

Two important mappings connect these schemas:

- **External-conceptual mapping:** Connects user views with the conceptual schema.
- **Conceptual-internal mapping:** Connects the logical structure with physical storage.

These mappings help provide data independence.

---

## 4. Data Independence

**Data independence** is the ability to modify one schema level without requiring unnecessary changes at the next higher level.

### Physical data independence

Physical data independence allows the **internal schema** to change without changing the conceptual schema or application programs.

Examples:

- Creating or removing an index
- Changing file organization
- Moving data to different storage
- Changing block size
- Introducing partitioning without changing the logical model

### Logical data independence

Logical data independence allows the **conceptual schema** to change without changing external schemas or application programs.

Examples:

- Adding a new attribute
- Adding a new relation
- Splitting an existing relation while preserving compatible views
- Modifying a relationship at the logical level

### Comparison

| Property | Physical data independence | Logical data independence |
|---|---|---|
| Changed level | Internal schema | Conceptual schema |
| Protected level | Conceptual and external levels | External schemas and applications |
| Typical change | Index or file organization | Table, attribute or relationship |
| Relative difficulty | Easier to achieve | Harder to achieve |

**Exam trap:** Logical data independence is generally harder to achieve because applications and views often depend directly on the logical structure.

---

## 5. Database Models

A **data model** defines the concepts used to describe data, relationships and constraints.

Common models include:

- **Hierarchical model:** Organizes records as a tree.
- **Network model:** Supports graph-like records with multiple parent relationships.
- **Relational model:** Organizes data into relations or tables.
- **Entity-relationship model:** Represents a database conceptually using entities, attributes and relationships.
- **Object-oriented model:** Stores data as objects with state and behavior.

For most IBPS-level questions, the **relational model and ER model** are the most important.

---

# ER Model

## 6. Entity and Entity Set

An **entity** is a distinguishable real-world object about which data is stored.

Examples:

- A particular customer
- A particular bank account
- A specific employee

An **entity set** is a collection of similar entities.

Examples:

- All customers
- All accounts
- All employees

### Strong entity

A strong entity has its own primary key and can be uniquely identified independently.

### Weak entity

A weak entity:

- Does not have a complete key of its own.
- Depends on an owner or strong entity for identification.
- Has a **partial key**, also called a discriminator.
- Participates totally in its identifying relationship.

The key of a weak entity is usually formed by combining:

```text
Owner entity's primary key + weak entity's partial key
```

**Exam trap:** A weak entity may have attributes, including a partial key, but it lacks a sufficient independent primary key.

---

## 7. Attributes

An **attribute** represents a property of an entity or relationship.

### Simple attribute

A simple or atomic attribute cannot be meaningfully divided.

Example: `Salary`

### Composite attribute

A composite attribute can be divided into smaller components.

Example:

```text
Address -> House number, Street, City, PIN code
```

### Single-valued attribute

A single-valued attribute has one value for an entity.

Example: `DateOfBirth`

### Multivalued attribute

A multivalued attribute may have multiple values for one entity.

Example: `PhoneNumber`

In ER notation, a multivalued attribute is represented by a **double ellipse**.

### Derived attribute

A derived attribute is computed from other attributes.

Example:

```text
Age derived from DateOfBirth
```

A derived attribute is generally shown using a **dashed ellipse**.

### Key attribute

A key attribute uniquely identifies entities in an entity set. It is generally underlined in an ER diagram.

### Stored versus derived attributes

A stored attribute is physically retained, while a derived attribute is calculated when required.

**Common trap:** Composite and multivalued describe different properties. An address can be composite but single-valued; phone numbers can be simple but multivalued.

---

## 8. Relationships

A **relationship** represents an association among entities.

Examples:

- Customer owns Account.
- Employee works for Department.
- Student enrolls in Course.

A **relationship set** is a collection of similar relationships.

### Relationship degree

The degree of a relationship is the number of participating entity sets.

| Degree | Name | Example |
|---:|---|---|
| 1 | Unary or recursive | Employee supervises Employee |
| 2 | Binary | Customer owns Account |
| 3 | Ternary | Supplier supplies Part to Project |

**Exam trap:** The degree of a relationship is not the same as the degree of a relation. In the relational model, degree means the number of attributes.

---

## 9. Cardinality Ratios

Cardinality describes the maximum number of entities that may participate in a relationship.

### One-to-one

Each entity in one set is related to at most one entity in the other set, and vice versa.

```text
Person 1 ----- 1 Passport
```

### One-to-many

One entity from the first set may be associated with multiple entities from the second set.

```text
Department 1 ----- N Employee
```

### Many-to-one

Multiple entities from the first set may be associated with one entity in the second set.

```text
Employee N ----- 1 Department
```

### Many-to-many

Multiple entities on both sides may be associated.

```text
Student M ----- N Course
```

A many-to-many relationship is usually implemented using an **associative or junction relation** containing foreign keys from both participating relations.

---

## 10. Participation Constraints

Participation specifies the minimum participation of an entity set in a relationship.

### Total participation

Every entity in the entity set must participate in the relationship.

It is represented by a **double line** in traditional ER notation.

Example: Every dependent must be related to an employee.

### Partial participation

Some entities may not participate in the relationship.

It is represented by a **single line**.

### Cardinality versus participation

| Constraint | Describes |
|---|---|
| Cardinality | Maximum participation |
| Participation | Minimum participation |

**Exam trap:** One-to-many describes maximum participation, whereas total or partial describes minimum participation.

---

## 11. Generalization, Specialization and Aggregation

### Specialization

Specialization is a **top-down** process in which a general entity is divided into more specific subentities.

```text
Employee
  -> Manager
  -> Engineer
```

### Generalization

Generalization is a **bottom-up** process in which similar lower-level entities are combined into a general supertype.

```text
SavingsAccount + CurrentAccount -> Account
```

### Inheritance

Subentities inherit attributes and relationships from their superentity.

### Disjoint versus overlapping

- **Disjoint:** An entity may belong to only one subtype.
- **Overlapping:** An entity may belong to more than one subtype.

### Total versus partial specialization

- **Total specialization:** Every supertype entity must belong to at least one subtype.
- **Partial specialization:** A supertype entity may belong to no subtype.

### Aggregation

Aggregation treats a relationship set as a higher-level entity so that it can participate in another relationship.

**Memory rule:** Specialization splits; generalization combines.

---

# Relational Model

## 12. Relational Terminology

A **relation** is a table-like logical structure consisting of tuples and attributes.

| Relational term | Common equivalent |
|---|---|
| Relation | Table |
| Tuple | Row or record |
| Attribute | Column or field |
| Domain | Set of permitted values |
| Relation schema | Relation name plus attribute definitions |
| Relation instance | Current set of tuples |
| Degree or arity | Number of attributes |
| Cardinality | Number of tuples |

Suppose:

```text
EMPLOYEE(EmpID, Name, Department, Salary)
```

If the relation contains 100 tuples:

- Degree = 4
- Cardinality = 100

**Exam trap:** In an ER relationship, cardinality means one-to-one, one-to-many and similar participation limits. In a relation, cardinality means the number of tuples.

---

## 13. Properties of a Relation

Under the formal relational model:

- Each cell contains one atomic value.
- Values in a column come from the same domain.
- Attribute names within a relation are distinct.
- Duplicate tuples are not allowed.
- Tuple order has no logical significance.
- Attribute order has no logical significance.
- A relation represents a set of tuples.

Practical SQL tables can behave differently because SQL may permit duplicate rows unless constraints or `DISTINCT` are used. Relational theory and SQL implementation should not be treated as perfectly identical.

---

## 14. Schema, Instance and Database State

### Relation schema

A relation schema describes the relation's structure.

Example:

```text
STUDENT(StudentID, Name, CourseID)
```

### Relation instance

A relation instance is the actual set of tuples present at a particular time.

### Database schema

The database schema is the overall logical design and changes relatively infrequently.

### Database state

The database state is the current content of the database and changes as operations are performed.

**Memory rule:** Schema is the design; instance or state is the current data.

---

## 15. NULL Values

A `NULL` value may represent:

- Unknown information
- Unavailable information
- Not-yet-recorded information
- Inapplicable information

`NULL` is not automatically equivalent to:

- Zero
- An empty string
- False
- A blank character

In SQL, comparisons involving `NULL` use three-valued logic and often produce `UNKNOWN`. SQL-related details are covered more fully in the Day 2 notes.

---

# Keys

## 16. Super Key

A **super key** is any set of one or more attributes that uniquely identifies each tuple in a relation.

If `EmpID` uniquely identifies employees, then all of these may be super keys:

```text
{EmpID}
{EmpID, Name}
{EmpID, Department}
```

A super key may contain unnecessary attributes.

---

## 17. Candidate Key

A **candidate key** is a minimal super key.

It must satisfy:

1. **Uniqueness:** It uniquely identifies every tuple.
2. **Minimality:** Removing any attribute destroys uniqueness.

A relation may have multiple candidate keys.

**Exam trap:** Minimal does not mean the fewest characters or smallest numeric value. It means no proper subset remains a super key.

---

## 18. Primary and Alternate Keys

A **primary key** is the candidate key selected as the principal identifier.

Properties normally expected from a primary key:

- Unique
- Not `NULL`
- Stable
- Minimal

Candidate keys not selected as the primary key are called **alternate keys**.

```text
Candidate keys = Primary key + Alternate keys
```

---

## 19. Composite Key

A **composite key** contains more than one attribute.

Example:

```text
ENROLLMENT(StudentID, CourseID, Semester)
```

If a student can enroll in a course once per semester, the key may be:

```text
{StudentID, CourseID, Semester}
```

A composite key can be a candidate key, primary key, alternate key or foreign key, depending on its role.

---

## 20. Foreign Key

A **foreign key** is an attribute or set of attributes in one relation that references a candidate key, usually the primary key, of another relation or sometimes the same relation.

Example:

```text
DEPARTMENT(DeptID, DeptName)
EMPLOYEE(EmpID, Name, DeptID)
```

`EMPLOYEE.DeptID` is a foreign key referencing `DEPARTMENT.DeptID`.

Important facts:

- Foreign-key values may repeat.
- A foreign key is not required to be unique.
- A foreign key may be `NULL` unless prohibited by another constraint.
- A foreign key may be composite.
- A self-referencing foreign key is possible.

Example of self-reference:

```text
EMPLOYEE(EmpID, Name, ManagerID)
```

`ManagerID` may reference `EmpID` in the same relation.

---

## 21. Surrogate and Natural Keys

### Natural key

A natural key uses attributes with real-world meaning.

Examples:

- Account number
- Employee code
- Email address, if guaranteed unique and stable

### Surrogate key

A surrogate key is an artificial identifier created specifically for the database.

Examples:

- Auto-incremented ID
- Generated UUID

A surrogate key can simplify references, but it does not automatically enforce the uniqueness of real-world business attributes. Such attributes may still need a `UNIQUE` constraint.

---

## 22. Prime and Non-Prime Attributes

A **prime attribute** belongs to at least one candidate key.

A **non-prime attribute** does not belong to any candidate key.

This distinction is essential for 2NF, 3NF and BCNF questions.

**Exam trap:** A prime attribute need not belong to the selected primary key. Membership in any candidate key is sufficient.

---

## 23. Key Summary

| Key | Definition |
|---|---|
| Super key | Any attribute set that uniquely identifies tuples |
| Candidate key | Minimal super key |
| Primary key | Chosen candidate key |
| Alternate key | Candidate key not chosen as primary |
| Composite key | Key containing multiple attributes |
| Foreign key | Attribute set referencing a key in another or the same relation |
| Natural key | Meaningful real-world identifier |
| Surrogate key | Artificially generated identifier |

---

# Integrity Constraints

## 24. Domain Constraint

A domain constraint requires an attribute value to come from its permitted domain.

A domain may define:

- Data type
- Range
- Format
- Permitted value set

Examples:

```text
Age must be an integer from 18 to 60.
Status must be one of ACTIVE, INACTIVE or CLOSED.
```

---

## 25. Key Constraint

A key constraint requires candidate-key values to be unique.

No two distinct tuples can have the same value for a candidate key.

---

## 26. Entity Integrity

The **entity-integrity constraint** requires every component of a primary key to be non-`NULL`.

Reason: A primary key identifies each tuple. An unknown primary-key value would make identification unreliable.

**Exam trap:** Entity integrity specifically concerns the primary key, not every attribute.

---

## 27. Referential Integrity

Referential integrity requires each non-`NULL` foreign-key value to match an existing referenced key value.

If:

```text
EMPLOYEE.DeptID -> DEPARTMENT.DeptID
```

then an employee's non-`NULL` `DeptID` must exist in `DEPARTMENT`.

A valid foreign-key value is normally either:

- A matching referenced-key value, or
- `NULL`, when `NULL` is allowed

---

## 28. Cascading and Referential Actions

When a referenced row is updated or deleted, the DBMS can apply a referential action.

| Action | Effect |
|---|---|
| `CASCADE` | Propagates the update or deletion to referencing rows |
| `SET NULL` | Sets the foreign-key value to `NULL` |
| `SET DEFAULT` | Replaces the foreign-key value with its default |
| `RESTRICT` | Rejects the operation when dependent rows exist |
| `NO ACTION` | Requires the constraint to be satisfied; timing can depend on the DBMS |

### Example

If a department is deleted:

- `ON DELETE CASCADE`: Employees referencing it may also be deleted.
- `ON DELETE SET NULL`: Their `DeptID` becomes `NULL`.
- `ON DELETE RESTRICT`: Deletion is rejected while employees reference it.

**Common trap:** `CASCADE` does not always mean update only. Separate actions can be specified for `ON UPDATE` and `ON DELETE`.

---

# Functional Dependencies

## 29. Functional Dependency

For a relation schema `R`, a functional dependency:

$$
X \rightarrow Y
$$

means that if two valid tuples agree on all attributes in `X`, they must also agree on all attributes in `Y`.

`X` is called the **determinant**, and `Y` is functionally dependent on `X`.

Example:

$$
EmployeeID \rightarrow EmployeeName, Department
$$

The dependency is a rule about all valid relation states, not merely a pattern noticed accidentally in the current sample data.

---

## 30. Trivial and Non-Trivial Dependencies

### Trivial functional dependency

A functional dependency is trivial when:

$$
Y \subseteq X
$$

Examples:

$$
\{A,B\} \rightarrow A
$$

$$
\{A,B\} \rightarrow \{A,B\}
$$

### Non-trivial functional dependency

A functional dependency is non-trivial when:

$$
Y \nsubseteq X
$$

Example:

$$
A \rightarrow B
$$

### Completely non-trivial dependency

A dependency is completely non-trivial when:

$$
X \cap Y = \varnothing
$$

Example:

$$
\{A,B\} \rightarrow \{C,D\}
$$

---

## 31. Full Functional Dependency

`Y` is fully functionally dependent on `X` when:

- $$X \rightarrow Y$$ holds, and
- No proper subset of `X` determines `Y`.

Example:

$$
\{StudentID, CourseID\} \rightarrow Grade
$$

If neither `StudentID` nor `CourseID` alone determines `Grade`, then `Grade` is fully dependent on the composite determinant.

---

## 32. Partial Dependency

A partial dependency exists when a non-prime attribute depends on a proper subset of a composite candidate key.

Suppose:

```text
ENROLLMENT(StudentID, CourseID, StudentName, CourseName, Grade)
```

Candidate key:

$$
\{StudentID, CourseID\}
$$

Dependencies:

$$
StudentID \rightarrow StudentName
$$

$$
CourseID \rightarrow CourseName
$$

$$
\{StudentID, CourseID\} \rightarrow Grade
$$

`StudentName` and `CourseName` are partially dependent on the composite key.

**Key point:** Partial dependency is relevant when a candidate key is composite. A single-attribute key has no non-empty proper subset.

---

## 33. Transitive Dependency

A transitive dependency occurs when one attribute determines another through an intermediate attribute.

If:

$$
X \rightarrow Y
$$

and:

$$
Y \rightarrow Z
$$

then:

$$
X \rightarrow Z
$$

by transitivity.

Example:

$$
EmployeeID \rightarrow DeptID
$$

$$
DeptID \rightarrow DeptName
$$

Therefore:

$$
EmployeeID \rightarrow DeptName
$$

For 3NF analysis, the problematic pattern usually involves a non-prime attribute determining another non-prime attribute.

---

## 34. Armstrong's Axioms

Armstrong's axioms are sound and complete inference rules for functional dependencies.

### Reflexivity

If:

$$
Y \subseteq X
$$

then:

$$
X \rightarrow Y
$$

### Augmentation

If:

$$
X \rightarrow Y
$$

then:

$$
XZ \rightarrow YZ
$$

### Transitivity

If:

$$
X \rightarrow Y
$$

and:

$$
Y \rightarrow Z
$$

then:

$$
X \rightarrow Z
$$

### Derived rules

#### Union

If:

$$
X \rightarrow Y
$$

and:

$$
X \rightarrow Z
$$

then:

$$
X \rightarrow YZ
$$

#### Decomposition

If:

$$
X \rightarrow YZ
$$

then:

$$
X \rightarrow Y
$$

and:

$$
X \rightarrow Z
$$

#### Pseudotransitivity

If:

$$
X \rightarrow Y
$$

and:

$$
WY \rightarrow Z
$$

then:

$$
WX \rightarrow Z
$$

---

## 35. Attribute Closure

The closure of an attribute set `X`, written as:

$$
X^+
$$

is the set of all attributes functionally determined by `X` under a given set of dependencies.

### Uses of closure

- Checking whether `X` is a super key
- Finding candidate keys
- Testing whether a functional dependency is implied
- Supporting normalization analysis

### Closure procedure

1. Initialize $$X^+ = X$$.
2. Find every dependency $$A \rightarrow B$$ for which $$A \subseteq X^+$$.
3. Add `B` to $$X^+$$.
4. Repeat until no new attribute can be added.

### Solved example

Let:

```text
R(A, B, C, D, E)
```

and:

$$
F = \{A \rightarrow B,\ B \rightarrow C,\ AC \rightarrow D,\ D \rightarrow E\}
$$

Find $$A^+$$.

Start:

$$
A^+ = \{A\}
$$

Using $$A \rightarrow B$$:

$$
A^+ = \{A,B\}
$$

Using $$B \rightarrow C$$:

$$
A^+ = \{A,B,C\}
$$

Because `A` and `C` are now available, use $$AC \rightarrow D$$:

$$
A^+ = \{A,B,C,D\}
$$

Using $$D \rightarrow E$$:

$$
A^+ = \{A,B,C,D,E\}
$$

Therefore, `A` determines every attribute and is a **super key**. Since no proper subset of `{A}` exists except the empty set, `A` is also a candidate key if the empty set does not determine all attributes.

---

## 36. Finding Candidate Keys

A candidate key must be:

- A super key
- Minimal

### Practical method

1. Identify attributes that never appear on the right-hand side of any non-trivial FD. Such attributes generally must be included in every candidate key.
2. Compute closure.
3. Add necessary attributes until the closure includes all relation attributes.
4. Remove attributes one at a time to verify minimality.
5. Explore alternatives that can determine one another.

### Solved example

Let:

```text
R(A, B, C, D)
```

with:

$$
F = \{A \rightarrow B,\ B \rightarrow A,\ C \rightarrow D\}
$$

`C` never appears on a right-hand side, so every candidate key must include `C`.

Check `{A,C}`:

- `A` gives `B`.
- `C` gives `D`.
- Therefore:

$$
(AC)^+ = \{A,B,C,D\}
$$

So `{A,C}` is a candidate key.

Check `{B,C}`:

- `B` gives `A`.
- `C` gives `D`.
- Therefore:

$$
(BC)^+ = \{A,B,C,D\}
$$

So `{B,C}` is also a candidate key.

Candidate keys:

$$
\{A,C\},\{B,C\}
$$

Prime attributes are `A`, `B` and `C`. `D` is non-prime.

---

## 37. Equivalence and Minimal Cover

Two FD sets are equivalent if they imply the same dependencies.

A **minimal cover**, also called a canonical cover in many exam contexts, is an equivalent FD set having:

- A single attribute on the right side of each FD
- No extraneous attribute on any left side
- No redundant FD

### General procedure

1. Split right-hand sides.
2. Remove extraneous left-hand-side attributes.
3. Remove redundant dependencies.
4. Optionally combine dependencies with the same determinant for presentation.

Example:

$$
A \rightarrow BC
$$

is first split into:

$$
A \rightarrow B
$$

$$
A \rightarrow C
$$

---

# Normalization

## 38. Purpose of Normalization

Normalization organizes relations to reduce undesirable redundancy and prevent anomalies.

### Insertion anomaly

A fact cannot be stored without storing an unrelated fact.

### Update anomaly

The same fact appears in multiple tuples and must be changed in every location.

### Deletion anomaly

Deleting one fact unintentionally removes another useful fact.

Normalization decomposes a relation into smaller relations while aiming to preserve correctness.

---

## 39. First Normal Form

A relation is in **First Normal Form (1NF)** when each attribute contains atomic values and repeating groups are absent.

A cell should not contain:

```text
PhoneNumbers = "9876..., 9123..."
```

A typical correction is to create a separate relation:

```text
CUSTOMER(CustomerID, Name)
CUSTOMER_PHONE(CustomerID, PhoneNumber)
```

### Important nuance

Atomicity depends on the intended domain and usage. For exam purposes, a value that stores multiple independent values in one cell generally violates 1NF.

**1NF removes:** Repeating groups and multivalued cells.  
**1NF does not automatically remove:** Partial or transitive dependencies.

---

## 40. Second Normal Form

A relation is in **Second Normal Form (2NF)** if:

1. It is in 1NF.
2. Every non-prime attribute is fully functionally dependent on every candidate key.

2NF eliminates problematic **partial dependencies** of non-prime attributes on candidate keys.

### Automatic 2NF case

If every candidate key is a single attribute, partial dependency on a proper subset cannot occur. Therefore, a 1NF relation with only single-attribute candidate keys is automatically in 2NF.

### Solved decomposition

Relation:

```text
ENROLLMENT(StudentID, CourseID, StudentName, CourseName, Grade)
```

Dependencies:

$$
StudentID \rightarrow StudentName
$$

$$
CourseID \rightarrow CourseName
$$

$$
\{StudentID,CourseID\} \rightarrow Grade
$$

Candidate key:

$$
\{StudentID,CourseID\}
$$

Partial dependencies violate 2NF.

Decompose into:

```text
STUDENT(StudentID, StudentName)
COURSE(CourseID, CourseName)
ENROLLMENT(StudentID, CourseID, Grade)
```

---

## 41. Third Normal Form

A relation is in **Third Normal Form (3NF)** if, for every non-trivial functional dependency:

$$
X \rightarrow A
$$

at least one of the following is true:

- `X` is a super key, or
- `A` is a prime attribute.

This is the formal 3NF test.

A common simplified statement is:

> A relation is in 2NF and has no transitive dependency of a non-prime attribute on a candidate key.

The formal test is safer when multiple candidate keys exist.

### Solved decomposition

Relation:

```text
EMPLOYEE(EmpID, EmpName, DeptID, DeptName)
```

Dependencies:

$$
EmpID \rightarrow EmpName, DeptID
$$

$$
DeptID \rightarrow DeptName
$$

Candidate key: `EmpID`

There is a transitive dependency:

$$
EmpID \rightarrow DeptID \rightarrow DeptName
$$

Decompose into:

```text
EMPLOYEE(EmpID, EmpName, DeptID)
DEPARTMENT(DeptID, DeptName)
```

---

## 42. Boyce-Codd Normal Form

A relation is in **Boyce-Codd Normal Form (BCNF)** if, for every non-trivial dependency:

$$
X \rightarrow Y
$$

`X` is a super key.

BCNF is stricter than 3NF.

```text
BCNF => 3NF => 2NF => 1NF
```

The reverse implications do not necessarily hold.

---

## 43. 3NF versus BCNF

| Condition | 3NF | BCNF |
|---|---|---|
| Determinant must be a super key | Not always | Yes |
| Prime attribute exception | Allowed | Not allowed |
| Strength | Weaker | Stronger |
| Dependency preservation | Often easier | May be lost during decomposition |
| Redundancy removal | Strong | Stronger |

### Classic 3NF but not BCNF example

Let:

```text
R(Student, Course, Instructor)
```

with dependencies:

$$
\{Student,Course\} \rightarrow Instructor
$$

$$
Instructor \rightarrow Course
$$

Candidate keys:

$$
\{Student,Course\}
$$

and:

$$
\{Student,Instructor\}
$$

Every attribute is prime because each belongs to at least one candidate key.

For:

$$
Instructor \rightarrow Course
$$

- `Instructor` is not a super key.
- `Course` is prime.

Therefore, the dependency satisfies 3NF but violates BCNF.

**Exam trap:** A relation can satisfy 3NF even when a determinant is not a super key, provided the dependent attribute is prime.

---

## 44. Highest Normal Form Method

When asked to find the highest normal form:

1. Identify all candidate keys.
2. Mark prime and non-prime attributes.
3. Confirm 1NF.
4. Check partial dependencies for 2NF.
5. Apply the formal 3NF test to every non-trivial FD.
6. Apply the BCNF test to every non-trivial FD.
7. Stop at the first violated normal form.

### Quick decision table

| Check | If violated |
|---|---|
| Atomic values | Not in 1NF |
| Non-prime attribute partially depends on a candidate key | Not in 2NF |
| Determinant is not a super key and dependent attribute is non-prime | Not in 3NF |
| Determinant is not a super key | Not in BCNF |

---

# Decomposition

## 45. Lossless-Join Decomposition

A decomposition is **lossless** when joining the decomposed relations reconstructs exactly the original relation without creating spurious tuples or losing valid tuples.

For a binary decomposition of `R` into `R1` and `R2`, the decomposition is lossless with respect to `F` if at least one holds:

$$
(R_1 \cap R_2) \rightarrow R_1
$$

or:

$$
(R_1 \cap R_2) \rightarrow R_2
$$

In other words, the common attributes must functionally determine all attributes of at least one component.

### Example

Suppose:

```text
R(A, B, C)
```

with:

$$
A \rightarrow B
$$

Decompose into:

```text
R1(A, B)
R2(A, C)
```

The intersection is `{A}`.

Because:

$$
A \rightarrow AB
$$

the common attribute determines `R1`, so the binary decomposition is lossless.

---

## 46. Lossy Decomposition

A decomposition is lossy if joining its components may produce **spurious tuples** that were not present in the original relation.

Lossy decomposition can produce incorrect reconstructed information and is therefore undesirable.

**Exam trap:** Decomposing a relation does not automatically guarantee a lossless join.

---

## 47. Dependency Preservation

A decomposition is **dependency preserving** when all original dependencies can be enforced by checking individual decomposed relations without joining them.

Formally, dependencies projected onto the decomposed relations should collectively imply the original FD set.

### Why it matters

Without dependency preservation, validating a dependency may require an expensive join.

### Trade-off

A BCNF decomposition is always intended to be lossless when performed correctly, but it may fail to preserve every dependency.

A standard 3NF synthesis can generally provide:

- Lossless join
- Dependency preservation

---

## 48. Lossless Join versus Dependency Preservation

| Property | Main objective |
|---|---|
| Lossless join | Reconstruct the original relation correctly |
| Dependency preservation | Enforce original dependencies locally |
| Are they equivalent? | No |
| Can one hold without the other? | Yes |

Both are desirable, but losslessness is essential for correct reconstruction.

---

## 49. Normalization Solved Example

Consider:

```text
R(A, B, C, D)
```

with:

$$
F = \{A \rightarrow B,\ B \rightarrow C,\ A \rightarrow D\}
$$

### Step 1: Find the candidate key

Compute:

$$
A^+
$$

From $$A \rightarrow B$$, obtain `B`.

From $$B \rightarrow C$$, obtain `C`.

From $$A \rightarrow D$$, obtain `D`.

Therefore:

$$
A^+ = \{A,B,C,D\}
$$

`A` is a candidate key.

### Step 2: Check 2NF

The candidate key has one attribute, so partial dependency is impossible. The relation is in 2NF.

### Step 3: Check 3NF

Consider:

$$
B \rightarrow C
$$

`B` is not a super key, and `C` is non-prime. This violates 3NF.

### Step 4: Decompose

```text
R1(B, C)
R2(A, B, D)
```

In `R1`, `B` is a key. In `R2`, `A` is a key. Both component relations satisfy BCNF.

---

## 50. Common Normalization Traps

- **Prime attribute** means part of any candidate key, not only the primary key.
- **Partial dependency** concerns a proper subset of a composite candidate key.
- A relation with a single-attribute candidate key can still violate 3NF or BCNF.
- 3NF permits a non-super-key determinant when the right-hand-side attribute is prime.
- BCNF has no prime-attribute exception.
- A relation can have multiple candidate keys.
- Every candidate key is a super key, but every super key is not a candidate key.
- Decomposition should be checked for lossless join.
- BCNF decomposition may sacrifice dependency preservation.
- Current sample data alone cannot prove that a functional dependency is a business rule.
- Removing duplicate rows is not the complete meaning of normalization.
- 1NF does not mean that every attribute must be numeric or indivisible at the character level.

---

# Rapid Revision Tables

## 51. Dependency Types

| Dependency | Identification |
|---|---|
| Trivial | RHS is a subset of LHS |
| Non-trivial | RHS is not a subset of LHS |
| Full | No proper subset of determinant determines the RHS |
| Partial | A proper subset of a composite candidate key determines a non-prime attribute |
| Transitive | Determination occurs through an intermediate attribute |

## 52. Normal Forms

| Normal form | Main requirement |
|---|---|
| 1NF | Atomic values and no repeating groups |
| 2NF | 1NF plus no problematic partial dependency |
| 3NF | For every non-trivial $$X \rightarrow A$$, `X` is a super key or `A` is prime |
| BCNF | Every non-trivial determinant is a super key |

## 53. Essential Memory Lines

```text
Super key = unique, possibly non-minimal.
Candidate key = minimal super key.
Primary key = selected candidate key.
Alternate key = unselected candidate key.
Prime attribute = member of any candidate key.

Physical independence = storage changes hidden.
Logical independence = logical-schema changes hidden.

2NF targets partial dependency.
3NF targets prohibited transitive dependency.
BCNF requires every determinant to be a super key.

Lossless join protects reconstruction.
Dependency preservation protects local constraint enforcement.
```

---

# Closed-Book Active Recall

Answer these without reading the notes.

1. What is the difference between physical and logical data independence?
2. What are the three levels of data abstraction?
3. Why is logical data independence harder to achieve?
4. What distinguishes a weak entity from a strong entity?
5. What is the difference between relationship cardinality and participation?
6. What is the difference between relation degree and relation cardinality?
7. Can a foreign key contain duplicate values?
8. Can a foreign key be `NULL`?
9. What two properties make a super key a candidate key?
10. Can a prime attribute exist outside the primary key?
11. What is entity integrity?
12. What is referential integrity?
13. When is a functional dependency trivial?
14. How is attribute closure used to test a super key?
15. What is a partial dependency?
16. Why is a single-attribute candidate key not subject to partial dependency?
17. What is a transitive dependency?
18. State the formal 3NF condition.
19. State the BCNF condition.
20. Why can a relation be in 3NF but not BCNF?
21. What does a lossless decomposition guarantee?
22. What does dependency preservation guarantee?
23. Can a BCNF decomposition lose dependency preservation?
24. What anomalies does normalization address?
25. In what order should the highest normal form be tested?

---

# Completion Gate

Before proceeding to the Day 1 practice bank, you should be able to:

- Explain all major key types without notes.
- Distinguish physical, logical and view levels.
- Distinguish physical and logical data independence.
- Interpret ER cardinality and participation.
- Calculate simple attribute closures.
- Identify candidate keys from functional dependencies.
- Distinguish trivial, full, partial and transitive dependencies.
- Determine whether a relation satisfies 1NF, 2NF, 3NF or BCNF.
- Explain lossless join and dependency preservation.
- Solve standard decomposition questions without relying on memorized labels.