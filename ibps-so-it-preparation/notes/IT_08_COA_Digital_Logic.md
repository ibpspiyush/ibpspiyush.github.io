# IT_08 - Computer Organization and Digital Logic

> **IBPS SO IT Officer - Day 7**  
> **Purpose:** Concise, exam-focused first pass  
> **Target:** Number systems, Boolean algebra, logic gates, combinational and sequential circuits, CPU organization, memory hierarchy, I/O, and architecture facts

---

## 1. Computer Organization and Architecture

**Computer architecture** describes the features visible to a programmer, while **computer organization** describes how those features are implemented internally.

| Computer Architecture | Computer Organization |
|---|---|
| Instruction set and formats | Control signals and hardware connections |
| Addressing modes | Memory technology |
| Data types and word size | Bus structure |
| Programmer-visible registers | Internal CPU implementation |
| Input-output mechanisms | Cache and pipeline implementation |

**Memory rule:**

- **Architecture:** What the computer does
- **Organization:** How the computer does it

---

## 2. Basic Functional Units of a Computer

A computer system consists of:

1. **Input unit:** Accepts data and instructions.
2. **Memory unit:** Stores programs, data, and intermediate results.
3. **Arithmetic Logic Unit:** Performs arithmetic and logical operations.
4. **Control unit:** Directs and coordinates system operations.
5. **Output unit:** Presents processed results.

The **CPU** primarily contains:

- Arithmetic Logic Unit
- Control Unit
- Registers

### Stored-Program Concept

In a stored-program computer, instructions and data are stored in memory. The CPU fetches instructions sequentially unless a branch changes the execution flow.

---

## 3. Von Neumann and Harvard Architecture

| Von Neumann Architecture | Harvard Architecture |
|---|---|
| Instructions and data share memory | Instructions and data use separate memories |
| Shared bus for instructions and data | Separate buses may permit simultaneous access |
| Simpler and generally cheaper | More complex |
| Shared path may cause a bottleneck | Higher potential throughput |
| Common in general-purpose systems | Common in DSPs and microcontrollers |

### Von Neumann Bottleneck

The CPU and memory share a limited communication path for both instructions and data. This can restrict throughput.

### Modified Harvard Architecture

Many modern processors use a unified main memory but separate instruction and data caches.

---

## 4. Number Systems

| Number system | Base | Symbols |
|---|---:|---|
| **Binary** | 2 | 0, 1 |
| **Octal** | 8 | 0 to 7 |
| **Decimal** | 10 | 0 to 9 |
| **Hexadecimal** | 16 | 0 to 9, A to F |

### Positional Value

For a number with base $$r$$:

$$
(d_nd_{n-1}\ldots d_0.d_{-1}\ldots)_r
=
\sum_i d_i r^i
$$

Example:

$$
(1011)_2 = 1(2^3)+0(2^2)+1(2^1)+1(2^0)=11
$$

### Common Hexadecimal Values

| Decimal | Binary | Hexadecimal |
|---:|:---:|:---:|
| 10 | 1010 | A |
| 11 | 1011 | B |
| 12 | 1100 | C |
| 13 | 1101 | D |
| 14 | 1110 | E |
| 15 | 1111 | F |

---

## 5. Number-System Conversion

### Binary to Decimal

Multiply each bit by its positional power of 2 and add.

$$
(110101)_2 = 32+16+4+1=53
$$

### Decimal Integer to Binary

Repeatedly divide the number by 2 and read the remainders from bottom to top.

$$
(25)_{10}=(11001)_2
$$

### Binary Fraction to Decimal

$$
(0.101)_2 = 1(2^{-1})+0(2^{-2})+1(2^{-3})=0.625
$$

### Binary and Octal

Group binary digits in sets of **3** from the radix point.

$$
(110101)_2=(65)_8
$$

### Binary and Hexadecimal

Group binary digits in sets of **4** from the radix point.

$$
(11010110)_2=(D6)_{16}
$$

**Exam rule:**

- One octal digit = **3 binary bits**
- One hexadecimal digit = **4 binary bits**

---

## 6. Complements and Signed Numbers

### Radix and Diminished-Radix Complements

For a base-$$r$$ system:

- Diminished-radix complement: $$(r-1)$$'s complement
- Radix complement: $$r$$'s complement

For binary:

- 1's complement
- 2's complement

For decimal:

- 9's complement
- 10's complement

### 1's Complement

Invert every bit:

$$
101001 \rightarrow 010110
$$

### 2's Complement

Invert all bits and add 1:

$$
101001 \rightarrow 010110+1=010111
$$

### Signed Number Ranges

For $$n$$ bits:

| Representation | Range |
|---|---|
| **Unsigned** | $$0$$ to $$2^n-1$$ |
| **Sign magnitude** | $$-(2^{n-1}-1)$$ to $$+(2^{n-1}-1)$$ |
| **1's complement** | $$-(2^{n-1}-1)$$ to $$+(2^{n-1}-1)$$ |
| **2's complement** | $$-2^{n-1}$$ to $$2^{n-1}-1$$ |

For 8-bit 2's complement:

$$
-128\text{ to }+127
$$

### Why 2's Complement Is Preferred

- Only one representation of zero
- Addition and subtraction use similar hardware
- Sign handling is simpler
- Range includes one additional negative number

---

## 7. Binary Arithmetic

### Binary Addition Rules

| Operation | Sum | Carry |
|---|:---:|:---:|
| $$0+0$$ | 0 | 0 |
| $$0+1$$ | 1 | 0 |
| $$1+0$$ | 1 | 0 |
| $$1+1$$ | 0 | 1 |
| $$1+1+1$$ | 1 | 1 |

### Subtraction Using 2's Complement

To calculate $$A-B$$:

1. Find the 2's complement of $$B$$.
2. Add it to $$A$$.
3. Discard the final carry, if present.

### Carry vs Overflow

- **Carry** mainly matters in unsigned arithmetic.
- **Overflow** indicates that a signed result cannot be represented with the available bits.

In 2's complement addition, overflow occurs when:

- Two positive numbers produce a negative result.
- Two negative numbers produce a positive result.

Adding numbers with different signs does not produce signed overflow.

---

## 8. Binary Codes

### Binary-Coded Decimal

In **BCD**, each decimal digit is represented separately using four bits.

Example:

$$
(59)_{10}=(0101\ 1001)_{\text{BCD}}
$$

This differs from pure binary:

$$
(59)_{10}=(111011)_2
$$

Valid BCD groups range from `0000` to `1001`.

### Excess-3 Code

Add 3 to each decimal digit and encode the result in four-bit binary.

Example for decimal 5:

$$
5+3=8=(1000)_2
$$

**Excess-3** is a self-complementing code.

### Gray Code

Gray code changes only one bit between successive values. It reduces ambiguity during physical transitions.

#### Binary to Gray

- Most significant Gray bit equals the most significant binary bit.
- Each remaining Gray bit is the XOR of adjacent binary bits.

For binary bits $$b_n\ldots b_0$$:

$$
g_n=b_n
$$

$$
g_i=b_{i+1}\oplus b_i
$$

#### Gray to Binary

- Most significant binary bit equals the most significant Gray bit.
- Each next binary bit is the XOR of the previous binary bit and current Gray bit.

### ASCII and Unicode

- **ASCII** originally uses 7 bits and represents 128 values.
- Extended ASCII commonly uses 8 bits but is not one universal standard.
- **Unicode** supports characters from many writing systems.
- **UTF-8** uses 1 to 4 bytes per encoded character.

---

## 9. Boolean Algebra

Boolean variables normally take values **0** and **1**.

Main operations:

- OR: $$+$$
- AND: $$\cdot$$
- NOT: overbar or complement

### Fundamental Laws

| Law | Boolean expression |
|---|---|
| **Identity** | $$A+0=A,\quad A\cdot1=A$$ |
| **Null or dominance** | $$A+1=1,\quad A\cdot0=0$$ |
| **Idempotent** | $$A+A=A,\quad A\cdot A=A$$ |
| **Complement** | $$A+\overline{A}=1,\quad A\overline{A}=0$$ |
| **Involution** | $$\overline{\overline{A}}=A$$ |
| **Commutative** | $$A+B=B+A,\quad AB=BA$$ |
| **Associative** | $$(A+B)+C=A+(B+C)$$ |
| **Distributive** | $$A(B+C)=AB+AC$$ |
| **Absorption** | $$A+AB=A,\quad A(A+B)=A$$ |

### Useful Simplifications

$$
A+\overline{A}B=A+B
$$

$$
A(\overline{A}+B)=AB
$$

$$
AB+A\overline{B}=A
$$

$$
(A+B)(A+\overline{B})=A
$$

---

## 10. De Morgan's Theorems

$$
\overline{A+B}=\overline{A}\cdot\overline{B}
$$

$$
\overline{AB}=\overline{A}+\overline{B}
$$

For multiple variables:

$$
\overline{A+B+C}=\overline{A}\,\overline{B}\,\overline{C}
$$

$$
\overline{ABC}=\overline{A}+\overline{B}+\overline{C}
$$

**Memory rule:** Complementing an expression changes:

- OR to AND
- AND to OR
- Every variable to its complement

---

## 11. Logic Gates

| Gate | Expression | Output condition |
|---|---|---|
| **NOT** | $$Y=\overline{A}$$ | Inverts input |
| **AND** | $$Y=AB$$ | 1 only when all inputs are 1 |
| **OR** | $$Y=A+B$$ | 1 when at least one input is 1 |
| **NAND** | $$Y=\overline{AB}$$ | 0 only when all inputs are 1 |
| **NOR** | $$Y=\overline{A+B}$$ | 1 only when all inputs are 0 |
| **XOR** | $$Y=A\oplus B$$ | 1 when inputs differ |
| **XNOR** | $$Y=\overline{A\oplus B}$$ | 1 when inputs are equal |

### Two-Input Truth Table

| A | B | AND | OR | NAND | NOR | XOR | XNOR |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

### Universal Gates

**NAND** and **NOR** are universal gates because either gate alone can implement any Boolean function.

### XOR Properties

$$
A\oplus0=A
$$

$$
A\oplus1=\overline{A}
$$

$$
A\oplus A=0
$$

$$
A\oplus\overline{A}=1
$$

---

## 12. Canonical Forms

### Sum of Products

A **Sum of Products (SOP)** expression is an OR of product terms.

Example:

$$
F=\overline{A}B+AB
$$

Canonical SOP is expressed using **minterms**.

### Product of Sums

