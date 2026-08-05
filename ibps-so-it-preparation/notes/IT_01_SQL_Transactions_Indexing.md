# IT_01 - SQL, Transactions, Concurrency and Indexing

## 1. SQL Command Categories

| Category | Purpose | Common commands |
|---|---|---|
| **DDL** | Database structure define/change karna | `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME` |
| **DML** | Table data insert/change/delete karna | `INSERT`, `UPDATE`, `DELETE` |
| **DQL** | Data retrieve karna | `SELECT` |
| **DCL** | Permissions control karna | `GRANT`, `REVOKE` |
| **TCL** | Transactions control karna | `COMMIT`, `ROLLBACK`, `SAVEPOINT` |

### Important differences

| Command | Removes | `WHERE` allowed? | Rollback | Structure remains? |
|---|---|---:|---|---:|
| `DELETE` | Selected/all rows | Yes | Generally possible before commit | Yes |
| `TRUNCATE` | All rows | No | DBMS-dependent; commonly treated as non-rollback DDL in exams | Yes |
| `DROP` | Entire database object | No | Commonly treated as non-rollback DDL | No |

> **Exam rule:** `DELETE` is DML, while `TRUNCATE` and `DROP` are DDL.

### ALTER examples

```sql
ALTER TABLE Employee ADD Email VARCHAR(100);

ALTER TABLE Employee DROP COLUMN Email;

ALTER TABLE Employee RENAME COLUMN Salary TO MonthlySalary;
```

---

## 2. Basic SELECT Query

```sql
SELECT column1, column2
FROM table_name
WHERE condition
ORDER BY column1 ASC;
```

### Logical query-processing order

SQL query likhte waqt `SELECT` pehle aata hai, lekin logical execution generally is order mein hoti hai:

1. `FROM` and `JOIN`
2. `ON`
3. `WHERE`
4. `GROUP BY`
5. `HAVING`
6. `SELECT`
7. `DISTINCT`
8. `ORDER BY`
9. `LIMIT` or `FETCH`

Isliye same query level par `WHERE` mein `SELECT` alias generally available nahi hota.

```sql
SELECT Salary * 12 AS AnnualSalary
FROM Employee
WHERE Salary * 12 > 600000;
```

---

## 3. WHERE and Operators

`WHERE` rows ko grouping se **pehle** filter karta hai.

```sql
SELECT *
FROM Employee
WHERE Department = 'IT' AND Salary >= 50000;
```

### Common operators

| Operator | Meaning |
|---|---|
| `=` | Equal |
| `<>` or `!=` | Not equal |
| `>`, `<`, `>=`, `<=` | Comparison |
| `BETWEEN` | Inclusive range |
| `IN` | Listed values mein se koi value |
| `LIKE` | Pattern matching |
| `IS NULL` | Null check |
| `AND`, `OR`, `NOT` | Logical operators |

### BETWEEN

```sql
SELECT *
FROM Employee
WHERE Salary BETWEEN 40000 AND 60000;
```

`BETWEEN` dono boundary values ko include karta hai.

### IN

```sql
SELECT *
FROM Employee
WHERE Department IN ('IT', 'HR', 'Finance');
```

### LIKE wildcards

| Wildcard | Meaning |
|---|---|
| `%` | Zero or more characters |
| `_` | Exactly one character |

```sql
WHERE Name LIKE 'A%'     -- A se start
WHERE Name LIKE '%a'     -- a par end
WHERE Name LIKE '_a%'    -- second character a
```

### Operator precedence

Typical precedence:

1. Parentheses
2. `NOT`
3. `AND`
4. `OR`

```sql
WHERE Department = 'IT'
   OR Department = 'HR' AND Salary > 50000;
```

Iska meaning hai:

```sql
WHERE Department = 'IT'
   OR (Department = 'HR' AND Salary > 50000);
```

---

## 4. NULL and Three-Valued Logic

`NULL` ka meaning **unknown or missing value** hai. Ye zero ya empty string ke equal nahi hai.

Wrong:

```sql
WHERE ManagerID = NULL;
```

Correct:

```sql
WHERE ManagerID IS NULL;
```

### NULL rules

- `NULL = NULL` ka result `TRUE` nahi, **UNKNOWN** hota hai.
- `NULL <> value` bhi `UNKNOWN` deta hai.
- `WHERE` sirf `TRUE` rows retain karta hai.
- Most aggregate functions `NULL` values ignore karte hain.
- Arithmetic with `NULL` generally `NULL` deta hai.

```sql
SELECT Salary + NULL
FROM Employee;
```

Result `NULL` hoga.

### COALESCE

First non-null value return karta hai:

```sql
SELECT Name, COALESCE(Bonus, 0) AS Bonus
FROM Employee;
```

### Important NOT IN trap

Agar subquery result mein `NULL` aa jaye, `NOT IN` unexpected result de sakta hai.

```sql
SELECT *
FROM Employee
WHERE DepartmentID NOT IN (
    SELECT DepartmentID
    FROM ClosedDepartment
);
```

Safer approach:

```sql
SELECT e.*
FROM Employee e
WHERE NOT EXISTS (
    SELECT 1
    FROM ClosedDepartment c
    WHERE c.DepartmentID = e.DepartmentID
);
```

---

## 5. Aggregate Functions

Aggregate functions multiple rows se ek summarized value generate karte hain.

| Function | Purpose |
|---|---|
| `COUNT()` | Count |
| `SUM()` | Total |
| `AVG()` | Average |
| `MIN()` | Minimum |
| `MAX()` | Maximum |

### COUNT variations

```sql
SELECT COUNT(*) FROM Employee;
```

`COUNT(*)` total rows count karta hai, even if some columns contain `NULL`.

```sql
SELECT COUNT(Bonus) FROM Employee;
```

`COUNT(Bonus)` sirf non-null `Bonus` values count karta hai.

```sql
SELECT COUNT(DISTINCT DepartmentID)
FROM Employee;
```

Distinct non-null department values count honge.

### Aggregate NULL behavior

```sql
SELECT AVG(Bonus)
FROM Employee;
```

`NULL` bonuses denominator mein include nahi honge.

Agar values `10, 20, NULL` hain:

- `AVG(Bonus)` = 15
- `AVG(COALESCE(Bonus, 0))` = 10

---

## 6. GROUP BY and HAVING

`GROUP BY` same values wali rows ko groups mein combine karta hai.

```sql
SELECT DepartmentID, COUNT(*) AS EmployeeCount
FROM Employee
GROUP BY DepartmentID;
```

### GROUP BY rule

A non-aggregated column in `SELECT` should normally appear in `GROUP BY`.

Correct:

```sql
SELECT DepartmentID, AVG(Salary)
FROM Employee
GROUP BY DepartmentID;
```

Usually invalid:

