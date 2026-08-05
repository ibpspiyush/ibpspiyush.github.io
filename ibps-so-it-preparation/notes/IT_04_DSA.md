# IT_04 - Data Structures and Algorithms

**Day:** 5  
**Date:** 10 August 2026  
**Exam:** IBPS SO IT Officer - Prelims  
**Target:** DSA ka exam-focused first pass, minimum 50 MCQs aur direct questions me kam se kam 80% accuracy.

---

## 1. Data Structure Basics

**Data structure** data ko organize, store aur access karne ka systematic method hai.

| Classification | Examples |
|---|---|
| Primitive | Integer, Character, Float, Boolean |
| Non-primitive | Array, Linked List, Stack, Queue, Tree, Graph |
| Linear | Array, Linked List, Stack, Queue |
| Non-linear | Tree, Graph |
| Static | Fixed-size Array |
| Dynamic | Linked List, dynamic Stack or Queue |

**Abstract Data Type (ADT)** implementation nahi, balki allowed data aur operations define karta hai. Stack, Queue aur List common ADTs hain.

---

## 2. Arrays

Array same data type ke elements ko **contiguous memory locations** me store karta hai.

### Key properties

- Elements ko **index** se access kiya jata hai.
- Random access fast hota hai.
- Fixed-size array ka size runtime par automatically change nahi hota.
- Contiguous memory ki wajah se cache performance generally achhi hoti hai.
- Middle me insertion ya deletion ke liye elements shift karne padte hain.

### Complexity

| Operation | Time complexity |
|---|---:|
| Index access | O(1) |
| Linear search | O(n) |
| Binary search on sorted array | O(log n) |
| Insert/delete at end | O(1), if space is available |
| Insert/delete at beginning or middle | O(n) |

For a zero-based one-dimensional array:

$$
\text{Address}(A[i]) = \text{Base}(A) + i \times w
$$

Yahan $$w$$ ek element ka size hai.

### Exam traps

- **Binary search** ke liye data sorted hona chahiye.
- Array me fast access hota hai, lekin arbitrary insertion/deletion expensive hota hai.
- Array size fixed ho sakta hai; linked list dynamically grow kar sakti hai.

---

## 3. Linked Lists

Linked list nodes ka collection hai. Har node me **data** aur ek ya adhik **links/pointers** hote hain. Nodes ka contiguous memory me hona necessary nahi hai.

### Types

| Type | Node links |
|---|---|
| Singly linked list | Next node ka pointer |
| Doubly linked list | Previous aur next node ke pointers |
| Circular linked list | Last node ka next pointer first node ko point karta hai |
| Circular doubly linked list | Previous aur next links circular hote hain |

### Complexity

| Operation | Time complexity |
|---|---:|
| Access by position | O(n) |
| Search | O(n) |
| Insert/delete at head | O(1) |
| Insert after a known node | O(1) |
| Delete a known node in doubly linked list | O(1) |
| Insert at tail without tail pointer | O(n) |
| Insert at tail with tail pointer | O(1) |

### Array vs Linked List

| Array | Linked List |
|---|---|
| Contiguous memory | Non-contiguous memory |
| Random access O(1) | Sequential access O(n) |
| Fixed-size implementation common | Dynamic size |
| Shifting may be required | Pointer changes may be sufficient |
| No pointer overhead per element | Additional pointer memory required |

**Important:** Linked list me insertion O(1) tabhi hai jab required position ya node ka pointer already available ho. Position search karni pade to overall operation O(n) ho sakta hai.

---

## 4. Stacks

Stack **LIFO - Last In, First Out** principle follow karta hai.

### Operations

| Operation | Meaning |
|---|---|
| Push | Top par element insert karna |
| Pop | Top element remove karna |
| Peek/Top | Top element ko bina remove kiye dekhna |
| isEmpty | Stack empty hai ya nahi |
| isFull | Fixed-size stack full hai ya nahi |