A **Product of Sums (POS)** expression is an AND of sum terms.

Example:

$$
F=(A+B)(\overline{A}+B)
$$

Canonical POS is expressed using **maxterms**.

### Minterm and Maxterm

| Term | Property |
|---|---|
| **Minterm** | Product term that is 1 for exactly one input combination |
| **Maxterm** | Sum term that is 0 for exactly one input combination |

Notation:

$$
F=\Sigma m(1,3,5)
$$

means the function is 1 for minterms 1, 3, and 5.

$$
F=\Pi M(0,2,4)
$$

means the function is 0 for maxterms 0, 2, and 4.

---

## 13. Karnaugh Map

A **Karnaugh map (K-map)** simplifies Boolean expressions by grouping adjacent cells containing 1s or 0s.

### Grouping Rules

- Group sizes must be powers of 2: 1, 2, 4, 8, and so on.
- Make groups as large as possible.
- Every required cell must belong to at least one group.
- Groups may overlap.
- Edge cells are adjacent to opposite-edge cells.
- Corner cells can be adjacent.
- Diagonal cells are not adjacent.
- Don't-care values may be used when they simplify the expression.

### SOP and POS Simplification

- Group **1s** to obtain minimized SOP.
- Group **0s** to obtain minimized POS.

### Gray-Code Ordering

K-map rows and columns follow Gray-code order:

$$
00,\ 01,\ 11,\ 10
$$

**Exam trap:** K-map adjacency permits wraparound but not diagonal grouping.

---

## 14. Combinational and Sequential Circuits

| Combinational Circuit | Sequential Circuit |
|---|---|
| Output depends only on current inputs | Output depends on current inputs and previous state |
| No inherent memory | Contains memory |
| Usually no feedback required | Often uses feedback and clocking |
| Examples: adders and multiplexers | Examples: counters and registers |

---

## 15. Half Adder and Full Adder

### Half Adder

A half adder adds two one-bit inputs.

| A | B | Sum | Carry |
|:---:|:---:|:---:|:---:|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

Equations:

$$
S=A\oplus B
$$

$$
C=AB
$$

### Full Adder

A full adder adds:

- Input $$A$$
- Input $$B$$
- Carry input $$C_{in}$$

Equations:

$$
S=A\oplus B\oplus C_{in}
$$

$$
C_{out}=AB+C_{in}(A\oplus B)
$$

A full adder can be built using:

- Two half adders
- One OR gate

### Half Adder vs Full Adder

| Half Adder | Full Adder |
|---|---|
| Adds two input bits | Adds three input bits |
| No carry input | Accepts carry input |
| Used for the least significant stage in basic designs | Used in subsequent stages |

---

## 16. Subtractors

### Half Subtractor

A half subtractor computes $$A-B$$.

$$
D=A\oplus B
$$

$$
Borrow=\overline{A}B
$$

### Full Subtractor

A full subtractor accepts:

- Minuend bit
- Subtrahend bit
- Borrow input

It produces:

- Difference
- Borrow output

---

## 17. Multiplexer and Demultiplexer

### Multiplexer

A **multiplexer (MUX)** selects one of several input lines and sends it to one output.

A MUX with $$2^n$$ inputs requires $$n$$ select lines.

| Inputs | Select lines |
|---:|---:|
| 2 | 1 |
| 4 | 2 |
| 8 | 3 |
| 16 | 4 |

**Memory rule:** Multiplexer means **many inputs to one output**.

### Demultiplexer

A **demultiplexer (DEMUX)** routes one input to one of several outputs, based on select lines.

**Memory rule:** Demultiplexer means **one input to many possible outputs**.

### Applications

- Data routing
- Communication systems
- Parallel-to-serial selection
- Boolean-function implementation
- Resource sharing

---

## 18. Encoder and Decoder

### Encoder

An encoder converts one active input out of multiple input lines into a coded binary output.

A basic $$2^n$$-to-$$n$$ encoder has:

- $$2^n$$ input lines
- $$n$$ output lines

### Priority Encoder

A priority encoder assigns priority when multiple inputs are active simultaneously.

### Decoder

A decoder converts an $$n$$-bit input into one of up to $$2^n$$ output lines.

Example:

- 3-to-8 decoder
- 4-to-16 decoder

### Encoder vs Decoder

| Encoder | Decoder |
|---|---|
| Many input lines to coded output | Coded input to many output lines |
| $$2^n$$ inputs and $$n$$ outputs | $$n$$ inputs and up to $$2^n$$ outputs |
| Example: keyboard encoding | Example: memory address selection |

---

## 19. Comparator and Parity Circuits

### Magnitude Comparator

A comparator determines whether:

$$
A>B,\quad A=B,\quad \text{or}\quad A<B
$$

### Parity Bit

A parity bit provides simple error detection.

- **Even parity:** Total number of 1s is even.
- **Odd parity:** Total number of 1s is odd.

Parity can detect every odd number of bit errors, including a single-bit error. It cannot reliably detect all even-numbered bit errors and cannot correct errors.

---

## 20. Latches and Flip-Flops

A **latch** is generally level-sensitive. A **flip-flop** is generally edge-triggered.

| Latch | Flip-Flop |
|---|---|
| Responds while enable level is active | Responds at a clock edge |
| Simpler storage element | Used extensively in synchronous circuits |
| Level-sensitive | Edge-triggered |

### SR Flip-Flop

| S | R | Next state |
|:---:|:---:|---|
| 0 | 0 | No change |
| 0 | 1 | Reset |
| 1 | 0 | Set |
| 1 | 1 | Invalid or forbidden for basic NOR implementation |

### JK Flip-Flop

| J | K | Next state |
|:---:|:---:|---|
| 0 | 0 | No change |
| 0 | 1 | Reset |
| 1 | 0 | Set |
| 1 | 1 | Toggle |

The JK flip-flop removes the basic SR invalid condition.

### D Flip-Flop

$$
Q_{next}=D
$$

It stores one bit and is widely used in registers.

### T Flip-Flop

| T | Next state |
|:---:|---|
| 0 | No change |
| 1 | Toggle |

T flip-flops are commonly used in counters.

### Flip-Flop Rapid Recall

| Flip-flop | Key purpose |
|---|---|
| **SR** | Set or reset |
| **JK** | Improved SR with toggle state |
| **D** | Data storage or delay |
| **T** | Toggle and counting |

---

## 21. Race-Around Condition

In a level-triggered JK flip-flop, if:

- $$J=K=1$$
- Clock pulse remains active longer than propagation delay

the output may toggle repeatedly within one clock pulse. This is the **race-around condition**.

### Remedies

- Use a master-slave JK flip-flop.
- Use an edge-triggered flip-flop.
- Reduce the clock-pulse width.

---

## 22. Registers

A **register** is a group of flip-flops used to store multiple bits.

### Shift Registers

| Type | Input and output behavior |
|---|---|
| **SISO** | Serial input, serial output |
| **SIPO** | Serial input, parallel output |
| **PISO** | Parallel input, serial output |
| **PIPO** | Parallel input, parallel output |

### Common Uses

- Temporary storage
- Data transfer
- Serial-to-parallel conversion
- Parallel-to-serial conversion
- Arithmetic shifts
- Time delay

### CPU Registers

| Register | Function |
|---|---|
| **Program Counter** | Holds address of the next instruction |
| **Instruction Register** | Holds the current instruction |
| **Memory Address Register** | Holds memory address to access |
| **Memory Data Register** | Holds data read from or written to memory |
| **Accumulator** | Holds arithmetic or logic operands and results |
| **Stack Pointer** | Points to the top of the stack |
| **Status or Flag Register** | Stores condition flags |
| **General-purpose registers** | Hold data, addresses, and intermediate results |

**Exam trap:** PC contains the address of the next instruction, while IR contains the currently executing instruction.

---

## 23. Counters

A **counter** is a sequential circuit that follows a defined sequence of states.

### Asynchronous Counter

Also called a **ripple counter**.

- Only the first flip-flop receives the external clock.
- Each subsequent flip-flop is clocked by the previous stage.
- Simple but slower because delay accumulates.

### Synchronous Counter

- All flip-flops receive the same clock.
- Faster than a ripple counter.
- Requires additional control logic.

### Counter Modulus

The modulus is the number of distinct states before repetition.

With $$n$$ flip-flops, the maximum number of states is:

$$
2^n
$$

Minimum flip-flops needed for a mod-$$N$$ counter:

$$
n=\left\lceil\log_2N\right\rceil
$$

Example: A mod-10 counter requires four flip-flops because:

$$
2^3<10\leq2^4
$$

---

## 24. Memory Units and Address Capacity

| Unit | Size |
|---|---:|
| **Bit** | One binary digit |
| **Nibble** | 4 bits |
| **Byte** | 8 bits |
| **Word** | Processor-dependent group of bits |

Traditional binary multiples:

| Unit | Traditional size |
|---|---:|
| 1 KB | 1024 bytes |
| 1 MB | 1024 KB |
| 1 GB | 1024 MB |
| 1 TB | 1024 GB |

Strict IEC terms use KiB, MiB, GiB, and TiB for powers of 1024, but competitive-exam questions often use KB, MB, and GB informally for binary multiples.

### Addressable Memory

If an address bus contains $$n$$ address lines, it can generate:

$$
2^n
$$

distinct addresses.

For byte-addressable memory, capacity is:

$$
2^n\text{ bytes}
$$

Example: A 16-bit address bus can address:

$$
2^{16}=65{,}536\text{ bytes}=64\text{ KB}
$$

### Data Bus Width

A data bus of $$m$$ bits transfers $$m$$ bits simultaneously per bus operation.

- Address bus width determines address-space size.
- Data bus width influences the amount transferred at once.

---

## 25. Memory Hierarchy

From fastest and smallest to slowest and largest:

$$
\text{Registers} \rightarrow \text{Cache} \rightarrow \text{Main Memory} \rightarrow \text{Secondary Storage} \rightarrow \text{Archival Storage}
$$

| Level | Speed | Capacity | Cost per bit |
|---|---|---|---|
| Registers | Highest | Lowest | Highest |
| Cache | Very high | Small | High |
| RAM | Moderate | Larger | Moderate |
| SSD or HDD | Lower | Very large | Low |
| Archival storage | Lowest | Very large | Lowest |

As we move down the hierarchy:

- Capacity generally increases.
- Access time generally increases.
- Cost per bit generally decreases.

---

## 26. Locality of Reference

Cache memory works because programs exhibit locality.

### Temporal Locality