```sql
SELECT DepartmentID, Name, AVG(Salary)
FROM Employee
GROUP BY DepartmentID;
```

`Name` neither grouped hai nor aggregated.

### WHERE vs HAVING

| Feature | `WHERE` | `HAVING` |
|---|---|---|
| Filters | Individual rows | Groups |
| Applied | Before grouping | After grouping |
| Aggregate condition | Generally not allowed | Allowed |
| Example | `Salary > 50000` | `AVG(Salary) > 50000` |

```sql
SELECT DepartmentID, AVG(Salary) AS AvgSalary
FROM Employee
WHERE Status = 'Active'
GROUP BY DepartmentID
HAVING AVG(Salary) > 50000;
```

Processing:

1. Inactive employees `WHERE` se remove honge.
2. Remaining employees department-wise group honge.
3. Average salary calculate hogi.
4. `HAVING` low-average groups remove karega.

---

## 7. DISTINCT and ORDER BY

### DISTINCT

Duplicate result rows remove karta hai.

```sql
SELECT DISTINCT DepartmentID
FROM Employee;
```

Multiple columns ke case mein complete combination distinct hota hai:

```sql
SELECT DISTINCT DepartmentID, JobRole
FROM Employee;
```

### ORDER BY

```sql
SELECT Name, Salary
FROM Employee
ORDER BY Salary DESC, Name ASC;
```

- `ASC` default order hai.
- `DESC` descending order hai.
- Multiple columns par sorting left-to-right priority follow karti hai.

---

## 8. Joins

Assume:

```text
Employee(EmployeeID, Name, DepartmentID)
Department(DepartmentID, DepartmentName)
```

### INNER JOIN

Sirf matching rows return karta hai.

```sql
SELECT e.Name, d.DepartmentName
FROM Employee e
INNER JOIN Department d
    ON e.DepartmentID = d.DepartmentID;
```

### LEFT OUTER JOIN

Left table ki all rows aur matching right rows return karta hai. No match par right-side columns `NULL` honge.

```sql
SELECT e.Name, d.DepartmentName
FROM Employee e
LEFT JOIN Department d
    ON e.DepartmentID = d.DepartmentID;
```

### RIGHT OUTER JOIN

Right table ki all rows aur matching left rows return karta hai.

```sql
SELECT e.Name, d.DepartmentName
FROM Employee e
RIGHT JOIN Department d
    ON e.DepartmentID = d.DepartmentID;
```

### FULL OUTER JOIN

Dono tables ki all rows return karta hai. Matching rows combine hoti hain; unmatched side par `NULL` aata hai.

```sql
SELECT e.Name, d.DepartmentName
FROM Employee e
FULL OUTER JOIN Department d
    ON e.DepartmentID = d.DepartmentID;
```

### CROSS JOIN

Cartesian product return karta hai.

```sql
SELECT *
FROM Employee
CROSS JOIN Department;
```

Agar Employee mein `m` rows aur Department mein `n` rows hain, output maximum `m x n` rows hoga.

### SELF JOIN

Same table ko aliases ke through khud ke saath join karte hain.

```sql
SELECT e.Name AS Employee, m.Name AS Manager
FROM Employee e
LEFT JOIN Employee m
    ON e.ManagerID = m.EmployeeID;
```

### NATURAL JOIN

Same-name columns ke basis par automatically join karta hai. Schema changes ki wajah se risky ho sakta hai.

```sql
SELECT *
FROM Employee
NATURAL JOIN Department;
```

---

## 9. Join Row-Count Rules

Join questions mein **key values ki frequency** count karo.

Agar table `A` mein join key `10` three times hai aur table `B` mein key `10` four times hai, key `10` ke liye inner join rows:

$$
3 \times 4 = 12
$$

Overall inner join count:

$$
\sum_{k} \operatorname{freq}_A(k)\times\operatorname{freq}_B(k)
$$

### Example

Table A keys:

```text
1, 1, 2, 3
```

Table B keys:

```text
1, 1, 1, 2, 4
```

| Key | A frequency | B frequency | Inner-join rows |
|---|---:|---:|---:|
| 1 | 2 | 3 | 6 |
| 2 | 1 | 1 | 1 |
| 3 | 1 | 0 | 0 |
| 4 | 0 | 1 | 0 |

Total inner-join rows = **7**.

For a left join:

- Every matched left row can produce multiple rows.
- Every unmatched left row still produces one row with right-side `NULL`.
- Therefore, left join output count left-table count se less nahi hota.

### Outer-join filter trap

```sql
SELECT *
FROM Employee e
LEFT JOIN Department d
    ON e.DepartmentID = d.DepartmentID
WHERE d.Location = 'Delhi';
```

`WHERE d.Location = 'Delhi'` unmatched rows ko remove kar dega, so query effectively matching rows tak restrict ho jayegi.

Agar all employees preserve karne hain:

```sql
SELECT *
FROM Employee e
LEFT JOIN Department d
    ON e.DepartmentID = d.DepartmentID
   AND d.Location = 'Delhi';
```

---

## 10. Subqueries

Subquery ek query ke andar doosri query hoti hai.

### Scalar subquery

Exactly one value return karni chahiye.

```sql
SELECT Name
FROM Employee
WHERE Salary > (
    SELECT AVG(Salary)
    FROM Employee
);
```

### Single-row subquery

Ek row return karti hai. Operators: `=`, `>`, `<`, `>=`, `<=`, `<>`.

### Multi-row subquery

Multiple rows return kar sakti hai. Operators: `IN`, `ANY`, `ALL`, `EXISTS`.

```sql
SELECT Name
FROM Employee
WHERE DepartmentID IN (
    SELECT DepartmentID
    FROM Department
    WHERE Location = 'Delhi'
);
```

### Correlated subquery

Outer query ki current row ko reference karti hai.

```sql
SELECT e.Name
FROM Employee e
WHERE e.Salary > (
    SELECT AVG(e2.Salary)
    FROM Employee e2
    WHERE e2.DepartmentID = e.DepartmentID
);
```

Conceptually inner query outer query ki each candidate row ke context mein evaluate hoti hai, though optimizer execution transform kar sakta hai.

---

## 11. IN, EXISTS, ANY and ALL

### IN

Value subquery result set mein present honi chahiye.

```sql
WHERE DepartmentID IN (10, 20, 30)
```

### EXISTS

Subquery at least one row return kare to `TRUE`.

```sql
SELECT d.DepartmentName
FROM Department d
WHERE EXISTS (
    SELECT 1
    FROM Employee e
    WHERE e.DepartmentID = d.DepartmentID
);
```

`EXISTS` mein selected value important nahi hoti. `SELECT 1` conventional hai.

### NOT EXISTS

Related row absent honi chahiye.

```sql
SELECT d.DepartmentName
FROM Department d
WHERE NOT EXISTS (
    SELECT 1
    FROM Employee e
    WHERE e.DepartmentID = d.DepartmentID
);
```