Push, pop aur peek generally **O(1)** hote hain.

### Applications

- Function calls aur recursion
- Expression conversion and evaluation
- Parentheses matching
- Undo/redo
- Browser back history
- Depth-First Search
- Backtracking

### Overflow and underflow

- Full fixed-size stack me push karna: **overflow**
- Empty stack se pop karna: **underflow**

### Expression notation

| Notation | Example |
|---|---|
| Infix | A + B |
| Prefix | + A B |
| Postfix | A B + |

**Postfix evaluation:** Expression ko left se right scan karo. Operand ko push karo; operator milne par required operands pop karke result push karo.

---

## 5. Queues

Queue **FIFO - First In, First Out** principle follow karti hai.

### Operations

| Operation | Meaning |
|---|---|
| Enqueue | Rear par insert karna |
| Dequeue | Front se remove karna |
| Front/Peek | Front element dekhna |
| Rear | Last element dekhna |

Basic enqueue aur dequeue generally **O(1)** hote hain.

### Queue types

| Type | Feature |
|---|---|
| Linear queue | Normal FIFO processing |
| Circular queue | Last position logically first position se connected |
| Deque | Dono ends par insertion aur deletion |
| Input-restricted deque | Insertion ek end, deletion dono ends |
| Output-restricted deque | Deletion ek end, insertion dono ends |
| Priority queue | Element priority ke basis par process hota hai |

Circular queue me next index:

$$
\text{next} = (\text{current} + 1) \bmod n
$$

### Applications

- CPU scheduling
- Printer queue
- I/O buffering
- Breadth-First Search
- Request handling

**Exam trap:** Priority queue strictly FIFO nahi hoti. Highest ya lowest priority element pehle process ho sakta hai.

---

## 6. Trees

Tree ek hierarchical, non-linear data structure hai.

### Terminology

| Term | Meaning |
|---|---|
| Root | Topmost node |
| Parent | Direct predecessor |
| Child | Direct successor |
| Sibling | Same parent wale nodes |
| Leaf | Zero children wala node |
| Internal node | Kam se kam ek child wala node |
| Degree of node | Children ki sankhya |
| Path | Connected nodes ka sequence |
| Depth | Root se node tak edges ki sankhya |
| Height of node | Node se deepest leaf tak longest path |
| Subtree | Kisi node aur uske descendants ka tree |

Agar non-empty tree me $$n$$ nodes hain, to edges ki sankhya:

$$
n - 1
$$

### Binary tree

Binary tree me har node ke maximum **two children** hote hain.

| Type | Definition |
|---|---|
| Full/Strict binary tree | Har internal node ke exactly two children |
| Complete binary tree | Last level ke alawa sab levels full; last level left se filled |
| Perfect binary tree | Sab internal nodes ke two children aur sab leaves same level par |
| Skewed tree | Har node ka mostly ek hi child |
| Balanced tree | Height reasonably logarithmic rakhi jati hai |

Agar root level 0 par ho aur perfect binary tree ki height $$h$$ ho:

$$
\text{Maximum nodes} = 2^{h+1} - 1
$$

Maximum nodes at level $$i$$:

$$
2^i
$$

---

## 7. Binary Search Tree

BST me each node ke liye generally:

- Left subtree ki keys node se smaller hoti hain.
- Right subtree ki keys node se larger hoti hain.
- Left aur right subtree bhi BST hote hain.

### Complexity

| Operation | Average | Worst case |
|---|---:|---:|
| Search | O(log n) | O(n) |
| Insert | O(log n) | O(n) |
| Delete | O(log n) | O(n) |

Worst case tab ho sakta hai jab BST skewed ho jaye.

### BST deletion cases

1. **Leaf node:** Directly remove karo.
2. **One child:** Node ko uske child se replace karo.
3. **Two children:** Inorder predecessor ya inorder successor se replace karo.

**Important fact:** BST ka **inorder traversal sorted order** produce karta hai, assuming distinct keys and standard ordering.

