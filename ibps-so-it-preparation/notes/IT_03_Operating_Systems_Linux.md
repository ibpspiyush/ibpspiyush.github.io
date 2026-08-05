# IT_03 - Operating Systems and Linux

**Plan:** IBPS SO IT Week 1  
**Day:** 4  
**Topic ID:** IT_03  
**Subtopic IDs:** IT_03_01 to IT_03_10  
**Target:** Operating Systems foundation, numerical problem-solving and Linux commands  
**Accuracy gate:** **85%**  
**Direct-fact target:** **90%**

---

## 1. Operating System Fundamentals

An **Operating System (OS)** is system software that acts as an interface between users or applications and computer hardware.

```text
Users and Applications
          |
    Operating System
          |
        Hardware
```

### Core functions

- **Process management:** Creates, schedules, synchronizes and terminates processes.
- **Memory management:** Allocates RAM and manages virtual memory.
- **File management:** Organizes files, directories and permissions.
- **Device management:** Controls devices through drivers and I/O management.
- **Secondary-storage management:** Manages disks, free space and disk scheduling.
- **Security and protection:** Controls authentication, authorization and resource access.
- **User interface:** Provides CLI or GUI access.
- **Networking:** Supports communication and resource sharing.
- **Error handling:** Detects and responds to hardware and software errors.
- **Resource accounting:** Tracks resource usage and system performance.

### Kernel and shell

| Component | Function |
|---|---|
| Kernel | Core of the OS; manages CPU, memory and devices |
| Shell | Interface that interprets user commands |
| System call | Interface through which a program requests an OS service |
| Device driver | Software that controls a specific hardware device |

### User mode vs kernel mode

| User mode | Kernel mode |
|---|---|
| Restricted privileges | Full hardware access |
| Application programs execute here | OS kernel executes here |
| Cannot directly perform privileged operations | Can execute privileged instructions |
| Failure usually affects one process | Failure can affect the whole system |

> **Exam trap:** A shell is not the kernel. The shell accepts commands; the kernel manages hardware and resources.

---

## 2. Types of Operating Systems

| OS type | Main characteristic | Typical use |
|---|---|---|
| Batch OS | Similar jobs execute in batches without direct interaction | Payroll and billing |
| Multiprogramming OS | Multiple jobs remain in memory to keep the CPU busy | General-purpose systems |
| Multitasking OS | CPU rapidly switches among tasks | Desktop systems |
| Time-sharing OS | Multiple users receive CPU time slices | Interactive multi-user systems |
| Multiprocessing OS | Uses two or more processors or cores | High-performance systems |
| Multithreading OS | Supports multiple threads inside a process | Responsive applications |
| Real-time OS | Produces responses within defined timing constraints | Embedded and control systems |
| Distributed OS | Coordinates multiple networked computers as one system | Distributed computing |
| Network OS | Provides network-based services and resource sharing | Servers |
| Embedded OS | Designed for dedicated devices with limited resources | Routers and appliances |
| Mobile OS | Designed for mobile devices | Smartphones and tablets |

### Multiprogramming vs multitasking

| Multiprogramming | Multitasking |
|---|---|
| Main objective is CPU utilization | Main objective is interactive responsiveness |
| CPU switches when a job blocks | CPU commonly switches using time slices |
| Multiple programs remain in memory | Multiple tasks appear to run simultaneously |

### Multiprocessing vs multithreading

| Multiprocessing | Multithreading |
|---|---|
| Uses multiple processors or cores | Uses multiple threads within a process |
| Processes generally have separate address spaces | Threads share the process address space |
| Higher isolation | Lower context-switching overhead |
| Communication is relatively expensive | Communication through shared data is easier |

### Hard and soft real-time systems

| Hard real-time | Soft real-time |
|---|---|
| Missing a deadline is unacceptable | Occasional deadline misses may be tolerated |
| Correctness depends on result and timing | Timing affects quality, not always correctness |
| Examples include critical control systems | Examples include multimedia systems |

---

## 3. Program, Process and Thread

### Program vs process

| Program | Process |
|---|---|
| Passive set of instructions | Program currently in execution |
| Stored on secondary storage | Occupies memory and system resources |
| Has no execution state | Has a current execution state |
| Static | Dynamic |

### Process memory layout

A process commonly contains:

| Segment | Contents |
|---|---|
| Text | Executable instructions |
| Data | Initialized global and static variables |
| BSS | Uninitialized global and static variables |
| Heap | Dynamically allocated memory |
| Stack | Function calls, local variables and return addresses |

### Process Control Block

A **Process Control Block (PCB)** stores the information required to manage a process.

Typical PCB fields include:

- Process ID
- Process state
- Program counter
- CPU registers
- Scheduling information
- Memory-management information
- Accounting information
- I/O status
- Open-file information

> **Direct fact:** PCB belongs to a **process**, not to an individual program stored on disk.

---

## 4. Process States

The standard five-state model contains:

```text
New -> Ready -> Running -> Terminated
          ^       |
          |       v
          +---- Waiting
```

| State | Meaning |
|---|---|
| New | Process is being created |
| Ready | Process is waiting for CPU allocation |
| Running | Process is currently executing |
| Waiting or blocked | Process is waiting for an event or I/O |
| Terminated | Process has completed execution |

### Important transitions

| Transition | Cause |
|---|---|
| New to Ready | Process admitted by the OS |
| Ready to Running | Dispatcher assigns the CPU |
| Running to Ready | Preemption or time quantum expiry |
| Running to Waiting | Process requests I/O or waits for an event |
| Waiting to Ready | I/O or awaited event completes |
| Running to Terminated | Process finishes or is aborted |

### Suspended states

A process may also be placed in:

- **Ready suspended:** Ready to run but swapped out of main memory.
- **Blocked suspended:** Waiting for an event and also swapped out.

### Context switch

A **context switch** occurs when the OS saves the state of one process or thread and restores another.

Context switching is **overhead** because it performs management work rather than useful application computation.

---

## 5. Threads

A **thread** is the smallest unit of CPU execution inside a process.

Threads belonging to the same process generally share:

- Code
- Data
- Heap
- Open files
- Address space

Each thread normally has its own:

- Program counter
- Registers
- Stack
- Thread state

### Benefits of multithreading

- Improved responsiveness
- Resource sharing
- Lower creation cost than processes
- Lower context-switch overhead
- Parallel execution on multicore processors

### User-level vs kernel-level threads

| User-level threads | Kernel-level threads |
|---|---|
| Managed by a user-space library | Managed by the operating system |
| Fast creation and switching | Higher management overhead |
| Kernel may not recognize individual threads | Kernel schedules individual threads |
| One blocking call may block the process in many-to-one models | One blocked thread need not block all threads |
| Limited true parallelism in many-to-one mapping | Supports multicore parallelism |

### Process vs thread

| Process | Thread |
|---|---|
| Independent execution unit | Execution unit within a process |
| Separate address space | Shares process address space |
| Creation is relatively expensive | Creation is relatively inexpensive |
| Context switch is heavier | Context switch is lighter |
| Stronger isolation | Failure can affect sibling threads |

---

## 6. CPU Scheduling Fundamentals

CPU scheduling selects a process from the **ready queue** for execution.

### Types of schedulers

| Scheduler | Role | Frequency |
|---|---|---|
| Long-term scheduler | Admits jobs into the system | Low |
| Short-term scheduler | Selects the next ready process for CPU | Very high |
| Medium-term scheduler | Suspends and resumes processes through swapping | Intermediate |

### Dispatcher

The dispatcher:

- Performs context switching.
- Switches the CPU from kernel mode to user mode.
- Transfers control to the selected process.

**Dispatch latency** is the time needed to stop one process and start another.

### Preemptive vs non-preemptive scheduling

| Preemptive | Non-preemptive |
|---|---|
| OS may take the CPU from a running process | Process retains CPU until it terminates or blocks |
| Better responsiveness | Simpler implementation |
| More context-switch overhead | Lower switching overhead |
| Examples: Round Robin, SRTF | Examples: FCFS, non-preemptive SJF |

---

## 7. Scheduling Metrics

| Metric | Meaning |
|---|---|
| Arrival Time (AT) | Time when a process enters the ready queue |
| Burst Time (BT) | CPU execution time required |
| Completion Time (CT) | Time when execution finishes |
| Turnaround Time (TAT) | Total time from arrival to completion |
| Waiting Time (WT) | Time spent waiting in the ready queue |
| Response Time (RT) | Time from arrival until first CPU allocation |
| Throughput | Processes completed per unit time |
| CPU utilization | Percentage of time the CPU remains busy |

### Formulas

$$
\text{TAT} = \text{CT} - \text{AT}
$$

$$
\text{WT} = \text{TAT} - \text{BT}
$$

$$
\text{RT} = \text{First start time} - \text{AT}
$$

$$
\text{Average WT} = \frac{\sum \text{WT}}{\text{Number of processes}}
$$

> **Exam trap:** Response time considers only the **first** CPU allocation. It is not always equal to waiting time in preemptive scheduling.

---

## 8. First-Come, First-Served Scheduling

**FCFS** executes processes in arrival order.

Characteristics:

- Non-preemptive
- Simple FIFO implementation
- Can cause the **convoy effect**
- Average waiting time may be high

### Solved example

Assume all processes arrive at time 0.

| Process | Burst time |
|---|---:|
| P1 | 5 |
| P2 | 3 |
| P3 | 2 |

Gantt chart:

```text
0       5       8      10
|  P1   |  P2   |  P3  |
```

| Process | CT | TAT | WT |
|---|---:|---:|---:|
| P1 | 5 | 5 | 0 |
| P2 | 8 | 8 | 5 |
| P3 | 10 | 10 | 8 |

$$
\text{Average WT} = \frac{0 + 5 + 8}{3} = 4.33
$$

### Convoy effect

The **convoy effect** occurs when short processes wait behind a long CPU-bound process.

It is commonly associated with **FCFS**.

---

## 9. Shortest Job First and SRTF

### Shortest Job First

**SJF** selects the ready process with the shortest CPU burst.

- Usually non-preemptive
- Produces minimum average waiting time when burst times are known
- Long processes may suffer starvation
- Burst time must be predicted in practical systems

### Shortest Remaining Time First

**SRTF** is the preemptive form of SJF.

- Process with the shortest remaining execution time is selected.
- A newly arrived shorter process may preempt the running process.
- It improves average waiting time but increases context switching.

### SJF example

Assume all processes arrive at time 0.

| Process | Burst time |
|---|---:|
| P1 | 6 |
| P2 | 2 |
| P3 | 4 |

Execution order:

```text
P2 -> P3 -> P1
```

Gantt chart:

```text
0      2          6              12
|  P2  |    P3    |      P1      |
```

| Process | CT | TAT | WT |
|---|---:|---:|---:|
| P1 | 12 | 12 | 6 |
| P2 | 2 | 2 | 0 |
| P3 | 6 | 6 | 2 |

$$
\text{Average WT} = \frac{6 + 0 + 2}{3} = 2.67
$$

---

## 10. Priority Scheduling

In priority scheduling, the CPU is assigned to the process with the highest priority.

It may be:

- Preemptive
- Non-preemptive

A smaller number often represents higher priority, but the question may define the opposite.

### Main problem

A low-priority process may wait indefinitely. This is called **starvation** or indefinite blocking.

### Solution

**Aging** gradually increases the priority of a waiting process.

> **Exam pair:** Starvation is prevented using **aging**.

---

## 11. Round Robin Scheduling

**Round Robin (RR)** is a preemptive algorithm designed for time-sharing systems.

Each ready process receives a fixed **time quantum**.

### Quantum behavior

- Very large quantum: RR behaves approximately like FCFS.
- Very small quantum: Better responsiveness but excessive context switching.
- Suitable quantum: Balances response time and overhead.

### Solved example

Assume all processes arrive at time 0 and the quantum is 2.

| Process | Burst time |
|---|---:|
| P1 | 5 |
| P2 | 4 |
| P3 | 2 |

Gantt chart:

```text
0    2    4    6    8    10   11
| P1 | P2 | P3 | P1 | P2 | P1 |
```

Completion times:

| Process | CT | TAT | WT |
|---|---:|---:|---:|
| P1 | 11 | 11 | 6 |
| P2 | 10 | 10 | 6 |
| P3 | 6 | 6 | 4 |

$$
\text{WT}_{P1} = 11 - 5 = 6
$$

$$
\text{WT}_{P2} = 10 - 4 = 6
$$

$$
\text{WT}_{P3} = 6 - 2 = 4
$$

---

## 12. Scheduling Algorithm Comparison

| Algorithm | Preemptive? | Selection basis | Main issue |
|---|---|---|---|
| FCFS | No | Arrival order | Convoy effect |
| SJF | No | Shortest burst | Starvation |
| SRTF | Yes | Shortest remaining time | Starvation and overhead |
| Priority | Either | Highest priority | Starvation |
| Round Robin | Yes | Time quantum | Quantum-selection overhead |
| Multilevel Queue | Usually fixed between queues | Separate process classes | Inflexibility |
| Multilevel Feedback Queue | Yes | Dynamic queue movement | Complexity |

### High-yield facts

- **SJF** gives the minimum average waiting time if burst times are known.
- **Round Robin** is designed for time-sharing.
- **FCFS** is associated with convoy effect.
- **Priority scheduling** can produce starvation.
- **Aging** reduces starvation.
- **SRTF** is preemptive SJF.

---

## 13. Inter-Process Communication

Processes use **Inter-Process Communication (IPC)** to exchange data and coordinate execution.

### IPC mechanisms

| Mechanism | Main characteristic |
|---|---|
| Shared memory | Processes access a common memory region |
| Message passing | Processes exchange messages using OS services |
| Pipe | Unidirectional byte stream, often between related processes |
| Named pipe | Pipe that can support unrelated processes |
| Message queue | Messages stored and retrieved from a queue |
| Socket | Communication between local or remote processes |
| Signal | Asynchronous event notification |
| Semaphore | Synchronization and access control |

### Shared memory vs message passing

| Shared memory | Message passing |
|---|---|
| Fast after setup | Simpler isolation |
| Requires synchronization | OS mediates communication |
| Suitable for large data | Useful in distributed systems |
| Race conditions are possible | Communication overhead may be higher |

---

## 14. Process Synchronization

Synchronization coordinates processes or threads that access shared data.

### Race condition

A **race condition** occurs when the output depends on the unpredictable order in which concurrent operations execute.

Example:

```text
Shared counter = 10

Thread A reads 10
Thread B reads 10
Thread A writes 11
Thread B writes 11
```

The expected result is 12, but the final result may be 11.

### Critical section

A **critical section** is the part of a program that accesses shared resources.

A correct critical-section solution should satisfy:

1. **Mutual exclusion:** Only one process enters the critical section at a time.
2. **Progress:** Selection of the next process cannot be postponed indefinitely.
3. **Bounded waiting:** A process cannot wait forever after requesting entry.

---

## 15. Mutex, Semaphore and Monitor

### Mutex

A **mutex** provides mutual exclusion.

- Usually has locked and unlocked states.
- Commonly has ownership semantics.
- The thread that locks it is expected to unlock it.

### Semaphore

A semaphore is an integer synchronization variable accessed using atomic operations.

Common operations:

- `wait()` or `P()`: Decrements the semaphore or blocks.
- `signal()` or `V()`: Increments the semaphore and may wake a waiting process.

### Semaphore types

| Type | Values | Use |
|---|---|---|
| Binary semaphore | 0 or 1 | Mutual exclusion or event signaling |
| Counting semaphore | Non-negative integer range | Controls access to multiple identical resources |

### Mutex vs semaphore

| Mutex | Semaphore |
|---|---|
| Primarily mutual exclusion | Signaling and resource counting |
| Usually ownership-based | Need not have ownership |
| Typically binary | Can be binary or counting |
| Unlock performed by owner | Signal may be performed by another thread |

### Monitor

A **monitor** is a high-level synchronization construct that combines:

- Shared data
- Procedures operating on that data
- Automatic mutual exclusion
- Condition variables

---

## 16. Classical Synchronization Problems

### Producer-consumer problem

- Producer adds items to a bounded buffer.
- Consumer removes items.
- Synchronization prevents overflow, underflow and race conditions.

Typical semaphore initialization for buffer size $$n$$:

```text
mutex = 1
empty = n
full = 0
```

### Readers-writers problem

- Multiple readers may read simultaneously.
- Writers require exclusive access.
- Different solutions may prioritize readers, writers or fairness.

### Dining philosophers problem

- Philosophers alternate between thinking and eating.
- Each needs two shared forks.
- A naive solution may cause deadlock or starvation.

---

## 17. Deadlocks

A **deadlock** is a situation where a group of processes waits indefinitely because each process is waiting for a resource held by another process in the group.

### Four necessary Coffman conditions

All four conditions must hold simultaneously for a deadlock to be possible:

1. **Mutual exclusion:** At least one resource is non-shareable.
2. **Hold and wait:** A process holds one resource while waiting for another.
3. **No preemption:** A resource cannot be forcibly taken away.
4. **Circular wait:** A circular chain of waiting processes exists.

### Mnemonic

```text
Mutual exclusion
Hold and wait
No preemption
Circular wait
```

Mnemonic: **MHNC**.

> **Completion gate:** Recall all four conditions in any order without notes.

---

## 18. Deadlock Handling Strategies

| Strategy | Method |
|---|---|
| Prevention | Break at least one necessary condition |
| Avoidance | Allocate resources only when the system remains safe |
| Detection and recovery | Allow deadlock, detect it and recover |
| Ignore | Assume deadlocks are rare; commonly called the ostrich approach |

### Deadlock prevention

Examples:

- Remove hold and wait by requesting all resources at once.
- Permit preemption where feasible.
- Impose a total resource ordering to prevent circular wait.
- Make resources shareable where possible.

### Deadlock avoidance

Deadlock avoidance requires advance information about maximum resource needs.

The main algorithm is **Banker's algorithm**.

It grants a request only if the system remains in a **safe state**.

### Safe and unsafe states

| Safe state | Unsafe state |
|---|---|
| At least one safe sequence exists | No guaranteed safe sequence exists |
| All processes can complete in some order | May lead to deadlock |
| Not deadlocked | Not necessarily deadlocked yet |

> **Exam trap:** Every deadlocked state is unsafe, but an unsafe state is not necessarily already deadlocked.

### Deadlock detection and recovery

Recovery methods include:

- Terminating one or more processes
- Preempting resources
- Rolling a process back
- Selecting a victim based on cost

---

## 19. Banker's Algorithm

For each process:

$$
\text{Need} = \text{Maximum} - \text{Allocation}
$$

A request can be considered only if:

$$
\text{Request} \leq \text{Need}
$$

and

$$
\text{Request} \leq \text{Available}
$$

The request is granted provisionally, and the safety algorithm checks whether a safe sequence remains.

### Safety-algorithm steps

1. Initialize `Work = Available`.
2. Find an unfinished process whose `Need <= Work`.
3. Assume that process completes.
4. Add its allocation to `Work`.
5. Repeat until all processes complete or no suitable process remains.

If all processes can finish, the state is safe.

### Small example

| Process | Allocation | Maximum | Need |
|---|---:|---:|---:|
| P1 | 1 | 3 | 2 |
| P2 | 1 | 2 | 1 |
| P3 | 1 | 4 | 3 |

Assume:

```text
Available = 1
```

- P2 needs 1, so it can finish.
- Available becomes $$1 + 1 = 2$$.
- P1 needs 2, so it can finish.
- Available becomes $$2 + 1 = 3$$.
- P3 needs 3, so it can finish.

A safe sequence is:

```text
P2 -> P1 -> P3
```

---

## 20. Deadlock vs Starvation vs Livelock

| Condition | Meaning |
|---|---|
| Deadlock | Processes are permanently blocked while waiting for one another |
| Starvation | A process waits indefinitely because resources keep going to others |
| Livelock | Processes remain active but continuously react without making progress |

### Typical remedies

| Problem | Common remedy |
|---|---|
| Deadlock | Prevention, avoidance, detection and recovery |
| Starvation | Aging or fair scheduling |
| Livelock | Random delay or improved coordination |

---

## 21. Memory Management Fundamentals

Memory management tracks and allocates main memory to processes.

### Logical vs physical address

| Logical or virtual address | Physical address |
|---|---|
| Generated by the CPU | Actual location in RAM |
| Seen by a process | Used by memory hardware |
| Translated by MMU | Final address after translation |

The **Memory Management Unit (MMU)** performs address translation.

### Address binding

| Binding time | Meaning |
|---|---|
| Compile time | Physical location known at compilation |
| Load time | Address assigned when the program is loaded |
| Execution time | Address translated dynamically during execution |

---

## 22. Contiguous Memory Allocation

Each process receives one contiguous block of physical memory.

### Fixed partitioning

- Memory is divided into fixed partitions.
- Simple to implement.
- Produces **internal fragmentation**.

### Variable partitioning

- Partitions are created according to process requirements.
- Reduces internal fragmentation.
- Produces **external fragmentation**.

### Fragmentation