### ANY

Condition subquery ke **at least one** returned value ke saath true honi chahiye.

```sql
WHERE Salary > ANY (
    SELECT Salary
    FROM Employee
    WHERE DepartmentID = 10
);
```

Non-empty set ke liye `> ANY` ka broad meaning minimum value se greater hona hai.

### ALL

Condition subquery ki **every** returned value ke saath true honi chahiye.

```sql
WHERE Salary > ALL (
    SELECT Salary
    FROM Employee
    WHERE DepartmentID = 10
);
```

Non-empty set ke liye `> ALL` ka broad meaning maximum value se greater hona hai.

### Quick equivalences

For a non-empty subquery result without problematic nulls:

| Expression | Practical meaning |
|---|---|
| `x > ANY(S)` | `x` greater than at least one value |
| `x > ALL(S)` | `x` greater than every value |
| `x < ANY(S)` | `x` less than at least one value |
| `x < ALL(S)` | `x` less than every value |
| `x = ANY(S)` | Similar to `x IN (S)` |
| `x <> ALL(S)` | Similar to `x NOT IN (S)` |

### Empty-set trap

- `EXISTS(empty set)` is `FALSE`.
- `NOT EXISTS(empty set)` is `TRUE`.
- `comparison ANY(empty set)` is `FALSE`.
- `comparison ALL(empty set)` is `TRUE`.

---

## 12. Set Operations

Set operators compatible query results ko combine karte hain.

### UNION

Duplicate rows remove karta hai.

```sql
SELECT City FROM Customer
UNION
SELECT City FROM Supplier;
```

### UNION ALL

Duplicates retain karta hai aur generally faster hota hai.

```sql
SELECT City FROM Customer
UNION ALL
SELECT City FROM Supplier;
```

### INTERSECT

Common rows return karta hai.

```sql
SELECT City FROM Customer
INTERSECT
SELECT City FROM Supplier;
```

### EXCEPT or MINUS

First query ki woh rows return karta hai jo second query mein nahi hain.

```sql
SELECT City FROM Customer
EXCEPT
SELECT City FROM Supplier;
```

Oracle mein equivalent operator commonly `MINUS` hai.

### Compatibility requirements

- Same number of output columns.
- Corresponding columns ke compatible data types.
- Final result ke liye usually one `ORDER BY`, at the end.

---

# Transactions

## 13. Transaction Fundamentals

A **transaction** related database operations ka logical unit hai.

Example: Bank transfer.

```sql
BEGIN;

UPDATE Account
SET Balance = Balance - 1000
WHERE AccountID = 1;

UPDATE Account
SET Balance = Balance + 1000
WHERE AccountID = 2;

COMMIT;
```

Dono updates together successful honi chahiye. Ek fail ho to transaction rollback hona chahiye.

### TCL commands

| Command | Purpose |
|---|---|
| `COMMIT` | Changes permanently save karta hai |
| `ROLLBACK` | Uncommitted changes undo karta hai |
| `SAVEPOINT` | Transaction ke andar rollback point banata hai |
| `ROLLBACK TO` | Specific savepoint tak undo karta hai |
| `SET TRANSACTION` | Transaction properties set karta hai |

```sql
SAVEPOINT before_bonus;

UPDATE Employee
SET Bonus = Bonus + 5000;

ROLLBACK TO before_bonus;
```

---

## 14. ACID Properties

### Atomicity

Transaction ke **all operations happen or none happen**.

Bank transfer mein debit successful aur credit failed ho to debit rollback hoga.

### Consistency

Transaction database ko ek valid state se doosri valid state mein le jati hai. Defined constraints aur rules preserve hone chahiye.

### Isolation

Concurrent transactions ka intermediate effect ek doosre ko improperly visible nahi hona chahiye. Ideal behavior serial execution ke equivalent hota hai.

### Durability

Commit ke baad changes system failure ke baad bhi survive hone chahiye.

### Memory trick

- **A**: All or nothing
- **C**: Constraints preserved
- **I**: Interference controlled
- **D**: Done means permanent

---

## 15. Transaction States

| State | Meaning |
|---|---|
| **Active** | Transaction execute ho rahi hai |
| **Partially committed** | Last statement execute ho chuka, commit durability pending |
| **Committed** | Changes permanently recorded |
| **Failed** | Transaction continue nahi kar sakti |
| **Aborted** | Changes rollback ho chuke |
| **Terminated** | Transaction system se exit kar chuki |

Typical flow:

```text
Active -> Partially Committed -> Committed -> Terminated
```

Failure flow:

```text
Active/Partially Committed -> Failed -> Aborted
```

Aborted transaction ko restart ya terminate kiya ja sakta hai.

---

# Concurrency Control

## 16. Why Concurrency Is Needed

Concurrency se:

- CPU and I/O utilization improve hota hai.
- Throughput badhta hai.
- Multiple users simultaneously database use kar sakte hain.
- Short transactions ko unnecessary wait kam karna padta hai.

Lekin uncontrolled concurrency anomalies create kar sakti hai.

---

## 17. Common Concurrency Anomalies

### Lost Update

Do transactions same value read karti hain aur later update karti hain. Last write first update ko overwrite kar deta hai.

Example:

```text
Initial balance = 1000
T1 reads 1000
T2 reads 1000
T1 writes 900
T2 writes 1200
```

T1 ka update lost ho gaya.

### Dirty Read

Transaction uncommitted data read karti hai. Agar writer rollback kare, reader ne invalid value use ki.

```text
T1 updates balance to 500 but does not commit
T2 reads 500
T1 rolls back
```

### Non-Repeatable Read

Same transaction same row ko do baar read karti hai, aur beech mein another committed transaction us row ko update/delete kar deti hai.

```text
T1 reads salary = 50000
T2 changes salary to 60000 and commits
T1 reads salary = 60000
```

### Phantom Read

Same predicate-based query repeat karne par matching rows ka set change ho jata hai because another transaction inserts or deletes rows.

```sql
SELECT COUNT(*)
FROM Employee
WHERE Salary > 50000;
```

Second execution mein new matching row appear ho sakti hai.

### Incorrect Summary or Inconsistent Analysis

Aggregate operation ke dauran another transaction related values update karti hai. Reader old and new values ka inconsistent mix dekh sakta hai.

### Dirty Write

Ek transaction another uncommitted transaction ke written value ko overwrite kar deti hai. Most practical DBMSs ise prevent karte hain.

---

## 18. Schedules and Serializability

A **schedule** concurrent transactions ke operations ka order hota hai.

### Serial schedule

Ek transaction completely finish hoti hai, then next starts.

```text
T1 -> T2
```

### Non-serial schedule

Transactions ke operations interleave hote hain.

### Serializable schedule