---

## 8. Tree Traversals

Assume tree:

```text
        A
       / \
      B   C
     / \   \
    D   E   F
```

| Traversal | Rule | Output |
|---|---|---|
| Preorder | Root, Left, Right | A B D E C F |
| Inorder | Left, Root, Right | D B E A C F |
| Postorder | Left, Right, Root | D E B F C A |
| Level order | Level by level | A B C D E F |

### Typical uses

- **Preorder:** Tree copy, prefix expression
- **Inorder:** BST keys in sorted order
- **Postorder:** Tree deletion, postfix expression
- **Level order:** Breadth-first processing using a queue

Depth-first tree traversals generally use **recursion or a stack**. Level-order traversal uses a **queue**.

---

## 9. Heaps

Heap ek **complete binary tree** hota hai jo heap-order property satisfy karta hai.

| Heap | Property |
|---|---|
| Max-heap | Parent key children se greater than or equal |
| Min-heap | Parent key children se smaller than or equal |

Heap **BST nahi hota**. Heap sirf parent-child ordering guarantee karta hai, complete global sorting nahi.

### Array representation

Zero-based indexing ke liye:

$$
\text{Left child}(i) = 2i + 1
$$

$$
\text{Right child}(i) = 2i + 2
$$

$$
\text{Parent}(i) = \left\lfloor \frac{i - 1}{2} \right\rfloor
$$

### Complexity

| Operation | Time complexity |
|---|---:|
| Get minimum/maximum root | O(1) |
| Insert | O(log n) |
| Delete root | O(log n) |
| Build heap | O(n) |
| Heap sort | O(n log n) |

**Exam trap:** Repeated insertion se heap build karna O(n log n) ho sakta hai, lekin bottom-up build-heap **O(n)** hota hai.

---

## 10. AVL Trees

AVL ek self-balancing BST hai.

Balance factor:

$$
BF = \text{height(left subtree)} - \text{height(right subtree)}
$$

Valid AVL node ke liye balance factor **-1, 0, ya +1** hota hai.

### Imbalance and rotations

| Case | Corrective rotation |
|---|---|
| LL | Right rotation |
| RR | Left rotation |
| LR | Left rotation on child, then right rotation |
| RL | Right rotation on child, then left rotation |

AVL tree me search, insertion aur deletion ki height-dependent complexity generally **O(log n)** hoti hai.

---

## 11. Graphs

Graph ko $$G = (V, E)$$ se represent kiya jata hai, jahan $$V$$ vertices aur $$E$$ edges ka set hai.

### Types

- Directed and undirected
- Weighted and unweighted
- Connected and disconnected
- Cyclic and acyclic
- Simple graph and multigraph
- Complete graph
- Directed Acyclic Graph

### Important facts

Undirected graph me degree sum:

$$
\sum \deg(v) = 2|E|
$$

Simple undirected complete graph with $$n$$ vertices:

$$
|E| = \frac{n(n-1)}{2}
$$

Complete directed graph without self-loops:

$$
|E| = n(n-1)
$$

### Graph representations

| Representation | Space | Best suited for |
|---|---:|---|
| Adjacency matrix | O(V²) | Dense graphs, fast edge lookup |
| Adjacency list | O(V + E) | Sparse graphs, neighbor traversal |

---

## 12. BFS and DFS

### Breadth-First Search

BFS vertices ko **level by level** explore karta hai aur **queue** use karta hai.

```text
Enqueue start vertex
Mark it visited
While queue is not empty:
    Dequeue a vertex
    Visit every unvisited adjacent vertex
    Mark and enqueue each one
```

### Depth-First Search

DFS ek path par depth me jata hai aur **stack ya recursion** use karta hai.

```text
Visit and mark current vertex
For every adjacent vertex:
    If it is unvisited:
        Run DFS on it
```

### Comparison