| Internal fragmentation | External fragmentation |
|---|---|
| Wasted space inside an allocated block | Free memory split into small non-contiguous holes |
| Common with fixed-size allocation | Common with variable-size allocation |
| Paging can have internal fragmentation | Segmentation may have external fragmentation |

### Compaction

**Compaction** moves allocated blocks to combine external holes into one large free region.

It reduces external fragmentation but requires relocation and has processing cost.

---

## 23. Memory Allocation Strategies

| Strategy | Selection rule |
|---|---|
| First fit | First free block large enough |
| Best fit | Smallest free block large enough |
| Worst fit | Largest available free block |
| Next fit | Search resumes after the previous allocation point |

### Common observations

- **First fit** is generally fast.
- **Best fit** may create many small unusable holes.
- **Worst fit** leaves a large remainder but is not always efficient.
- No strategy universally eliminates external fragmentation.

---

## 24. Paging

Paging divides:

- Logical memory into fixed-size **pages**
- Physical memory into equal-size **frames**

A page can be loaded into any available frame.

### Address translation

A logical address contains:

```text
Page number | Offset
```

The page table maps the page number to a frame number.

Physical address:

```text
Frame number | Offset
```

### Page size calculations

If the page size is $$2^n$$ bytes, the offset requires $$n$$ bits.

Example:

```text
Page size = 4 KB = 4096 bytes = 2^12 bytes
Offset bits = 12
```

For a 32-bit logical address:

```text
Page-number bits = 32 - 12 = 20
Number of pages = 2^20
```

### Paging advantages and limitations

| Advantages | Limitations |
|---|---|
| Eliminates external fragmentation | Can cause internal fragmentation |
| Supports non-contiguous allocation | Requires page-table storage |
| Supports virtual memory | Address translation adds overhead |

---

## 25. Translation Lookaside Buffer

A **Translation Lookaside Buffer (TLB)** is a fast associative cache that stores recent page-table entries.

### TLB behavior

- **TLB hit:** Required page-to-frame mapping is found in the TLB.
- **TLB miss:** Page table in memory must be accessed.
- A TLB miss does not necessarily mean a page fault.
- A page fault means the required page is not currently in physical memory.

> **Exam trap:** **TLB miss** and **page fault** are different events.

### Effective Access Time

If:

- TLB lookup time = $$t$$
- Memory access time = $$m$$
- TLB hit ratio = $$h$$

For a simplified system where a hit requires one TLB lookup and one memory access, while a miss requires one TLB lookup and two memory accesses:

$$
\text{EAT} = h(t + m) + (1-h)(t + 2m)
$$

---

## 26. Segmentation

Segmentation divides a program into variable-size logical units.

Examples:

- Code segment
- Data segment
- Stack segment
- Heap segment

A logical address contains:

```text
Segment number | Offset
```

Each segment-table entry stores:

- **Base:** Starting physical address
- **Limit:** Segment length

The offset must be smaller than the segment limit.

### Paging vs segmentation

| Paging | Segmentation |
|---|---|
| Fixed-size blocks | Variable-size logical units |
| Programmer usually does not see pages | Reflects programmer's logical view |
| Uses page table | Uses segment table |
| Internal fragmentation possible | External fragmentation possible |
| Eliminates external fragmentation | Supports logical protection and sharing |

---

## 27. Virtual Memory

Virtual memory allows a process to execute even when only part of it is present in RAM.

Benefits:

- Programs can be larger than physical memory.
- More processes can remain active.
- Memory is used more efficiently.
- Processes receive isolated virtual address spaces.

### Demand paging

In **demand paging**, a page is loaded only when it is referenced.

A reference to a page not present in RAM causes a **page fault**.

### Page-fault handling

1. CPU references a page.
2. Page-table entry shows that the page is absent.
3. Hardware traps to the OS.
4. OS validates the reference.
5. A free frame is found, or a victim page is selected.
6. Required page is read from disk.
7. Page table and TLB are updated.
8. Interrupted instruction restarts.

### Locality of reference

Virtual memory works effectively because processes exhibit:

- **Temporal locality:** Recently accessed data is likely to be accessed again.
- **Spatial locality:** Nearby addresses are likely to be accessed soon.

---

## 28. Page Replacement Algorithms

When no free frame exists, the OS selects a page to replace.

### FIFO

**First-In, First-Out** replaces the page loaded earliest.

- Simple implementation
- May suffer from **Belady's anomaly**
- Does not consider recent or future use

### Optimal

**Optimal page replacement** removes the page whose next use is farthest in the future.

- Produces the minimum possible page faults
- Used as a theoretical benchmark
- Cannot be implemented perfectly because future references are unknown

### LRU

**Least Recently Used** removes the page that has not been used for the longest time in the past.

- Uses past behavior as a prediction
- Generally performs well
- Requires tracking access history
- Does not suffer from Belady's anomaly under standard stack-property analysis

### Second Chance or Clock

Second Chance improves FIFO using a reference bit.

- If the reference bit is 0, replace the page.
- If it is 1, clear the bit and give the page another chance.
- Clock implementation organizes frames in a circular list.

---

## 29. Solved Page-Replacement Example

Reference string:

```text
1 2 3 1 4 2 5
```

Number of frames: **3**

### FIFO

| Reference | Frames after reference | Fault? |
|---:|---|---|
| 1 | 1 - - | Yes |
| 2 | 1 2 - | Yes |
| 3 | 1 2 3 | Yes |
| 1 | 1 2 3 | No |
| 4 | 4 2 3 | Yes |
| 2 | 4 2 3 | No |
| 5 | 4 5 3 | Yes |

Total FIFO page faults: **5**

### LRU

| Reference | Frames after reference | Fault? |
|---:|---|---|
| 1 | 1 - - | Yes |
| 2 | 1 2 - | Yes |
| 3 | 1 2 3 | Yes |
| 1 | 1 2 3 | No |
| 4 | 1 4 3 | Yes |
| 2 | 1 4 2 | Yes |
| 5 | 5 4 2 | Yes |

Total LRU page faults: **6**

> LRU does not outperform FIFO for every individual reference string. Its theoretical properties do not guarantee fewer faults in every case.

---

## 30. Belady's Anomaly

**Belady's anomaly** occurs when increasing the number of page frames unexpectedly increases the number of page faults.

It is associated with **FIFO**.

It does not occur in stack algorithms such as:

- Optimal
- LRU

### High-yield pairing

```text
FIFO    -> Belady's anomaly
Optimal -> Minimum theoretical page faults
LRU     -> Least recently accessed page
Clock   -> Reference-bit approximation
```

---

## 31. Thrashing and Working Set

**Thrashing** occurs when the system spends more time swapping pages than executing useful instructions.

### Causes

- Too many active processes
- Too few frames per process
- High page-fault rate
- Insufficient working-set allocation

### Symptoms

- High paging activity
- Low CPU utilization
- Severe performance degradation

### Control methods

- Reduce the degree of multiprogramming.
- Allocate more frames.
- Use a working-set model.
- Apply page-fault frequency control.

### Working set

A process's **working set** is the collection of pages actively used during a recent time window.

---

## 32. File-System Fundamentals

A **file system** controls how files and directories are stored, named, retrieved and protected.

### File attributes

- Name
- Identifier
- Type
- Location
- Size
- Owner
- Permissions
- Creation and modification times

### File operations

- Create
- Open
- Read
- Write
- Append
- Seek
- Close
- Rename
- Delete
- Truncate

### File access methods

| Method | Description |
|---|---|
| Sequential access | Records accessed in order |
| Direct or random access | Any block can be accessed directly |
| Indexed access | Index maps keys or positions to blocks |

---

## 33. File Allocation Methods

| Method | Main idea | Advantages | Limitations |
|---|---|---|---|
| Contiguous | Consecutive disk blocks | Fast sequential and direct access | External fragmentation and difficult growth |
| Linked | Each block points to the next | No external fragmentation | Poor random access and pointer overhead |
| Indexed | Index block contains data-block pointers | Supports direct access | Index-block overhead |

### Free-space management

Common approaches include:

- Bit map or bit vector
- Linked free list
- Grouping
- Counting

### Directory structures

| Structure | Description |
|---|---|
| Single-level | One directory for all files |
| Two-level | Separate directory for each user |
| Tree-structured | Hierarchical directories |
| Acyclic graph | Shared files or directories without cycles |
| General graph | Sharing with possible cycles |

---

## 34. Inodes, Links and Mounting

### Inode

In Unix-like systems, an **inode** stores file metadata such as:

- File type
- Permissions
- Owner and group
- File size
- Timestamps
- Data-block pointers
- Link count

The filename is stored in a **directory entry**, not in the inode itself.

### Hard link vs symbolic link

| Hard link | Symbolic link |
|---|---|
| Another directory entry for the same inode | Separate file containing a pathname |
| Usually cannot cross file systems | Can cross file systems |
| Normally cannot link directories | Can point to a directory |
| Remains valid if original filename is deleted | Can become dangling |
| Shares inode and data | Has its own inode |

### Mounting

**Mounting** attaches a file system to a directory called a **mount point**, making its contents accessible within the directory hierarchy.

---

## 35. Disk Scheduling Fundamentals

Disk scheduling determines the order in which pending disk I/O requests are served.

### Important terms

| Term | Meaning |
|---|---|
| Seek time | Time to move the disk arm to the required track |
| Rotational latency | Time waiting for the desired sector to rotate under the head |
| Transfer time | Time to transfer data |
| Disk access time | Combined seek, rotational and transfer time |

For traditional hard disks, **seek time** is a major scheduling concern.

---

## 36. Disk Scheduling Algorithms

| Algorithm | Behavior | Main issue |
|---|---|---|
| FCFS | Serves requests in arrival order | Large head movement possible |
| SSTF | Serves nearest pending request | Far requests may starve |
| SCAN | Moves in both directions like an elevator | End tracks may wait longer |
| C-SCAN | Services in one direction and jumps back | More uniform waiting time |
| LOOK | Like SCAN but reverses at the last request | Avoids unnecessary travel to disk end |
| C-LOOK | Like C-SCAN but jumps between last requests | Avoids travel to physical ends |

### Key distinctions

- **SCAN:** Services requests in both directions.
- **C-SCAN:** Services requests in one direction only.
- **LOOK:** Reverses at the last pending request, not the physical end.
- **C-LOOK:** Jumps from the last request in one direction to the first request at the other side.

---

## 37. Solved Disk-Scheduling Example

Request queue:

```text
98, 183, 37, 122, 14, 124, 65, 67
```

Initial head position:

```text
53
```

### FCFS order

```text
53 -> 98 -> 183 -> 37 -> 122 -> 14 -> 124 -> 65 -> 67
```