Recently accessed data or instructions are likely to be accessed again.

Example: A loop repeatedly using the same counter variable.

### Spatial Locality

Locations near a recently accessed location are likely to be accessed soon.

Example: Sequential array traversal.

### Sequential Locality

Instructions are commonly executed in sequential address order unless control flow changes.

---

## 27. RAM and ROM

### RAM

**Random Access Memory** allows approximately equal access time for any location.

| SRAM | DRAM |
|---|---|
| Built using flip-flop-like cells | Built using capacitor-based cells |
| Faster | Slower |
| More expensive | Cheaper |
| Lower density | Higher density |
| No periodic refresh needed | Requires periodic refresh |
| Commonly used for cache | Commonly used for main memory |

Both SRAM and DRAM are volatile.

### ROM Types

| ROM type | Characteristic |
|---|---|
| **Mask ROM** | Programmed during manufacturing |
| **PROM** | User-programmable once |
| **EPROM** | Erased using ultraviolet light |
| **EEPROM** | Electrically erasable and programmable |
| **Flash memory** | Electrically erased in blocks |

**Exam facts:**

- EPROM uses ultraviolet light for erasure.
- EEPROM can be electrically erased.
- Flash generally erases data in blocks.
- ROM is non-volatile.

---

## 28. Cache Memory

Cache is a small, fast memory placed between the CPU and main memory.

### Cache Levels

| Level | General characteristic |
|---|---|
| **L1** | Smallest and fastest; closest to CPU core |
| **L2** | Larger and usually slower than L1 |
| **L3** | Larger, slower than L2, often shared across cores |

### Cache Terminology

- **Hit:** Requested data is present in cache.
- **Miss:** Requested data is not present in cache.
- **Hit ratio:** Fraction of accesses found in cache.
- **Miss penalty:** Additional time needed after a cache miss.

$$
\text{Hit Ratio}=
\frac{\text{Number of hits}}{\text{Total memory accesses}}
$$

If cache hit time is $$T_c$$, miss rate is $$m$$, and miss penalty is $$P$$, a common approximation is:

$$
\text{AMAT}=T_c+mP
$$

---

## 29. Cache Mapping

### Direct Mapping

Each main-memory block maps to exactly one cache line.

$$
\text{Cache line}=
\text{Main-memory block number}\bmod\text{Number of cache lines}
$$

**Advantages:**

- Simple
- Fast
- Low cost

**Limitation:** Frequent conflict misses may occur.

### Fully Associative Mapping

Any memory block can occupy any cache line.

**Advantages:**

- Maximum placement flexibility
- Fewer conflict misses

**Limitations:**

- Expensive comparison hardware
- More complex searching

### Set-Associative Mapping

Cache is divided into sets. A memory block maps to one set but may occupy any line in that set.

This provides a compromise between direct and fully associative mapping.

### Comparison

| Mapping | Block placement | Hardware cost | Conflict risk |
|---|---|---|---|
| **Direct** | One specific line | Lowest | Highest |
| **Set-associative** | Any line in one set | Moderate | Moderate |
| **Fully associative** | Any cache line | Highest | Lowest |

---

## 30. Cache Replacement and Write Policies

### Replacement Policies

When a set or cache is full, a replacement policy selects a victim line.

Common policies:

- LRU
- FIFO
- Random
- LFU

Direct-mapped cache does not need a choice-based replacement policy because each block has only one possible line.

### Write-Through

Every cache write is also immediately written to main memory.

- Easier consistency
- Higher memory traffic
- Simpler recovery

### Write-Back

Modified cache data is written to main memory only when the block is replaced.

- Lower memory traffic
- Requires a dirty bit
- More complex consistency management

### Write Allocate vs No-Write Allocate

- **Write allocate:** On a write miss, bring the block into cache and update it.
- **No-write allocate:** On a write miss, update lower memory without loading the block into cache.

---

## 31. Virtual Memory Overview

**Virtual memory** allows a process to use a logical address space that may be larger than physical memory.

It commonly uses:

- Paging
- Page tables
- Translation Lookaside Buffer
- Disk or secondary storage as a backing store

### Translation Lookaside Buffer

A **TLB** is a small associative cache that stores recently used page-table entries.

- TLB hit: Faster address translation
- TLB miss: Page table must be consulted
- Page fault: Required page is not currently in physical memory

**Exam distinction:** A TLB miss does not necessarily mean a page fault.

---

## 32. Associative Memory

**Associative memory**, also called **Content-Addressable Memory (CAM)**, is accessed by content rather than by an ordinary numeric address.

It is used in:

- TLBs
- High-speed lookup tables
- Network devices
- Cache tag comparison

---

## 33. Instruction Cycle

The CPU repeatedly performs an instruction cycle:

$$
\text{Fetch} \rightarrow \text{Decode} \rightarrow \text{Execute} \rightarrow \text{Store or Write Back}
$$

### Fetch Cycle

Typical conceptual micro-operations are:

$$
MAR\leftarrow PC
$$

$$
MDR\leftarrow Memory[MAR]
$$

$$
IR\leftarrow MDR
$$

$$
PC\leftarrow PC+1
$$

Exact micro-operations vary by architecture.

### Interrupt Check

After or around instruction completion, the processor may check for pending interrupts and transfer control to an interrupt-service routine.

---

## 34. Instruction Format

An instruction commonly includes:

- **Opcode:** Specifies the operation.
- **Operand or address field:** Specifies data, register, or memory location.
- **Addressing-mode field:** Indicates how to interpret the operand.
- **Register field:** Identifies a register.

### Opcode Capacity

If an opcode field has $$n$$ bits, it can represent up to:

$$
2^n
$$

distinct operation codes.

---

## 35. Addressing Modes

| Addressing mode | Operand or effective address |
|---|---|
| **Immediate** | Operand value is inside the instruction |
| **Direct** | Address field contains the memory address |
| **Indirect** | Address field points to a location containing the effective address |
| **Register** | Operand is in a CPU register |
| **Register indirect** | Register contains the memory address |
| **Indexed** | Address field plus index-register value |
| **Base or displacement** | Base-register value plus displacement |
| **Relative** | Program Counter plus displacement |
| **Implied** | Operand is implied by the opcode |
| **Stack** | Operand is at or near the top of the stack |

### Effective Address Examples

Direct:

$$
EA=A
$$

Indirect:

$$
EA=Memory[A]
$$

Indexed:

$$
EA=A+(XR)
$$

Relative:

$$
EA=(PC)+\text{displacement}
$$

### Exam Distinctions

- Immediate addressing is fast because the operand is part of the instruction.
- Indirect addressing provides flexibility but may require extra memory access.
- Relative addressing supports relocatable and branch-oriented code.
- Register addressing avoids main-memory operand access.

---

## 36. Instruction-Set Classification

### Zero-Address Instructions

Common in stack-based machines. Operands are implied at the top of the stack.

### One-Address Instructions

Commonly use an accumulator as an implied operand.

### Two-Address Instructions

One operand may also serve as the result destination.

### Three-Address Instructions

Specify two source operands and one destination.

More explicit addresses can reduce instruction count but increase instruction length.

---

## 37. RISC and CISC

| RISC | CISC |
|---|---|
| Smaller and simpler instruction set | Larger and more complex instruction set |
| Often fixed-length instructions | Often variable-length instructions |
| Fewer addressing modes | More addressing modes |
| Load/store design is common | Memory-to-memory operations may be supported |
| Large number of general-purpose registers is common | Historically fewer general-purpose registers |
| Hardwired control is common | Microprogrammed control is common |
| Easier to pipeline | More complex instruction decoding |
| More instructions may be needed for a task | A complex instruction may perform several operations |
| Examples: ARM, RISC-V, MIPS | Examples: x86, VAX |

### Important Nuance

Modern processors often combine ideas from both approaches. For example, x86 processors expose a CISC instruction set but may internally translate instructions into simpler micro-operations.

**Exam triggers:**

- **Simple, fixed-length instructions:** RISC
- **Many addressing modes:** CISC
- **Load/store architecture:** RISC
- **Complex variable-length instructions:** CISC
- **Microprogrammed control:** Commonly associated with CISC

---

## 38. Control Unit

The **Control Unit (CU)** coordinates CPU operations by generating control signals for registers, the ALU, memory, and I/O devices.

### Hardwired Control Unit

Control signals are generated using fixed combinational and sequential logic.

- Faster operation
- Difficult to modify
- Complex for large instruction sets
- Commonly associated with RISC

### Microprogrammed Control Unit

Control signals are generated by microinstructions stored in control memory.

- Easier to design and modify
- Supports complex instruction sets
- Generally slower than hardwired control
- Commonly associated with CISC

| Hardwired Control | Microprogrammed Control |
|---|---|
| Faster | Comparatively slower |
| Difficult to modify | Easier to modify |
| Uses fixed hardware logic | Uses control memory |
| Suitable for simpler instruction sets | Suitable for complex instruction sets |

### Microinstruction

A **microinstruction** specifies one or more elementary control operations. A sequence of microinstructions is called a **microprogram**.

---

## 39. CPU Performance

### CPU Execution Time

$$
\text{CPU Time}=
\text{Instruction Count}\times\text{CPI}\times\text{Clock Cycle Time}
$$

Because:

$$
\text{Clock Cycle Time}=\frac{1}{\text{Clock Rate}}
$$

CPU time can also be written as:

$$
\text{CPU Time}=
\frac{\text{Instruction Count}\times\text{CPI}}{\text{Clock Rate}}
$$

Where:

- **Instruction Count:** Number of executed instructions
- **CPI:** Average clock cycles per instruction
- **Clock Rate:** Number of clock cycles per second

### Performance Relationship

$$
\text{Performance}\propto\frac{1}{\text{Execution Time}}
$$

If computer A takes less execution time than computer B, A has higher performance.

### Clock Rate Trap

A higher clock rate does not by itself guarantee better performance. Performance also depends on:

- Instruction count
- CPI
- Cache behavior
- Memory latency
- Pipeline efficiency
- Architecture and workload

---

## 40. MIPS and FLOPS

### MIPS

**Million Instructions Per Second**:

$$
\text{MIPS}=
\frac{\text{Instruction Count}}
{\text{Execution Time}\times10^6}
$$

Alternatively:

$$
\text{MIPS}=
\frac{\text{Clock Rate}}
{\text{CPI}\times10^6}
$$

### Limitations of MIPS

- Different instruction sets perform different amounts of work per instruction.
- It may be misleading across different architectures.
- It does not directly represent program completion time.