Non-serial schedule ka final effect kisi serial schedule ke equivalent ho.

### Conflicting operations

Different transactions ke operations conflict karte hain when:

- Same data item access karte hain, and
- At least one operation write hai.

| Pair | Conflict? |
|---|---:|
| Read-Read | No |
| Read-Write | Yes |
| Write-Read | Yes |
| Write-Write | Yes |

### Conflict serializability

Precedence graph banao:

1. Har transaction ke liye one node.
2. Conflicting operations ka order identify karo.
3. Agar Ti ka conflicting operation Tj se pehle hai, edge `Ti -> Tj`.
4. Graph acyclic hai to schedule conflict-serializable hai.
5. Cycle hai to conflict-serializable nahi hai.

---

## 19. Recoverable Schedules

### Recoverable schedule

Agar `T2` ne `T1` ka written data read kiya, then `T2` should commit only after `T1` commits.

### Cascadeless schedule

Transaction sirf committed values read karti hai. Cascading rollbacks avoid hote hain.

### Strict schedule

Kisi transaction ke written item ko another transaction tab tak read ya write nahi karti jab tak writer commit/abort na kare.

Relationship:

```text
Strict => Cascadeless => Recoverable
```

Reverse implications necessarily true nahi hain.

---

## 20. Locks

### Shared Lock

- Read ke liye used.
- Multiple transactions same item par shared lock hold kar sakti hain.
- Shared lock ke saath conflicting exclusive lock allowed nahi hota.

### Exclusive Lock

- Write ke liye used.
- Same item par another shared or exclusive lock allowed nahi hota.

### Basic lock compatibility

| Held lock | Requested S | Requested X |
|---|---:|---:|
| S | Compatible | Not compatible |
| X | Not compatible | Not compatible |

### Lock conversion

- **Upgrade:** Shared to exclusive lock.
- **Downgrade:** Exclusive to shared lock.

---

## 21. Two-Phase Locking

### Basic 2PL

Transaction ke two phases hote hain:

1. **Growing phase:** Locks acquire kar sakti hai, release nahi.
2. **Shrinking phase:** Locks release kar sakti hai, new lock acquire nahi.

2PL conflict serializability ensure karta hai, lekin deadlock possible hai.

### Strict 2PL

All **exclusive locks** commit or abort tak hold kiye jate hain. Cascading rollback aur dirty read/write risks reduce hote hain.

### Rigorous 2PL

All shared and exclusive locks transaction end tak hold hote hain.

### Conservative 2PL

Transaction execution se pehle all required locks acquire karti hai. Deadlock prevent ho sakta hai, but concurrency reduce hoti hai.

---

## 22. Deadlock and Starvation

### Deadlock

Transactions circularly one another ke locks ka wait karti hain.

```text
T1 holds A, waits for B
T2 holds B, waits for A
```

### Deadlock handling

| Approach | Idea |
|---|---|
| Prevention | Circular wait ki possibility break karo |
| Avoidance | Unsafe allocation avoid karo |
| Detection | Wait-for graph mein cycle detect karo |
| Recovery | One or more victim transactions rollback karo |
| Timeout | Excessive waiting ke baad transaction abort karo |

### Wait-for graph

- Node = transaction
- Edge `Ti -> Tj` means Ti is waiting for Tj
- Cycle indicates deadlock in single-instance resource setting

### Starvation

Transaction repeatedly wait ya rollback hoti rahe aur progress na kare.

Deadlock mein transactions ka group permanently blocked hota hai. Starvation mein ek transaction repeatedly disadvantaged ho sakti hai while others continue.

---

## 23. Isolation Levels

Standard isolation levels:

| Isolation level | Dirty read | Non-repeatable read | Phantom read |
|---|---:|---:|---:|
| Read Uncommitted | Possible | Possible | Possible |
| Read Committed | Prevented | Possible | Possible |
| Repeatable Read | Prevented | Prevented | Possible by standard definition |
| Serializable | Prevented | Prevented | Prevented |

### Read Uncommitted

Lowest isolation and highest concurrency. Dirty reads possible.

### Read Committed

Only committed data read hota hai. Same row ko repeat karne par changed value mil sakti hai.

### Repeatable Read

Transaction ke read rows stable rehte hain. Standard theory mein phantoms possible ho sakte hain.

### Serializable

Highest standard isolation. Concurrent execution serial order ke equivalent behave karti hai.

> Actual DBMS behavior MVCC, locking implementation and vendor-specific rules ke according differ kar sakta hai. Exam questions mein standard table follow karo.

---

# Indexing

## 24. Index Fundamentals

Index ek auxiliary data structure hai jo rows ko quickly locate karne mein help karta hai.

Book ke index ki tarah, poori table scan karne ki jagah search key ke through target location milti hai.

### Advantages

- Faster search.
- Faster joins.
- `ORDER BY` and grouping mein help.
- Uniqueness enforce kar sakta hai.
- Range queries speed up kar sakta hai.

### Costs

- Additional storage.
- `INSERT`, `UPDATE`, `DELETE` slower ho sakte hain.
- Maintenance overhead.
- Too many indexes optimizer aur write workload ko burden karte hain.

---

## 25. Ordered Index Terminology

### Primary Index

Ordered data file ki ordering key generally primary key hoti hai. Traditionally primary index often sparse ho sakta hai.

### Clustering Index

Data file non-key ordering field par ordered hoti hai. Same ordering value wali records physically grouped ho sakti hain.

### Secondary Index

Non-ordering attribute par index. Usually dense index ki requirement ho sakti hai.

### Dense Index

Har search-key value ya record ke liye index entry hoti hai.

### Sparse Index

Sirf some search-key values or blocks ke liye entries hoti hain.

| Type | Entries | Space | Search support |
|---|---|---|---|
| Dense | More | Higher | Direct and faster |
| Sparse | Fewer | Lower | Data must be ordered; block-level navigation |

---

## 26. Clustered and Non-Clustered Index

### Clustered index

Table rows ki physical or primary storage order index order se associated hoti hai.

- Typically one clustered organization per table.
- Range queries ke liye effective.
- Leaf level often actual data pages ko represent or organize karta hai.

### Non-clustered index

Index structure data se separately stored hota hai and row locator contain karta hai.

- Multiple non-clustered indexes possible.
- Extra lookup required ho sakta hai.
- Read queries speed up hoti hain, but writes par overhead hota hai.

> Exact implementation DBMS-specific hoti hai. Exam mein main distinction yaad rakho: **clustered affects row storage order; non-clustered is a separate access structure.**

---

## 27. B-Tree and B+ Tree

### B-Tree

Keys and record pointers internal aur leaf nodes dono mein ho sakte hain.

### B+ Tree

