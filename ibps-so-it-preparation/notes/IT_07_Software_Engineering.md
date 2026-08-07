# IT_07 - Software Engineering and Testing

> **IBPS SO IT Officer - Day 7**  
> **Purpose:** Concise, exam-focused first pass  
> **Target:** Direct facts, distinctions, sequence-based questions, testing terminology, and common traps

---

## 1. Software Engineering

**Software Engineering** is the systematic, disciplined, and measurable application of engineering principles to software development, operation, maintenance, and retirement.

### Software Characteristics

- Software is **developed or engineered**, not manufactured like hardware.
- Software does not physically wear out, but it can deteriorate because of repeated changes and obsolete dependencies.
- Software is intangible and easy to reproduce.
- Software maintenance often consumes more effort than initial development.
- Most software is custom-built, although component reuse is common.

### Good Software Qualities

| Quality | Meaning |
|---|---|
| **Correctness** | Meets stated requirements |
| **Reliability** | Performs consistently without failure |
| **Efficiency** | Uses time and resources effectively |
| **Usability** | Easy to learn and operate |
| **Maintainability** | Easy to modify, test, and repair |
| **Portability** | Easy to move across platforms |
| **Security** | Protects data and operations |
| **Scalability** | Handles increased workload effectively |
| **Reusability** | Components can be used elsewhere |
| **Interoperability** | Works with other systems |

---

## 2. Software Development Life Cycle

The **Software Development Life Cycle (SDLC)** is a structured process used to plan, develop, test, deploy, and maintain software.

### Standard SDLC Phases

| Phase | Main activity | Typical output |
|---|---|---|
| **Planning** | Define goals, scope, resources, and schedule | Project plan |
| **Feasibility study** | Check project viability | Feasibility report |
| **Requirement analysis** | Identify user and system needs | SRS |
| **System design** | Define architecture, database, interfaces, and modules | Design specification |
| **Implementation** | Convert design into source code | Software build |
| **Testing** | Detect defects and verify requirements | Test reports |
| **Deployment** | Release software to users | Operational system |
| **Maintenance** | Correct, adapt, and improve software | Updated versions |
| **Retirement** | Replace or discontinue the system | Migration or closure plan |

### Generic Sequence

$$
\text{Planning} \rightarrow \text{Analysis} \rightarrow \text{Design} \rightarrow \text{Coding} \rightarrow \text{Testing} \rightarrow \text{Deployment} \rightarrow \text{Maintenance}
$$

**Exam trap:** SDLC describes the complete software life cycle. A process model such as Waterfall or Spiral specifies how SDLC activities are organized and executed.

---

## 3. Feasibility Study

A feasibility study determines whether a proposed software project is practical and worth implementing.

| Feasibility type | Central question |
|---|---|
| **Technical** | Are the required technology and technical skills available? |
| **Economic** | Are expected benefits greater than costs? |
| **Operational** | Will the solution work within the organization and be accepted? |
| **Schedule** | Can it be completed within the required time? |
| **Legal** | Does it comply with laws, licenses, contracts, and regulations? |
| **Organizational** | Does it align with organizational objectives and policies? |

A common mnemonic is **TELOS**:

- **T**echnical
- **E**conomic
- **L**egal
- **O**perational
- **S**chedule

### Cost-Benefit Analysis

Cost-benefit analysis compares the estimated cost of a project with its expected benefits.

$$
\text{ROI} = \frac{\text{Benefit} - \text{Cost}}{\text{Cost}} \times 100
$$

A positive ROI does not automatically prove technical or operational feasibility.

---

## 4. Requirements Engineering

**Requirements engineering** is the process of discovering, documenting, validating, and managing stakeholder needs.

### Requirements Engineering Activities

1. **Elicitation:** Gather requirements from stakeholders.
2. **Analysis:** Examine feasibility, conflicts, ambiguity, and completeness.
3. **Specification:** Document requirements formally.
4. **Validation:** Check whether documented requirements reflect actual needs.
5. **Management:** Control changes and maintain traceability.

### Requirement Elicitation Techniques

- Interviews
- Questionnaires
- Observation
- Workshops
- Brainstorming
- Prototyping
- Document analysis
- Use cases
- Joint Application Development sessions

### Functional and Non-Functional Requirements

| Functional requirements | Non-functional requirements |
|---|---|
| Describe **what** the system must do | Describe **how well** or under what constraints it must operate |
| Concern services, inputs, outputs, and behavior | Concern performance, security, usability, availability, and reliability |
| Example: "The system shall transfer funds" | Example: "The transfer shall finish within two seconds" |

### User and System Requirements

- **User requirements** are high-level statements written for customers and end users.
- **System requirements** are detailed technical descriptions used by developers and testers.

---

## 5. Software Requirements Specification

The **Software Requirements Specification (SRS)** formally documents the system's functional and non-functional requirements.

### Characteristics of a Good SRS

A good SRS should be:

- **Correct**
- **Complete**
- **Consistent**
- **Unambiguous**
- **Verifiable or testable**
- **Feasible**
- **Modifiable**
- **Traceable**
- **Prioritized**

### What an SRS Commonly Contains

- Purpose and scope
- Product perspective
- Functional requirements
- Non-functional requirements
- External interface requirements
- Data requirements
- Constraints and assumptions
- Acceptance criteria

**Exam facts:**

- SRS focuses primarily on **what the system must do**, not source-code implementation details.
- SRS acts as an agreement between stakeholders and the development team.
- A requirement is verifiable when a practical test or inspection can confirm it.

### Requirements Traceability Matrix

A **Requirements Traceability Matrix (RTM)** maps requirements to design elements, implementation components, and test cases.

RTM helps:

- Ensure every requirement is covered.
- Identify missing test cases.
- Assess the impact of requirement changes.
- Support forward and backward traceability.

---

## 6. Process Models

## 6.1 Waterfall Model

The **Waterfall model** follows a largely sequential progression through SDLC phases.

### Characteristics

- Each phase is substantially completed before the next begins.
- Documentation is extensive.
- Requirement changes are difficult and expensive in later phases.
- Working software usually appears late.

### Suitable When

- Requirements are stable and well understood.
- Technology is familiar.
- The project has low uncertainty.
- Strong documentation or regulatory control is necessary.

### Advantages and Limitations

| Advantages | Limitations |
|---|---|
| Simple and easy to manage | Poor at handling changing requirements |
| Clear milestones and deliverables | User feedback arrives late |
| Strong documentation | Testing is relatively late |
| Suitable for stable requirements | Defects may be discovered late |

---

## 6.2 V-Model

The **V-Model** links each development phase with a corresponding testing phase.

| Development activity | Corresponding testing activity |
|---|---|
| User or business requirements | Acceptance testing |
| System requirements | System testing |
| High-level architecture | Integration testing |
| Detailed module design | Unit testing |
| Coding | Implementation point |

### Key Points

- Testing is planned early.
- Verification activities are placed on the left side.
- Validation and testing activities are placed on the right side.
- It is suitable when requirements are stable and strong quality control is required.