### FLOPS

**Floating-Point Operations Per Second** measures floating-point computational performance.

Common multiples include:

- MFLOPS
- GFLOPS
- TFLOPS
- PFLOPS

FLOPS is more relevant for scientific and numerical workloads than for general-purpose workloads.

---

## 41. Speedup and Amdahl's Law

If a fraction $$f$$ of a task is improved by a factor $$s$$, overall speedup is:

$$
\text{Overall Speedup}
=
\frac{1}
{(1-f)+\frac{f}{s}}
$$

### Example

If 60% of a program is improved by a factor of 3:

$$
\text{Speedup}
=
\frac{1}
{0.4+\frac{0.6}{3}}
=
\frac{1}{0.6}
\approx1.67
$$

### Core Principle

Overall speedup is limited by the portion of the program that cannot be improved.

Even if the improved portion becomes infinitely fast:

$$
\text{Maximum Speedup}=\frac{1}{1-f}
$$

---

## 42. Pipelining

**Pipelining** overlaps the execution of multiple instructions by dividing processing into stages.

A common five-stage instruction pipeline is:

$$
\text{IF}\rightarrow\text{ID}\rightarrow\text{EX}\rightarrow\text{MEM}\rightarrow\text{WB}
$$

| Stage | Meaning |
|---|---|
| **IF** | Instruction Fetch |
| **ID** | Instruction Decode and register read |
| **EX** | Execute or address calculation |
| **MEM** | Memory access |
| **WB** | Write result back |

### Pipeline Benefits

- Increases instruction throughput
- Allows multiple instructions to be in different stages simultaneously
- Improves hardware utilization

### Pipeline Limitation

Pipelining generally improves **throughput**, not the latency of a single instruction.

### Ideal Pipeline Time

For $$n$$ instructions, $$k$$ stages, and stage time $$t$$:

Without pipelining:

$$
T_{\text{non-pipeline}}=nkt
$$

With ideal pipelining:

$$
T_{\text{pipeline}}=(k+n-1)t
$$

Ideal speedup:

$$
S=
\frac{nkt}{(k+n-1)t}
=
\frac{nk}{k+n-1}
$$

For a very large number of instructions:

$$
S\approx k
$$

---

## 43. Pipeline Hazards

A **pipeline hazard** prevents the next instruction from executing in its intended clock cycle.

### Structural Hazard

Occurs when multiple operations require the same hardware resource simultaneously.

Example: Instructions and data competing for one memory port.

**Solutions:**

- Duplicate resources
- Separate instruction and data caches
- Stall the pipeline

### Data Hazard

Occurs because instructions depend on one another's data.

| Hazard | Meaning |
|---|---|
| **RAW** | Read After Write |
| **WAR** | Write After Read |
| **WAW** | Write After Write |

#### RAW

An instruction attempts to read a value before an earlier instruction writes it. RAW is a true data dependency.

#### WAR

A later instruction writes a value before an earlier instruction reads it. WAR is an anti-dependency.

#### WAW

A later instruction writes before an earlier write completes. WAW is an output dependency.

**Important:** In a simple in-order five-stage pipeline, RAW is the primary data hazard. WAR and WAW generally arise with more advanced or out-of-order execution.

### Control Hazard

Occurs after branches, jumps, and other control-transfer instructions because the next instruction address is uncertain.

**Solutions:**

- Pipeline stalling
- Branch prediction
- Delayed branching
- Speculative execution
- Pipeline flushing

---

## 44. Hazard-Handling Techniques

### Forwarding

Also called **bypassing**. A result is sent directly from a later pipeline stage to an earlier stage without waiting for register write-back.

Forwarding can resolve many RAW hazards, but not every one.

### Pipeline Stall

A bubble or idle cycle is inserted until the dependency or resource conflict is resolved.

### Branch Prediction

The processor predicts whether a branch will be taken and may predict its target.

- **Static prediction:** Uses a fixed rule.
- **Dynamic prediction:** Uses previous branch behavior.

### Pipeline Flush

Instructions fetched along an incorrect branch path are discarded.

---

## 45. Flynn's Classification

Flynn's taxonomy classifies computer architectures by instruction and data streams.

| Category | Instruction streams | Data streams | Typical example |
|---|---:|---:|---|
| **SISD** | Single | Single | Conventional single-core scalar processor |
| **SIMD** | Single | Multiple | Vector processor or GPU-style operation |
| **MISD** | Multiple | Single | Rare; specialized fault-tolerant systems |
| **MIMD** | Multiple | Multiple | Multicore and multiprocessor systems |

### Memory Rule

- **SISD:** One instruction on one data stream
- **SIMD:** Same instruction on many data items
- **MIMD:** Different instructions on different data items

---

## 46. Parallel Processing

### Instruction-Level Parallelism

Multiple instruction operations overlap or execute simultaneously.

Techniques include:

- Pipelining
- Superscalar execution
- Out-of-order execution
- Speculative execution

### Data-Level Parallelism

The same operation is applied to multiple data elements.

Examples:

- Vector processing
- SIMD instructions
- GPU computation

### Task-Level Parallelism

Independent tasks or threads execute simultaneously.

### Superscalar Processor

A superscalar processor can issue more than one instruction per clock cycle using multiple execution units.

### Multicore Processor

A multicore processor contains multiple processing cores on one chip.

**Exam distinction:** Pipelining overlaps stages; superscalar execution may begin multiple instructions in the same clock cycle.

---

## 47. Multiprocessor Architectures

### Shared-Memory System

Processors access a common address space.

Advantages:

- Easier data sharing
- Convenient programming model

Challenges:

- Cache coherence
- Contention
- Scalability

### Distributed-Memory System

Each processor has private memory, and processors communicate by passing messages.

Advantages:

- Better scalability
- Reduced shared-memory contention

Challenges:

- Explicit communication
- More complex programming

### UMA and NUMA

| UMA | NUMA |
|---|---|
| Uniform Memory Access | Non-Uniform Memory Access |
| Similar access time to all shared-memory locations | Access time depends on memory location |
| Simpler organization | More scalable |
| Common in smaller shared-memory systems | Common in larger multiprocessor systems |

---

## 48. Cache Coherence

In a multiprocessor system, multiple caches may hold copies of the same memory block. **Cache coherence** ensures that processors observe consistent values.

### Common Approaches

- Snooping protocols
- Directory-based protocols
- Write-invalidate protocols
- Write-update protocols

### MESI States

A commonly tested coherence protocol uses four states:

| State | Meaning |
|---|---|
| **Modified** | Cache has the only valid copy, and it differs from main memory |
| **Exclusive** | Cache has the only valid clean copy |
| **Shared** | Multiple caches may hold clean copies |
| **Invalid** | Cache line is not valid |

---

## 49. System Bus

A bus is a shared communication path among computer components.

### Address Bus

- Carries the address of a memory or I/O location.
- Usually unidirectional from the CPU.
- Width determines addressable space.

### Data Bus

- Carries actual data.
- Usually bidirectional.
- Width affects the amount transferred per operation.

### Control Bus

Carries control and timing signals such as:

- Read
- Write
- Interrupt request
- Clock
- Bus request
- Bus acknowledgment

| Bus | Primary function |
|---|---|
| **Address bus** | Selects location |
| **Data bus** | Transfers data |
| **Control bus** | Coordinates operations |

---

## 50. Bus Arbitration

When multiple devices request control of a shared bus, **bus arbitration** determines which device becomes the bus master.

### Daisy-Chain Arbitration

- Devices are connected in a priority chain.
- Simple and inexpensive.
- Devices closer to the arbiter have higher priority.
- Lower-priority devices may starve.

### Centralized Parallel Arbitration

- A central arbiter receives separate request lines.
- Faster priority resolution.
- Requires more hardware lines.

### Distributed Arbitration

- No single central arbiter.
- Devices participate in selection.
- Can improve fault tolerance but is more complex.

---

## 51. Input-Output Organization

### Programmed I/O

The CPU repeatedly checks the device status and handles data transfer.

- Simple
- CPU wastes time in polling
- Suitable for simple or low-speed devices

### Interrupt-Driven I/O

The CPU starts an I/O operation and continues other work. The device interrupts the CPU when service is needed.

- Better CPU utilization than polling
- Interrupt handling introduces overhead

### Direct Memory Access

A **DMA controller** transfers blocks of data directly between an I/O device and main memory.

- CPU initializes the operation.
- DMA performs the transfer.
- CPU is notified after completion.
- Suitable for high-speed block transfer.

| Method | CPU involvement | Typical efficiency |
|---|---|---|
| **Programmed I/O** | Highest | Lowest |
| **Interrupt-driven I/O** | Moderate | Moderate |
| **DMA** | Lowest during transfer | Highest for blocks |

---

## 52. DMA Transfer Modes

### Burst Mode

DMA takes control of the bus and transfers an entire block.

- High transfer efficiency
- CPU may remain blocked longer

### Cycle Stealing

DMA transfers one word or unit at a time by taking occasional bus cycles from the CPU.

- CPU and DMA effectively interleave bus use
- CPU performance is temporarily reduced

### Transparent DMA

DMA transfers data only when the CPU is not using the bus.

- Minimal CPU interference
- Potentially slower transfer completion

---

## 53. Interrupts

An **interrupt** temporarily suspends normal CPU execution and transfers control to an Interrupt Service Routine (ISR).

### Hardware and Software Interrupts

- **Hardware interrupt:** Generated by an external hardware device.
- **Software interrupt:** Generated by an instruction or software event.

### Maskable and Non-Maskable Interrupts

- **Maskable interrupt:** Can be disabled or delayed by the processor.
- **Non-maskable interrupt:** Normally cannot be disabled and is used for critical events.

### Vectored and Non-Vectored Interrupts

- **Vectored interrupt:** Interrupt source provides or implies the ISR address.
- **Non-vectored interrupt:** ISR address must be determined through additional logic or polling.

### Interrupt Cycle

A simplified sequence is:

1. Complete the current instruction.
2. Save relevant processor state.
3. Identify the interrupt.
4. Load ISR address.
5. Execute the ISR.
6. Restore state.
7. Resume interrupted execution.

---

## 54. Interrupt Priority

When multiple interrupts occur simultaneously, the system must determine service order.

Common methods include:

- Polling
- Daisy chaining
- Priority encoder
- Programmable interrupt controller
- Nested priority interrupts

### Nested Interrupt

A higher-priority interrupt may interrupt the service routine of a lower-priority interrupt if nesting is permitted.

---