| BFS | DFS |
|---|---|
| Queue use karta hai | Stack/recursion use karta hai |
| Level-wise traversal | Depth-wise traversal |
| Unweighted graph me shortest path deta hai | Shortest path guarantee nahi |
| Memory use wide graphs me high ho sakta hai | Deep recursion stack issue ho sakta hai |
| Level order and minimum-edge path | Cycle detection, topological ideas, components |

Adjacency-list representation ke saath BFS aur DFS:

$$
O(V + E)
$$

Adjacency matrix ke saath traversal:

$$
O(V^2)
$$

---

## 13. Hashing

Hashing key ko hash function ki help se table index me map karta hai.

### Key concepts

- **Hash function:** Key se index generate karta hai.
- **Collision:** Do keys same index produce karti hain.
- **Load factor:** Stored elements aur slots ka ratio.

$$
\alpha = \frac{n}{m}
$$

Yahan $$n$$ stored keys aur $$m$$ table slots hain.

### Collision resolution

| Method | Description |
|---|---|
| Separate chaining | Har index par linked collection ya bucket |
| Linear probing | Next sequential slot search |
| Quadratic probing | Quadratic gaps se slots check |
| Double hashing | Second hash function se probe step |

### Complexity

| Operation | Average | Worst case |
|---|---:|---:|
| Search | O(1) | O(n) |
| Insert | O(1) | O(n) |
| Delete | O(1) | O(n) |

**Exam traps:**

- Collision ka matlab duplicate key nahi hota.
- Perfect hashing special conditions me collision avoid kar sakti hai.
- Load factor badhne par collision probability generally badhti hai.
- Open addressing me deletion ke liye special deleted marker ki zarurat ho sakti hai.

---

## 14. Searching Algorithms

### Linear search

Elements ko sequentially check karta hai.

- Sorted data required nahi.
- Best case: O(1)
- Average and worst case: O(n)

### Binary search

Search interval ko repeatedly half karta hai.

- Data **sorted** hona required hai.
- Random-access structure par efficient hota hai.
- Iterative implementation ki auxiliary space O(1) ho sakti hai.

$$
T(n) = T\left(\frac{n}{2}\right) + O(1)
$$

$$
T(n) = O(\log n)
$$

### Comparison

| Linear search | Binary search |
|---|---|
| Unsorted data par work karta hai | Sorted data required |
| O(n) worst case | O(log n) worst case |
| Linked list par straightforward | Arrays par especially suitable |
| Simple implementation | Divide-and-conquer approach |

---

## 15. Sorting Algorithms

### Bubble sort

Adjacent elements compare karke wrong order me hone par swap karta hai. Har pass ke baad ek large element end ki taraf settle hota hai.

### Selection sort

Unsorted part se minimum element select karke correct position par place karta hai.

### Insertion sort

Har element ko already sorted portion me proper position par insert karta hai. Small ya nearly sorted data par useful hota hai.

### Merge sort

Array ko halves me divide, recursively sort aur merge karta hai.

### Quick sort

Pivot choose karke elements ko partition karta hai, phir partitions recursively sort karta hai.

### Heap sort

Heap construct karke root element ko repeatedly extract karta hai.

### Counting sort

Element comparisons ke bajay key frequencies use karta hai. Limited integer range ke liye suitable hai.

---

## 16. Standard Sorting Complexity Table

| Algorithm | Best | Average | Worst |
|---|---:|---:|---:|
| Bubble sort, optimized | O(n) | O(n²) | O(n²) |
| Selection sort | O(n²) | O(n²) | O(n²) |
| Insertion sort | O(n) | O(n²) | O(n²) |
| Merge sort | O(n log n) | O(n log n) | O(n log n) |
| Quick sort | O(n log n) | O(n log n) | O(n²) |
| Heap sort | O(n log n) | O(n log n) | O(n log n) |
| Counting sort | O(n + k) | O(n + k) | O(n + k) |

Here, $$k$$ key range ko represent karta hai.