**Exam trap:** Testing execution is not necessarily performed during requirement analysis, but its planning begins early.

---

## 6.3 Prototyping Model

A **prototype** is an early model created to clarify requirements or evaluate design ideas.

### Types of Prototypes

| Type | Meaning |
|---|---|
| **Throwaway prototype** | Built to understand requirements and then discarded |
| **Evolutionary prototype** | Repeatedly improved until it becomes the final system |

### Best Use

Prototyping is useful when:

- Requirements are unclear.
- User-interface behavior is important.
- Regular user feedback is available.
- Feasibility needs to be demonstrated.

**Risk:** Users may mistake a quick prototype for a nearly finished production system.

---

## 6.4 Incremental Model

The system is delivered in multiple **functional increments**. Each increment adds usable features.

### Key Points

- Core functions can be delivered early.
- Each increment passes through analysis, design, coding, and testing.
- Customer feedback can influence later increments.
- High-priority requirements are generally implemented first.

---

## 6.5 Iterative Model

The **Iterative model** develops the system through repeated cycles. Each iteration revisits and improves an existing solution.

### Incremental vs Iterative

| Incremental | Iterative |
|---|---|
| Adds new functionality in portions | Refines and improves the solution repeatedly |
| Focuses on feature growth | Focuses on progressive improvement |
| Each release adds a usable subset | Each cycle improves understanding and quality |

Many modern projects are both **iterative and incremental**.

---

## 6.6 Spiral Model

The **Spiral model**, associated with Barry Boehm, is a risk-driven, iterative process model.

### Typical Spiral Activities

1. Define objectives, alternatives, and constraints.
2. Identify and analyze risks.
3. Develop and verify the next version.
4. Review results and plan the next iteration.

### Key Points

- **Risk analysis** is its defining feature.
- Suitable for large, complex, expensive, and high-risk projects.
- Supports changes and repeated customer evaluation.
- Requires risk-management expertise.
- Can be costly for small or low-risk projects.

**Exam trigger:** If the question emphasizes **risk assessment**, the answer is usually Spiral.

---

## 6.7 RAD Model

**Rapid Application Development (RAD)** emphasizes fast delivery using:

- Time-boxed development
- Reusable components
- Prototyping
- CASE tools
- Continuous user participation
- Parallel development of modules

RAD works best when the project can be modularized and skilled teams and users are available.

---

## 6.8 Agile Development

**Agile** uses short iterative and incremental development cycles, regular feedback, collaboration, and adaptation to change.

### Agile Manifesto Values

Agile values:

- **Individuals and interactions** over processes and tools
- **Working software** over comprehensive documentation
- **Customer collaboration** over contract negotiation
- **Responding to change** over following a plan

The items on the right still have value, but Agile values the items on the left more.

### Common Agile Characteristics

- Short iterations
- Frequent working releases
- Continuous customer feedback
- Self-organizing and cross-functional teams
- Adaptive planning
- Continuous testing and integration

**Exam trap:** Agile does not mean no planning, no documentation, or no design.

---

## 7. Scrum Framework

**Scrum** is a lightweight Agile framework that organizes work into fixed-length iterations called **Sprints**.

### Scrum Accountabilities

| Accountability | Primary responsibility |
|---|---|
| **Product Owner** | Maximizes product value and manages the Product Backlog |
| **Scrum Master** | Helps the team apply Scrum and removes process impediments |
| **Developers** | Build a usable product Increment during each Sprint |

### Scrum Artifacts

| Artifact | Description |
|---|---|
| **Product Backlog** | Ordered list of product needs and features |
| **Sprint Backlog** | Selected work and plan for the current Sprint |
| **Increment** | Integrated, usable result produced during the Sprint |

### Scrum Events

| Event | Purpose |
|---|---|
| **Sprint** | Fixed-length container for development work |
| **Sprint Planning** | Selects Sprint work and creates a plan |
| **Daily Scrum** | Short daily inspection and adaptation event for Developers |
| **Sprint Review** | Inspects the Increment with stakeholders |
| **Sprint Retrospective** | Improves the team's process and working methods |

### Sprint Review vs Retrospective

- **Sprint Review:** Focuses on the product, Increment, and stakeholder feedback.
- **Sprint Retrospective:** Focuses on the team's process and improvements.

### Product Backlog vs Sprint Backlog

- Product Backlog contains overall ordered product work.
- Sprint Backlog contains the work selected for the current Sprint.
- The Product Owner manages Product Backlog ordering.
- Developers create and adapt the Sprint Backlog.

---

## 8. Other Agile Methods

### Extreme Programming

**Extreme Programming (XP)** emphasizes strong engineering practices:

- Pair programming
- Test-driven development
- Continuous integration
- Refactoring
- Simple design
- Small releases
- Collective code ownership
- Coding standards
- Frequent customer feedback

### Kanban

**Kanban** visualizes workflow and limits **work in progress (WIP)**.

Typical columns include:

$$
\text{To Do} \rightarrow \text{In Progress} \rightarrow \text{Testing} \rightarrow \text{Done}
$$

Unlike Scrum, Kanban usually emphasizes continuous flow rather than fixed-length Sprints.

### Pair Programming

Two programmers work together:

- **Driver:** Writes the code.
- **Navigator:** Reviews, thinks ahead, and identifies problems.

### Test-Driven Development

The TDD cycle is:

$$
\text{Red} \rightarrow \text{Green} \rightarrow \text{Refactor}
$$

1. Write a test that fails.
2. Write minimum code to pass it.
3. Refactor while keeping tests passing.

---

## 9. Software Design Concepts

### Modularity

A system is divided into smaller modules with clear responsibilities.

Benefits include:

- Easier development
- Easier testing
- Better maintainability
- Better reuse
- Easier fault isolation

### Abstraction

**Abstraction** shows essential features while hiding unnecessary details.

### Information Hiding

A module hides internal decisions and exposes only the necessary interface.

### Refinement

A high-level solution is progressively decomposed into more detailed steps.

### Separation of Concerns

Different responsibilities are handled independently to reduce complexity.

---

## 10. Cohesion and Coupling

### Cohesion

**Cohesion** measures how strongly the elements inside a module relate to one another.

- **High cohesion is desirable.**
- A highly cohesive module performs one focused responsibility.

Approximate order from weakest to strongest:

$$
\text{Coincidental} < \text{Logical} < \text{Temporal} < \text{Procedural} < \text{Communicational} < \text{Sequential} < \text{Functional}
$$

| Cohesion type | Meaning |
|---|---|
| **Coincidental** | Unrelated tasks are grouped together |
| **Logical** | Similar-category tasks are selected using control logic |
| **Temporal** | Tasks occur at the same time, such as initialization |
| **Procedural** | Tasks follow a sequence but may use different data |
| **Communicational** | Tasks operate on the same data |
| **Sequential** | One activity's output becomes the next activity's input |
| **Functional** | Every element contributes to one well-defined function |

### Coupling

**Coupling** measures dependency between modules.