## 55. I/O Addressing

### Memory-Mapped I/O

I/O devices share the normal memory address space.

- Ordinary memory instructions can access I/O devices.
- Reduces address space available to memory.
- Provides flexible addressing modes.

### Isolated or Port-Mapped I/O

I/O uses a separate address space.

- Special I/O instructions are required.
- Memory address space is preserved.
- Control signals may differ from memory operations.

| Memory-Mapped I/O | Isolated I/O |
|---|---|
| Same address space as memory | Separate I/O address space |
| Normal memory instructions | Special I/O instructions |
| Uses memory addressing modes | Usually limited I/O addressing modes |
| Consumes part of memory address space | Preserves memory address space |

---

## 56. Secondary Storage

### Magnetic Disk

A traditional hard disk contains:

- Platters
- Tracks
- Sectors
- Read/write heads
- Cylinders

### Disk Access Time

A simplified disk-access-time model is:

$$
\text{Access Time}
=
\text{Seek Time}
+
\text{Rotational Latency}
+
\text{Transfer Time}
$$

- **Seek time:** Time to move the head to the required track.
- **Rotational latency:** Time for the desired sector to rotate under the head.
- **Transfer time:** Time to read or write the data.

### Solid-State Drive

An SSD uses flash memory and has:

- No moving mechanical parts
- Lower access latency
- Lower noise and power use
- Better shock resistance
- Limited write endurance compared with read endurance

---

## 57. Disk Interfaces

| Interface | Common use |
|---|---|
| **SATA** | Consumer HDDs and SSDs |
| **SAS** | Enterprise storage |
| **NVMe** | High-speed SSD communication over PCIe |
| **SCSI** | Storage devices and enterprise systems |
| **USB** | External storage and peripherals |

**Exam distinction:** NVMe is a protocol optimized for non-volatile storage over PCIe; SATA is an older storage interface commonly associated with AHCI.

---

## 58. Endianness

**Endianness** defines the byte order used to store multibyte data.

Suppose the hexadecimal value is:

$$
0x12345678
$$

### Big-Endian

The most significant byte is stored at the lowest address:

```text
12 34 56 78
```

### Little-Endian

The least significant byte is stored at the lowest address:

```text
78 56 34 12
```

**Memory rule:**

- **Big-endian:** Big byte first
- **Little-endian:** Little byte first

Network byte order is traditionally **big-endian**.

---

## 59. Error Detection and Correction

### Parity

- Detects all odd numbers of bit errors.
- Cannot reliably detect even numbers of errors.
- Does not normally correct errors.

### Hamming Distance

The **Hamming distance** between two bit strings is the number of positions in which they differ.

For a code with minimum distance $$d_{\min}$$:

- Maximum detectable errors:

$$
d_{\min}-1
$$

- Maximum correctable errors:

$$
\left\lfloor\frac{d_{\min}-1}{2}\right\rfloor
$$

### Hamming Code

For $$m$$ data bits and $$r$$ parity bits, the basic condition is:

$$
2^r\geq m+r+1
$$

A standard Hamming code can correct a single-bit error. With an additional overall parity bit, it can support SECDED:

- Single Error Correction
- Double Error Detection

---

## 60. RAID Overview

**RAID** combines multiple physical disks to improve performance, availability, or both.

| RAID level | Core technique | Minimum disks | Main property |
|---|---|---:|---|
| **RAID 0** | Striping | 2 | High performance, no redundancy |
| **RAID 1** | Mirroring | 2 | Strong redundancy |
| **RAID 5** | Striping with distributed single parity | 3 | Tolerates one disk failure |
| **RAID 6** | Striping with distributed double parity | 4 | Tolerates two disk failures |
| **RAID 10** | Mirroring plus striping | 4 | Performance and redundancy |

**Exam trap:** RAID is not automatically a backup. It improves availability but does not protect against every deletion, corruption, malware event, or site disaster.

---

## 61. Microprocessor and Microcontroller

| Microprocessor | Microcontroller |
|---|---|
| CPU is the primary component | CPU, memory, and peripherals are integrated |
| External RAM, ROM, and I/O are commonly needed | On-chip memory and I/O are common |
| Used in general-purpose computing | Used in embedded systems |
| Greater expansion flexibility | Lower cost and power for dedicated tasks |
| Example: Desktop processor | Example: Appliance controller |

### Embedded System

An **embedded system** is designed for a dedicated function and is commonly integrated into a larger device.

Characteristics may include:

- Real-time constraints
- Limited memory and processing power
- Low power consumption
- High reliability
- Dedicated hardware and software

---

## 62. Real-Time Systems

### Hard Real-Time System

Missing a deadline is considered a system failure.

Examples:

- Aircraft control
- Medical life-support control
- Industrial safety system

### Soft Real-Time System

Occasional deadline misses degrade quality but are not necessarily catastrophic.

Examples:

- Multimedia streaming
- Online gaming
- Video conferencing

| Hard Real-Time | Soft Real-Time |
|---|---|
| Deadlines are mandatory | Deadlines are desirable |
| Missing a deadline may be catastrophic | Missing a deadline reduces quality |
| Predictability is critical | Average responsiveness is important |

---

## 63. Digital Logic One-Line Facts

1. **NAND** and **NOR** are universal gates.
2. **XOR** outputs 1 when its two inputs differ.
3. **XNOR** outputs 1 when its inputs are equal.
4. A minterm is 1 for exactly one input combination.
5. A maxterm is 0 for exactly one input combination.
6. K-map groups must contain powers of two cells.
7. Diagonal K-map cells are not adjacent.
8. A half adder has no carry input.
9. A full adder accepts a carry input.
10. A multiplexer selects one of many inputs.
11. A demultiplexer routes one input to one of many outputs.
12. A decoder has $$n$$ inputs and up to $$2^n$$ outputs.
13. An encoder performs the reverse coding function of a decoder.
14. A priority encoder handles multiple active inputs.
15. A combinational circuit has no stored state.
16. A sequential circuit depends on current input and previous state.
17. A D flip-flop stores one data bit.
18. A T flip-flop toggles when $$T=1$$.
19. A JK flip-flop toggles when $$J=K=1$$.
20. A ripple counter is asynchronous.
21. A synchronous counter clocks all flip-flops together.
22. A mod-$$N$$ counter requires at least $$\lceil\log_2N\rceil$$ flip-flops.
23. SRAM is faster and more expensive than DRAM.
24. DRAM requires periodic refresh.
25. EPROM is erased using ultraviolet light.
26. EEPROM is electrically erasable.
27. Flash is generally erased in blocks.
28. A TLB stores recently used page-table entries.
29. A TLB miss is not necessarily a page fault.
30. CAM is accessed using content rather than a normal address.

---

## 64. Computer Organization One-Line Facts

1. The **Program Counter** holds the address of the next instruction.
2. The **Instruction Register** holds the current instruction.
3. The **MAR** holds the memory address.
4. The **MDR** holds data read from or written to memory.
5. The CPU consists primarily of the ALU, control unit, and registers.
6. Von Neumann architecture shares instruction and data memory.
7. Harvard architecture uses separate instruction and data memories.
8. RISC commonly uses simple instructions and load/store design.
9. CISC commonly provides complex instructions and more addressing modes.
10. Hardwired control is faster but less flexible.
11. Microprogrammed control is easier to modify.
12. Immediate addressing stores the operand in the instruction.
13. Relative addressing commonly uses the Program Counter.
14. Pipelining increases throughput.
15. Structural hazards arise from resource conflicts.
16. RAW is a true dependency.
17. Branches cause control hazards.
18. Forwarding resolves many data hazards.
19. SIMD applies one instruction to multiple data items.
20. MIMD supports multiple instruction and data streams.
21. Address-bus width determines addressable locations.
22. The data bus carries actual data.
23. DMA transfers data between I/O and memory with limited CPU involvement.
24. Programmed I/O relies heavily on CPU polling.
25. Interrupt-driven I/O is more efficient than continuous polling.
26. Memory-mapped I/O shares the memory address space.
27. Big-endian stores the most significant byte first.
28. RAID 0 has no redundancy.
29. RAID 1 uses mirroring.
30. RAID 5 tolerates one disk failure.
31. RAID 6 tolerates two disk failures.
32. RAID 10 combines striping and mirroring.

---

## 65. High-Frequency Exam Traps

| Trap statement | Correct fact |
|---|---|
| Architecture and organization mean exactly the same thing | Architecture is programmer-visible; organization concerns implementation |
| One hexadecimal digit equals three binary bits | One hexadecimal digit equals four binary bits |
| 1's complement has only one zero | 1's complement has positive and negative zero |
| Carry and signed overflow are identical | Carry relates mainly to unsigned arithmetic; overflow relates to signed range |
| BCD stores the entire decimal number as ordinary binary | BCD encodes each decimal digit separately |
| XOR outputs 1 when inputs are equal | XOR outputs 1 when inputs differ |
| Only NAND is universal | Both NAND and NOR are universal |
| K-map diagonal cells are adjacent | Diagonal cells are not adjacent |
| Half adder accepts carry input | Full adder accepts carry input |
| Multiplexer has one input and many outputs | That describes a demultiplexer |
| Encoder expands binary input into many outputs | That describes a decoder |
| A latch is always edge-triggered | A latch is generally level-sensitive |
| SR has no forbidden state | A basic SR implementation has a forbidden input combination |
| DRAM is faster than SRAM | SRAM is faster |
| SRAM requires periodic refresh | DRAM requires refresh |
| Flash memory is volatile | Flash memory is non-volatile |
| PC holds the current instruction | IR holds the current instruction; PC holds the next instruction address |
| TLB miss always causes a page fault | Page-table entry may still indicate that the page is in RAM |
| Cache increases capacity more than speed | Cache primarily reduces average memory-access time |
| Fully associative cache has the lowest hardware cost | Direct mapping has the lowest hardware cost |
| Write-back updates memory on every write | Write-through updates memory on every write |
| RISC always executes every instruction in one cycle | RISC does not guarantee one cycle for every instruction |
| Higher clock rate always means higher performance | Instruction count, CPI, and memory behavior also matter |
| Pipelining reduces every instruction's latency | It primarily improves throughput |
| RAW is a false dependency | RAW is a true dependency |
| SIMD means different instructions on different data | That describes MIMD |
| DMA transfers data only through CPU registers | DMA transfers directly between I/O and memory |
| Non-maskable interrupts are low-priority events | They are generally reserved for critical events |
| Memory-mapped I/O uses a completely separate address space | It shares the memory address space |
| RAID always replaces backup | RAID improves availability but is not a complete backup strategy |