- Internal nodes search keys and child pointers store karte hain.
- Actual record pointers generally leaf nodes par hote hain.
- Leaf nodes linked hote hain.
- Range and sequential access efficient hota hai.
- High fan-out ki wajah se tree height low rehti hai.

### Why DBMSs prefer B+ trees

- Equality search efficient.
- Range search efficient.
- Ordered traversal supported.
- Disk accesses kam.
- Insert/delete ke baad balanced rehta hai.

Typical complexity:

$$
O(\log n)
$$

---

## 28. Hash Index

Hash function key ko bucket mein map karta hai.

### Best suited for

```sql
WHERE EmployeeID = 101;
```

Equality search.

### Not ideal for

```sql
WHERE Salary BETWEEN 40000 AND 60000;
```

Range queries, because hash values ordered nahi hote.

### Collision handling

- Chaining
- Open addressing
- Overflow buckets

| Index | Equality search | Range search | Ordered traversal |
|---|---:|---:|---:|
| B+ tree | Good | Excellent | Yes |
| Hash | Excellent on average | Poor | No |

---

## 29. Composite Index and Leftmost Prefix

```sql
CREATE INDEX idx_employee_dept_salary
ON Employee(DepartmentID, Salary);
```

This index generally support kar sakta hai:

```sql
WHERE DepartmentID = 10
```

and:

```sql
WHERE DepartmentID = 10
  AND Salary > 50000
```

Lekin only this condition ke liye less useful ho sakta hai:

```sql
WHERE Salary > 50000
```

Because leading column `DepartmentID` missing hai.

**Leftmost-prefix rule:** Composite B-tree index leading columns se start hone wale search patterns ke liye most useful hota hai.

---

## 30. Index Selection Traps

Index useful ho sakta hai when:

- Column frequently `WHERE`, `JOIN`, `ORDER BY` ya `GROUP BY` mein used ho.
- Column ki selectivity high ho.
- Table large ho.
- Query small subset retrieve kare.

Index less useful ho sakta hai when:

- Table very small ho.
- Column few distinct values rakhta ho.
- Query most rows retrieve karti ho.
- Column frequently update hota ho.
- Predicate indexed column par function apply karta ho.

Potentially non-sargable:

```sql
WHERE YEAR(OrderDate) = 2026;
```

More index-friendly range:

```sql
WHERE OrderDate >= '2026-01-01'
  AND OrderDate < '2027-01-01';
```

---

# Views, Triggers and Procedures

## 31. Views

View ek stored query se derived **virtual table** hai.

```sql
CREATE VIEW ActiveEmployees AS
SELECT EmployeeID, Name, DepartmentID
FROM Employee
WHERE Status = 'Active';
```

### Advantages

- Security: selected rows/columns expose kar sakte hain.
- Complex query simplify hoti hai.
- Logical data independence improve ho sakti hai.
- Reusable query abstraction milta hai.

### Limitations

Complex views may not be directly updatable, especially when they contain:

- Aggregate functions
- `GROUP BY`
- `DISTINCT`
- Set operations
- Certain joins
- Computed values

### Materialized view

Query result physically store karta hai and refresh ki zarurat ho sakti hai. Normal view generally query definition store karta hai, result nahi.

---

## 32. Triggers

Trigger specified database event par automatically execute hota hai.

Events:

- `INSERT`
- `UPDATE`
- `DELETE`

Timing:

- `BEFORE`
- `AFTER`
- `INSTEAD OF`

```sql
CREATE TRIGGER audit_salary_update
AFTER UPDATE ON Employee
FOR EACH ROW
BEGIN
    INSERT INTO SalaryAudit(EmployeeID, OldSalary, NewSalary)
    VALUES (OLD.EmployeeID, OLD.Salary, NEW.Salary);
END;
```

Syntax DBMS-specific hoti hai.

### Uses

- Auditing.
- Automatic validation.
- Derived values.
- Business-rule enforcement.

### Risks

- Hidden side effects.
- Debugging complexity.
- Performance overhead.
- Recursive trigger issues.

---

## 33. Stored Procedures and Functions

### Stored procedure

Named program stored in database.

```sql
CALL IncreaseSalary(101, 5000);
```

### Benefits

- Reusability.
- Reduced network traffic.
- Centralized business logic.
- Permission control.
- Potential execution-plan reuse.

### Procedure vs function

| Feature | Procedure | Function |
|---|---|---|
| Return value | May return none, one or multiple outputs | Normally returns a value |
| SQL expression mein use | Usually no | Often yes |
| Transaction control | DBMS-dependent; often more flexible | Often restricted |
| Main purpose | Perform operations | Compute and return value |

---

# Relational Algebra

## 34. Core Operators

Relational algebra procedural query language hai. Operations relations ko input lekar relation output deti hain, so it has **closure property**.

### Selection

Rows filter karta hai. SQL equivalent: `WHERE`.

$$
\sigma_{\text{Salary}>50000}(\text{Employee})
$$

### Projection

Columns select karta hai.

$$
\pi_{\text{Name, Salary}}(\text{Employee})
$$

Relational algebra projection duplicates eliminate karti hai; SQL `SELECT` by default duplicates retain karta hai unless `DISTINCT` use ho.

### Union

$$
R \cup S
$$

Relations union-compatible honi chahiye.

### Set Difference

$$
R - S
$$

R ki rows jo S mein nahi hain.

### Cartesian Product

$$
R \times S
$$

Each R tuple ko each S tuple ke saath combine karta hai.

### Rename

$$
\rho_{E}(\text{Employee})
$$

Relation ya attributes rename karta hai.

---

## 35. Join Operators

### Theta join

Any comparison condition use kar sakta hai.

$$
R \bowtie_{R.a>S.b} S
$$

### Equi-join

Theta join using equality condition.

$$
R \bowtie_{R.a=S.a} S
$$

### Natural join

Same-name attributes par equality match karta hai and duplicate join columns remove karta hai.

$$
R \bowtie S
$$

### Join as product plus selection

$$
R \bowtie_{\theta} S = \sigma_{\theta}(R \times S)
$$

---

## 36. Division Operator

Division "for all" type queries ke liye use hota hai.

Agar:

```text
Enrolled(Student, Course)
Required(Course)
```

Then students enrolled in **all required courses**:

$$
\text{Enrolled} \div \text{Required}
$$

Typical keyword: **all**, **every**, or **each required item**.

---

# Rapid Comparison Tables

## 37. SQL Quick Comparisons

| Concept 1 | Concept 2 | Key distinction |
|---|---|---|
| `WHERE` | `HAVING` | Rows before grouping vs groups after grouping |
| `UNION` | `UNION ALL` | Removes duplicates vs retains duplicates |
| `IN` | `EXISTS` | Membership vs existence of related rows |
| `DELETE` | `TRUNCATE` | Row-level DML vs all-row DDL |
| `COUNT(*)` | `COUNT(column)` | All rows vs non-null values |
| Inner join | Outer join | Matches only vs unmatched rows retained |
| Correlated subquery | Non-correlated subquery | Depends on outer row vs independent |
| View | Materialized view | Stored query vs physically stored result |