- **Low coupling is desirable.**
- Lower coupling improves maintainability, testing, and reuse.

Approximate order from strongest or worst to weakest or best:

$$
\text{Content} > \text{Common} > \text{Control} > \text{Stamp} > \text{Data}
$$

| Coupling type | Meaning |
|---|---|
| **Content coupling** | One module accesses or changes another module's internals |
| **Common coupling** | Multiple modules share global data |
| **Control coupling** | One module passes control information that dictates another's logic |
| **Stamp coupling** | Modules exchange an entire structure but use only part of it |
| **Data coupling** | Modules communicate through only necessary data parameters |

### Ideal Design

$$
\text{High Cohesion} + \text{Low Coupling}
$$

**Memory rule:** Cohesion is **within** a module; coupling is **between** modules.

---

## 11. Verification and Validation

| Verification | Validation |
|---|---|
| "Are we building the product right?" | "Are we building the right product?" |
| Checks work products against specifications | Checks the product against user needs |
| Often includes reviews and inspections | Often includes execution-based testing |
| Can be static | Usually dynamic |

### Static and Dynamic Techniques

- **Static testing:** Examines artifacts without executing the program.
- **Dynamic testing:** Executes software using test data.

Examples of static techniques:

- Reviews
- Walkthroughs
- Inspections
- Static code analysis

Examples of dynamic techniques:

- Unit testing
- Integration testing
- System testing
- Acceptance testing

**Exam nuance:** Verification and validation are broader concepts. They should not be reduced only to "verification is static" and "validation is dynamic" in every context.

---

## 12. Reviews, Walkthroughs, and Inspections

| Technique | Main characteristic |
|---|---|
| **Informal review** | Flexible review without a defined formal process |
| **Walkthrough** | Author leads participants through the work product |
| **Technical review** | Peers evaluate technical correctness and alternatives |
| **Inspection** | Formal review with defined roles, entry criteria, and defect recording |

### Inspection Roles

Common roles include:

- Moderator
- Author
- Reader
- Recorder
- Inspectors

**Key fact:** Formal inspections aim to identify defects, not immediately solve every defect during the meeting.

---

## 13. Software Testing Fundamentals

**Software testing** evaluates software and related artifacts to identify defects and determine whether requirements are satisfied.

### Important Testing Principles

1. Testing shows the **presence** of defects, not their complete absence.
2. Exhaustive testing is impossible except for trivial systems.
3. Early testing reduces the cost of defect correction.
4. Defects tend to cluster in a small number of modules.
5. Repeating identical tests can become ineffective, known as the **pesticide paradox**.
6. Testing is context-dependent.
7. A defect-free system can still fail if it does not meet user needs, known as the **absence-of-errors fallacy**.

### Error, Defect, and Failure

| Term | Meaning |
|---|---|
| **Error** | Human mistake |
| **Defect, fault, or bug** | Flaw introduced into an artifact or program |
| **Failure** | Observable incorrect behavior during execution |

Typical relationship:

$$
\text{Human Error} \rightarrow \text{Defect} \rightarrow \text{Failure during execution}
$$

A defect does not necessarily cause a failure in every execution.

---

## 14. Testing Levels

## 14.1 Unit Testing

Unit testing checks the smallest testable component, such as a function, method, class, or module.

- Usually performed by developers.
- Focuses on internal module logic.
- Often uses drivers, stubs, and mocks.
- Commonly automated.

## 14.2 Integration Testing

Integration testing checks interfaces and interactions among combined modules.

Common targets include:

- Data exchange
- API calls
- Control flow
- Database interaction
- Interface mismatch
- Timing and communication errors

## 14.3 System Testing

System testing checks the fully integrated software against system requirements.

It may include:

- Functional testing
- Performance testing
- Security testing
- Recovery testing
- Usability testing
- Compatibility testing

## 14.4 Acceptance Testing

Acceptance testing determines whether the system satisfies business and user needs.

- Usually associated with customers, users, or business representatives.
- Used to support release or acceptance decisions.

### Standard Order

$$
\text{Unit} \rightarrow \text{Integration} \rightarrow \text{System} \rightarrow \text{Acceptance}
$$

---

## 15. Alpha, Beta, and User Acceptance Testing

| Testing type | Location and participants |
|---|---|
| **Alpha testing** | Conducted at the developer's site in a controlled environment, often by internal teams and selected users |
| **Beta testing** | Conducted by selected external users in real or near-real environments |
| **User Acceptance Testing** | Business users verify that the system meets agreed business requirements |

**Memory rule:**

- **Alpha:** Developer-controlled environment
- **Beta:** External users in real-world conditions

---

## 16. Integration Testing Strategies

### Big-Bang Integration

All modules are combined and tested together.

- Simple for very small systems.
- Defect isolation is difficult.
- Interface problems appear late.

### Top-Down Integration

Testing begins with high-level modules and moves downward.

- Uses **stubs** for unavailable lower-level modules.
- High-level logic is tested early.
- Low-level utilities are tested later.

### Bottom-Up Integration

Testing begins with low-level modules and moves upward.

- Uses **drivers** for unavailable higher-level modules.
- Utility modules are tested early.
- Top-level behavior appears later.

### Sandwich or Hybrid Integration

Combines top-down and bottom-up integration.

### Stub vs Driver

| Stub | Driver |
|---|---|
| Replaces a called lower-level module | Replaces a calling higher-level module |
| Common in top-down testing | Common in bottom-up testing |
| Returns simulated responses | Invokes the component under test |

**Memory rule:** A **driver drives or calls** the unit; a **stub stands in for something called** by the unit.

---

## 17. Black-Box Testing

**Black-box testing** derives tests from specifications without requiring knowledge of internal code structure.

### 17.1 Equivalence Partitioning

Inputs are divided into classes expected to behave similarly. One or a few representatives are chosen from each class.

Example: Valid age range is 18 to 60.

| Partition | Example |
|---|---|
| Invalid: below 18 | 10 |
| Valid: 18 to 60 | 35 |
| Invalid: above 60 | 70 |

### 17.2 Boundary Value Analysis

Defects frequently occur at boundaries.

For a valid range from 18 to 60, useful values may include:

$$
17,\ 18,\ 19,\ 59,\ 60,\ 61
$$

### 17.3 Decision Table Testing

Decision tables are suitable when outputs depend on combinations of conditions and business rules.

A decision table normally contains:

- Conditions
- Condition alternatives
- Actions
- Rules

### 17.4 State Transition Testing

Used when system behavior depends on:

- Current state
- Input or event
- Transition
- Resulting state

Examples include login lockout, ATM operation, and workflow systems.

### 17.5 Use-Case Testing

Tests end-to-end interactions between an actor and the system using use-case flows.

### 17.6 Cause-Effect Graphing

Maps combinations of input conditions or causes to outputs or effects, often helping generate decision tables.

---

## 18. White-Box Testing

**White-box testing** derives tests from internal program structure and logic.

### Common Coverage Measures