---

## 66. Closed-Book Active Recall

Answer without looking at the notes.

1. Differentiate computer architecture and computer organization.
2. Name the five basic functional units of a computer.
3. Differentiate Von Neumann and Harvard architectures.
4. How many binary bits correspond to one octal digit?
5. How many binary bits correspond to one hexadecimal digit?
6. State the range of an unsigned $$n$$-bit number.
7. State the range of an $$n$$-bit 2's complement number.
8. Why is 2's complement preferred over 1's complement?
9. Differentiate carry and signed overflow.
10. Differentiate BCD and pure binary representation.
11. How is binary converted to Gray code?
12. State both De Morgan's laws.
13. Which gates are universal?
14. Differentiate XOR and XNOR.
15. Differentiate minterms and maxterms.
16. State the principal K-map grouping rules.
17. Differentiate combinational and sequential circuits.
18. Write the Sum and Carry equations of a half adder.
19. Write the Sum and Carry equations of a full adder.
20. Differentiate a multiplexer and demultiplexer.
21. Differentiate an encoder and decoder.
22. What is the role of a priority encoder?
23. Differentiate a latch and flip-flop.
24. State the behavior of SR, JK, D, and T flip-flops.
25. What causes the race-around condition?
26. Name the four main shift-register types.
27. Differentiate synchronous and asynchronous counters.
28. How many flip-flops are required for a mod-10 counter?
29. Differentiate PC, IR, MAR, and MDR.
30. Write the memory-hierarchy order.
31. Differentiate temporal and spatial locality.
32. Differentiate SRAM and DRAM.
33. Differentiate PROM, EPROM, EEPROM, and Flash.
34. Define cache hit, miss, and hit ratio.
35. Differentiate direct, associative, and set-associative mapping.
36. Differentiate write-through and write-back.
37. What is the purpose of a TLB?
38. Differentiate a TLB miss and page fault.
39. Write the stages of the instruction cycle.
40. Name eight addressing modes.
41. Differentiate RISC and CISC.
42. Differentiate hardwired and microprogrammed control.
43. Write the CPU execution-time formula.
44. Why can MIPS be misleading?
45. State Amdahl's Law.
46. Write the common five-stage pipeline.
47. Differentiate pipeline latency and throughput.
48. Name the three main pipeline hazards.
49. Differentiate RAW, WAR, and WAW.
50. What is forwarding?
51. State Flynn's four architecture classes.
52. Differentiate SIMD and MIMD.
53. Differentiate pipelining and superscalar execution.
54. Differentiate UMA and NUMA.
55. What problem does cache coherence address?
56. Differentiate address, data, and control buses.
57. Differentiate programmed, interrupt-driven, and DMA-based I/O.
58. Differentiate DMA burst, cycle-stealing, and transparent modes.
59. Differentiate maskable and non-maskable interrupts.
60. Differentiate vectored and non-vectored interrupts.
61. Differentiate memory-mapped and isolated I/O.
62. Write the magnetic-disk access-time components.
63. Differentiate big-endian and little-endian formats.
64. Write the Hamming parity-bit condition.
65. State the properties of RAID 0, 1, 5, 6, and 10.
66. Differentiate a microprocessor and microcontroller.
67. Differentiate hard and soft real-time systems.

---

## 67. Topic-Wise Practice MCQs

### Q1. Which statement best describes computer architecture?

A. It deals only with physical wiring.  
B. It includes programmer-visible features such as the instruction set.  
C. It refers only to cabinet design.  
D. It excludes addressing modes.

### Q2. In a Von Neumann architecture:

A. Instructions and data always use separate memories.  
B. Instructions and data share memory and communication paths.  
C. Only instructions are stored in memory.  
D. The CPU contains no registers.

### Q3. One hexadecimal digit corresponds to:

A. 2 binary bits  
B. 3 binary bits  
C. 4 binary bits  
D. 8 binary bits

### Q4. The decimal value of $$(101101)_2$$ is:

A. 41  
B. 43  
C. 45  
D. 47

### Q5. The range of an 8-bit 2's complement number is:

A. -127 to +127  
B. -128 to +127  
C. -128 to +128  
D. 0 to 255

### Q6. Which condition indicates signed overflow in 2's complement addition?

A. Two numbers with different signs are added.  
B. Two positive numbers produce a negative result.  
C. A final carry is always generated.  
D. The result contains an even number of 1s.

### Q7. The BCD representation of decimal 39 is:

A. `100111`  
B. `0011 1001`  
C. `0010 0111`  
D. `1110 1001`

### Q8. Which code changes only one bit between successive values?

A. ASCII  
B. BCD  
C. Gray code  
D. Excess-7 code

### Q9. By De Morgan's theorem, $$\overline{A+B}$$ equals:

A. $$\overline{A}+\overline{B}$$  
B. $$AB$$  
C. $$\overline{A}\,\overline{B}$$  
D. $$A\overline{B}$$

### Q10. Which pair consists entirely of universal gates?

A. AND and OR  
B. XOR and XNOR  
C. NAND and NOR  
D. NOT and XOR

### Q11. The XOR output is 1 when:

A. Both inputs are 0 only.  
B. Both inputs are 1 only.  
C. Inputs are different.  
D. Inputs are equal.

### Q12. In canonical SOP representation, a function is expressed using:

A. Maxterms  
B. Minterms  
C. Flip-flops  
D. Registers

### Q13. Which K-map grouping is invalid?

A. Group of 2  
B. Group of 4  
C. Group of 6  
D. Group of 8

### Q14. Which statement about K-map adjacency is correct?

A. Diagonal cells are adjacent.  
B. Opposite edges can be adjacent.  
C. Only vertically adjacent cells can be grouped.  
D. Groups cannot overlap.

### Q15. Which circuit depends only on current inputs?

A. Sequential circuit  
B. Counter  
C. Combinational circuit  
D. Register

### Q16. The Sum output of a half adder is:

A. $$AB$$  
B. $$A+B$$  
C. $$A\oplus B$$  
D. $$\overline{AB}$$

### Q17. A full adder differs from a half adder because it:

A. Has no output carry.  
B. Accepts a carry input.  
C. Uses only one input.  
D. Cannot be cascaded.

### Q18. An 8-to-1 multiplexer requires how many select lines?

A. 2  
B. 3  
C. 4  
D. 8

### Q19. A 4-to-16 decoder has:

A. 16 inputs and 4 outputs  
B. 4 inputs and up to 16 outputs  
C. 4 select lines and one output  
D. One input and 16 coded outputs

### Q20. Which circuit is designed to resolve multiple simultaneously active inputs by priority?

A. Basic encoder  
B. Priority encoder  
C. Comparator  
D. Demultiplexer

### Q21. Which flip-flop has the relationship $$Q_{next}=D$$?

A. SR  
B. JK  
C. D  
D. T

### Q22. A JK flip-flop toggles when:

A. $$J=0,K=0$$  
B. $$J=0,K=1$$  
C. $$J=1,K=0$$  
D. $$J=1,K=1$$

### Q23. The race-around condition is associated primarily with:

A. D flip-flop with $$D=0$$  
B. Level-triggered JK flip-flop with $$J=K=1$$  
C. T flip-flop with $$T=0$$  
D. An unclocked decoder

### Q24. A serial-in, parallel-out register is abbreviated as:

A. SISO  
B. SIPO  
C. PISO  
D. PIPO

### Q25. Compared with a ripple counter, a synchronous counter is generally:

A. Slower because every stage waits for the previous stage  
B. Faster because all flip-flops receive the same clock  
C. Unclocked  
D. Unable to count binary values

### Q26. The minimum number of flip-flops required for a mod-12 counter is:

A. 2  
B. 3  
C. 4  
D. 12

### Q27. Which register holds the address of the next instruction?

A. IR  
B. MAR  
C. PC  
D. MDR

### Q28. Which register holds the instruction currently being decoded or executed?

A. IR  
B. PC  
C. SP  
D. MAR

### Q29. A system has a 20-bit address bus and byte-addressable memory. Its directly addressable capacity is:

A. 20 bytes  
B. 20 KB  
C. 1 MB  
D. 2 MB

### Q30. Which is the correct memory-hierarchy order from fastest to slowest?

A. RAM, cache, registers, disk  
B. Registers, cache, RAM, secondary storage  
C. Cache, registers, disk, RAM  
D. Disk, RAM, cache, registers

### Q31. Repeated access to the same loop variable illustrates:

A. Spatial locality  
B. Temporal locality  
C. Bus arbitration  
D. Cache coherence

### Q32. Which statement correctly differentiates SRAM and DRAM?

A. SRAM requires periodic refresh.  
B. DRAM is commonly used for CPU registers.  
C. SRAM is faster and does not require refresh.  
D. DRAM is non-volatile.

### Q33. Which memory is erased using ultraviolet light?

A. PROM  
B. EPROM  
C. EEPROM  
D. SRAM

### Q34. Which cache mapping allows a block to occupy any cache line?

A. Direct mapping  
B. Fully associative mapping  
C. Set-index-only mapping  
D. Sequential mapping

### Q35. In direct mapping, the cache line is generally calculated using:

A. Block number plus cache size  
B. Block number modulo number of cache lines  
C. Block number divided by word size only  
D. Cache size minus address size

### Q36. Which cache write policy immediately updates main memory on every cache write?

A. Write-back  
B. Write-through  
C. Write-around only  
D. Delayed write

### Q37. Which mechanism caches recently used page-table entries?

A. ALU  
B. TLB  
C. DMA  
D. IR

### Q38. Which statement is correct?

A. Every TLB miss is a page fault.  
B. A TLB hit always causes disk access.  
C. A TLB miss may still find the page-table entry in memory.  
D. A page fault means the page is already in cache.

### Q39. Which sequence best represents the basic instruction cycle?

A. Decode, store, fetch, execute  
B. Fetch, decode, execute, write back  
C. Execute, fetch, decode, interrupt  
D. Store, execute, fetch, decode

### Q40. In immediate addressing:

A. The operand value is contained in the instruction.  
B. The address field points to another address.  
C. The operand is always at the top of the stack.  
D. The Program Counter is the operand.

### Q41. Which addressing mode commonly computes the effective address using the Program Counter plus displacement?

A. Direct  
B. Immediate  
C. Relative  
D. Implied

### Q42. Which feature is most strongly associated with RISC?