## 38. Transaction Quick Comparisons

| Concept 1 | Concept 2 | Key distinction |
|---|---|---|
| Dirty read | Non-repeatable read | Uncommitted value vs changed committed row |
| Non-repeatable read | Phantom read | Same row changes vs matching row set changes |
| Deadlock | Starvation | Circular permanent wait vs indefinite unfair delay |
| Serial | Serializable | Actually sequential vs equivalent to sequential |
| Shared lock | Exclusive lock | Read lock vs write lock |
| Strict 2PL | Rigorous 2PL | X locks held vs all locks held until end |

## 39. Index Quick Comparisons

| Concept 1 | Concept 2 | Key distinction |
|---|---|---|
| B+ tree | Hash index | Ordered/range access vs equality access |
| Dense | Sparse | Entry for every value/record vs selected entries |
| Clustered | Non-clustered | Storage order associated vs separate structure |
| Primary index | Secondary index | Ordering key vs non-ordering attribute |
| Single-column | Composite | One indexed attribute vs ordered combination |

---

# Common Exam Traps

1. `COUNT(column)` does **not** count `NULL`.
2. `COUNT(*)` counts rows, not only non-null values.
3. `BETWEEN` is inclusive.
4. `WHERE` filters rows; `HAVING` filters groups.
5. `UNION` removes duplicates; `UNION ALL` does not.
6. `NULL = NULL` is not `TRUE`.
7. `NOT IN` can behave unexpectedly if subquery returns `NULL`.
8. `LEFT JOIN` followed by a right-table condition in `WHERE` may remove unmatched rows.
9. `CROSS JOIN` output is the Cartesian product.
10. Duplicate join keys multiply result rows.
11. `> ANY` means greater than at least one value.
12. `> ALL` means greater than every value.
13. B+ tree supports equality and range queries.
14. Hash index mainly supports equality search.
15. More indexes improve reads but can slow writes.
16. Basic 2PL ensures conflict serializability, not deadlock freedom.
17. Strict schedules are cascadeless and recoverable.
18. Serializable is the strongest standard isolation level.
19. Dirty read involves uncommitted data.
20. Phantom read changes the set of rows matching a predicate.
21. Views usually store query definitions, not result data.
22. Triggers execute automatically on specified events.
23. Relational-algebra selection chooses rows; projection chooses columns.
24. Natural join uses same-name attributes automatically.
25. Division corresponds to "for all" queries.

---

# Closed-Book Active Recall

Notes band karke in questions ka answer do:

1. DDL, DML, DCL, TCL aur DQL ke two examples likho.
2. `DELETE`, `TRUNCATE` aur `DROP` mein kya difference hai?
3. SQL query ka logical-processing order kya hai?
4. `WHERE` aur `HAVING` mein kya difference hai?
5. `COUNT(*)`, `COUNT(column)` aur `COUNT(DISTINCT column)` kya count karte hain?
6. `NULL = NULL` ka result kya hota hai?
7. `NOT IN` ke saath `NULL` dangerous kyon hai?
8. Inner, left, right aur full joins ko explain karo.
9. Duplicate keys join output count ko kaise affect karti hain?
10. Correlated subquery kya hoti hai?
11. `IN`, `EXISTS`, `ANY` aur `ALL` mein difference kya hai?
12. `UNION` aur `UNION ALL` mein difference kya hai?
13. ACID properties ko bank-transfer example se explain karo.
14. Lost update, dirty read, non-repeatable read aur phantom read define karo.
15. Serial and serializable schedule mein difference kya hai?
16. Conflicting operations kaun se hain?
17. Shared aur exclusive locks ki compatibility table banao.
18. 2PL ke growing aur shrinking phases kya hain?
19. Strict, cascadeless aur recoverable schedules ka relationship kya hai?
20. Deadlock aur starvation mein difference kya hai?
21. Four standard isolation levels ko strongest se weakest arrange karo.
22. B+ tree aur hash index mein difference kya hai?
23. Clustered and non-clustered index mein difference kya hai?
24. Composite index ka **leftmost-prefix rule** kya hai?
25. Index kin conditions mein useful aur less useful hota hai?
26. Primary, clustering aur secondary index mein difference kya hai?
27. Dense aur sparse index mein difference kya hai?
28. View aur materialized view mein difference kya hai?
29. Trigger automatically kab execute hota hai?
30. Stored procedure aur function mein difference kya hai?
31. Relational algebra mein selection aur projection kya karte hain?
32. Theta join, equi-join aur natural join mein difference kya hai?
33. Division operator kis type ke questions solve karta hai?
34. Strict 2PL aur rigorous 2PL mein difference kya hai?
35. Recoverable, cascadeless aur strict schedules ko strongest se weakest arrange karo.

---

# Active-Recall Answer Key

## 1. SQL command categories

| Category | Examples |
|---|---|
| **DDL** | `CREATE`, `ALTER` |
| **DML** | `INSERT`, `UPDATE` |
| **DCL** | `GRANT`, `REVOKE` |
| **TCL** | `COMMIT`, `ROLLBACK` |
| **DQL** | `SELECT` |

## 2. DELETE, TRUNCATE and DROP

- `DELETE` selected or all rows remove karta hai, `WHERE` support karta hai, and DML hai.
- `TRUNCATE` all rows remove karta hai, `WHERE` support nahi karta, and DDL hai.
- `DROP` object ko data aur structure ke saath remove karta hai.

## 3. Logical query-processing order

```text
FROM/JOIN -> ON -> WHERE -> GROUP BY -> HAVING
-> SELECT -> DISTINCT -> ORDER BY -> LIMIT/FETCH
```

## 4. WHERE vs HAVING

- `WHERE` individual rows ko grouping se pehle filter karta hai.
- `HAVING` generated groups ko grouping ke baad filter karta hai.
- Aggregate conditions normally `HAVING` mein use hoti hain.

## 5. COUNT variants

- `COUNT(*)`: all rows.
- `COUNT(column)`: non-null column values.
- `COUNT(DISTINCT column)`: distinct non-null values.

## 6. NULL comparison

`NULL = NULL` ka result **UNKNOWN** hota hai, `TRUE` nahi.

## 7. NOT IN and NULL

Subquery mein `NULL` hone par comparisons `UNKNOWN` ho sakte hain, jisse `NOT IN` no rows return kar sakta hai. `NOT EXISTS` generally safer pattern hai.

## 8. Join types

- **Inner join:** Sirf matching rows.
- **Left join:** All left rows and matching right rows.
- **Right join:** All right rows and matching left rows.
- **Full join:** Dono sides ki matched aur unmatched rows.

