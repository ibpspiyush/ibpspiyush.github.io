/* =========================================================================
   DBMS Study Hub — documents.js
   Static manifest of every study-notes document in this folder.
   Loaded before script.js on every page (defer preserves order).
   Used for: document switcher metadata, previous/next document labels and
   cross-document search (section titles + short summaries only).
   ========================================================================= */
(function (global) {
    'use strict';

    var DOCUMENTS = [
        {
            key: 'dbms-foundations',
            title: 'DBMS Foundations, Functional Dependencies and Normalization',
            navLabel: 'DBMS Foundations and Normalization',
            short: 'Foundations',
            url: 'index.html',
            topic: 'IT_01',
            coverage: 'IT_01_01 to IT_01_07',
            defaultType: 'DBMS',
            sections: [
                { id: 'dbms-fundamentals', title: 'DBMS Fundamentals', type: 'DBMS', summary: 'DBMS responsibilities, DBMS versus file system, controlled redundancy.' },
                { id: 'data-abstraction', title: 'Data Abstraction', type: 'DBMS', summary: 'Physical, logical and view levels of abstraction.' },
                { id: 'three-schema-architecture', title: 'Three-Schema Architecture', type: 'DBMS', summary: 'External, conceptual and internal schemas with their mappings.' },
                { id: 'data-independence', title: 'Data Independence', type: 'DBMS', summary: 'Physical and logical data independence compared.' },
                { id: 'er-model', title: 'ER Model', type: 'DBMS', summary: 'Entities, attributes, relationships, cardinality, participation, generalization.' },
                { id: 'relational-model', title: 'Relational Model', type: 'DBMS', summary: 'Relation, tuple, attribute, degree, cardinality, NULL values.' },
                { id: 'keys', title: 'Keys', type: 'DBMS', summary: 'Super, candidate, primary, alternate, composite, foreign, surrogate keys.' },
                { id: 'integrity-constraints', title: 'Integrity Constraints', type: 'DBMS', summary: 'Domain, key, entity integrity, referential integrity, cascading actions.' },
                { id: 'functional-dependencies', title: 'Functional Dependencies', type: 'DBMS', summary: 'Trivial, full, partial, transitive dependencies, Armstrong axioms, closure.' },
                { id: 'normalization', title: 'Normalization', type: 'DBMS', summary: '1NF, 2NF, 3NF and BCNF tests with solved decompositions.' },
                { id: 'decomposition', title: 'Decomposition', type: 'DBMS', summary: 'Lossless join, lossy decomposition, dependency preservation.' },
                { id: 'rapid-revision', title: 'Rapid Revision', type: 'Revision', summary: 'Dependency types, normal forms and essential memory lines.' },
                { id: 'active-recall', title: 'Active Recall', type: 'Recall', summary: '25 closed-book recall questions on foundations and normalization.' },
                { id: 'completion-gate', title: 'Completion Gate', type: 'Revision', summary: 'Readiness checklist before the Day 1 practice bank.' }
            ]
        },
        {
            key: 'sql-transactions-indexing',
            title: 'SQL, Transactions, Concurrency and Indexing',
            navLabel: 'SQL, Transactions, Concurrency and Indexing',
            short: 'SQL and Transactions',
            url: 'sql-transactions-indexing.html',
            topic: 'IT_01',
            coverage: 'IT_01_08 to IT_01_13',
            defaultType: 'SQL',
            sections: [
                { id: 'sql-command-categories', title: 'SQL Command Categories', type: 'SQL', summary: 'DDL, DML, DQL, DCL and TCL; DELETE versus TRUNCATE versus DROP; ALTER examples.' },
                { id: 'select-logical-processing', title: 'SELECT and Logical Processing', type: 'SQL', summary: 'Basic SELECT and the logical query-processing order from FROM to LIMIT.' },
                { id: 'where-operators-null', title: 'WHERE, Operators and NULL', type: 'SQL', summary: 'Comparison operators, BETWEEN, IN, LIKE, precedence, three-valued logic, COALESCE, NOT IN trap.' },
                { id: 'aggregate-functions', title: 'Aggregate Functions', type: 'SQL', summary: 'COUNT, SUM, AVG, MIN, MAX and how NULL changes each result.' },
                { id: 'group-by-having', title: 'GROUP BY and HAVING', type: 'SQL', summary: 'Grouping rule and the difference between WHERE and HAVING.' },
                { id: 'distinct-order-by', title: 'DISTINCT and ORDER BY', type: 'SQL', summary: 'Duplicate removal on whole column combinations and multi-column sorting.' },
                { id: 'joins', title: 'Joins', type: 'SQL', summary: 'Inner, left, right, full, cross, self and natural joins with queries.' },
                { id: 'join-row-counts', title: 'Join Row Counts', type: 'SQL', summary: 'Key-frequency multiplication, left-join minimum count and the outer-join filter trap.' },
                { id: 'subqueries', title: 'Subqueries', type: 'SQL', summary: 'Scalar, single-row, multi-row and correlated subqueries.' },
                { id: 'in-exists-any-all', title: 'IN, EXISTS, ANY and ALL', type: 'SQL', summary: 'Membership versus existence, ANY and ALL equivalences, empty-set trap.' },
                { id: 'set-operations', title: 'Set Operations', type: 'SQL', summary: 'UNION, UNION ALL, INTERSECT, EXCEPT or MINUS and compatibility rules.' },
                { id: 'transaction-fundamentals', title: 'Transaction Fundamentals', type: 'Transaction', summary: 'Bank-transfer transaction, COMMIT, ROLLBACK, SAVEPOINT.' },
                { id: 'acid-properties', title: 'ACID Properties', type: 'Transaction', summary: 'Atomicity, consistency, isolation and durability with a memory trick.' },
                { id: 'transaction-states', title: 'Transaction States', type: 'Transaction', summary: 'Active, partially committed, committed, failed, aborted, terminated.' },
                { id: 'concurrency-anomalies', title: 'Concurrency Anomalies', type: 'Transaction', summary: 'Lost update, dirty read, non-repeatable read, phantom read, incorrect summary, dirty write.' },
                { id: 'schedules-serializability', title: 'Schedules and Serializability', type: 'Transaction', summary: 'Serial, non-serial and serializable schedules, conflicts, precedence graph.' },
                { id: 'recoverable-schedules', title: 'Recoverable Schedules', type: 'Transaction', summary: 'Strict implies cascadeless implies recoverable.' },
                { id: 'locks', title: 'Locks', type: 'Transaction', summary: 'Shared and exclusive locks, compatibility matrix, upgrade and downgrade.' },
                { id: 'two-phase-locking', title: 'Two-Phase Locking', type: 'Transaction', summary: 'Growing and shrinking phases, strict, rigorous and conservative 2PL.' },
                { id: 'deadlock-starvation', title: 'Deadlock and Starvation', type: 'Transaction', summary: 'Circular wait, wait-for graph, deadlock handling approaches, starvation.' },
                { id: 'isolation-levels', title: 'Isolation Levels', type: 'Transaction', summary: 'Read uncommitted to serializable and the standard anomaly table.' },
                { id: 'index-fundamentals', title: 'Index Fundamentals', type: 'Indexing', summary: 'What an index is, its advantages and its write-side costs.' },
                { id: 'ordered-indexes', title: 'Ordered Indexes', type: 'Indexing', summary: 'Primary, clustering, secondary, dense and sparse indexes.' },
                { id: 'clustered-non-clustered', title: 'Clustered and Non-Clustered Indexes', type: 'Indexing', summary: 'Storage order association versus a separate access structure.' },
                { id: 'btree-bplus-tree', title: 'B-Tree and B+ Tree', type: 'Indexing', summary: 'Leaf-level pointers, linked leaves, fan-out and logarithmic complexity.' },
                { id: 'hash-indexes', title: 'Hash Indexes', type: 'Indexing', summary: 'Equality strength, range weakness and collision handling.' },
                { id: 'composite-indexes', title: 'Composite Indexes', type: 'Indexing', summary: 'Leftmost-prefix rule, index selection traps and non-sargable predicates.' },
                { id: 'views', title: 'Views', type: 'SQL', summary: 'Virtual tables, updatability limits and materialized views.' },
                { id: 'triggers', title: 'Triggers', type: 'SQL', summary: 'Events, timing, an audit trigger, uses and risks.' },
                { id: 'stored-procedures-functions', title: 'Stored Procedures and Functions', type: 'SQL', summary: 'Stored programs, benefits and procedure versus function.' },
                { id: 'relational-algebra', title: 'Relational Algebra', type: 'Relational algebra', summary: 'Selection, projection, union, difference, product, rename, joins and division.' },
                { id: 'rapid-comparisons', title: 'Rapid Comparisons', type: 'Revision', summary: 'SQL, transaction and index comparison tables.' },
                { id: 'common-exam-traps', title: 'Common Exam Traps', type: 'Revision', summary: 'Twenty-five frequently tested traps across SQL, transactions and indexing.' },
                { id: 'active-recall', title: 'Active Recall', type: 'Recall', summary: '35 closed-book recall questions with the supplied answer key.' },
                { id: 'timed-sql-practice', title: 'Timed SQL Practice', type: 'Practice', summary: 'Ten predefined SQL output questions on the Employee and Department tables.' },
                { id: 'transaction-mini-test', title: 'Transaction Mini-Test', type: 'Practice', summary: 'Ten transaction and concurrency multiple-choice questions with scoring.' },
                { id: 'revision-sheet', title: 'One-Page Revision Sheet', type: 'Revision', summary: 'Compact revision blocks for SQL, joins, transactions, locks, indexing and algebra.' }
            ]
        }
    ];

    global.STUDY_HUB = global.STUDY_HUB || {};
    global.STUDY_HUB.documents = DOCUMENTS;
}(window));