A. Numerous complex variable-length instructions  
B. Load/store architecture and simple instructions  
C. No general-purpose registers  
D. No support for pipelining

### Q43. Which control-unit implementation is generally faster?

A. Microprogrammed control  
B. Hardwired control  
C. Software interrupt control  
D. DMA control

### Q44. CPU execution time is:

A. Instruction Count divided by clock cycle time  
B. Instruction Count multiplied by CPI and clock cycle time  
C. Clock Rate multiplied by CPI  
D. CPI divided by Instruction Count

### Q45. Why is MIPS not always suitable for comparing different processors?

A. It measures only memory capacity.  
B. Instructions may perform different amounts of work on different architectures.  
C. It cannot be calculated from clock rate.  
D. It always equals execution time.

### Q46. According to Amdahl's Law, overall speedup is mainly limited by:

A. The enhanced portion only  
B. The portion that remains unimproved  
C. The number of registers only  
D. The size of the opcode

### Q47. A major benefit of instruction pipelining is:

A. Elimination of all hazards  
B. Increased instruction throughput  
C. Infinite memory capacity  
D. Reduced instruction-set size

### Q48. Two pipeline stages require the same memory hardware simultaneously. This is a:

A. Data hazard  
B. Control hazard  
C. Structural hazard  
D. Page fault

### Q49. An instruction reads a value before an earlier instruction has written it. This is:

A. WAR  
B. WAW  
C. RAW  
D. Structural hazard

### Q50. A branch instruction primarily creates a:

A. Control hazard  
B. Capacity miss  
C. Write-back hazard  
D. Parity error

### Q51. Forwarding is used primarily to:

A. Increase disk capacity  
B. Reduce certain pipeline data stalls  
C. Handle power failure  
D. Encode opcodes

### Q52. Which Flynn category applies the same instruction to multiple data values?

A. SISD  
B. SIMD  
C. MISD  
D. MIMD

### Q53. Modern multicore systems are generally classified as:

A. SISD  
B. SIMD only  
C. MIMD  
D. MISD

### Q54. Which architecture has different access times for local and remote shared memory?

A. UMA  
B. NUMA  
C. SISD  
D. Harvard only

### Q55. Cache coherence is primarily a concern in:

A. Systems with multiple caches sharing memory  
B. A simple standalone decoder  
C. BCD arithmetic only  
D. Read-only optical storage

### Q56. Which bus carries the address of the selected memory or I/O location?

A. Data bus  
B. Address bus  
C. Control bus  
D. Expansion clock only

### Q57. Which I/O method requires the CPU to repeatedly check device status?

A. DMA  
B. Programmed I/O  
C. Interrupt-driven I/O  
D. Channel-based

### Q58. Which I/O method transfers a block directly between an I/O device and main memory?

A. Programmed I/O  
B. Interrupt-driven I/O  
C. Direct Memory Access  
D. Polling  

### Q59. In DMA cycle-stealing mode:

A. DMA permanently disables the CPU.  
B. DMA occasionally takes individual bus cycles from the CPU.  
C. The complete block must be transferred in one uninterrupted burst.  
D. DMA operates only when the system is powered off.  

### Q60. Which interrupt is normally reserved for critical events and cannot ordinarily be disabled?

A. Maskable interrupt  
B. Non-maskable interrupt  
C. Software trap only  
D. Polling interrupt  

### Q61. In a vectored interrupt:

A. The ISR address is provided or implied by the interrupt mechanism.  
B. The CPU must always poll every device to identify the source.  
C. No interrupt-service routine exists.  
D. The interrupt can never have priority.  

### Q62. Which statement describes memory-mapped I/O?

A. I/O devices use a separate address space and special instructions only.  
B. I/O registers share the normal memory address space.  
C. I/O transfers cannot use normal addressing modes.  
D. It prevents the CPU from communicating with peripherals.  

### Q63. Magnetic-disk access time generally includes:

A. Seek time, rotational latency, and transfer time  
B. Decode time, compile time, and execution time  
C. Cache hit time and page-fault time only  
D. Interrupt latency only  

### Q64. Which storage protocol is designed for high-speed SSD communication over PCIe?

A. SATA  
B. NVMe  
C. BCD  
D. ASCII  

### Q65. In big-endian representation:

A. The least significant byte is stored at the lowest address.  
B. The most significant byte is stored at the lowest address.  
C. Bytes are stored in random order.  
D. Every byte is complemented before storage.  

### Q66. A parity bit can reliably:

A. Correct every double-bit error.  
B. Detect every even number of bit errors.  
C. Detect every odd number of bit errors.  
D. Correct an unlimited number of errors.  

### Q67. If a code has minimum Hamming distance 5, the maximum number of errors it can guarantee to correct is:

A. 1  
B. 2  
C. 4  
D. 5  

### Q68. For $$m$$ data bits and $$r$$ Hamming parity bits, which condition must be satisfied?

A. $$2^m\geq r+1$$  
B. $$2^r\geq m+r+1$$  
C. $$r=2m$$  
D. $$m=r+1$$  

### Q69. Which RAID level provides striping without redundancy?

A. RAID 0  
B. RAID 1  
C. RAID 5  
D. RAID 6  

### Q70. Which RAID level uses distributed parity and tolerates one disk failure?

A. RAID 0  
B. RAID 1  
C. RAID 5  
D. RAID 10  

### Q71. Which RAID level can tolerate two simultaneous disk failures?

A. RAID 0  
B. RAID 5  
C. RAID 6  
D. RAID 10 in every possible failure combination  

### Q72. Which statement about RAID is correct?

A. RAID always eliminates the need for backups.  
B. RAID can improve availability but does not replace backup.  
C. RAID 0 provides complete redundancy.  
D. RAID protects against every malware incident.  

### Q73. Which component commonly integrates a CPU, memory, and I/O peripherals on one chip?

A. Microcontroller  
B. Standalone microprocessor only  
C. Magnetic disk  
D. Multiplexer  

### Q74. In a hard real-time system:

A. Missing a deadline merely reduces visual quality.  
B. Deadlines are optional.  
C. Missing a deadline may constitute system failure.  
D. Response time is irrelevant.  

### Q75. Which statement correctly describes associative memory?

A. It is accessed by content rather than only by a numeric address.  
B. It is another name for magnetic tape.  
C. It is always slower than secondary storage.  
D. It cannot be used in TLBs.  

---

## 68. Answer Key With Explanations

| Q | Answer | Explanation |
|---:|:---:|---|
| 1 | **B** | Architecture includes programmer-visible features such as instructions, registers, data types, and addressing modes. |
| 2 | **B** | Von Neumann systems use shared storage and communication paths for instructions and data. |
| 3 | **C** | One hexadecimal digit represents exactly four binary bits. |
| 4 | **C** | $$(101101)_2=32+8+4+1=45$$. |
| 5 | **B** | An 8-bit 2's complement number ranges from $$-2^7$$ to $$2^7-1$$, or -128 to +127. |
| 6 | **B** | Adding two same-sign values and obtaining the opposite sign indicates signed overflow. |
| 7 | **B** | BCD encodes decimal 3 as `0011` and decimal 9 as `1001`. |
| 8 | **C** | Consecutive Gray-code values differ by exactly one bit. |
| 9 | **C** | De Morgan's theorem converts complemented OR into an AND of complemented variables. |
| 10 | **C** | Either NAND gates alone or NOR gates alone can implement every Boolean function. |
| 11 | **C** | Two-input XOR produces 1 when the inputs differ. |
| 12 | **B** | Canonical SOP is a sum of minterms. |
| 13 | **C** | K-map groups must contain a power-of-two number of cells, so a group of six is invalid. |
| 14 | **B** | Opposite K-map edges wrap around and are treated as adjacent. |
| 15 | **C** | A combinational circuit's output depends only on present input values. |
| 16 | **C** | The half-adder Sum is $$A\oplus B$$. |
| 17 | **B** | A full adder accepts two operand bits and a carry input. |
| 18 | **B** | An 8-to-1 MUX needs $$\log_2 8=3$$ select lines. |
| 19 | **B** | A 4-to-16 decoder has four coded inputs and up to sixteen outputs. |
| 20 | **B** | A priority encoder chooses the highest-priority active input. |
| 21 | **C** | A D flip-flop transfers input D to its next state at the triggering event. |
| 22 | **D** | A JK flip-flop toggles when both J and K equal 1. |
| 23 | **B** | Race-around occurs in a level-triggered JK flip-flop when $$J=K=1$$ and the clock pulse is sufficiently long. |
| 24 | **B** | SIPO means serial input and parallel output. |
| 25 | **B** | A synchronous counter clocks all flip-flops together, avoiding cumulative ripple delay. |
| 26 | **C** | Four flip-flops are needed because $$2^3<12\leq2^4$$. |
| 27 | **C** | The Program Counter holds the address of the next instruction. |
| 28 | **A** | The Instruction Register holds the current instruction. |
| 29 | **C** | A 20-bit address bus provides $$2^{20}$$ byte addresses, equal to 1 MB under traditional exam notation. |
| 30 | **B** | The normal speed order is registers, cache, RAM, and secondary storage. |
| 31 | **B** | Reusing a recently accessed variable demonstrates temporal locality. |
| 32 | **C** | SRAM is faster and does not need periodic refresh; DRAM does. |
| 33 | **B** | EPROM is erased using ultraviolet light. |
| 34 | **B** | Fully associative mapping allows any block to occupy any cache line. |
| 35 | **B** | Direct mapping uses the block number modulo the number of cache lines. |
| 36 | **B** | Write-through immediately propagates each cache write to main memory. |
| 37 | **B** | The TLB caches recently used page-table entries. |
| 38 | **C** | A TLB miss requires page-table lookup, but the page may already be present in physical memory. |
| 39 | **B** | The basic sequence is fetch, decode, execute, and write back or store. |
| 40 | **A** | Immediate addressing places the actual operand in the instruction. |
| 41 | **C** | Relative addressing commonly calculates the effective address from PC plus displacement. |
| 42 | **B** | Simple instructions and load/store operation are characteristic RISC features. |
| 43 | **B** | Hardwired control is generally faster because it directly generates control signals through hardware logic. |
| 44 | **B** | CPU time equals Instruction Count multiplied by CPI and clock-cycle time. |
| 45 | **B** | Instructions can perform different amounts of work across instruction-set architectures, making MIPS comparisons unreliable. |
| 46 | **B** | The serial or unimproved portion limits overall speedup. |
| 47 | **B** | Pipelining improves instruction throughput by overlapping stages. |
| 48 | **C** | Competition for the same hardware resource creates a structural hazard. |
| 49 | **C** | Read After Write occurs when a dependent instruction reads before the earlier write completes. |
| 50 | **A** | Branches create uncertainty about the next instruction, causing control hazards. |
| 51 | **B** | Forwarding supplies a result directly to a dependent stage to avoid some stalls. |
| 52 | **B** | SIMD applies one instruction stream to multiple data items. |
| 53 | **C** | General multicore processors support multiple independent instruction and data streams, making them MIMD systems. |
| 54 | **B** | NUMA memory-access latency varies according to whether memory is local or remote. |
| 55 | **A** | Cache coherence ensures consistency when several caches contain copies of shared memory blocks. |
| 56 | **B** | The address bus identifies the memory or I/O location involved in an operation. |
| 57 | **B** | Programmed I/O requires CPU polling of device status. |
| 58 | **C** | DMA transfers blocks directly between an I/O device and memory after CPU initialization. |
| 59 | **B** | Cycle stealing temporarily takes individual bus cycles from the CPU. |
| 60 | **B** | A non-maskable interrupt is normally reserved for urgent hardware conditions. |
| 61 | **A** | A vectored interrupt supplies or implies the location of its service routine. |
| 62 | **B** | Memory-mapped I/O places device registers in the regular memory address space. |
| 63 | **A** | Disk access includes head movement, rotational waiting, and data transfer. |
| 64 | **B** | NVMe is optimized for solid-state storage communicating over PCIe. |
| 65 | **B** | Big-endian format stores the most significant byte at the lowest memory address. |
| 66 | **C** | A parity bit detects every odd number of changed bits but cannot reliably detect even-numbered errors. |
| 67 | **B** | Correctable errors equal $$\left\lfloor(5-1)/2\right\rfloor=2$$. |
| 68 | **B** | The parity-bit count must satisfy $$2^r\geq m+r+1$$. |
| 69 | **A** | RAID 0 uses striping for performance and provides no fault tolerance. |
| 70 | **C** | RAID 5 uses distributed single parity and survives one disk failure. |
| 71 | **C** | RAID 6 uses double parity and tolerates two disk failures. |
| 72 | **B** | RAID protects availability against certain disk failures, but separate backups remain necessary. |
| 73 | **A** | A microcontroller commonly integrates processing, memory, timers, and I/O peripherals. |
| 74 | **C** | In a hard real-time system, missing a deadline can be treated as total system failure. |
| 75 | **A** | Associative or content-addressable memory searches using stored content. |