Head movement:

```text
|98 - 53|  = 45
|183 - 98| = 85
|37 - 183| = 146
|122 - 37| = 85
|14 - 122| = 108
|124 - 14| = 110
|65 - 124| = 59
|67 - 65|  = 2
```

$$
\text{Total movement} = 45 + 85 + 146 + 85 + 108 + 110 + 59 + 2 = 640
$$

### SSTF order

The nearest request is selected at every step:

```text
53 -> 65 -> 67 -> 37 -> 14 -> 98 -> 122 -> 124 -> 183
```

Head movement:

```text
12 + 2 + 30 + 23 + 84 + 24 + 2 + 59 = 236
```

$$
\text{Total SSTF movement} = 236
$$

> **Exam trap:** For SCAN and C-SCAN, the initial direction and disk limits must be specified or inferred before calculating total movement.

---

## 38. Linux Fundamentals

Linux is:

- Unix-like
- Open source
- Multiuser
- Multitasking
- Portable
- Case-sensitive

### Linux architecture

```text
Users
  |
Applications and Shell
  |
System Libraries
  |
Linux Kernel
  |
Hardware
```

### Common shells

| Shell | Typical name |
|---|---|
| Bourne Shell | `sh` |
| Bourne Again Shell | `bash` |
| C Shell | `csh` |
| Korn Shell | `ksh` |
| Z Shell | `zsh` |

---

## 39. Linux Directory Structure

| Directory | Purpose |
|---|---|
| `/` | Root of the file-system hierarchy |
| `/bin` | Essential user commands |
| `/sbin` | Essential system-administration commands |
| `/etc` | System configuration files |
| `/home` | Normal users' home directories |
| `/root` | Root user's home directory |
| `/usr` | User applications, libraries and shared data |
| `/var` | Variable data such as logs and spool files |
| `/tmp` | Temporary files |
| `/dev` | Device files |
| `/proc` | Virtual process and kernel information |
| `/boot` | Bootloader and kernel-related files |
| `/lib` | Essential shared libraries |
| `/mnt` | Temporary mount point |
| `/media` | Removable-media mount points |
| `/opt` | Optional third-party software |

> **Exam trap:** `/` is the root directory, while `/root` is the root user's home directory.

---

## 40. Navigation and File Commands

| Command | Purpose |
|---|---|
| `pwd` | Display current directory |
| `ls` | List directory contents |
| `ls -l` | Long listing |
| `ls -a` | Include hidden files |
| `cd dir` | Change directory |
| `cd ..` | Move to parent directory |
| `cd ~` | Move to home directory |
| `mkdir dir` | Create a directory |
| `rmdir dir` | Remove an empty directory |
| `touch file` | Create an empty file or update timestamp |
| `cp source destination` | Copy a file |
| `cp -r source destination` | Copy a directory recursively |
| `mv source destination` | Move or rename |
| `rm file` | Remove a file |
| `rm -r dir` | Remove a directory recursively |
| `find path criteria` | Search the file hierarchy |
| `locate name` | Search using an indexed database |

### Path concepts

| Path | Meaning |
|---|---|
| Absolute path | Begins from `/` |
| Relative path | Begins from the current directory |
| `.` | Current directory |
| `..` | Parent directory |
| `~` | Current user's home directory |

---

## 41. Viewing and Processing Text

| Command | Purpose |
|---|---|
| `cat file` | Display or concatenate files |
| `less file` | View text one screen at a time |
| `more file` | Basic paginated viewing |
| `head file` | Display first 10 lines by default |
| `tail file` | Display last 10 lines by default |
| `tail -f file` | Follow appended content |
| `wc file` | Count lines, words and bytes |
| `sort file` | Sort lines |
| `uniq file` | Remove or report adjacent duplicate lines |
| `cut` | Extract columns or fields |
| `tr` | Translate or delete characters |
| `grep pattern file` | Search matching lines |
| `sed` | Stream editing |
| `awk` | Pattern scanning and field processing language |

### Common `grep` options

| Command | Purpose |
|---|---|
| `grep -i pattern file` | Case-insensitive search |
| `grep -n pattern file` | Show matching line numbers |
| `grep -v pattern file` | Show non-matching lines |
| `grep -r pattern dir` | Search recursively |
| `grep -c pattern file` | Count matching lines |
| `grep -w pattern file` | Match complete words |

### Redirection and pipes

| Operator | Purpose |
|---|---|
| `>` | Redirect output and overwrite the file |
| `>>` | Redirect output and append to the file |
| `<` | Take input from a file |
| `2>` | Redirect standard error |
| `2>&1` | Redirect standard error to standard output |
| `|` | Pass one command's output to another command |

Examples:

```bash
grep -i "error" server.log
grep -n "failed" server.log
sort names.txt | uniq
grep "ERROR" app.log > errors.txt
echo "new entry" >> notes.txt
```

> **Exam trap:** `>` overwrites a file, while `>>` appends to it.

---

## 42. Linux File Permissions

Linux permissions apply to three categories:

- **User or owner (`u`)**
- **Group (`g`)**
- **Others (`o`)**

The three basic permissions are:

| Permission | Symbol | Numeric value | Meaning for regular files |
|---|---|---:|---|
| Read | `r` | 4 | Read file contents |
| Write | `w` | 2 | Modify file contents |
| Execute | `x` | 1 | Execute the file |

Example:

```text
-rwxr-xr--
```

Breakdown:

```text
-    rwx    r-x    r--
type owner  group  others
```

| Category | Permission | Numeric value |
|---|---|---:|
| Owner | `rwx` | 7 |
| Group | `r-x` | 5 |
| Others | `r--` | 4 |

Therefore:

```text
-rwxr-xr-- = 754
```

### First character in `ls -l`

| Character | File type |
|---|---|
| `-` | Regular file |
| `d` | Directory |
| `l` | Symbolic link |
| `c` | Character device |
| `b` | Block device |
| `p` | Named pipe |
| `s` | Socket |

### Directory-permission meaning

| Permission | Meaning for a directory |
|---|---|
| `r` | List directory entries |
| `w` | Create, delete or rename entries |
| `x` | Enter or traverse the directory |

> **Exam trap:** Execute permission on a directory means **traversal**, not executing the directory.

---

## 43. `chmod`, `chown` and `chgrp`

### Numeric permission mode

Each permission triplet is converted by adding:

```text
r = 4
w = 2
x = 1
```

| Permission | Numeric value |
|---|---:|
| `---` | 0 |
| `--x` | 1 |
| `-w-` | 2 |
| `-wx` | 3 |
| `r--` | 4 |
| `r-x` | 5 |
| `rw-` | 6 |
| `rwx` | 7 |

Examples:

```bash
chmod 644 report.txt
chmod 755 script.sh
chmod 700 private.sh
```

| Mode | Owner | Group | Others |
|---:|---|---|---|
| `644` | `rw-` | `r--` | `r--` |
| `755` | `rwx` | `r-x` | `r-x` |
| `700` | `rwx` | `---` | `---` |
| `666` | `rw-` | `rw-` | `rw-` |
| `777` | `rwx` | `rwx` | `rwx` |

### Symbolic mode

```bash
chmod u+x script.sh
chmod g-w report.txt
chmod o=r file.txt
chmod a+r notes.txt
```

| Symbol | Meaning |
|---|---|
| `u` | User or owner |
| `g` | Group |
| `o` | Others |
| `a` | All categories |
| `+` | Add permission |
| `-` | Remove permission |
| `=` | Set exact permission |

### Ownership commands

```bash
chown alice report.txt
chown alice:developers report.txt
chgrp developers report.txt
```

| Command | Purpose |
|---|---|
| `chmod` | Change permissions |
| `chown` | Change owner, or owner and group |
| `chgrp` | Change group ownership |

---

## 44. Special Permissions and `umask`

### Special permission bits

| Permission | Numeric value | Effect |
|---|---:|---|
| SUID | 4 | Executable runs with the file owner's effective identity |
| SGID | 2 | Executable runs with group identity; on directories, new files inherit the directory's group |
| Sticky bit | 1 | In a shared directory, users generally delete only their own files |

Examples:

```bash
chmod 4755 program
chmod 2755 shared-dir
chmod 1777 /shared-temp
```

A common sticky-bit directory is:

```text
/tmp
```

Its permission is commonly displayed as:

```text
drwxrwxrwt
```

### `umask`

`umask` removes permissions from the default creation modes.

Typical base modes:

```text
Regular files: 666
Directories:   777
```

For `umask 022`:

```text
File permission      = 666 - 022 = 644
Directory permission = 777 - 022 = 755
```

For `umask 027`:

```text
File permission      = 640
Directory permission = 750
```

> Treat `umask` conceptually as clearing permission bits. Simple subtraction works for common exam examples.

---

## 45. Process-Management Commands

| Command | Purpose |
|---|---|
| `ps` | Display process information |
| `ps aux` | Show detailed processes for all users |
| `top` | Interactive process and resource monitor |
| `htop` | Enhanced interactive process viewer, if installed |
| `pgrep name` | Find process IDs by name |
| `pidof program` | Find PID of a running program |
| `kill PID` | Send a signal to a process |
| `killall name` | Signal processes by name |
| `nice` | Start a command with an adjusted niceness |
| `renice` | Change niceness of a running process |
| `jobs` | List jobs started from the current shell |
| `bg` | Continue a stopped job in the background |
| `fg` | Bring a job to the foreground |
| `nohup` | Continue a command after logout |
| `&` | Start a command in the background |
| `wait` | Wait for a background process |

### Process identifiers

| Identifier | Meaning |
|---|---|
| PID | Process ID |
| PPID | Parent Process ID |
| UID | User ID associated with the process |
| TTY | Controlling terminal |

### Foreground and background

```bash
long_command &
jobs
fg %1
bg %1
```

### Common signals

| Signal | Number | Meaning |
|---|---:|---|
| `SIGHUP` | 1 | Hangup or configuration reload in many services |
| `SIGINT` | 2 | Interrupt, commonly from `Ctrl+C` |
| `SIGKILL` | 9 | Force termination; cannot be caught or ignored |
| `SIGTERM` | 15 | Graceful termination request |
| `SIGSTOP` | 19 | Stop process; cannot be caught or ignored |
| `SIGCONT` | 18 | Continue a stopped process |

Examples:

```bash
kill -15 1234
kill -9 1234
```

> Use `SIGTERM` before `SIGKILL` in normal administration. For exam purposes, remember that signal 9 forcibly terminates a process.

### Zombie and orphan processes

| Process type | Meaning |
|---|---|
| Zombie | Process has terminated, but its parent has not collected its exit status |
| Orphan | Parent terminates while the child is still running |