| Coverage | What must execute |
|---|---|
| **Statement coverage** | Every executable statement |
| **Branch or decision coverage** | Every decision outcome, such as true and false |
| **Condition coverage** | Every individual Boolean condition as true and false |
| **Path coverage** | Selected execution paths through the program |
| **Loop testing** | Loop boundaries and iteration behavior |

### Coverage Relationships

- 100% branch coverage generally implies 100% statement coverage.
- 100% statement coverage does **not** guarantee 100% branch coverage.
- Full path coverage is usually impractical because paths can grow exponentially or become infinite because of loops.

### Cyclomatic Complexity

**Cyclomatic complexity**, introduced by Thomas McCabe, measures the number of linearly independent paths in a control-flow graph.

For a connected control-flow graph:

$$
V(G) = E - N + 2
$$

Where:

- $$E$$ = number of edges
- $$N$$ = number of nodes

For a simple structured program:

$$
V(G) = \text{Number of decision points} + 1
$$

Higher complexity generally indicates:

- More independent paths
- More tests for basis-path coverage
- Greater maintenance and defect risk

---

## 19. Grey-Box Testing

**Grey-box testing** combines external behavioral testing with partial knowledge of internal architecture, database design, interfaces, or data flow.

It is commonly useful for:

- APIs
- Web applications
- Integration scenarios
- Database validation
- Security testing

---

## 20. Functional and Non-Functional Testing

| Functional testing | Non-functional testing |
|---|---|
| Checks system features and business behavior | Checks quality attributes |
| Based on functional requirements | Based on performance, security, usability, and similar requirements |
| Example: Verify money transfer | Example: Verify response time under heavy load |

### Common Non-Functional Tests

- Performance testing
- Load testing
- Stress testing
- Security testing
- Usability testing
- Reliability testing
- Recovery testing
- Compatibility testing
- Scalability testing
- Installation testing

---

## 21. Performance Testing Types

| Test type | Purpose |
|---|---|
| **Load testing** | Measures behavior under expected or gradually increasing workload |
| **Stress testing** | Pushes the system beyond normal limits to find the breaking point |
| **Spike testing** | Checks response to sudden sharp load changes |
| **Endurance or soak testing** | Runs sustained load for a long period |
| **Volume testing** | Tests the system with a large amount of data |
| **Scalability testing** | Evaluates the ability to handle growth |
| **Recovery testing** | Checks recovery after crashes or failures |

**Exam distinction:** Load testing evaluates anticipated workload; stress testing evaluates behavior beyond normal capacity.

---

## 22. Regression, Retesting, Smoke, and Sanity Testing

| Type | Purpose |
|---|---|
| **Retesting** | Confirms that a specific reported defect has been fixed |
| **Regression testing** | Confirms that changes have not broken previously working features |
| **Smoke testing** | Broad, shallow check that a build is stable enough for detailed testing |
| **Sanity testing** | Narrow, focused check of a specific change or affected functionality |

### Retesting vs Regression

- **Retesting** targets the exact failed test or corrected defect.
- **Regression testing** targets related and existing features that may be affected by the change.

### Smoke vs Sanity

- **Smoke:** Wide coverage, limited depth, often performed on a new build.
- **Sanity:** Narrow coverage, greater focus, often performed after a minor change or fix.

---

## 23. Test Documentation

### Test Scenario

A high-level description of what needs to be tested.

Example: Verify user login.

### Test Case

A detailed set of conditions, inputs, steps, and expected results.

Typical fields include:

| Field | Meaning |
|---|---|
| **Test case ID** | Unique identifier |
| **Objective** | Feature or condition being tested |
| **Preconditions** | Required state before execution |
| **Test data** | Input values |
| **Steps** | Actions to perform |
| **Expected result** | Correct behavior |
| **Actual result** | Observed behavior |
| **Status** | Pass, fail, blocked, or not executed |

### Test Suite

A collection of related test cases.

### Test Plan

Defines:

- Test scope
- Objectives
- Strategy
- Resources
- Schedule
- Environment
- Entry and exit criteria
- Risks
- Deliverables

### Test Oracle

A mechanism or source used to determine the expected correct result.

---

## 24. Defect Life Cycle

A common defect life cycle is:

$$
\text{New} \rightarrow \text{Assigned} \rightarrow \text{Open} \rightarrow \text{Fixed} \rightarrow \text{Retest} \rightarrow \text{Verified} \rightarrow \text{Closed}
$$

Other possible states include:

- Reopened
- Rejected
- Duplicate
- Deferred
- Not reproducible
- Won't fix

Exact status names vary across organizations and tools.

---

## 25. Severity and Priority

| Severity | Priority |
|---|---|
| Measures technical or business impact | Measures urgency of fixing |
| Usually assessed by testers or technical teams | Usually decided with project or business input |
| Asks: "How damaging is the defect?" | Asks: "How soon should it be fixed?" |

### Examples

- **High severity, high priority:** Banking transactions are posted to the wrong account.
- **High severity, low priority:** A crash occurs in a rarely used obsolete administrative function.
- **Low severity, high priority:** Bank name is misspelled on the public login page.
- **Low severity, low priority:** Minor alignment issue on a rarely used internal screen.

**Exam trap:** High severity does not automatically mean high priority.

---

## 26. Software Maintenance

Software maintenance modifies software after delivery.

| Maintenance type | Purpose | Example |
|---|---|---|
| **Corrective** | Fix defects | Correct an incorrect interest calculation |
| **Adaptive** | Adapt to environmental changes | Support a new operating system or regulation |
| **Perfective** | Improve performance, usability, or functionality | Optimize report generation |
| **Preventive** | Reduce future failure and maintenance risk | Refactor complex legacy code |

### Memory Rule

- **Corrective:** Correct faults
- **Adaptive:** Adapt to environment
- **Perfective:** Perfect or enhance
- **Preventive:** Prevent future problems

---

## 27. Software Configuration Management

**Software Configuration Management (SCM)** systematically controls and tracks changes to software artifacts.

### SCM Activities

- Configuration identification
- Version control
- Change control
- Status accounting
- Configuration auditing
- Build and release management

### Important Terms

| Term | Meaning |
|---|---|
| **Configuration item** | Artifact placed under configuration control |
| **Baseline** | Formally reviewed version used as a basis for further work |
| **Version control** | Manages multiple versions and revision history |
| **Change control** | Evaluates, approves, and tracks requested changes |
| **Configuration audit** | Verifies that configurations are correct and complete |

### Change Control Process

1. Submit change request.
2. Analyze impact, cost, and risk.
3. Approve, reject, or defer the request.
4. Implement the approved change.
5. Test and verify it.
6. Update baselines and documentation.

---

## 28. CASE Tools

**Computer-Aided Software Engineering (CASE)** tools automate or support software-development activities.

| CASE category | Supported activities |
|---|---|
| **Upper CASE** | Planning, analysis, requirements, and design |
| **Lower CASE** | Coding, testing, implementation, and maintenance |
| **Integrated CASE** | Supports multiple phases across the SDLC |

Examples include:

- Modeling tools
- Diagramming tools
- Code generators
- Test-management tools
- Configuration-management tools
- Documentation tools

---

## 29. Software Estimation

### Lines of Code

**LOC** estimates size using source-code lines.

Limitations:

- Language-dependent
- Difficult to estimate early
- Can reward verbose code
- Does not directly measure delivered functionality

### Function Point

**Function Point Analysis** estimates software size from user-visible functionality.

It commonly considers:

- External inputs
- External outputs
- External inquiries
- Internal logical files
- External interface files

Function points are less dependent on programming language than LOC.

### COCOMO

**COCOMO**, associated with Barry Boehm, estimates effort and development time using software size and project characteristics.

Basic effort form:

$$
\text{Effort} = a \times (\text{KLOC})^b
$$

### COCOMO Project Modes

| Mode | Typical project characteristics |
|---|---|
| **Organic** | Small, relatively simple project with experienced team and flexible constraints |
| **Semi-detached** | Intermediate size and complexity with mixed team experience |
| **Embedded** | Tight hardware, software, operational, or regulatory constraints |

---

## 30. Project Scheduling and Risk

### Gantt Chart

A **Gantt chart** displays activities against time. It helps track:

- Start and finish dates
- Duration
- Overlap
- Progress
- Milestones

### PERT and CPM

- **PERT** is useful when activity-time estimates are uncertain.
- **CPM** commonly uses deterministic activity durations and focuses on scheduling and critical paths.

PERT expected time:

$$
T_E = \frac{O + 4M + P}{6}
$$

Where:

- $$O$$ = optimistic time
- $$M$$ = most likely time
- $$P$$ = pessimistic time

### Critical Path

The **critical path** is the longest-duration path through a project network.

- It determines the minimum project-completion time.
- Activities on the critical path generally have zero total float.
- Delay in a critical activity may delay the entire project.

### Risk Management

A **risk** is an uncertain event that may affect project objectives.

Risk-management activities include:

1. Risk identification
2. Risk analysis
3. Risk prioritization
4. Response planning
5. Monitoring and control

A simple risk-exposure model is:

$$
\text{Risk Exposure} = \text{Probability of Loss} \times \text{Impact of Loss}
$$

Common risk responses:

- Avoid
- Mitigate
- Transfer
- Accept

---

## 31. Software Quality Assurance

**Software Quality Assurance (SQA)** focuses on ensuring that appropriate processes, standards, and procedures are defined and followed.

### Quality Assurance vs Quality Control

| Quality Assurance | Quality Control |
|---|---|
| Process-oriented | Product-oriented |
| Preventive | Detective or corrective |
| Defines and improves processes | Finds defects in deliverables |
| Includes audits and process standards | Includes reviews and testing |

### Quality Cost Categories

- Prevention costs
- Appraisal costs
- Internal failure costs
- External failure costs

Preventing defects is generally cheaper than fixing them after production release.

---

## 32. Capability Maturity Model Integration

**CMMI** is a process-improvement framework. In the staged representation, maturity levels are:

| Level | Name |
|---:|---|
| **1** | Initial |
| **2** | Managed |
| **3** | Defined |
| **4** | Quantitatively Managed |
| **5** | Optimizing |

### Memory Sequence

$$
\text{Initial} \rightarrow \text{Managed} \rightarrow \text{Defined} \rightarrow \text{Quantitatively Managed} \rightarrow \text{Optimizing}
$$

- **Level 1:** Processes are unpredictable and reactive.
- **Level 2:** Projects are managed.
- **Level 3:** Organization-wide processes are defined.
- **Level 4:** Processes are measured and statistically controlled.
- **Level 5:** Continuous process improvement is emphasized.

---

## 33. Reliability Metrics

### Mean Time to Failure

Average operating time before failure:

$$
\text{MTTF} = \frac{\text{Total operating time}}{\text{Number of failures}}
$$

### Mean Time to Repair

Average time required to restore service:

$$
\text{MTTR} = \frac{\text{Total repair time}}{\text{Number of repairs}}
$$

### Mean Time Between Failures

For a repairable system:

$$
\text{MTBF} = \text{MTTF} + \text{MTTR}
$$

### Availability

$$
\text{Availability} = \frac{\text{MTTF}}{\text{MTTF} + \text{MTTR}}
$$

Higher MTTF and lower MTTR generally improve availability.

---

## 34. DevOps and Delivery Concepts

**DevOps** integrates development and operations practices to enable frequent, reliable, and automated software delivery.

### Continuous Integration

Developers frequently merge code into a shared repository, followed by automated building and testing.

### Continuous Delivery

Software remains in a releasable state, but production deployment may require manual approval.

### Continuous Deployment

Every change that passes the pipeline is automatically deployed to production.

### CI/CD Benefits

- Early defect detection
- Repeatable builds
- Faster feedback
- Reduced integration risk
- More frequent releases
- Consistent deployments

**Exam distinction:** Continuous delivery keeps software ready for release; continuous deployment automatically releases qualifying changes.

---

## 35. Important One-Line Facts

1. **SRS** documents what the system must do.
2. **Spiral** is a risk-driven process model.
3. **V-Model** links development stages to corresponding test stages.
4. **RAD** emphasizes rapid development, prototyping, reuse, and time-boxing.
5. **Agile** welcomes changing requirements through iterative delivery.
6. **Product Owner** manages Product Backlog value and ordering.
7. **Scrum Master** facilitates Scrum and helps remove impediments.
8. **Sprint Review** focuses on product feedback.
9. **Sprint Retrospective** focuses on process improvement.
10. **High cohesion** and **low coupling** indicate desirable modular design.
11. **Verification** asks whether the product is being built correctly.
12. **Validation** asks whether the correct product is being built.
13. **Unit testing** checks individual components.
14. **Integration testing** checks interactions between components.
15. **System testing** checks the complete integrated system.
16. **Acceptance testing** checks business and user needs.
17. **Alpha testing** occurs in a developer-controlled environment.
18. **Beta testing** involves selected external users.
19. **Top-down integration** uses stubs.
20. **Bottom-up integration** uses drivers.
21. **Boundary Value Analysis** targets values near input limits.
22. **Decision tables** handle combinations of conditions and actions.
23. **State-transition testing** applies when behavior depends on current state.
24. **White-box testing** examines internal structure.
25. **Black-box testing** examines externally observable behavior.
26. **Regression testing** checks side effects of changes.
27. **Retesting** confirms a particular fix.
28. **Smoke testing** is broad and shallow.
29. **Sanity testing** is narrow and focused.
30. **Severity** is impact; **priority** is urgency.
31. **Corrective maintenance** fixes faults.
32. **Adaptive maintenance** responds to environmental changes.
33. **Perfective maintenance** enhances the system.
34. **Preventive maintenance** reduces future risk.
35. **SCM** controls and tracks software changes.
36. A **baseline** is a formally controlled reference version.
37. **Function points** are less language-dependent than LOC.
38. **PERT** handles uncertain activity durations.
39. The **critical path** determines minimum project duration.
40. **CMMI Level 5** is Optimizing.