### Stability and in-place behavior

| Algorithm | Stable normally? | In-place normally? |
|---|---|---|
| Bubble sort | Yes | Yes |
| Selection sort | No | Yes |
| Insertion sort | Yes | Yes |
| Merge sort | Yes | No for standard array version |
| Quick sort | No | Generally yes |
| Heap sort | No | Yes |
| Counting sort | Yes, with standard stable implementation | No |

**Stable sorting** equal keys ka original relative order preserve karti hai.

**In-place algorithm** constant ya very limited extra storage use karta hai. Recursive call stack ko count karne ke convention se answers differ kar sakte hain.

### High-yield distinctions

- **Minimum swaps:** Selection sort often useful.
- **Nearly sorted data:** Insertion sort.
- **Guaranteed O(n log n):** Merge sort and heap sort.
- **Worst-case O(n²):** Standard quick sort.
- **Non-comparison sorting:** Counting sort, radix sort, bucket sort.
- **External sorting:** Merge sort commonly used.
- **Linked lists:** Merge sort suitable hai because merging pointer changes se efficiently ho sakti hai.

---

## 17. Big-O and Complexity Analysis

### Asymptotic notation

| Notation | Meaning |
|---|---|
| O | Asymptotic upper bound |
| Ω | Asymptotic lower bound |
| Θ | Tight asymptotic bound |

### Common growth order

$$
O(1) < O(\log n) < O(n) < O(n \log n) < O(n^2) < O(2^n) < O(n!)
$$

### Basic rules

- Constants ignore hote hain: $$O(5n) = O(n)$$
- Lower-order terms ignore hote hain: $$O(n^2+n+1) = O(n^2)$$
- Sequential blocks ki complexities add hoti hain; dominant term retain hota hai.
- Nested independent loops ki complexities multiply hoti hain.
- Input repeatedly half ho raha ho to logarithmic behavior expected hai.

### Examples

```text
for i = 1 to n:
    constant work
```

Complexity: **O(n)**

```text
for i = 1 to n:
    for j = 1 to n:
        constant work
```

Complexity: **O(n²)**

```text\ni = 1
while i < n:
    i = i * 2
```

Complexity: **O(log n)**

```text
for i = 1 to n:
    for j = 1 to i:
        constant work
```

Total work:

$$
1 + 2 + \cdots + n = \frac{n(n+1)}{2} = O(n^2)
$$

### Space complexity

Space complexity algorithm ki additional memory requirement measure karti hai.

- Iterative binary search: O(1) auxiliary space
- Recursive binary search: O(log n) call stack
- Merge sort on array: O(n) auxiliary space
- Recursive DFS: O(V) worst-case stack space

---

## 18. Algorithmic Paradigms

| Paradigm | Core idea | Examples |
|---|---|---|
| Brute force | Sab possibilities ya direct exhaustive method | Linear search, naive pattern matching |
| Divide and conquer | Divide, solve independently, combine | Merge sort, quick sort, binary search |
| Greedy | Har step par locally best choice | Kruskal, Prim, Dijkstra with non-negative edges |
| Dynamic programming | Overlapping subproblems ke results store karna | Fibonacci, knapsack, matrix-chain multiplication |
| Backtracking | Choice try karo; failure par undo | N-Queens, Sudoku, permutations |
| Branch and bound | Bounds use karke non-promising branches prune karna | Optimization problems |

### Greedy vs Dynamic Programming

| Greedy | Dynamic programming |
|---|---|
| Immediate locally optimal choice | Multiple subproblems evaluate karta hai |
| Earlier choice generally reconsider nahi karta | Stored states reuse karta hai |
| Usually simpler and faster | More time or memory lag sakti hai |
| Har problem me optimal answer nahi deta | Correct recurrence par global optimum de sakta hai |

### DP prerequisites

- **Overlapping subproblems**
- **Optimal substructure**

DP ke two common styles:

- **Memoization:** Top-down recursion plus caching
- **Tabulation:** Bottom-up table construction

---

## 19. Rapid-Recall Complexity Table

| Structure/Algorithm | Important complexity |
|---|---:|
| Array index access | O(1) |
| Array search | O(n) |
| Sorted array binary search | O(log n) |
| Linked-list position access | O(n) |
| Linked-list head insertion | O(1) |
| Stack push/pop | O(1) |
| Queue enqueue/dequeue | O(1) |
| Balanced BST search/insert/delete | O(log n) |
| Skewed BST search | O(n) |
| Heap root access | O(1) |
| Heap insertion/deletion | O(log n) |
| Build heap | O(n) |
| Hash-table search average | O(1) |
| Hash-table search worst case | O(n) |
| BFS/DFS with adjacency list | O(V + E) |
| Merge sort | O(n log n) |
| Quick-sort average | O(n log n) |
| Quick-sort worst case | O(n²) |

---

## 20. High-Yield Exam Facts

1. **Stack uses LIFO; queue uses FIFO.**
2. **BFS uses a queue; DFS uses a stack or recursion.**
3. **BST inorder traversal gives sorted order.**
4. **Heap is complete, but BST hona required nahi hai.**
5. **AVL balance factor is -1, 0 or +1.**
6. **Binary search requires sorted data.**
7. **Build-heap complexity is O(n).**
8. **Hash-table operations are O(1) average, not guaranteed worst-case.**
9. **A tree with n nodes has n - 1 edges.**
10. **Adjacency matrix uses O(V²) space.**
11. **Adjacency list uses O(V + E) space.**
12. **BFS gives shortest path in an unweighted graph.**
13. **Merge sort has guaranteed O(n log n) time.**
14. **Quick sort can degrade to O(n²).**
15. **Selection sort performs O(n²) comparisons even on sorted input.**
16. **Insertion sort has O(n) best-case time for nearly or already sorted input.**
17. **Stable sort preserves equal elements' relative order.**
18. **Counting sort is not comparison-based.**
19. **Priority queue is commonly implemented using a heap.**
20. **Recursive function calls are managed through a call stack.**

---

## 21. Common IBPS-Style Traps

- "Linked-list insertion is always O(1)" is **false** if position search is required.
- "Binary search works efficiently on every linked list" is **false** because random middle access is unavailable.
- "Heap stores all elements in sorted order" is **false**.
- "DFS always finds the shortest path" is **false**.
- "BFS finds weighted shortest paths" is **false** in the general case.
- "Hashing never has collisions" is **false**.
- "Quick sort always takes O(n log n)" is **false**.
- "Merge sort is in-place for standard arrays" is generally **false**.
- "Complete binary tree and full binary tree are identical" is **false**.
- "Every binary tree is a BST" is **false**.
- "O notation always represents exact running time" is **false**; it provides an asymptotic upper bound.
- "Two nested loops always mean O(n²)" is **false**; loop bounds and progression must be examined.

---

## 22. Closed-Book Active Recall

Notes band karke in questions ka answer do:

1. Array aur linked list me teen differences kya hain?
2. Linked-list insertion kab O(1) aur kab O(n) hota hai?
3. Stack aur queue ke processing principles kya hain?
4. Circular queue me modulo operation kyon use hota hai?
5. Full, complete aur perfect binary tree me difference kya hai?
6. BST ka inorder traversal kya produce karta hai?
7. BST worst case me O(n) kyon ho sakta hai?
8. Preorder, inorder aur postorder ka exact sequence kya hai?
9. Max-heap aur min-heap me kya difference hai?
10. Build-heap O(n) hota hai ya O(n log n)?
11. AVL balance factor ka formula aur valid values kya hain?
12. BFS aur DFS ka underlying data structure kya hai?
13. Unweighted graph me shortest path ke liye BFS kyon use hota hai?
14. Adjacency list aur matrix ki space complexity kya hai?
15. Hash collision handle karne ke four methods batao.
16. Linear search aur binary search me kya difference hai?
17. Kaun se common sorting algorithms stable hain?
18. Quick sort ka worst case kya hai?
19. Merge sort ki auxiliary space kya hai?
20. Greedy aur dynamic programming me primary difference kya hai?
21. O, Ω aur Θ ka meaning kya hai?
22. $$O(n \log n)$$ aur $$O(n^2)$$ me kaunsa asymptotically better hai?
23. Nearly sorted input ke liye suitable sorting algorithm kaunsa hai?
24. Priority queue ko commonly kis structure se implement karte hain?
25. Tree with $$n$$ nodes me kitni edges hoti hain?