## 9. Duplicate join keys

Ek key ki frequencies `m` aur `n` hain to us key se:

$$
m\times n
$$

joined rows generate hongi.

## 10. Correlated subquery

Aisi subquery jo outer query ki current row ya column ko reference karti hai.

## 11. IN, EXISTS, ANY and ALL

- `IN`: Value result set ka member ho.
- `EXISTS`: Subquery at least one row return kare.
- `ANY`: Comparison at least one returned value ke liye true ho.
- `ALL`: Comparison every returned value ke liye true ho.

## 12. UNION vs UNION ALL

- `UNION` duplicates remove karta hai.
- `UNION ALL` duplicates retain karta hai and generally faster hota hai.

## 13. ACID

- **Atomicity:** Debit aur credit dono honge, ya neither.
- **Consistency:** Balance and constraints valid rahenge.
- **Isolation:** Concurrent transfers improperly interfere nahi karenge.
- **Durability:** Commit ke baad transfer permanent rahega.

## 14. Concurrency anomalies

| Anomaly | Meaning |
|---|---|
| **Lost update** | Ek write doosre transaction ka update overwrite kar de |
| **Dirty read** | Uncommitted value read ho |
| **Non-repeatable read** | Same row repeat read par changed committed value de |
| **Phantom read** | Same predicate query par matching rows ka set change ho |

## 15. Serial vs serializable schedule

- **Serial:** Transactions actually one after another execute hoti hain.
- **Serializable:** Operations interleave ho sakte hain, but effect kisi serial order ke equivalent hota hai.

## 16. Conflicting operations

Same item par different transactions ki operations tab conflict karti hain jab at least one operation write ho:

- Read-Write
- Write-Read
- Write-Write

Read-Read conflict nahi karta.

## 17. Lock compatibility

| Existing lock | New shared lock | New exclusive lock |
|---|---:|---:|
| **Shared** | Allowed | Not allowed |
| **Exclusive** | Not allowed | Not allowed |

## 18. Two-phase locking

- **Growing phase:** Locks acquire kar sakte hain, release nahi.
- **Shrinking phase:** Locks release kar sakte hain, acquire nahi.

## 19. Schedule relationship

```text
Strict => Cascadeless => Recoverable
```

## 20. Deadlock vs starvation

- **Deadlock:** Transactions circular wait mein permanently block ho jati hain.
- **Starvation:** Ek transaction repeatedly delay ya rollback hoti hai while others progress.

## 21. Isolation levels

Strongest to weakest:

```text
Serializable
-> Repeatable Read
-> Read Committed
-> Read Uncommitted
```

## 22. B+ tree vs hash index

- **B+ tree:** Equality, range and ordered traversal ke liye suitable.
- **Hash:** Equality search ke liye suitable, range queries ke liye poor.

## 23. Clustered vs non-clustered index

- **Clustered:** Data-storage order index order se associated hota hai.
- **Non-clustered:** Separate index structure row locators store karta hai.

## 24. Leftmost-prefix rule

Composite index `(A, B, C)` normally these prefixes ko efficiently support karta hai:

```text
A
A, B
A, B, C
```

Only `B`, only `C`, or `(B, C)` generally full composite index ka effective ordered use nahi karte.

## 25. Index usefulness

Index generally useful hota hai when:

- Table large ho.
- Predicate selective ho.
- Column frequently filtering, joining, sorting or grouping mein aaye.
- Query small fraction of rows retrieve kare.

Index less useful hota hai when:

- Table small ho.
- Column ki cardinality low ho.
- Most rows retrieve ho rahi hon.
- Indexed columns frequently update hote hon.

## 26. Ordered-index types

- **Primary index:** Ordered primary or ordering key par.
- **Clustering index:** Ordered non-key field par.
- **Secondary index:** Non-ordering attribute par separate access path.

## 27. Dense vs sparse index

- **Dense:** Every record or search-key value ke liye entry.
- **Sparse:** Selected keys or blocks ke liye entries; ordered data file required hoti hai.

## 28. View vs materialized view

- **View:** Query definition store karta hai; result generally runtime par derive hota hai.
- **Materialized view:** Query result physically store karta hai and refresh require kar sakta hai.

## 29. Trigger execution

Specified event, such as `INSERT`, `UPDATE`, or `DELETE`, hone par trigger automatically execute hota hai.

## 30. Procedure vs function

- **Procedure:** Primarily operations perform karti hai and multiple outputs support kar sakti hai.
- **Function:** Generally one value return karti hai and SQL expressions mein use ho sakti hai.

## 31. Selection vs projection

- **Selection:** Rows select karta hai.
- **Projection:** Columns select karta hai.

## 32. Relational-algebra joins

- **Theta join:** Any comparison operator use kar sakta hai.
- **Equi-join:** Equality condition wala theta join.
- **Natural join:** Same-name attributes automatically match karta hai and duplicate join columns remove karta hai.

## 33. Division operator

Division **"for all"** type queries solve karta hai, jaise students who completed all mandatory courses.

## 34. Strict 2PL vs rigorous 2PL

- **Strict 2PL:** Exclusive locks transaction end tak hold hote hain.
- **Rigorous 2PL:** Shared aur exclusive, dono lock types transaction end tak hold hote hain.

## 35. Schedule strength

Strongest to weakest:

```text
Strict -> Cascadeless -> Recoverable
```

---

# Timed SQL Output Practice

Assume these tables:

### Employee

| EmployeeID | Name | DepartmentID | Salary | Bonus |
|---:|---|---:|---:|---:|
| 1 | Amit | 10 | 50000 | 5000 |
| 2 | Neha | 20 | 60000 | `NULL` |
| 3 | Ravi | 10 | 70000 | 7000 |
| 4 | Simran | 30 | 45000 | `NULL` |
| 5 | Kabir | `NULL` | 60000 | 3000 |

### Department

| DepartmentID | DepartmentName |
|---:|---|
| 10 | IT |
| 20 | HR |
| 40 | Finance |

## Questions

### Q1

```sql
SELECT COUNT(*), COUNT(DepartmentID), COUNT(Bonus)
FROM Employee;
```

### Q2

```sql
SELECT DepartmentID, AVG(Salary)
FROM Employee
WHERE Salary >= 50000
GROUP BY DepartmentID
HAVING COUNT(*) >= 2;
```

### Q3

```sql
SELECT e.Name, d.DepartmentName
FROM Employee e
INNER JOIN Department d
    ON e.DepartmentID = d.DepartmentID;
```

### Q4

```sql
SELECT e.Name, d.DepartmentName
FROM Employee e
LEFT JOIN Department d
    ON e.DepartmentID = d.DepartmentID;
```

### Q5

```sql
SELECT DepartmentID
FROM Department d
WHERE EXISTS (
    SELECT 1
    FROM Employee e
    WHERE e.DepartmentID = d.DepartmentID
);
```