---

## 36. High-Frequency Exam Traps

| Trap statement | Correct fact |
|---|---|
| Agile means no documentation | Agile values working software more, but documentation still has value |
| Testing proves software has no defects | Testing can reveal defects but cannot prove total absence |
| Verification and validation are identical | They answer different quality questions |
| High-severity defects always have high priority | Severity and priority are independent |
| Retesting and regression testing are the same | Retesting checks a fix; regression checks side effects |
| Smoke and sanity testing are identical | Smoke is broad; sanity is focused |
| Top-down integration uses drivers | Top-down uses stubs |
| Bottom-up integration uses stubs | Bottom-up uses drivers |
| Statement coverage guarantees branch coverage | Branch coverage is stronger |
| Spiral is best for every project | It is mainly useful for complex, high-risk projects |
| Product Owner removes all technical blockers | Scrum Master helps remove impediments |
| Sprint Review is for internal process improvement | Retrospective focuses on process improvement |
| Waterfall easily supports changing requirements | Late changes are generally expensive |
| Corrective maintenance adds new features | Corrective maintenance fixes defects |
| Beta testing occurs only at the developer site | Beta testing involves external users in realistic environments |

---

## 37. Closed-Book Active Recall

Answer without looking at the notes.

1. What is the standard sequence of SDLC phases?
2. What are the five TELOS feasibility dimensions?
3. Differentiate functional and non-functional requirements.
4. List eight characteristics of a good SRS.
5. What is the main purpose of an RTM?
6. Which process model emphasizes risk analysis?
7. How does the V-Model connect development and testing?
8. Differentiate incremental and iterative development.
9. Name the three Scrum accountabilities.
10. Differentiate Product Backlog and Sprint Backlog.
11. Differentiate Sprint Review and Sprint Retrospective.
12. State four XP practices.
13. What is the difference between cohesion and coupling?
14. What is the ideal relationship between cohesion and coupling?
15. Differentiate verification and validation.
16. Differentiate static and dynamic testing.
17. Arrange unit, integration, system, and acceptance testing in order.
18. Differentiate alpha and beta testing.
19. Which integration strategy uses stubs?
20. Which integration strategy uses drivers?
21. Differentiate Equivalence Partitioning and Boundary Value Analysis.
22. When should decision-table testing be used?
23. When should state-transition testing be used?
24. Differentiate black-box, white-box, and grey-box testing.
25. Does 100% statement coverage guarantee 100% branch coverage?
26. State the two formulas for cyclomatic complexity.
27. Differentiate load and stress testing.
28. Differentiate retesting and regression testing.
29. Differentiate smoke and sanity testing.
30. Differentiate severity and priority.
31. Name the four software-maintenance categories.
32. What is a baseline in SCM?
33. Differentiate Upper CASE, Lower CASE, and Integrated CASE tools.
34. Why are function points less language-dependent than LOC?
35. Name the three COCOMO project modes.
36. Write the PERT expected-time formula.
37. What determines the minimum project-completion time?
38. State the five staged CMMI maturity levels.
39. Differentiate quality assurance and quality control.
40. Differentiate continuous delivery and continuous deployment.
41. Define MTTF, MTTR, and MTBF.
42. Write the availability formula.
43. Explain the pesticide paradox.
44. Explain the absence-of-errors fallacy.
45. Differentiate error, defect, and failure.

---

## 38. Topic-Wise Practice MCQs

### Q1. Which SDLC document primarily specifies what a software system must do?

A. Source-code document  
B. Software Requirements Specification  
C. Test-execution report  
D. Deployment log  

### Q2. Which feasibility dimension examines whether users and organizational processes can successfully adopt the proposed system?

A. Technical feasibility  
B. Economic feasibility  
C. Operational feasibility  
D. Schedule feasibility  

### Q3. Which process model is primarily driven by risk analysis?

A. Waterfall  
B. Spiral  
C. V-Model  
D. Big-Bang model  

### Q4. In the V-Model, system requirements are most directly associated with:

A. Unit testing  
B. Integration testing  
C. System testing  
D. Acceptance testing  

### Q5. Which model is most suitable when requirements are stable, technology is familiar, and extensive documentation is required?

A. Waterfall  
B. Evolutionary prototyping  
C. Kanban  
D. Spiral  

### Q6. Which statement correctly describes Agile development?

A. It eliminates documentation.  
B. It prevents requirement changes after development begins.  
C. It uses iterative delivery and frequent feedback.  
D. It performs testing only after coding is complete.  

### Q7. Who is responsible for maximizing product value and managing Product Backlog ordering in Scrum?

A. Scrum Master  
B. Product Owner  
C. Project auditor  
D. Developers only  

### Q8. Which Scrum event primarily focuses on improving the team's working process?

A. Sprint Review  
B. Sprint Planning  
C. Sprint Retrospective  
D. Product Backlog refinement  

### Q9. Which XP practice uses two programmers at one workstation?

A. Refactoring  
B. Pair programming  
C. Time-boxing  
D. Prototyping  

### Q10. Which combination represents desirable modular software design?

A. Low cohesion and high coupling  
B. High cohesion and high coupling  
C. Low cohesion and low coupling  
D. High cohesion and low coupling  

### Q11. Which is the strongest desirable form of cohesion?

A. Coincidental cohesion  
B. Temporal cohesion  
C. Sequential cohesion  
D. Functional cohesion  

### Q12. One module directly modifies the internal data of another module. This is:

A. Data coupling  
B. Stamp coupling  
C. Content coupling  
D. Control coupling  

### Q13. "Are we building the product right?" refers to:

A. Validation  
B. Verification  
C. Acceptance testing  
D. Beta testing  

### Q14. Which is a static testing technique?

A. Unit testing  
B. Stress testing  
C. Inspection  
D. System testing  

### Q15. What is the correct order of testing levels?

A. Unit, system, integration, acceptance  
B. Integration, unit, system, acceptance  
C. Unit, integration, system, acceptance  
D. Acceptance, system, integration, unit  

### Q16. Which testing level primarily examines interfaces between combined modules?

A. Unit testing  
B. Integration testing  
C. Acceptance testing  
D. Alpha testing  

### Q17. Which testing is generally conducted by selected external users under realistic conditions?

A. Unit testing  
B. Alpha testing  
C. Beta testing  
D. Static testing  

### Q18. Top-down integration testing commonly uses:

A. Drivers  
B. Stubs  
C. Test oracles only  
D. Production databases only  

### Q19. Bottom-up integration testing commonly uses:

A. Stubs  
B. Drivers  
C. Prototypes  
D. Decision tables  

### Q20. Which black-box technique divides the input domain into groups expected to behave similarly?

A. Statement coverage  
B. Equivalence Partitioning  
C. Loop testing  
D. Basis-path testing  

### Q21. A field accepts values from 10 through 50. Which set is most relevant for Boundary Value Analysis?

A. 20, 30, 40  
B. 9, 10, 11, 49, 50, 51  
C. 1, 25, 100  
D. 10, 20, 30, 40, 50  