**Recall gate:** Kam se kam **20/25** responses bina notes ke correct honi chahiye.

---

## 23. Day 5 Execution Workflow

### Step 1 - Concise Notes

Is document ka focused first pass complete karo. Definitions ratne ke bajay **differences, operations, traversal rules aur complexities** par focus rakho.

**Target time:** 90-120 minutes.

### Step 2 - Closed-Book Recall

Section 22 ke 25 prompts bina notes solve karo.

**Target time:** 25-30 minutes.

### Step 3 - Mandatory DSA Test

`../question-banks/IT/IT_04_DSA_100.json` se:

- Normal internship day: **75 questions in 60 minutes**
- Heavy internship day: **minimum 50 questions**
- Blind guessing allowed nahi hai.
- Unsure answers ko marked-for-review rakho.
- Confidence bhi record karo.

### Step 4 - Error Analysis

Har **wrong** aur **guessed-correct** answer ke liye record karo:

| Field | Record |
|---|---|
| Question ID | Unique question identifier |
| Subtopic | Array, tree, sorting, graph, etc. |
| Result | Wrong or guessed-correct |
| Confidence | Low, medium or high |
| Error type | Concept, recall, calculation, misread or time |
| Correct rule | One-line corrected concept |
| Repair action | Revise, retest or add to rapid recall |

### Step 5 - Retest

Wrong questions ko solution dekhne ke immediately baad repeat mat karo. Short gap aur concept recall ke baad retest karo.

### Step 6 - Spaced Revision

- **D+1:** Complexity table and wrong answers
- **D+3:** Traversals, BFS/DFS, sorting properties
- **D+7:** Mixed DSA retest

---

## 24. Day 5 Maintenance Drills

IT ke saath ye minimum drills bhi mandatory hain:

| Section | Work | Target |
|---|---|---:|
| Reasoning | Quick-topic mixed drill | 20 questions in 25 minutes |
| Quantitative Aptitude | Simplification and Number Series | 20 questions in 30 minutes |
| English | Error Detection and one short RC passage | 15 questions in 25 minutes |

Har drill ke wrong aur guessed-correct answers ka review mandatory hai.

---

## 25. Completion Gate

Day 5 tabhi complete mark hoga jab:

- [ ] Sabhi 12 DSA subtopics ka concise first pass complete ho.
- [ ] Standard operation complexities bina notes recall ho.
- [ ] Standard sorting complexity table recall ho.
- [ ] Preorder, inorder, postorder aur level order trace kar sako.
- [ ] BFS aur DFS ko data structure, behavior aur use case ke basis par differentiate kar sako.
- [ ] Minimum 50 DSA MCQs attempt kiye hon.
- [ ] Direct DSA questions me minimum 80% accuracy ho.
- [ ] Har wrong aur guessed-correct response review hua ho.
- [ ] Error log update hua ho.
- [ ] Reasoning ke 20 questions complete hon.
- [ ] QA ke 20 questions complete hon.
- [ ] English ke 15 questions aur one RC passage complete ho.
- [ ] D+1, D+3 aur D+7 revisions schedule hui hon.

**Accuracy below 80%:** Weak subtopics ko repair block me move karo aur wrong-question retest complete karo. Day ko mastery-complete mark mat karo.