A zombie consumes a process-table entry but does not continue executing application code.

---

## 46. Linux User and System Commands

| Command | Purpose |
|---|---|
| `whoami` | Display current effective username |
| `who` | Show logged-in users |
| `id` | Display user and group IDs |
| `su` | Switch user |
| `sudo` | Execute an authorized command with elevated privileges |
| `passwd` | Change password |
| `useradd` | Create a user |
| `usermod` | Modify a user |
| `userdel` | Delete a user |
| `groupadd` | Create a group |
| `uname` | Display system information |
| `hostname` | Display or set host name |
| `date` | Display or set date and time |
| `uptime` | Show system running time and load |
| `history` | Display shell command history |
| `man command` | Open command manual |
| `which command` | Locate an executable through `PATH` |
| `whereis command` | Locate binary, source and manual paths |

### `su` vs `sudo`

| `su` | `sudo` |
|---|---|
| Switches to another user account | Runs an authorized command as another user |
| Often opens a new shell | Usually executes one command |
| Commonly requires target user's password | Commonly uses invoking user's password |
| Broader session-level change | Fine-grained privilege delegation |

---

## 47. Disk, Memory and File-System Commands

| Command | Purpose |
|---|---|
| `df` | Show file-system disk-space usage |
| `df -h` | Show disk-space usage in readable units |
| `du` | Estimate file or directory space usage |
| `du -sh dir` | Show a directory's summarized readable size |
| `free` | Display memory and swap usage |
| `free -h` | Display memory in readable units |
| `lsblk` | List block devices |
| `mount` | Attach a file system |
| `umount` | Detach a file system |
| `fdisk` | Manage disk partition tables |
| `fsck` | Check and repair a file system |
| `sync` | Flush buffered file-system writes |
| `dd` | Low-level copying and conversion |

### `df` vs `du`

| `df` | `du` |
|---|---|
| Reports usage at the file-system level | Reports space consumed by files and directories |
| Uses file-system metadata | Traverses selected paths |
| Useful for total free and used disk space | Useful for finding large directories |

---

## 48. Archiving and Compression Commands

| Command | Purpose |
|---|---|
| `tar` | Create or extract archives |
| `gzip` | Compress a file using gzip |
| `gunzip` | Decompress a gzip file |
| `zip` | Create a ZIP archive |
| `unzip` | Extract a ZIP archive |

Common `tar` options:

| Option | Meaning |
|---|---|
| `c` | Create |
| `x` | Extract |
| `v` | Verbose |
| `f` | Specify archive filename |
| `z` | Use gzip compression |

Examples:

```bash
tar -cvf archive.tar folder/
tar -xvf archive.tar
tar -czvf archive.tar.gz folder/
tar -xzvf archive.tar.gz
```

---

## 49. Networking Commands in Linux

| Command | Purpose |
|---|---|
| `ip addr` | Display or configure IP addresses |
| `ip link` | Display or configure network interfaces |
| `ip route` | Display or configure routing table |
| `ping` | Test reachability using ICMP |
| `traceroute` | Trace the path to a destination |
| `ss` | Display socket and connection information |
| `netstat` | Older networking-statistics utility |
| `nslookup` | Query DNS |
| `dig` | Detailed DNS query |
| `hostname` | Display system host name |
| `curl` | Transfer data using URLs |
| `wget` | Download content |
| `ssh` | Secure remote login |
| `scp` | Secure file copy |
| `sftp` | Secure interactive file transfer |

Examples:

```bash
ip addr
ip route
ping -c 4 example.com
ss -tuln
dig example.com
ssh user@server
scp report.txt user@server:/tmp/
```

### High-yield options for `ss`

| Option | Meaning |
|---|---|
| `-t` | TCP sockets |
| `-u` | UDP sockets |
| `-l` | Listening sockets |
| `-n` | Numeric addresses and ports |
| `-p` | Process information |

```bash
ss -tuln
```

This displays listening TCP and UDP sockets using numeric ports.

---

## 50. Linux Package and Service Management

### Package-management commands

| Distribution family | Command |
|---|---|
| Debian or Ubuntu | `apt`, `dpkg` |
| Red Hat or Fedora | `dnf`, `yum`, `rpm` |

Examples:

```bash
sudo apt update
sudo apt install package-name
sudo dnf install package-name
```

### `systemctl`

Systems using `systemd` commonly manage services with `systemctl`.

| Command | Purpose |
|---|---|
| `systemctl status service` | Show service status |
| `systemctl start service` | Start service now |
| `systemctl stop service` | Stop service now |
| `systemctl restart service` | Restart service |
| `systemctl enable service` | Enable service at boot |
| `systemctl disable service` | Disable automatic startup |

> **Exam trap:** `start` affects the current runtime; `enable` configures startup at boot.

---

## 51. Shell Wildcards and Command Chaining

### Wildcards

| Pattern | Meaning |
|---|---|
| `*` | Zero or more characters |
| `?` | Exactly one character |
| `[abc]` | One listed character |
| `[a-z]` | One character from a range |

Examples:

```bash
ls *.txt
ls file?.log
ls report[1-3].txt
```

### Command separators and operators

| Operator | Behavior |
|---|---|
| `;` | Execute the next command regardless of status |
| `&&` | Execute the next command only if the first succeeds |
| `||` | Execute the next command only if the first fails |
| `&` | Run the preceding command in the background |
| `|` | Pass output to another command |

Examples:

```bash
mkdir backup && cp report.txt backup/
grep "ERROR" app.log || echo "No error found"
command1 ; command2
```

---

## 52. Environment Variables

Environment variables store configuration values used by the shell and programs.

| Variable | Meaning |
|---|---|
| `PATH` | Directories searched for executable commands |
| `HOME` | Current user's home directory |
| `USER` | Current username |
| `SHELL` | Current user's login shell |
| `PWD` | Current working directory |

Examples:

```bash
echo "$PATH"
echo "$HOME"
export APP_MODE=production
```

### Shell-variable syntax

```bash
name="Alice"
echo "$name"
```

Do not insert spaces around `=` in a basic shell assignment.

---

## 53. Shell Script Fundamentals

A basic Bash script:

```bash
#!/bin/bash

name="IBPS"
echo "Preparing for $name SO IT"
```

Make it executable and run it:

```bash
chmod +x study.sh
./study.sh
```

### Positional parameters

| Symbol | Meaning |
|---|---|
| `$0` | Script name |
| `$1` | First argument |
| `$2` | Second argument |
| `$#` | Number of arguments |
| `$@` | All arguments |
| `$?` | Exit status of the previous command |
| `$$` | Current shell's process ID |

Example:

```bash
#!/bin/bash

echo "Script: $0"
echo "First argument: $1"
echo "Argument count: $#"
```

### Exit status

By convention:

```text
0     = success
non-0 = error or failure
```

Example:

```bash
if grep -q "ERROR" app.log; then
    echo "Error found"
else
    echo "No error found"
fi
```

---

## 54. Booting and Linux Process Initialization

A simplified Linux boot sequence is:

```text
Firmware -> Bootloader -> Kernel -> init/systemd -> Services -> Login
```

| Stage | Role |
|---|---|
| BIOS or UEFI | Initializes hardware and selects a boot device |
| Bootloader | Loads the kernel |
| Kernel | Initializes memory, CPU, drivers and core subsystems |
| `systemd` or init | Starts user-space services |
| Login | Provides user access |

On many modern Linux systems, `systemd` runs as **PID 1**.

---

## 55. High-Yield OS Comparison Table

| Concept | Key fact |
|---|---|
| Program vs process | Passive instructions vs executing instance |
| Process vs thread | Separate address space vs shared process resources |
| Ready vs waiting | Waiting for CPU vs waiting for an event |
| Preemptive vs non-preemptive | CPU can be taken vs retained until block or completion |
| FCFS vs RR | Arrival order vs time quantum |
| SJF vs SRTF | Non-preemptive shortest job vs preemptive shortest remaining time |
| Deadlock vs starvation | Circular permanent waiting vs indefinite unfair waiting |
| Safe vs unsafe state | Safe sequence exists vs no guaranteed safe sequence |
| Mutex vs semaphore | Ownership-based exclusion vs signaling/counting |
| Paging vs segmentation | Fixed physical units vs variable logical units |
| Internal vs external fragmentation | Waste inside blocks vs scattered free holes |
| TLB miss vs page fault | Mapping not cached vs page absent from RAM |
| FIFO vs LRU | Oldest loaded vs least recently used |
| SCAN vs C-SCAN | Both directions vs service in one direction |
| Hard link vs symbolic link | Same inode vs pathname reference |
| `>` vs `>>` | Overwrite vs append |
| `df` vs `du` | File-system usage vs path-level usage |
| `kill -15` vs `kill -9` | Graceful request vs forced termination |
| `/` vs `/root` | File-system root vs root user's home |

---

## 56. Common Exam Traps

1. **A process in the ready state is waiting for the CPU**, not waiting for I/O.
2. **A blocked process moves to ready** when the awaited event completes.
3. **SJF is not always preemptive.** SRTF is its preemptive form.
4. **Aging prevents starvation**, not deadlock.
5. All four Coffman conditions are necessary for deadlock.
6. **Unsafe does not always mean currently deadlocked.**
7. **Paging causes possible internal fragmentation**, not external fragmentation.
8. **Segmentation causes possible external fragmentation.**
9. A **TLB miss is not automatically a page fault**.
10. Optimal replacement cannot be perfectly implemented because future references are unknown.
11. **Belady's anomaly is associated with FIFO.**
12. Increasing frames does not guarantee fewer FIFO faults.
13. **SSTF may cause starvation** of distant requests.
14. LOOK reverses at the last pending request, not the physical disk end.
15. A Linux filename is generally **case-sensitive**.
16. `/root` and `/` are different directories.
17. `rm -r` recursively removes directories; `rmdir` removes only empty directories.
18. `chmod` changes permissions; `chown` changes ownership.
19. `644` does not make a file executable.
20. `SIGKILL` cannot be caught or ignored.
21. A zombie has already terminated but has not been reaped.
22. A hard link refers to the same inode.
23. `>` overwrites, while `>>` appends.
24. `enable` and `start` are not equivalent in `systemctl`.
25. For a directory, `x` means traversal.

---

## 57. Rapid-Recall Sheet