### Q22. Which testing technique is best suited to complex combinations of business conditions and corresponding actions?

A. Decision-table testing  
B. Statement coverage  
C. Load testing  
D. Mutation testing  

### Q23. An account is locked after three consecutive invalid login attempts. Which technique is especially suitable?

A. Equivalence Partitioning only  
B. State-transition testing  
C. Volume testing  
D. Statement coverage only  

### Q24. Which type of testing requires knowledge of internal code structure?

A. Black-box testing  
B. White-box testing  
C. Acceptance testing only  
D. Beta testing  

### Q25. Which statement about coverage is correct?

A. 100% statement coverage always guarantees 100% branch coverage.  
B. 100% branch coverage generally implies 100% statement coverage.  
C. Statement and branch coverage are always identical.  
D. Branch coverage does not execute statements.  

### Q26. A program has five decision points. Its cyclomatic complexity for a simple structured flow is:

A. 4  
B. 5  
C. 6  
D. 10  

### Q27. Which test measures system behavior under the expected operational workload?

A. Stress testing  
B. Load testing  
C. Static testing  
D. Unit testing  

### Q28. Which test deliberately pushes a system beyond normal capacity?

A. Smoke testing  
B. Acceptance testing  
C. Stress testing  
D. Retesting  

### Q29. Verifying that a specific reported defect has been corrected is:

A. Regression testing  
B. Retesting  
C. Beta testing  
D. Volume testing  

### Q30. Testing whether a code change has damaged existing functionality is:

A. Regression testing  
B. Retesting only  
C. Alpha testing  
D. Inspection  

### Q31. A broad and shallow test that determines whether a new build is stable enough for detailed testing is:

A. Sanity testing  
B. Smoke testing  
C. Stress testing  
D. Path testing  

### Q32. A narrow test focused on a recent minor change is:

A. Smoke testing  
B. Sanity testing  
C. Volume testing  
D. Beta testing  

### Q33. Which term measures the impact of a defect?

A. Priority  
B. Severity  
C. Urgency  
D. Traceability  

### Q34. A spelling error on a bank's public home page may be:

A. High severity and low priority  
B. Low severity and high priority  
C. High severity and high priority in every case  
D. Low severity and low priority in every case  

### Q35. Modifying an application to support a new operating system is:

A. Corrective maintenance  
B. Adaptive maintenance  
C. Perfective maintenance  
D. Preventive maintenance  

### Q36. Refactoring complex code to reduce the risk of future failures is:

A. Corrective maintenance  
B. Adaptive maintenance  
C. Preventive maintenance  
D. Emergency maintenance  

### Q37. In Software Configuration Management, a formally reviewed reference version is called:

A. Test oracle  
B. Baseline  
C. Prototype  
D. Driver  

### Q38. Upper CASE tools primarily support:

A. Planning, requirements, analysis, and design  
B. Hardware manufacturing  
C. Production monitoring only  
D. Network cabling  

### Q39. Which software-size measure is comparatively independent of programming language?

A. LOC  
B. Function Point  
C. KLOC only  
D. Number of variables  

### Q40. Which COCOMO mode applies to projects operating under tight hardware, software, or regulatory constraints?

A. Organic  
B. Semi-detached  
C. Embedded  
D. Evolutionary  

### Q41. Which technique is especially useful when activity-duration estimates are uncertain?

A. CPM only  
B. PERT  
C. White-box testing  
D. Function Point Analysis  

### Q42. The critical path in a project network is:

A. The path containing the largest number of activities  
B. The path with the lowest cost  
C. The longest-duration path  
D. Any path with non-critical activities  

### Q43. Which CMMI maturity level is called Quantitatively Managed?

A. Level 2  
B. Level 3  
C. Level 4  
D. Level 5  

### Q44. Which statement correctly differentiates Quality Assurance and Quality Control?

A. QA is product-oriented, while QC is process-oriented.  
B. QA is preventive and process-oriented, while QC is product-oriented.  
C. Both terms mean only execution-based testing.  
D. QC defines organizational processes, while QA only finds bugs.  

### Q45. Under continuous deployment:

A. Every successful change must wait for manual production approval.  
B. Changes that pass the pipeline are automatically deployed to production.  
C. Developers integrate code only once per release.  
D. Automated testing is prohibited.  

### Q46. If MTTF is 90 hours and MTTR is 10 hours, availability is:

A. 10%  
B. 50%  
C. 90%  
D. 100%  

### Q47. Which testing principle states that repeated use of identical tests eventually reveals fewer new defects?

A. Defect clustering  
B. Pesticide paradox  
C. Exhaustive-testing principle  
D. Absence-of-errors fallacy  

### Q48. A system may contain very few defects but still be unsuccessful because it does not satisfy user needs. This illustrates:

A. Defect clustering  
B. Pesticide paradox  
C. Absence-of-errors fallacy  
D. Boundary-value failure  

### Q49. Which sequence is correct?

A. Failure causes a human error, which creates a defect  
B. Human error may introduce a defect that can produce a failure  
C. A defect always produces a failure in every execution  
D. Error, defect, and failure are identical  

### Q50. Which artifact maps requirements to corresponding test cases?

A. Product Backlog  
B. Requirements Traceability Matrix  
C. Gantt chart  
D. Source-code repository  

---

## 39. Answer Key With Explanations