### Q6

```sql
SELECT Name
FROM Employee
WHERE Salary > ALL (
    SELECT Salary
    FROM Employee
    WHERE DepartmentID = 10
);
```

### Q7

```sql
SELECT Name
FROM Employee
WHERE Bonus IS NULL;
```

### Q8

```sql
SELECT AVG(Bonus), AVG(COALESCE(Bonus, 0))
FROM Employee;
```

### Q9

```sql
SELECT DISTINCT Salary
FROM Employee
ORDER BY Salary DESC;
```

### Q10

```sql
SELECT d.DepartmentName, COUNT(e.EmployeeID)
FROM Department d
LEFT JOIN Employee e
    ON d.DepartmentID = e.DepartmentID
GROUP BY d.DepartmentName;
```

---

# SQL Output Answers

## A1

```text
COUNT(*)            = 5
COUNT(DepartmentID) = 4
COUNT(Bonus)        = 3
```

## A2

After `WHERE`, salaries 50000, 60000, 70000 and 60000 remain.

Department 10 has two rows, so output:

| DepartmentID | AVG(Salary) |
|---:|---:|
| 10 | 60000 |

`DepartmentID = NULL` ka group only one row rakhta hai, so `HAVING COUNT(*) >= 2` fail karega.

## A3

| Name | DepartmentName |
|---|---|
| Amit | IT |
| Neha | HR |
| Ravi | IT |

Department 30 and `NULL` ka match nahi hai.

## A4

| Name | DepartmentName |
|---|---|
| Amit | IT |
| Neha | HR |
| Ravi | IT |
| Simran | `NULL` |
| Kabir | `NULL` |

## A5

```text
10
20
```

Only IT and HR departments ke related employees exist karte hain.

## A6

Department 10 salaries are 50000 and 70000. Condition is salary greater than both, meaning salary greater than 70000.

```text
No rows
```

## A7

```text
Neha
Simran
```

## A8

Non-null bonuses are 5000, 7000 and 3000:

$$
\operatorname{AVG}(\text{Bonus})=\frac{15000}{3}=5000
$$

After replacing nulls with zero:

$$
\operatorname{AVG}(\operatorname{COALESCE}(\text{Bonus},0))
=\frac{15000}{5}=3000
$$

## A9

```text
70000
60000
50000
45000
```

## A10

| DepartmentName | COUNT(e.EmployeeID) |
|---|---:|
| IT | 2 |
| HR | 1 |
| Finance | 0 |

`COUNT(e.EmployeeID)` unmatched `NULL` ko count nahi karta. `COUNT(*)` use karte to Finance group ke liye bhi count 1 aa sakta tha because outer join ek null-extended row generate karta hai.

---

# Transaction and Concurrency Mini-Test

## Questions

1. T1 kisi row ko update karta hai. Commit se pehle T2 updated value read karta hai. Ye kaunsi anomaly hai?
2. T1 same row ko two times read karta hai. Between reads T2 row update karke commit kar deta hai. Ye kaunsi anomaly hai?
3. T1 same predicate query two times chalata hai. T2 matching row insert karke commit kar deta hai. Ye kaunsi anomaly hai?
4. Basic 2PL kya guarantee karta hai?
5. Kya basic 2PL deadlocks prevent karta hai?
6. Wait-for graph mein cycle kya indicate karti hai?
7. Shared lock ke saath kaunsa lock compatible hai?
8. Serializable isolation ka main objective kya hai?
9. Strict schedule cascading rollback ko kyon avoid karta hai?
10. Agar T2 ne T1 ka data read kiya hai, recoverable schedule mein commit order kya hoga?

## Answers

1. **Dirty read**
2. **Non-repeatable read**
3. **Phantom read**
4. **Conflict serializability**
5. **No**, deadlock still possible hai.
6. **Deadlock**
7. Another **shared lock**
8. Execution ko some serial order ke equivalent banana.
9. Uncommitted written item ko another transaction access nahi kar sakti.
10. `COMMIT(T1)` must occur before `COMMIT(T2)`.

---

# One-Page Rapid Revision Sheet

## SQL

```text
WHERE      -> rows before grouping
HAVING     -> groups after grouping
COUNT(*)   -> all rows
COUNT(col) -> non-null values
UNION      -> removes duplicates
UNION ALL  -> retains duplicates
BETWEEN    -> inclusive
LIKE %     -> zero or more characters
LIKE _     -> exactly one character
NULL check -> IS NULL / IS NOT NULL
```

## Joins

```text
INNER -> matched rows
LEFT  -> all left + matched right
RIGHT -> all right + matched left
FULL  -> all rows from both sides
CROSS -> Cartesian product
SELF  -> table joined with itself
```

For matching key frequencies:

$$
\text{rows}=f_A(k)\times f_B(k)
$$

## Subqueries

```text
IN         -> membership
EXISTS     -> at least one row
> ANY      -> greater than at least one
> ALL      -> greater than every value
NOT EXISTS -> no matching row
```

## Transactions

```text
Atomicity   -> all or nothing
Consistency -> valid state preserved
Isolation   -> controlled concurrency
Durability  -> committed data survives
```

## Anomalies

```text
Dirty read          -> read uncommitted data
Lost update         -> one update overwritten
Non-repeatable read -> same row changes
Phantom read        -> matching row set changes
```

## Isolation Levels

```text
Read Uncommitted -> Dirty, non-repeatable and phantom reads possible
Read Committed   -> Dirty reads prevented
Repeatable Read  -> Dirty and non-repeatable reads prevented
Serializable     -> All three anomalies prevented
```

## Locking

```text
S lock -> read; compatible with another S lock
X lock -> write; incompatible with S and X locks

Basic 2PL:
Growing phase   -> acquire locks
Shrinking phase -> release locks

Strict 2PL   -> X locks held until transaction ends
Rigorous 2PL -> S and X locks held until transaction ends
```

## Schedule Hierarchy

```text
Strict => Cascadeless => Recoverable
```

## Indexing

```text
B+ tree        -> equality + range + ordered traversal
Hash           -> equality search
Dense index    -> entry for every record/search-key value
Sparse index   -> entries for selected keys or blocks
Clustered      -> storage order associated with index
Non-clustered  -> separate index with row locators
Composite      -> leftmost-prefix rule
```

## Views and Database Programs

```text
View              -> stored query definition
Materialized view -> physically stored query result
Trigger           -> automatically executes on an event
Procedure         -> explicitly invoked stored program
Function          -> normally returns a value
```

## Relational Algebra

```text
Selection  -> rows
Projection -> columns
Union      -> rows from either relation
Difference -> rows in first but not second relation
Product    -> all tuple combinations
Join       -> product followed by a matching condition
Division   -> "for all" queries
```

---