```text
OS core                       = Kernel
User command interpreter      = Shell
Process information structure = PCB
Smallest CPU execution unit   = Thread
Ready state                   = Waiting for CPU
Blocked state                 = Waiting for event or I/O
Context switch                = Save and restore execution state

Long-term scheduler           = Job admission
Short-term scheduler          = CPU selection
Medium-term scheduler         = Swapping
FCFS problem                  = Convoy effect
SJF property                  = Minimum average WT if bursts known
SRTF                          = Preemptive SJF
Priority problem              = Starvation
Starvation remedy             = Aging
Round Robin                   = Time quantum

TAT                           = CT - AT
WT                            = TAT - BT
RT                            = First start - AT

Deadlock conditions           = Mutual exclusion, hold and wait,
                                no preemption, circular wait
Avoidance algorithm           = Banker's algorithm
Need                          = Maximum - Allocation
Unsafe state                  = May lead to deadlock

Race condition                = Result depends on execution order
Critical-section requirements = Mutual exclusion, progress,
                                bounded waiting
Mutex                         = Ownership-based exclusion
Semaphore                     = Signaling and resource counting

Paging                        = Fixed-size pages and frames
Segmentation                  = Variable-size logical units
Paging fragmentation          = Internal
Segmentation fragmentation    = External
MMU                           = Address translation
TLB                           = Page-table-entry cache
Page fault                    = Page absent from RAM
Virtual memory                = Partial program can execute in RAM
Thrashing                     = Excessive paging

FIFO                          = Oldest loaded page
FIFO issue                    = Belady's anomaly
Optimal                       = Farthest future use
LRU                           = Least recently used
Clock                         = Reference-bit approximation

FCFS disk                     = Arrival order
SSTF disk                     = Nearest request
SCAN                          = Elevator, both directions
C-SCAN                        = One service direction
LOOK                          = Reverses at last request
C-LOOK                        = Circular LOOK

Linux root directory          = /
Root user's home              = /root
Configuration files           = /etc
User home directories         = /home
Logs and variable files       = /var
Process and kernel info       = /proc

pwd                           = Current directory
ls                            = List files
grep                          = Search matching lines
find                          = Search file hierarchy
ps                            = Process snapshot
top                           = Interactive process monitor
df                            = File-system space
du                            = File or directory space
free                          = Memory usage
chmod                         = Change permissions
chown                         = Change ownership
kill -15                      = SIGTERM
kill -9                       = SIGKILL
>                             = Overwrite
>>                            = Append

r = 4, w = 2, x = 1
755                           = rwxr-xr-x
644                           = rw-r--r--
700                           = rwx------
```

---

## 58. Closed-Book Active Recall

Answer without checking the notes:

1. What are the major functions of an operating system?
2. Differentiate the kernel and shell.
3. Differentiate a program, process and thread.
4. What information is stored in a PCB?
5. Name the five standard process states.
6. When does a process move from running to ready?
7. Differentiate ready and waiting states.
8. What are the three scheduler types?
9. Write the formulas for TAT, WT and RT.
10. Which algorithm causes the convoy effect?
11. Which algorithm provides minimum average waiting time when burst times are known?
12. What is the preemptive version of SJF?
13. How does aging help priority scheduling?
14. What happens when the Round Robin quantum becomes very large?
15. State the three critical-section requirements.
16. Differentiate mutex and semaphore.
17. State all four Coffman conditions.
18. Differentiate deadlock prevention, avoidance and detection.
19. What is a safe state?
20. Write the Banker's algorithm `Need` formula.
21. Differentiate internal and external fragmentation.
22. Differentiate paging and segmentation.
23. What is the purpose of the MMU?
24. Differentiate a TLB miss and a page fault.
25. Which page-replacement algorithm suffers from Belady's anomaly?
26. Why is Optimal replacement not directly implementable?
27. What causes thrashing?
28. Differentiate SCAN, C-SCAN and LOOK.
29. What information does an inode store?
30. Differentiate hard links and symbolic links.
31. Convert `rwxr-xr--` to numeric form.
32. What permissions are represented by `640`?
33. Differentiate `chmod`, `chown` and `chgrp`.
34. What do `>`, `>>` and `|` do?
35. Differentiate `df` and `du`.
36. What is signal 9?
37. Differentiate zombie and orphan processes.
38. What is the difference between `/` and `/root`?
39. Which command displays the routing table?
40. What is the difference between `systemctl start` and `systemctl enable`?

**Recall gate:** Continue only after answering at least **34 of 40** correctly.

---

## 59. CPU-Scheduling Practice

### Question 1: FCFS

All processes arrive at time 0.

| Process | Burst time |
|---|---:|
| P1 | 4 |
| P2 | 2 |
| P3 | 5 |

Find the execution order, completion time, turnaround time and waiting time.

#### Answer

Execution order:

```text
P1 -> P2 -> P3
```

Gantt chart:

```text
0       4     6          11
|  P1   | P2  |    P3    |
```

| Process | CT | TAT | WT |
|---|---:|---:|---:|
| P1 | 4 | 4 | 0 |
| P2 | 6 | 6 | 4 |
| P3 | 11 | 11 | 6 |

$$
\text{Average WT} = \frac{0 + 4 + 6}{3} = 3.33
$$

---

### Question 2: Non-preemptive SJF

All processes arrive at time 0.

| Process | Burst time |
|---|---:|
| P1 | 7 |
| P2 | 2 |
| P3 | 4 |
| P4 | 1 |

#### Answer

Execution order:

```text
P4 -> P2 -> P3 -> P1
```

| Process | CT | TAT | WT |
|---|---:|---:|---:|
| P1 | 14 | 14 | 7 |
| P2 | 3 | 3 | 1 |
| P3 | 7 | 7 | 3 |
| P4 | 1 | 1 | 0 |

$$
\text{Average WT} = \frac{7 + 1 + 3 + 0}{4} = 2.75
$$

---

### Question 3: Round Robin

All processes arrive at time 0. Time quantum is 2.

| Process | Burst time |
|---|---:|
| P1 | 4 |
| P2 | 3 |
| P3 | 2 |

#### Answer

Gantt chart:

```text
0    2    4    6    8    9
| P1 | P2 | P3 | P1 | P2 |
```

| Process | CT | TAT | WT |
|---|---:|---:|---:|
| P1 | 8 | 8 | 4 |
| P2 | 9 | 9 | 6 |
| P3 | 6 | 6 | 4 |

$$
\text{Average WT} = \frac{4 + 6 + 4}{3} = 4.67
$$

---

## 60. Page-Replacement Practice

For each question, count the number of page faults.

### Question 1

```text
Reference string: 1 2 3 1 2 4 1
Frames: 3
Algorithm: FIFO
```

**Answer:** 5 page faults.

### Question 2

```text
Reference string: 1 2 3 1 2 4 1
Frames: 3
Algorithm: LRU
```

**Answer:** 4 page faults.

### Question 3

```text
Reference string: 7 0 1 2 0 3
Frames: 3
Algorithm: FIFO
```

**Answer:** 5 page faults.

### Question 4

Which algorithm guarantees the fewest page faults for a fixed reference string and number of frames?

A. FIFO  
B. LRU  
C. Optimal  
D. Second Chance

**Answer:** C

---

## 61. Topic-Wise Practice MCQs

### Q1

Which component is the core of an operating system?

A. Compiler  
B. Kernel  
C. Shell  
D. Text editor

**Answer:** B

---

### Q2

A process in the ready state is waiting for:

A. An I/O operation to finish  
B. CPU allocation  
C. Memory deallocation  
D. Process termination

**Answer:** B

---

### Q3

Which item is not normally shared by threads of the same process?

A. Code  
B. Heap  
C. Open files  
D. Stack

**Answer:** D

---

### Q4

Which scheduling algorithm is associated with convoy effect?

A. FCFS  
B. SRTF  
C. Round Robin  
D. Priority scheduling

**Answer:** A

---

### Q5

Which scheduling algorithm is the preemptive form of SJF?

A. FCFS  
B. SRTF  
C. Round Robin  
D. Multilevel Queue

**Answer:** B

---

### Q6

Starvation in priority scheduling can be reduced using:

A. Paging  
B. Aging  
C. Compaction  
D. Spooling

**Answer:** B

---

### Q7

If Round Robin's time quantum is extremely large, it behaves most like:

A. SJF  
B. FCFS  
C. SRTF  
D. Priority scheduling

**Answer:** B

---

### Q8

Which formula calculates turnaround time?

A. $$\text{BT} - \text{AT}$$  
B. $$\text{CT} - \text{AT}$$  
C. $$\text{CT} - \text{BT}$$  
D. $$\text{AT} - \text{CT}$$

**Answer:** B

---

### Q9

Which is not one of the four necessary deadlock conditions?

A. Mutual exclusion  
B. Hold and wait  
C. No preemption  
D. Context switching

**Answer:** D

---

### Q10

Banker's algorithm is used for:

A. Deadlock prevention  
B. Deadlock avoidance  
C. Deadlock detection only  
D. CPU scheduling

**Answer:** B

---

### Q11

Which statement is correct?

A. Every unsafe state is already deadlocked.  
B. Every safe state is deadlocked.  
C. Every deadlocked state is unsafe.  
D. Deadlock and unsafe state are identical.

**Answer:** C

---

### Q12

A race condition occurs when:

A. Multiple processes finish simultaneously  
B. Output depends on concurrent execution order  
C. A process receives a high priority  
D. A disk head moves rapidly

**Answer:** B

---

### Q13

Which primitive can represent multiple identical resources?

A. Counting semaphore  
B. Program counter  
C. PCB  
D. TLB

**Answer:** A

---

### Q14

Paging divides physical memory into:

A. Segments  
B. Frames  
C. Processes  
D. Tracks

**Answer:** B

---

### Q15

Which fragmentation can occur in paging?

A. External only  
B. Internal only  
C. Neither type  
D. Only disk fragmentation

**Answer:** B

---

### Q16

Which memory-management scheme uses variable-size logical units?

A. Paging  
B. Segmentation  
C. Fixed partitioning  
D. Demand paging only

**Answer:** B

---

### Q17

What does a TLB store?

A. Complete processes  
B. Recently used page-table entries  
C. Disk requests  
D. Open files only

**Answer:** B

---

### Q18

A page fault occurs when:

A. The requested page is absent from physical memory  
B. A TLB lookup succeeds  
C. A process enters the ready state  
D. A file lacks execute permission

**Answer:** A

---

### Q19

Which algorithm may exhibit Belady's anomaly?

A. Optimal  
B. LRU  
C. FIFO  
D. SJF

**Answer:** C

---

### Q20

Thrashing means:

A. Excessive CPU scheduling  
B. Excessive paging with little useful execution  
C. Disk formatting  
D. File-system mounting

**Answer:** B

---

### Q21

Which disk-scheduling algorithm serves the nearest pending request?

A. FCFS  
B. SSTF  
C. SCAN  
D. C-SCAN