| Q | Answer | Explanation |
|---:|:---:|---|
| 1 | **B** | The SRS formally records functional, non-functional, interface, and constraint requirements. |
| 2 | **C** | Operational feasibility evaluates organizational fit, usability, acceptance, and practical operation. |
| 3 | **B** | Risk identification and analysis are the defining features of the Spiral model. |
| 4 | **C** | In the V-Model, system requirements correspond most directly to system testing. |
| 5 | **A** | Waterfall is appropriate when requirements are stable and sequential control and documentation are important. |
| 6 | **C** | Agile relies on iterative delivery, feedback, collaboration, and adaptation. |
| 7 | **B** | The Product Owner maximizes product value and is accountable for effective Product Backlog management. |
| 8 | **C** | The Sprint Retrospective examines how the team worked and identifies process improvements. |
| 9 | **B** | Pair programming assigns driver and navigator roles to two programmers. |
| 10 | **D** | Well-designed modules should have high internal cohesion and low inter-module coupling. |
| 11 | **D** | Functional cohesion means every module element contributes to one well-defined function. |
| 12 | **C** | Direct access to another module's internals is content coupling, generally the strongest undesirable coupling. |
| 13 | **B** | Verification checks conformance to specifications and asks whether the product is being built correctly. |
| 14 | **C** | Inspection examines an artifact without executing the program. |
| 15 | **C** | The standard progression is unit, integration, system, and acceptance testing. |
| 16 | **B** | Integration testing detects defects in interfaces and interactions among components. |
| 17 | **C** | Beta testing is performed by selected external users in realistic environments. |
| 18 | **B** | Top-down testing replaces unavailable lower modules with stubs. |
| 19 | **B** | Bottom-up testing uses drivers to simulate unavailable calling modules. |
| 20 | **B** | Equivalence Partitioning groups inputs expected to produce similar behavior. |
| 21 | **B** | Boundary tests include values immediately below, at, immediately above, and near both range limits. |
| 22 | **A** | Decision tables systematically cover combinations of conditions and actions. |
| 23 | **B** | Login attempts move the account through states such as active, warning, and locked. |
| 24 | **B** | White-box testing examines internal control flow, logic, conditions, and paths. |
| 25 | **B** | Executing every branch normally executes every reachable statement, but statement coverage can miss branch outcomes. |
| 26 | **C** | For simple structured code, cyclomatic complexity is decision points plus one: $$5+1=6$$. |
| 27 | **B** | Load testing evaluates system behavior under expected workload levels. |
| 28 | **C** | Stress testing exceeds normal capacity to evaluate breaking behavior and recovery. |
| 29 | **B** | Retesting executes the failed scenario again after the defect is reported as fixed. |
| 30 | **A** | Regression testing checks whether a change adversely affected existing behavior. |
| 31 | **B** | Smoke testing broadly checks whether the build is sufficiently stable for further testing. |
| 32 | **B** | Sanity testing is a narrow check of a particular change or affected area. |
| 33 | **B** | Severity measures impact; priority measures repair urgency. |
| 34 | **B** | The error has low technical impact but may require urgent correction because it is highly visible. |
| 35 | **B** | Supporting a changed external environment is adaptive maintenance. |
| 36 | **C** | Preventive maintenance reduces future maintainability and failure risks. |
| 37 | **B** | A baseline is a formally reviewed and controlled reference version. |
| 38 | **A** | Upper CASE tools support early SDLC activities such as requirements and design. |
| 39 | **B** | Function Points measure user-visible functionality rather than source-code volume. |
| 40 | **C** | Embedded projects operate under strict operational, hardware, software, or regulatory constraints. |
| 41 | **B** | PERT uses optimistic, most-likely, and pessimistic estimates for uncertain durations. |
| 42 | **C** | The longest-duration network path determines the earliest possible completion time. |
| 43 | **C** | CMMI Level 4 is Quantitatively Managed. |
| 44 | **B** | QA seeks to prevent defects by improving processes; QC evaluates deliverables to detect defects. |
| 45 | **B** | Continuous deployment automatically sends every qualifying pipeline change to production. |
| 46 | **C** | Availability is $$90/(90+10)=0.90$$, or 90%. |
| 47 | **B** | The pesticide paradox says unchanged tests eventually become less effective at finding new defects. |
| 48 | **C** | Low defect count has little value if the system does not address actual user requirements. |
| 49 | **B** | A person's error may create a defect, which may cause an observable failure during execution. |
| 50 | **B** | The RTM connects requirements with design, implementation, and tests to establish coverage. |

---

## 40. Rapid-Recall Sheet

| Trigger | Recall |
|---|---|
| **Risk-oriented model** | Spiral |
| **Stable requirements** | Waterfall or V-Model |
| **Early requirement clarification** | Prototype |
| **Fast modular delivery** | RAD |
| **Frequent feedback and change** | Agile |
| **Fixed iteration** | Sprint |
| **Product value and backlog** | Product Owner |
| **Process facilitation** | Scrum Master |
| **Product feedback** | Sprint Review |
| **Process improvement** | Sprint Retrospective |
| **Within a module** | Cohesion |
| **Between modules** | Coupling |
| **Ideal design** | High cohesion, low coupling |
| **Building product right** | Verification |
| **Building right product** | Validation |
| **No execution** | Static testing |
| **Individual component** | Unit testing |
| **Component interfaces** | Integration testing |
| **Complete integrated system** | System testing |
| **Business acceptance** | Acceptance testing |
| **Developer-controlled user test** | Alpha |
| **External real-world test** | Beta |
| **Top-down** | Stubs |
| **Bottom-up** | Drivers |
| **Input classes** | Equivalence Partitioning |
| **Input limits** | Boundary Value Analysis |
| **Condition combinations** | Decision table |
| **Current-state behavior** | State transition |
| **Internal code structure** | White box |
| **External behavior** | Black box |
| **Partial internal knowledge** | Grey box |
| **Expected workload** | Load testing |
| **Beyond normal limits** | Stress testing |
| **Specific fix** | Retesting |
| **Change side effects** | Regression testing |
| **Broad build check** | Smoke testing |
| **Focused change check** | Sanity testing |
| **Defect impact** | Severity |
| **Fix urgency** | Priority |
| **Fix existing defect** | Corrective maintenance |
| **Respond to environment** | Adaptive maintenance |
| **Enhance system** | Perfective maintenance |
| **Reduce future risk** | Preventive maintenance |
| **Controlled reference** | Baseline |
| **Language-independent size** | Function Point |
| **Uncertain durations** | PERT |
| **Minimum project duration** | Critical path |
| **CMMI highest maturity** | Level 5 - Optimizing |
| **Process-oriented prevention** | Quality Assurance |
| **Product-oriented detection** | Quality Control |
| **Release-ready software** | Continuous Delivery |
| **Automatic production release** | Continuous Deployment |

---

## 41. Final Mastery Gate

Mark `IT_07` complete only after satisfying all of these:

- [ ] Explain the complete SDLC sequence without notes.
- [ ] Differentiate Waterfall, V-Model, Prototype, Incremental, Spiral, RAD, and Agile.
- [ ] Recall all three Scrum accountabilities, artifacts, and major events.
- [ ] Explain **high cohesion and low coupling** with examples.
- [ ] Differentiate verification, validation, static testing, and dynamic testing.
- [ ] Recall the sequence: Unit -> Integration -> System -> Acceptance.
- [ ] Differentiate stubs and drivers.
- [ ] Apply Equivalence Partitioning, Boundary Value Analysis, decision tables, and state transitions.
- [ ] Differentiate statement, branch, condition, and path coverage.
- [ ] Calculate basic cyclomatic complexity.
- [ ] Differentiate load, stress, spike, endurance, and volume testing.
- [ ] Differentiate retesting, regression, smoke, and sanity testing.
- [ ] Differentiate severity and priority.
- [ ] Recall all four maintenance categories.
- [ ] Recall SCM, baseline, CASE, Function Point, COCOMO, PERT, and critical path.
- [ ] Recall all five CMMI maturity levels in order.
- [ ] Achieve at least **85%** on direct-fact questions.
- [ ] Record every wrong and guessed-correct answer in the error log.
- [ ] Schedule weak concepts for Week 2 repair.

### Mastery Threshold

For the 50-question practice set:

$$
\text{Required correct answers at 85\%} = 43
$$

Use this classification:

| Score | Status | Required action |
|---:|---|---|
| **43-50** | Mastery gate cleared | Schedule spaced revision |
| **40-42** | Near mastery | Review errors and take a short retest |
| **35-39** | Repair required | Revise weak sections and retest |
| **Below 35** | First pass incomplete | Repeat notes, recall, and topic-wise practice |