---

## 69. Numerical Drill

### Problem 1: Addressable Capacity

A system has a 24-bit address bus and byte-addressable memory.

$$
\text{Capacity}=2^{24}\text{ bytes}=16\text{ MB}
$$

### Problem 2: Opcode Capacity

An instruction reserves 7 bits for its opcode.

$$
\text{Maximum opcodes}=2^7=128
$$

### Problem 3: Counter Flip-Flops

Find the minimum flip-flops required for a mod-20 counter.

$$
n=\left\lceil\log_2 20\right\rceil=5
$$

This is because:

$$
2^4<20\leq2^5
$$

### Problem 4: Cache Hit Ratio

A cache produces 900 hits in 1,000 memory accesses.

$$
\text{Hit ratio}=\frac{900}{1000}=0.9=90\%
$$

### Problem 5: Average Memory Access Time

Cache hit time is 2 ns, miss rate is 5%, and miss penalty is 80 ns.

$$
\text{AMAT}=2+(0.05)(80)=6\text{ ns}
$$

### Problem 6: CPU Execution Time

A program executes 2 million instructions with an average CPI of 3 on a 2 GHz processor.

$$
\text{CPU Time}
=
\frac{2\times10^6\times3}{2\times10^9}
=
0.003\text{ seconds}
$$

Therefore, CPU time is **3 ms**.

### Problem 7: Pipelining

A processor has five equal stages, each taking 2 ns. Find ideal time for 20 instructions.

$$
T=(k+n-1)t
$$

$$
T=(5+20-1)(2)=48\text{ ns}
$$

Without pipelining:

$$
T=20\times5\times2=200\text{ ns}
$$

Ideal speedup:

$$
S=\frac{200}{48}\approx4.17
$$

### Problem 8: Amdahl's Law

If 80% of a program is accelerated four times:

$$
S=
\frac{1}{(1-0.8)+\frac{0.8}{4}}
=
\frac{1}{0.2+0.2}
=
2.5
$$

### Problem 9: Hamming Parity Bits

Find parity bits required for 8 data bits.

Test $$r=3$$:

$$
2^3=8<8+3+1=12
$$

Test $$r=4$$:

$$
2^4=16\geq8+4+1=13
$$

Therefore, **4 parity bits** are required.

### Problem 10: Availability

If MTTF is 990 hours and MTTR is 10 hours:

$$
\text{Availability}
=
\frac{990}{990+10}
=
0.99
=
99\%
$$

---

## 70. Rapid-Recall Sheet

| Trigger | Recall |
|---|---|
| **Programmer-visible specification** | Computer architecture |
| **Internal implementation** | Computer organization |
| **Shared instruction and data memory** | Von Neumann |
| **Separate instruction and data memories** | Harvard |
| **One octal digit** | 3 binary bits |
| **One hexadecimal digit** | 4 binary bits |
| **8-bit unsigned range** | 0 to 255 |
| **8-bit 2's complement range** | -128 to +127 |
| **Self-complementing code** | Excess-3 |
| **One-bit transition code** | Gray code |
| **Universal gates** | NAND and NOR |
| **Inputs differ** | XOR = 1 |
| **Inputs equal** | XNOR = 1 |
| **Canonical SOP** | Minterms |
| **Canonical POS** | Maxterms |
| **K-map valid group sizes** | Powers of 2 |
| **Two-bit addition without carry input** | Half adder |
| **Addition with carry input** | Full adder |
| **Many inputs to one output** | Multiplexer |
| **One input to selected output** | Demultiplexer |
| **Coded input to multiple outputs** | Decoder |
| **Multiple inputs to coded output** | Encoder |
| **Data storage** | D flip-flop |
| **Toggle and counters** | T flip-flop |
| **Asynchronous counter** | Ripple counter |
| **Next instruction address** | Program Counter |
| **Current instruction** | Instruction Register |
| **Selected memory address** | MAR |
| **Memory data transfer** | MDR |
| **Fastest memory** | Registers |
| **CPU cache technology** | SRAM |
| **Main-memory technology** | DRAM |
| **UV erasure** | EPROM |
| **Electrical erasure** | EEPROM |
| **Recent page-table entries** | TLB |
| **Any block in any line** | Fully associative mapping |
| **Immediate memory update** | Write-through |
| **Dirty-bit policy** | Write-back |
| **Simple load/store instruction set** | RISC |
| **Complex instructions and addressing modes** | CISC |
| **Faster fixed control logic** | Hardwired control |
| **Control-memory implementation** | Microprogrammed control |
| **Pipeline true dependency** | RAW |
| **Resource conflict** | Structural hazard |
| **Branch uncertainty** | Control hazard |
| **Same instruction, multiple data** | SIMD |
| **Multiple instructions, multiple data** | MIMD |
| **Uniform shared-memory latency** | UMA |
| **Location-dependent memory latency** | NUMA |
| **CPU polling** | Programmed I/O |
| **Device notifies CPU** | Interrupt-driven I/O |
| **Direct block transfer** | DMA |
| **Critical interrupt** | Non-maskable interrupt |
| **Shared memory address space for I/O** | Memory-mapped I/O |
| **MSB at lowest address** | Big-endian |
| **LSB at lowest address** | Little-endian |
| **Striping, no redundancy** | RAID 0 |
| **Mirroring** | RAID 1 |
| **Single distributed parity** | RAID 5 |
| **Double distributed parity** | RAID 6 |
| **Striping plus mirroring** | RAID 10 |

---

## 71. Final Mastery Gate

Mark `IT_08` complete only after satisfying all of these:

- [ ] Differentiate computer architecture and computer organization.
- [ ] Differentiate Von Neumann and Harvard architectures.
- [ ] Perform basic binary, octal, decimal, and hexadecimal conversions.
- [ ] Recall unsigned and 2's complement ranges.
- [ ] Differentiate carry and signed overflow.
- [ ] Apply Boolean laws and both De Morgan's theorems.
- [ ] Recall all logic-gate truth conditions.
- [ ] Explain why NAND and NOR are universal.
- [ ] Differentiate SOP, POS, minterms, and maxterms.
- [ ] Apply basic K-map grouping rules.
- [ ] Differentiate combinational and sequential circuits.
- [ ] Recall half-adder and full-adder equations.
- [ ] Differentiate MUX, DEMUX, encoder, and decoder.
- [ ] Recall SR, JK, D, and T flip-flop behavior.
- [ ] Explain race-around and its remedies.
- [ ] Solve basic counter-modulus questions.
- [ ] Differentiate PC, IR, MAR, and MDR.
- [ ] Recall the complete memory hierarchy.
- [ ] Differentiate SRAM, DRAM, ROM, EPROM, EEPROM, and Flash.
- [ ] Differentiate cache mapping and write policies.
- [ ] Differentiate TLB miss and page fault.
- [ ] Recall the instruction cycle and major addressing modes.
- [ ] Differentiate RISC and CISC.
- [ ] Differentiate hardwired and microprogrammed control.
- [ ] Apply the CPU-time and Amdahl's Law formulas.
- [ ] Explain pipelining and classify structural, data, and control hazards.
- [ ] Differentiate SISD, SIMD, MISD, and MIMD.
- [ ] Differentiate programmed I/O, interrupt-driven I/O, and DMA.
- [ ] Differentiate memory-mapped and isolated I/O.
- [ ] Recall endian formats, Hamming-code facts, and RAID levels.
- [ ] Achieve at least **85%** accuracy on direct-fact questions.
- [ ] Review every wrong and guessed-correct answer.
- [ ] Add weak concepts to the Week 2 repair list.

### Mastery Threshold

For the 75-question practice set:

$$
\text{Required correct answers at 85\%}=\left\lceil75\times0.85\right\rceil=64
$$

| Score | Status | Required action |
|---:|---|---|
| **64-75** | Mastery gate cleared | Schedule spaced revision |
| **60-63** | Near mastery | Review errors and take a short retest |
| **53-59** | Repair required | Revise weak sections and retest |
| **Below 53** | First pass incomplete | Repeat notes, active recall, and practice |