**Answer:** B

---

### Q22

Which algorithm reverses direction at the last pending request rather than at the disk's physical end?

A. FCFS  
B. SSTF  
C. LOOK  
D. C-SCAN

**Answer:** C

---

### Q23

Which file-allocation method provides good direct access using an index block?

A. Linked allocation  
B. Indexed allocation  
C. Sequential allocation  
D. Stack allocation

**Answer:** B

---

### Q24

Which file-system structure stores Unix file metadata?

A. Shell  
B. Inode  
C. Semaphore  
D. Scheduler

**Answer:** B

---

### Q25

Which command displays the current working directory?

A. `ls`  
B. `pwd`  
C. `cd`  
D. `dir`

**Answer:** B

---

### Q26

Which command searches matching text patterns?

A. `grep`  
B. `chmod`  
C. `mkdir`  
D. `ps`

**Answer:** A

---

### Q27

What is the numeric form of `rwxr-xr-x`?

A. 644  
B. 700  
C. 755  
D. 777

**Answer:** C

---

### Q28

Which command changes file ownership?

A. `chmod`  
B. `chown`  
C. `chgrp` only  
D. `ls`

**Answer:** B

---

### Q29

Which operator appends output to a file?

A. `>`  
B. `>>`  
C. `<`  
D. `|`

**Answer:** B

---

### Q30

Which signal cannot be caught or ignored?

A. SIGTERM  
B. SIGINT  
C. SIGKILL  
D. SIGHUP

**Answer:** C

---

### Q31

Which command reports file-system disk-space usage?

A. `du`  
B. `df`  
C. `free`  
D. `top`

**Answer:** B

---

### Q32

Which Linux directory commonly contains configuration files?

A. `/etc`  
B. `/tmp`  
C. `/proc`  
D. `/home`

**Answer:** A

---

### Q33

Which command shows the IP routing table on modern Linux systems?

A. `ip route`  
B. `ip addr`  
C. `pwd`  
D. `routefile`

**Answer:** A

---

### Q34

Which command makes a `systemd` service start automatically during boot?

A. `systemctl start service`  
B. `systemctl enable service`  
C. `systemctl status service`  
D. `systemctl stop service`

**Answer:** B

---

### Q35

A zombie process is a process that:

A. Is actively consuming all CPU time  
B. Has terminated but has not been reaped by its parent  
C. Has no parent and is still running  
D. Is blocked on disk I/O

**Answer:** B

---

### Q36

Which statement about a hard link is correct?

A. It always contains a pathname.  
B. It refers to the same inode as the linked file.  
C. It always becomes invalid when the original filename is deleted.  
D. It can always cross file-system boundaries.

**Answer:** B

---

### Q37

What is the default permission for a newly created regular file when the base mode is 666 and `umask` is 022?

A. 777  
B. 755  
C. 644  
D. 600

**Answer:** C

---

### Q38

Which permission permits traversal of a directory?

A. Read  
B. Write  
C. Execute  
D. SUID

**Answer:** C

---

### Q39

Which command follows newly appended lines in a log file?

A. `head -f`  
B. `tail -f`  
C. `cat -f`  
D. `grep -f`

**Answer:** B

---

### Q40

Which command displays listening TCP and UDP sockets using numeric addresses and ports?

A. `ss -tuln`  
B. `ls -tuln`  
C. `ps -tuln`  
D. `df -tuln`

**Answer:** A

---

## 62. Operating Systems Numerical Practice Set

Attempt all questions before checking the answers.

### Questions

1. A process arrives at time 3 and completes at time 12. Find its turnaround time.
2. A process has turnaround time 10 and burst time 6. Find its waiting time.
3. A process arrives at time 2 and first receives the CPU at time 7. Find its response time.
4. Under FCFS, three processes with burst times 3, 5 and 2 arrive together in that order. Find the average waiting time.
5. Under non-preemptive SJF, processes with burst times 6, 1 and 3 arrive together. Find the execution order.
6. What happens to Round Robin when the time quantum approaches infinity?
7. A logical address is 32 bits and page size is 4 KB. How many offset bits are required?
8. For the same system, how many page-number bits are required?
9. A logical address is 16 bits and page size is 1 KB. How many pages are in the logical address space?
10. If a page size is 8 KB, how many offset bits are required?
11. Calculate `Need` when `Maximum = 9` and `Allocation = 4`.
12. Is a state necessarily deadlocked if it is unsafe?
13. Which replacement algorithm gives the theoretical minimum number of page faults?
14. Which replacement algorithm can show Belady's anomaly?
15. Convert `rwxr-----` to numeric form.
16. Convert `640` to symbolic permissions.
17. Find regular-file permissions when base mode is 666 and `umask` is 027.
18. Find directory permissions when base mode is 777 and `umask` is 027.
19. Find total FCFS disk-head movement for requests 40, 10 and 50, with initial head position 20.
20. Which disk algorithm selects the nearest request at each step?

### Answer key

| Q | Answer |
|---:|---|
| 1 | 9 |
| 2 | 4 |
| 3 | 5 |
| 4 | 3.67 |
| 5 | Second process, third process, first process |
| 6 | It approaches FCFS behavior |
| 7 | 12 bits |
| 8 | 20 bits |
| 9 | 64 pages |
| 10 | 13 bits |
| 11 | 5 |
| 12 | No |
| 13 | Optimal |
| 14 | FIFO |
| 15 | 740 |
| 16 | `rw-r-----` |
| 17 | 640 |
| 18 | 750 |
| 19 | 70 tracks |
| 20 | SSTF |

### Question 4 verification

Burst order:

```text
3, 5, 2
```

Waiting times:

```text
0, 3, 8
```

$$
\text{Average WT} = \frac{0 + 3 + 8}{3} = 3.67
$$

### Question 9 verification

```text
Logical address space = 2^16 bytes
Page size = 1 KB = 2^10 bytes
```

$$
\text{Number of pages} = \frac{2^{16}}{2^{10}} = 2^6 = 64
$$

### Question 19 verification

```text
20 -> 40 -> 10 -> 50
```

$$
|40-20| + |10-40| + |50-10| = 20 + 30 + 40 = 90
$$

**Correction:** The correct answer for Question 19 is **90 tracks**, not 70.

---

## 63. Error-Analysis Framework

Har **wrong answer**, **guessed-correct answer**, aur unusually slow correct answer ko error log mein record karo.

```markdown
| Question | Subtopic | My answer | Correct answer | Confidence | Time | Error type | Correct rule | Retest |
|---|---|---|---|---|---|---|---|---|
| 12 | Deadlock | Prevention | Avoidance | High | 35 sec | Concept confusion | Banker's algorithm is used for deadlock avoidance | D+1 |
```

### Error types

| Error type | Meaning |
|---|---|
| Concept gap | Concept padha ya samjha nahi tha |
| Recall failure | Concept aata tha, lekin recall nahi hua |
| Formula error | Formula galat use kiya |
| Scheduling-trace error | Gantt chart ya process order galat banaya |
| Page-replacement error | Frame state ya victim page galat select ki |
| Deadlock-state error | Safe, unsafe aur deadlocked state confuse ki |
| Permission-conversion error | Symbolic aur numeric permissions galat convert ki |
| Command confusion | Similar Linux commands confuse kiye |
| Arithmetic error | Calculation mein mistake hui |
| Reading error | Arrival time, quantum, frames ya direction misread ki |
| Time-pressure error | Method correct tha, execution rushed tha |
| Guessing error | Proper elimination ya reasoning ke bina answer diya |

### Mandatory review rules

Review karna compulsory hai:

- Har **wrong answer**
- Har **guessed-correct answer**
- Har **high-confidence wrong answer**
- Har numerical question jisme expected time se zyada laga
- Har concept jo do ya zyada baar galat hua

### Priority order

1. **High-confidence wrong**
2. **Repeated conceptual error**
3. **Wrong numerical method**
4. **Guessed-correct**
5. **Slow but correct**
6. **Careless reading error**

---

## 64. Spaced-Revision Schedule

| Revision point | Mandatory task |
|---|---|
| Same day | Sare wrong aur guessed-correct questions reattempt karo |
| D+1 | Scheduling formulas, deadlock conditions, paging facts aur Linux permissions closed-book recall karo |
| D+3 | 15 mixed OS questions aur 10 Linux questions attempt karo |
| D+7 | 25-question timed OS and Linux retest complete karo |
| D+14 | Rapid-recall sheet aur repeated errors revise karo |
| Pre-exam | Scheduling, page replacement, deadlocks, permissions aur commands ka final recall karo |

### D+1 recall list

Notes dekhe bina recall karo:

```text
TAT, WT and RT formulas
FCFS, SJF, SRTF and RR differences
Four Coffman conditions
Need = Maximum - Allocation
Paging vs segmentation
FIFO, Optimal, LRU and Clock
SCAN, C-SCAN, LOOK and C-LOOK
r = 4, w = 2, x = 1
chmod, chown and chgrp
>, >> and |
kill -15 and kill -9
df, du and free
```

---

## 65. Day 4 OS Test Protocol

Question bank:

```text
../question-banks/IT/IT_03_OS_80.json
```

Mandatory test:

| Field | Requirement |
|---|---|
| Test ID | W1_D4_OS_CORE |
| Type | Topic mixed |
| Questions | 60 |
| Time | 50 minutes |
| Timing | After OS revision |
| Blind guessing | Not allowed |
| Wrong-answer review | Mandatory |
| Guessed-correct review | Mandatory |
| Accuracy gate | 85% |
| Direct-fact target | 90% |

### Time strategy

| Phase | Questions | Suggested time |
|---|---:|---:|
| Direct concepts and Linux facts | 1-25 | 15 minutes |
| Scheduling, memory and deadlock | 26-45 | 20 minutes |
| Numericals and marked questions | 46-60 | 15 minutes |

### Attempt rules

- Direct-fact question par **45 seconds** se zyada mat lagao.
- Short conceptual question par approximately **60 seconds** ka limit rakho.
- Numerical ke liye required table ya Gantt chart banao.
- Blind guessing mat karo.
- Elimination se answer nikala ho to confidence aur method record karo.
- Confusing question ko mark karke aage badho.

### Required result fields

```text
Attempted
Correct
Wrong
Unattempted
Marked for review
Guessed-correct
Confidence
Time per question
Topic accuracy
Subtopic accuracy
Error type
```

### Accuracy formula

$$
\text{Accuracy} =
\frac{\text{Correct answers}}{\text{Attempted questions}}
\times 100
$$

Agar sabhi 60 questions attempt kiye:

| Correct | Accuracy | Status |
|---:|---:|---|
| 60 | 100% | Passed |
| 57 | 95% | Passed |
| 54 | 90% | Passed |
| 52 | 86.67% | Passed |
| 51 | 85% | Passed |
| 50 | 83.33% | Failed |
| 48 | 80% | Failed |

**85% gate pass karne ke liye 60 attempted questions mein kam se kam 51 correct chahiye.**

---

## 66. Subtopic Accuracy Tracking

Test analysis ko sirf overall score tak limited mat rakho. Har subtopic ka result alag record karo.

```markdown
| Subtopic | Attempted | Correct | Accuracy | Avg. time | Guessed-correct | Priority |
|---|---:|---:|---:|---:|---:|---|
| Process and threads | 6 | 6 | 100% | 31 sec | 0 | Maintain |
| CPU scheduling | 10 | 7 | 70% | 74 sec | 1 | Urgent repair |
| Deadlocks | 8 | 7 | 87.5% | 42 sec | 0 | Revise |
| Synchronization | 6 | 5 | 83.33% | 49 sec | 1 | Repair |
| Memory management | 10 | 8 | 80% | 62 sec | 0 | Repair |
| File systems | 5 | 5 | 100% | 30 sec | 0 | Maintain |
| Disk scheduling | 5 | 4 | 80% | 70 sec | 0 | Repair |
| Linux commands | 6 | 6 | 100% | 25 sec | 0 | Maintain |
| Linux permissions | 4 | 3 | 75% | 55 sec | 1 | Urgent repair |
```

### Repair classification

| Accuracy | Classification | Action |
|---:|---|---|
| 90-100% | Strong | Spaced revision only |
| 85-89.99% | Gate passed | Review errors once |
| 75-84.99% | Repair needed | Revise and complete 10 targeted MCQs |
| Below 75% | Urgent repair | Relearn concept and complete a timed retest |

---

## 67. Timed Mastery Drill

Attempt these questions in **15 minutes** without notes.

### Questions

1. A process arrives at time 4 and completes at time 15. Find its turnaround time.
2. A process has turnaround time 12 and burst time 7. Find its waiting time.
3. Which process state means waiting for CPU allocation?
4. Which scheduling algorithm causes convoy effect?
5. What is the preemptive version of SJF?
6. Which technique prevents starvation in priority scheduling?
7. State all four necessary deadlock conditions.
8. Which algorithm checks whether resource allocation leaves a safe state?
9. Is every unsafe state deadlocked?
10. Which synchronization primitive can count several identical resources?
11. Which type of fragmentation is associated with paging?
12. What is stored in a TLB?
13. Which algorithm may exhibit Belady's anomaly?
14. Which page-replacement algorithm uses future knowledge?
15. Differentiate a TLB miss from a page fault.
16. Which disk algorithm selects the nearest pending request?
17. Which disk algorithm services requests in one direction and then jumps back?
18. What is the numeric representation of `rwxr-xr--`?
19. What symbolic permissions does `640` represent?
20. Which command changes ownership?
21. Which command displays file-system disk usage?
22. Which operator appends output?
23. Which signal forcibly terminates a process?
24. Which directory normally contains system configuration?
25. Which command displays the modern Linux routing table?

### Answer key

| Q | Answer |
|---:|---|
| 1 | 11 |
| 2 | 5 |
| 3 | Ready |
| 4 | FCFS |
| 5 | SRTF |
| 6 | Aging |
| 7 | Mutual exclusion, hold and wait, no preemption, circular wait |
| 8 | Banker's algorithm |
| 9 | No |
| 10 | Counting semaphore |
| 11 | Internal fragmentation |
| 12 | Recent page-table entries |
| 13 | FIFO |
| 14 | Optimal |
| 15 | TLB miss means mapping is not cached; page fault means page is absent from RAM |
| 16 | SSTF |
| 17 | C-SCAN |
| 18 | 754 |
| 19 | `rw-r-----` |
| 20 | `chown` |
| 21 | `df` |
| 22 | `>>` |
| 23 | SIGKILL or signal 9 |
| 24 | `/etc` |
| 25 | `ip route` |

### Mastery gate

| Score | Status |
|---:|---|
| 23-25 | Strong |
| 21-22 | Passed |
| 18-20 | Repair required |
| Below 18 | Repeat core revision |

---

## 68. Day 4 Integrated Execution Order

Day 4 ko locked plan ke according isi order mein complete karo:

1. **Subnetting revision**
2. **W1_D4_SUBNETTING:** 30 questions in 30 minutes
3. Subnetting wrong and guessed-correct analysis
4. **OS concise-note revision**
5. Closed-book active recall
6. CPU scheduling and page-replacement practice
7. **W1_D4_OS_CORE:** 60 questions in 50 minutes
8. OS wrong and guessed-correct analysis
9. Error-log update
10. Reasoning maintenance
11. Quantitative Aptitude maintenance
12. English maintenance
13. Spaced-revision scheduling

### Day 4 maintenance

| Section | Topics | Questions | Time |
|---|---|---:|---:|
| Reasoning | Ranking and one easy linear-seating set | 30 | 50 minutes |
| Quantitative Aptitude | Quadratic equations, percentage and ratio | 40 | 60 minutes |
| English | Tense consistency and one short RC passage | 25 | 45 minutes |

### Daily completion rule

Day 4 tabhi complete hoga jab:

- Subnetting test complete ho.
- OS test complete ho.
- Sare wrong answers review ho.
- Sare guessed-correct answers review ho.
- Error log update ho.
- Reasoning, QA aur English maintenance complete ho.

Unfinished mandatory work ko undefined future date par mat chhodo. Use next available **repair block** mein move karo.

---

## 69. Final Completion Checklist

### Operating-system fundamentals

- [ ] Main OS ke primary functions explain kar sakta hoon.
- [ ] Main kernel, shell, system call aur driver differentiate kar sakta hoon.
- [ ] Main OS ke major types identify kar sakta hoon.
- [ ] Main program, process aur thread differentiate kar sakta hoon.
- [ ] Main PCB ke important fields recall kar sakta hoon.
- [ ] Main process states aur transitions explain kar sakta hoon.

### CPU scheduling

- [ ] Main FCFS, SJF, SRTF, Priority aur Round Robin differentiate kar sakta hoon.
- [ ] Main TAT, WT aur RT formulas recall kar sakta hoon.
- [ ] Main basic Gantt-chart questions solve kar sakta hoon.
- [ ] Main convoy effect, starvation aur aging identify kar sakta hoon.
- [ ] Main time quantum ka Round Robin par effect explain kar sakta hoon.

### Deadlocks and synchronization

- [ ] Main race condition aur critical section explain kar sakta hoon.
- [ ] Main mutual exclusion, progress aur bounded waiting recall kar sakta hoon.
- [ ] Main mutex, binary semaphore aur counting semaphore differentiate kar sakta hoon.
- [ ] Main all four Coffman conditions bina notes recall kar sakta hoon.
- [ ] Main prevention, avoidance, detection aur recovery differentiate kar sakta hoon.
- [ ] Main Banker's algorithm ka `Need` formula use kar sakta hoon.
- [ ] Main safe, unsafe aur deadlocked state differentiate kar sakta hoon.

### Memory management

- [ ] Main logical aur physical address differentiate kar sakta hoon.
- [ ] Main internal aur external fragmentation differentiate kar sakta hoon.
- [ ] Main paging aur segmentation compare kar sakta hoon.
- [ ] Main page size se offset bits calculate kar sakta hoon.
- [ ] Main TLB miss aur page fault differentiate kar sakta hoon.
- [ ] Main FIFO, Optimal, LRU aur Clock explain kar sakta hoon.
- [ ] Main standard page-replacement questions solve kar sakta hoon.
- [ ] Main Belady's anomaly aur thrashing recognize kar sakta hoon.

### File systems and disk scheduling

- [ ] Main contiguous, linked aur indexed allocation compare kar sakta hoon.
- [ ] Main inode ka purpose explain kar sakta hoon.
- [ ] Main hard link aur symbolic link differentiate kar sakta hoon.
- [ ] Main FCFS, SSTF, SCAN, C-SCAN, LOOK aur C-LOOK differentiate kar sakta hoon.
- [ ] Main basic disk-head movement calculate kar sakta hoon.

### Linux commands and permissions

- [ ] Main major Linux directories ka purpose recall kar sakta hoon.
- [ ] Main navigation, file, process, disk aur networking commands identify kar sakta hoon.
- [ ] Main `grep`, redirection aur pipes use cases differentiate kar sakta hoon.
- [ ] Main symbolic permissions ko numeric form mein convert kar sakta hoon.
- [ ] Main numeric permissions ko symbolic form mein convert kar sakta hoon.
- [ ] Main `chmod`, `chown` aur `chgrp` differentiate kar sakta hoon.
- [ ] Main SUID, SGID, sticky bit aur `umask` basics explain kar sakta hoon.
- [ ] Main `SIGTERM` aur `SIGKILL` differentiate kar sakta hoon.
- [ ] Main zombie aur orphan processes differentiate kar sakta hoon.
- [ ] Main `systemctl start` aur `systemctl enable` differentiate kar sakta hoon.

### Test and review

- [ ] Maine 60-question OS test 50 minutes mein complete kiya.
- [ ] Maine at least 85% accuracy achieve ki.
- [ ] Maine direct-fact questions mein approximately 90% accuracy achieve ki.
- [ ] Maine har wrong answer review kiya.
- [ ] Maine har guessed-correct answer review kiya.
- [ ] Maine high-confidence wrong answers ko priority repair list mein add kiya.
- [ ] Maine error log update kiya.
- [ ] Maine D+1, D+3 aur D+7 revisions schedule kiye.

---

## 70. Definition of Done

`IT_03_Operating_Systems_Linux.md` tab complete maana jayega jab:

1. OS types, processes, threads aur process states ka **closed-book recall** complete ho.
2. Scheduling algorithms aur metrics accurately differentiate ho.
3. Basic FCFS, SJF aur Round Robin numericals solve ho.
4. All four Coffman deadlock conditions bina notes recall ho.
5. Synchronization primitives aur classical problems ka first pass complete ho.
6. Paging, segmentation, virtual memory aur page replacement clear ho.
7. Standard page-replacement questions accurately solve ho.
8. File systems aur disk-scheduling algorithms differentiate ho.
9. Common Linux commands aur permissions recognize ho.
10. `W1_D4_OS_CORE` ke 60 questions **50 minutes** mein complete ho.
11. Final accuracy at least **85%** ho.
12. Direct OS aur Linux facts approximately **90% accuracy** par ho.
13. Har wrong aur guessed-correct answer analyze ho.
14. Error log aur spaced-revision schedule update ho.
