# IT_13 - Computer Fundamentals and IT Systems

> **IBPS SO IT Officer - Exam-Focused Notes**  
> **Day 7 | Mandatory Breadth Pass | Topic ID: IT_13**

---

## 1. Computer Fundamentals

A **computer** is an electronic programmable system that accepts data as input, processes it according to instructions, stores data or results, and produces information as output.

### Basic Functional Cycle

```text
Input -> Processing -> Output
             |
           Storage
```

This is commonly called the **IPO cycle**.

### Major Characteristics

- **Speed:** Executes millions or billions of operations rapidly.
- **Accuracy:** Produces accurate results when instructions and input are correct.
- **Automation:** Performs tasks automatically after receiving instructions.
- **Storage:** Stores large quantities of data.
- **Diligence:** Does not become tired through repetition.
- **Versatility:** Can perform different kinds of tasks.
- **Reliability:** Produces consistent results under proper conditions.

### Limitations

- A computer does not possess independent common sense.
- It follows programmed instructions.
- Incorrect input or logic can produce incorrect output.
- It depends on hardware, software, power, and data availability.

> **Recall:** GIGO means **Garbage In, Garbage Out**.

---

## 2. Data and Information

- **Data:** Raw facts and figures.
- **Information:** Processed data that has meaning and context.
- **Knowledge:** Understanding derived from information and experience.
- **Metadata:** Data describing other data.

### Example

```text
Data        -> 78, 85, 91
Information -> Average score is 84.67
Knowledge   -> Performance is consistently strong
Metadata    -> Date, subject, student ID, data type
```

---

## 3. Types of Computers

### Based on Data Handling

| Type | Description | Example |
|---|---|---|
| Analog | Processes continuous physical quantities | Analog speedometer |
| Digital | Processes discrete or binary data | Laptop |
| Hybrid | Combines analog measurement with digital processing | Medical monitoring system |

### Based on Size and Capability

| Type | Typical use |
|---|---|
| Microcomputer | Personal and office computing |
| Workstation | Engineering, graphics, and scientific work |
| Minicomputer | Mid-range multi-user processing |
| Mainframe | Large-scale transaction and batch processing |
| Supercomputer | Scientific simulation and high-performance computing |
| Embedded system | Dedicated function inside another device |

### Mainframe vs Supercomputer

| Mainframe | Supercomputer |
|---|---|
| Optimized for high-volume reliable transactions | Optimized for extremely intensive computation |
| Supports many concurrent users and workloads | Performs complex calculations at very high speed |
| Used in banking, insurance, and government | Used in weather forecasting and scientific research |
| Emphasizes throughput and availability | Emphasizes computational performance |

---

## 4. Generations of Computers

| Generation | Primary technology | Important feature |
|---|---|---|
| First | Vacuum tubes | Large size, high heat, machine language |
| Second | Transistors | Smaller, faster, more reliable |
| Third | Integrated circuits | Reduced cost and size |
| Fourth | Microprocessors | Personal computers and VLSI |
| Fifth | ULSI, AI-oriented systems | Parallel processing and intelligent applications |

### High-Yield Recall

```text
1st -> Vacuum tubes
2nd -> Transistors
3rd -> Integrated circuits
4th -> Microprocessors
5th -> AI and advanced parallel processing
```

---

## 5. Computer System Components

A computer system consists of:

- **Hardware**
- **Software**
- **Data**
- **Users**
- **Procedures**
- **Communication components**

### Hardware

Physical components that can be touched, such as:

- CPU
- Keyboard
- Monitor
- Memory
- Storage drive
- Network interface card

### Software

Programs and instructions that direct the hardware.

### Firmware

Software stored in non-volatile memory that controls or initializes hardware.

Examples include:

- BIOS or UEFI firmware
- Router firmware
- Embedded-device firmware

> **Exam trap:** Firmware is software, but it is closely tied to hardware and usually stored in non-volatile memory.

---

## 6. CPU Architecture

The **Central Processing Unit (CPU)** executes instructions and controls system operations.

### Main Components

| Component | Function |
|---|---|
| ALU | Performs arithmetic and logical operations |
| Control Unit | Directs instruction execution and coordinates components |
| Registers | Hold immediate data, instructions, and addresses |
| Cache | Stores frequently used data and instructions near the CPU |
| Clock | Synchronizes processor operations |
| Buses | Carry data, addresses, and control signals |

### CPU Operation

```text
Fetch -> Decode -> Execute -> Store
```

This is called the **instruction cycle** or **fetch-decode-execute cycle**.

---

## 7. CPU Registers

Registers are the fastest small storage locations inside the CPU.

| Register | Purpose |
|---|---|
| Program Counter | Holds the address of the next instruction |
| Instruction Register | Holds the current instruction |
| Memory Address Register | Holds the memory address to access |
| Memory Data Register | Holds data being transferred to or from memory |
| Accumulator | Stores intermediate arithmetic or logical results |
| General-purpose register | Holds temporary data and operands |
| Stack Pointer | Points to the current top of the stack |
| Status/Flag register | Stores condition flags and processor state |

### Common Flags

- Zero flag
- Carry flag
- Sign flag
- Overflow flag
- Parity flag

> **Recall:** **PC points to the next instruction; IR holds the current instruction.**

---

## 8. Computer Buses

A **bus** is a communication pathway connecting computer components.

| Bus | Function |
|---|---|
| Data bus | Carries actual data |
| Address bus | Carries memory or I/O addresses |
| Control bus | Carries control and timing signals |

### Important Properties

- The **data bus** is generally bidirectional.
- The **address bus** is commonly unidirectional from the CPU.
- A wider address bus allows a larger addressable memory space.
- A wider data bus can transfer more bits per operation.

For an address bus of $$n$$ bits, the number of unique addresses is:

$$
2^n
$$

If each address refers to one byte, addressable memory is:

$$
2^n\text{ bytes}
$$

---

## 9. Instruction Set Architectures

### RISC

**Reduced Instruction Set Computer** uses relatively simple instructions.

Characteristics:

- Smaller instruction set
- Often fixed-length instructions
- More registers
- Pipeline-friendly design
- Instructions may complete in fewer cycles

### CISC

**Complex Instruction Set Computer** supports more complex instructions.

Characteristics:

- Larger instruction set
- Variable-length instructions may be used
- More addressing modes
- One instruction may perform multiple low-level operations

| Feature | RISC | CISC |
|---|---|---|
| Instruction set | Smaller and simpler | Larger and complex |
| Instruction length | Often fixed | Often variable |
| Execution | Commonly fewer cycles per instruction | May require multiple cycles |
| Control | Often hardwired | Often microprogrammed |
| Example family | ARM, RISC-V | x86 |

> **Exam trap:** Modern processors may combine ideas from both architectures internally.

---

## 10. Clock Speed and Performance

CPU clock speed is measured in **hertz**.

| Unit | Value |
|---|---:|
| Hz | 1 cycle per second |
| kHz | 10³ cycles per second |
| MHz | 10⁶ cycles per second |
| GHz | 10⁹ cycles per second |

CPU performance also depends on:

- Number of cores
- Instructions per cycle
- Cache size
- Memory speed
- Architecture
- Pipeline efficiency
- Workload type
- Thermal and power limits

> **Exam trap:** Higher clock speed alone does not always mean better overall performance.

---

## 11. Memory Hierarchy

The memory hierarchy balances speed, capacity, and cost.

```text
Fastest, smallest, most expensive
             Registers
                |
               Cache
                |
                RAM
                |
              SSD/HDD
                |
       Optical/Tape/Archive
Slowest, largest, least expensive per bit
```

### General Rule

Moving downward in the hierarchy:

- Capacity increases.
- Access speed decreases.
- Cost per bit decreases.
- Distance from the CPU increases.

---

## 12. Primary Memory

Primary memory is directly accessible by the processor.

### RAM

**Random Access Memory** is volatile read-write memory.

- Stores active programs and data.
- Contents are normally lost when power is removed.
- Supports direct access to memory locations.

### ROM

**Read-Only Memory** is non-volatile memory used for firmware or permanent instructions.

| Type | Description |
|---|---|
| Mask ROM | Programmed during manufacturing |
| PROM | Programmable once |
| EPROM | Erased using ultraviolet light and reprogrammed |
| EEPROM | Electrically erased and reprogrammed |
| Flash memory | Electrically erasable in blocks |

---

## 13. SRAM and DRAM

| Feature | SRAM | DRAM |
|---|---|---|
| Full form | Static RAM | Dynamic RAM |
| Refresh | Not required while powered | Periodically required |
| Speed | Faster | Slower |
| Cost | More expensive | Less expensive |
| Density | Lower | Higher |
| Typical use | CPU cache | Main memory |

> **Recall:** **Cache commonly uses SRAM; main memory commonly uses DRAM.**

Both SRAM and DRAM are volatile.

---

## 14. Cache Memory

**Cache memory** stores frequently or recently accessed data and instructions close to the CPU.

### Cache Levels

| Level | General property |
|---|---|
| L1 | Smallest and fastest, closest to each core |
| L2 | Larger but slower than L1 |
| L3 | Larger and often shared across cores |

### Locality of Reference

- **Temporal locality:** Recently accessed data is likely to be accessed again.
- **Spatial locality:** Data near a recently accessed address is likely to be accessed.

### Cache Terms

- **Hit:** Requested data is found in the cache.
- **Miss:** Requested data is absent and must be fetched from a lower level.
- **Hit ratio:** Fraction of accesses satisfied by the cache.
- **Miss penalty:** Additional time required after a cache miss.

$$
\text{Hit ratio}=\frac{\text{Cache hits}}{\text{Total memory accesses}}
$$

---

## 15. Memory Units

| Unit | Binary interpretation |
|---|---:|
| Bit | One binary digit |
| Nibble | 4 bits |
| Byte | 8 bits |
| Word | Processor-dependent group of bits |
| KiB | 1024 bytes |
| MiB | 1024 KiB |
| GiB | 1024 MiB |
| TiB | 1024 GiB |

### Decimal Storage Units

Manufacturers may use:

| Unit | Decimal value |
|---|---:|
| KB | 1000 bytes |
| MB | 1000 KB |
| GB | 1000 MB |
| TB | 1000 GB |

> **Exam trap:** Strictly, **KiB** means 1024 bytes, while **KB** is often used for 1000 bytes. Many traditional exam questions loosely use KB for 1024 bytes, so follow the question's convention.

---

## 16. Secondary Storage

Secondary storage provides non-volatile long-term data storage.

### Common Devices

- Hard Disk Drive
- Solid-State Drive
- USB flash drive
- Memory card
- Optical disc
- Magnetic tape

### HDD vs SSD

| Feature | HDD | SSD |
|---|---|---|
| Technology | Magnetic rotating disks | Flash memory |
| Moving parts | Present | Absent |
| Speed | Generally slower | Generally faster |
| Noise | May produce noise | Silent |
| Shock resistance | Lower | Higher |
| Cost per capacity | Usually lower | Usually higher |
| Fragmentation impact | More significant | Less significant |

### Magnetic Tape

- Sequential-access storage
- High capacity
- Low cost per unit
- Commonly used for backup and archival storage
- Slower random retrieval

---

## 17. Access Methods

| Access method | Description | Example |
|---|---|---|
| Sequential | Data accessed in order | Magnetic tape |
| Direct | Data accessed using an approximate physical location | Disk storage |
| Random | Any location accessed directly in similar time | RAM |
| Associative | Accessed by content rather than address | Content-addressable memory |

---

## 18. Input Devices

| Device | Primary use |
|---|---|
| Keyboard | Text and command input |
| Mouse | Pointing and selection |
| Scanner | Converts physical documents into digital images |
| Microphone | Audio input |
| Webcam | Image and video input |
| Touchscreen | Direct touch input |
| Barcode reader | Reads barcodes |
| QR scanner | Reads QR codes |
| Biometric scanner | Captures fingerprints, iris, or other traits |
| MICR reader | Reads magnetic-ink characters on cheques |
| OMR | Detects marked positions on forms |
| OCR | Converts printed or written characters into editable text |

### OCR vs OMR vs MICR

| Technology | Detects |
|---|---|
| OCR | Printed or handwritten characters |
| OMR | Filled marks or bubbles |
| MICR | Magnetic-ink characters |

---

## 19. Output Devices

| Device | Output type |
|---|---|
| Monitor | Visual soft copy |
| Printer | Physical hard copy |
| Speaker | Audio |
| Projector | Enlarged visual display |
| Plotter | Large, precise drawings |
| Braille display | Tactile output |
| Haptic device | Touch or vibration feedback |

### Printers

| Printer | Category | Feature |
|---|---|---|
| Dot-matrix | Impact | Pins strike ribbon |
| Daisy-wheel | Impact | Letter-quality text, limited graphics |
| Line printer | Impact | Prints an entire line |
| Inkjet | Non-impact | Sprays ink droplets |
| Laser | Non-impact | Uses toner and electro-photographic process |
| Thermal | Non-impact | Uses heat-sensitive printing mechanism |

> **Recall:** Dot-matrix is an **impact printer**; laser and inkjet are **non-impact printers**.

---

## 20. Motherboard and Hardware Components

The **motherboard** is the principal circuit board connecting the CPU, memory, storage, expansion cards, and peripheral interfaces.

### Major Components

- CPU socket
- RAM slots
- Chipset
- Expansion slots
- Firmware chip
- Storage connectors
- Power connectors
- I/O ports
- Clock and CMOS battery

### Expansion Interfaces

| Interface | Use |
|---|---|
| PCI Express | Graphics, networking, storage, and expansion cards |
| SATA | HDD, SSD, and optical-drive connection |
| M.2 | Compact SSD or expansion-device connection |
| USB | General peripheral connection |
| HDMI | Digital audio and video |
| DisplayPort | Digital display connection |
| Ethernet | Wired networking |

---

## 21. BIOS and UEFI

### BIOS

**Basic Input/Output System** is firmware that initializes hardware and begins the boot process.

### UEFI

**Unified Extensible Firmware Interface** is a modern firmware interface that replaces or extends traditional BIOS functionality.

### UEFI Advantages

- Supports larger boot drives through GPT.
- Provides a modern interface.
- Supports Secure Boot.
- Offers improved extensibility.
- Can provide faster and more flexible booting.

### POST

**Power-On Self-Test** checks essential hardware when the computer starts.

### CMOS

Traditionally, CMOS memory and its battery preserve firmware settings and the real-time clock when the system is powered off.

---

## 22. Booting Process

**Booting** is the process of starting a computer and loading the operating system.

### Simplified Boot Sequence

```text
Power on
   |
POST
   |
BIOS/UEFI initialization
   |
Boot device selected
   |
Bootloader loaded
   |
Operating-system kernel loaded
   |
Services and user environment started
```

### Boot Types

- **Cold boot:** Starting from a powered-off state.
- **Warm boot:** Restarting without completely disconnecting power.

### Bootloader

A bootloader loads the operating-system kernel into memory.

Examples include:

- Windows Boot Manager
- GRUB

---

## 23. Software Classification

### System Software

Controls hardware and supports application execution.

Examples:

- Operating system
- Device drivers
- Language translators
- Utilities
- Firmware

### Application Software

Performs user-oriented tasks.

Examples:

- Word processor
- Spreadsheet
- Web browser
- Core banking application
- Email client
- Database application

### Utility Software

Supports maintenance, protection, or optimization.

Examples:

- Antivirus
- Backup utility
- Compression tool
- Disk-cleanup tool
- File manager
- Diagnostic utility

---

## 24. Operating-System Functions

An **operating system** manages hardware and provides services to programs and users.

### Major Functions

- Process management
- Memory management
- File management
- Device management
- Security and access control
- User-interface management
- Networking
- Error detection
- Resource allocation
- Accounting and monitoring

### Operating-System Types

| Type | Description |
|---|---|
| Batch OS | Executes queued jobs with limited interaction |
| Multiprogramming OS | Keeps multiple programs in memory |
| Multitasking OS | Runs multiple tasks apparently concurrently |
| Time-sharing OS | Shares CPU time among users or processes |
| Real-time OS | Provides predictable response within deadlines |
| Distributed OS | Manages networked computers as a coordinated system |
| Network OS | Provides services to computers over a network |
| Embedded OS | Designed for dedicated devices |
| Mobile OS | Designed for smartphones and tablets |

---

## 25. User Interfaces

### CLI

A **Command-Line Interface** accepts text commands.

Advantages:

- Low resource use
- Powerful automation
- Precise control
- Suitable for scripting and remote administration

### GUI

A **Graphical User Interface** uses windows, icons, menus, and pointers.

Advantages:

- Easier for many users
- Visual interaction
- Lower learning barrier for common tasks

| CLI | GUI |
|---|---|
| Command-based | Visual and pointer-based |
| Efficient for experts and scripts | Easier for general users |
| Lower graphical overhead | Higher resource use |
| Commands must be remembered | Options are visually discoverable |

---

## 26. Files and Directories

A **file** is a named collection of data. A **directory** organizes files and other directories.

### File Attributes

- Name
- Extension
- Size
- Type
- Location
- Owner
- Permissions
- Creation time
- Modification time
- Access time

### Common File Extensions

| Extension | Typical type |
|---|---|
| `.txt` | Plain text |
| `.pdf` | Portable document |
| `.csv` | Comma-separated data |
| `.json` | Structured data interchange |
| `.xml` | Markup-based structured data |
| `.html` | Web page |
| `.exe` | Windows executable |
| `.zip` | Compressed archive |
| `.jpg` | Lossy image |
| `.png` | Lossless raster image |
| `.mp3` | Compressed audio |
| `.mp4` | Multimedia container |

---

## 27. File Systems

A **file system** defines how data is named, stored, organized, and retrieved on storage media.

| File system | Common association |
|---|---|
| FAT32 | Broad device compatibility |
| exFAT | Flash storage and large-file support |
| NTFS | Windows |
| ext4 | Linux |
| APFS | Modern Apple systems |
| ISO 9660 | Optical discs |

### Journaling

A journaling file system records intended changes before applying them, helping recovery after a crash.

### FAT32 Limitation

FAT32 generally has a maximum individual file size of approximately **4 GiB minus 1 byte**.

---

## 28. Device Drivers

A **device driver** enables the operating system to communicate with a hardware device.

Examples include:

- Printer driver
- Graphics driver
- Network driver
- Audio driver
- Storage controller driver

> **Exam trap:** A driver is software. It is not the physical device itself.

---

## 29. Language Translators

### Compiler

Translates an entire source program into machine or object code before execution.

### Interpreter

Translates and executes instructions progressively, often statement by statement.

### Assembler

Converts assembly language into machine code.

| Feature | Compiler | Interpreter |
|---|---|---|
| Translation | Entire program | Incremental |
| Output | Often creates object or executable code | Usually executes directly |
| Execution speed | Compiled code is generally faster | Usually slower |
| Error reporting | Often after compilation | Often stops near encountered error |
| Example association | C, C++ | Python, JavaScript environments |

> **Nuance:** Modern platforms may use both interpretation and just-in-time compilation.

---

## 30. Programming Language Levels

| Level | Description |
|---|---|
| Machine language | Binary instructions directly executed by CPU |
| Assembly language | Mnemonic representation of machine instructions |
| High-level language | Human-readable abstraction from hardware |
| Fourth-generation language | Problem-oriented or declarative language |
| Fifth-generation language | Logic, constraint, or AI-oriented language |

### Examples

- Machine language: binary opcodes
- Assembly: `MOV`, `ADD`
- High-level: C, Java, Python
- Fourth-generation: SQL is commonly classified as a 4GL
- Fifth-generation: Prolog is commonly associated with 5GL concepts

---

## 31. Software Licensing

| License type | Meaning |
|---|---|
| Proprietary | Source and usage controlled by owner |
| Open source | Source code available under license terms |
| Freeware | Free to use, but not necessarily open source |
| Shareware | Trial or limited-use distribution |
| Public domain | No exclusive copyright restrictions |
| Subscription | Right to use while subscription remains valid |

> **Exam trap:** **Freeware is not automatically open source.** Software may be free of charge while keeping its source code closed.

---

## 32. Open-Source Concepts

Open-source software provides source-code access under a license that permits specified use, study, modification, and redistribution.

### Advantages

- Transparency
- Customization
- Community contribution
- Reduced vendor dependence
- Auditability
- Potential cost savings

### Risks or Challenges

- Support quality may vary.
- License obligations must be followed.
- Maintenance responsibility may fall on the organization.
- Fragmentation and compatibility problems may occur.

---

## 33. Number Systems

### Common Number Systems

| System | Base | Digits |
|---|---:|---|
| Binary | 2 | 0, 1 |
| Octal | 8 | 0-7 |
| Decimal | 10 | 0-9 |
| Hexadecimal | 16 | 0-9, A-F |

### Positional Value

For binary number $$1011_2$$:

$$
1\times2^3+0\times2^2+1\times2^1+1\times2^0=11_{10}
$$

### Quick Conversion

Binary groups:

- One octal digit corresponds to **3 binary bits**.
- One hexadecimal digit corresponds to **4 binary bits**.

```text
Binary 1111 = Hexadecimal F
Binary 1010 = Hexadecimal A
Binary 111 = Octal 7
```

---

## 34. Binary Arithmetic

### Binary Addition Rules

| Operation | Result |
|---|---|
| 0 + 0 | 0 |
| 0 + 1 | 1 |
| 1 + 0 | 1 |
| 1 + 1 | 10 |
| 1 + 1 + 1 | 11 |

### Binary Subtraction Rules

| Operation | Result |
|---|---|
| 0 - 0 | 0 |
| 1 - 0 | 1 |
| 1 - 1 | 0 |
| 0 - 1 | Borrow required |

### Complements

- **One's complement:** Invert every bit.
- **Two's complement:** Take one's complement and add 1.

Two's complement is widely used to represent signed integers.

---

## 35. Character-Encoding Systems

| Encoding | Key point |
|---|---|
| ASCII | Traditional character set using 7 bits |
| Extended ASCII | Commonly uses 8 bits |
| Unicode | Represents characters from many writing systems |
| UTF-8 | Variable-length Unicode encoding |
| UTF-16 | Uses 16-bit code units |
| EBCDIC | Encoding historically associated with IBM mainframes |

### Unicode and UTF-8

Unicode defines character code points, while UTF-8 defines how those code points are encoded as bytes.

> **Exam trap:** UTF-8 is backward-compatible with ASCII for the first 128 character values.

---

## 36. Boolean Logic

Boolean logic uses values such as **0/1** or **false/true**.

### Basic Gates

| Gate | Output condition |
|---|---|
| AND | 1 only when all inputs are 1 |
| OR | 1 when at least one input is 1 |
| NOT | Inverts the input |
| NAND | Negation of AND |
| NOR | Negation of OR |
| XOR | 1 when inputs differ |
| XNOR | 1 when inputs are equal |

### Universal Gates

- **NAND**
- **NOR**

Any Boolean function can be constructed using only NAND gates or only NOR gates.

### De Morgan's Laws

$$
\overline{A+B}=\overline{A}\cdot\overline{B}
$$

$$
\overline{A\cdot B}=\overline{A}+\overline{B}
$$

---

## 37. Ports and Connectors

| Port or connector | Typical use |
|---|---|
| USB | Peripheral and data connection |
| HDMI | Digital audio and video |
| VGA | Analog video |
| DisplayPort | Digital display |
| Ethernet/RJ-45 | Wired networking |
| RJ-11 | Telephone connection |
| PS/2 | Legacy keyboard or mouse |
| SATA | Internal storage |
| Thunderbolt | High-speed data, display, and power |
| Audio jack | Analog audio |
| Serial port | Legacy serial communication |
| Parallel port | Legacy printers and peripherals |

---

## 38. Common Network Fundamentals

A **computer network** connects devices so they can exchange data and share resources.

### Network Types

| Type | Coverage |
|---|---|
| PAN | Personal area |
| LAN | Building or limited local area |
| MAN | Metropolitan area |
| WAN | Large geographical area |

### Basic Devices

| Device | Main function |
|---|---|
| Repeater | Regenerates signals |
| Hub | Broadcasts incoming frames to ports |
| Bridge | Connects LAN segments |
| Switch | Forwards frames using MAC addresses |
| Router | Forwards packets using IP addresses |
| Modem | Modulates and demodulates signals |
| Gateway | Connects dissimilar systems or protocols |
| Access point | Provides wireless-network access |
| Firewall | Filters traffic according to rules |

---

## 39. Internet, Intranet, and Extranet

| Term | Meaning |
|---|---|
| Internet | Public global network of networks |
| Intranet | Private internal network using internet technologies |
| Extranet | Controlled network access provided to external parties |

### WWW and Internet

- The **Internet** is the underlying global network infrastructure.
- The **World Wide Web** is a service using web pages, browsers, URLs, HTTP, and HTTPS.

> **Exam trap:** The Web is part of the Internet; they are not identical.

---

## 40. Common Internet Protocols

| Protocol | Purpose | Common port |
|---|---|---:|
| HTTP | Web traffic | 80 |
| HTTPS | Secure web traffic | 443 |
| FTP | File transfer control | 21 |
| SSH | Secure remote access | 22 |
| Telnet | Insecure remote access | 23 |
| SMTP | Email sending | 25 |
| DNS | Name resolution | 53 |
| DHCP | Dynamic addressing | 67/68 |
| POP3 | Email retrieval | 110 |
| IMAP | Email synchronization and retrieval | 143 |
| SNMP | Network management | 161/162 |
| RDP | Remote desktop | 3389 |

---

## 41. Email Fundamentals

### Components of an Email Address

```text
username@example.com
```

- `username`: Local part
- `@`: Separator
- `example.com`: Domain

### Email Protocols

| Protocol | Role |
|---|---|
| SMTP | Sends or relays email |
| POP3 | Downloads email, traditionally for local access |
| IMAP | Synchronizes email across devices |
| MIME | Enables attachments and non-plain-text content |

### Email Fields

- **To:** Primary recipient
- **CC:** Visible copy recipients
- **BCC:** Hidden copy recipients
- **Subject:** Message topic
- **Attachment:** File included with the message

---

## 42. Web Browsers and Search Engines

A **web browser** retrieves and displays web content.

Examples:

- Google Chrome
- Mozilla Firefox
- Microsoft Edge
- Safari

A **search engine** indexes web content and returns results for queries.

Examples:

- Google Search
- Bing
- DuckDuckGo

> **Exam trap:** A browser is software used to access the Web; a search engine is an online information-retrieval service.

---

## 43. URLs and Domain Names

A **URL** identifies the location of a resource.

```text
https://www.example.com:443/path/page?x=1#section
```

| Part | Meaning |
|---|---|
| `https` | Scheme or protocol |
| `www.example.com` | Host |
| `443` | Port |
| `/path/page` | Path |
| `?x=1` | Query string |
| `#section` | Fragment |

### Domain Structure

For `portal.bank.example.com`:

- `.com` is the top-level domain.
- `example` is the registered domain label.
- `bank` and `portal` are subdomains.

---

## 44. Cloud and Virtualization Basics

### Cloud Service Models

| Model | Customer primarily manages |
|---|---|
| IaaS | OS, middleware, applications, and data |
| PaaS | Applications and data |
| SaaS | Mainly usage, access, configuration, and data responsibilities |

### Deployment Models

- Public cloud
- Private cloud
- Hybrid cloud
- Community cloud

### Virtualization

Virtualization creates logical computing environments using physical resources.

- A **virtual machine** includes a guest operating system.
- A **container** usually shares the host operating-system kernel.
- A **hypervisor** manages virtual machines.

---

## 45. Database and Information-System Basics

A **database** is an organized collection of related data. A **DBMS** manages storage, access, integrity, security, and retrieval.

### Information-System Components

- People
- Procedures
- Data
- Hardware
- Software
- Networks

### Common Information Systems

| System | Purpose |
|---|---|
| TPS | Processes routine transactions |
| MIS | Produces management reports |
| DSS | Supports semi-structured decision-making |
| ESS/EIS | Supports senior-executive decisions |
| ERP | Integrates enterprise functions |
| CRM | Manages customer relationships |
| SCM | Manages supply-chain activities |
| KMS | Manages organizational knowledge |

### TPS in Banking

Examples include:

- Deposit
- Withdrawal
- Fund transfer
- Card payment
- Loan installment
- Interest posting

---

## 46. ERP and CRM

### ERP

**Enterprise Resource Planning** integrates major organizational functions through shared processes and data.

Common modules include:

- Finance
- Human resources
- Procurement
- Inventory
- Sales
- Asset management

### CRM

**Customer Relationship Management** supports:

- Customer interactions
- Lead and opportunity tracking
- Service requests
- Complaint management
- Marketing
- Customer analytics

> **Recall:** ERP integrates internal enterprise operations; CRM focuses primarily on customer relationships.

---

## 47. Batch and Online Processing

### Batch Processing

Transactions are accumulated and processed as a group.

Examples:

- Payroll
- End-of-day interest calculation
- Monthly statement generation
- Bulk report generation

### Online Transaction Processing

Transactions are captured and processed interactively.

Examples:

- ATM withdrawal
- UPI payment
- Account inquiry
- Online ticket booking

| Batch processing | Online processing |
|---|---|
| Jobs processed together | Transactions processed interactively |
| Delay may be acceptable | Fast response generally required |
| Efficient for repetitive high-volume jobs | Suitable for customer-facing transactions |
| Example: payroll | Example: ATM transaction |

---

## 48. Real-Time Systems

A **real-time system** must respond within a defined deadline.

### Hard Real-Time

Missing a deadline can cause system failure or unacceptable consequences.

Examples:

- Aircraft control
- Critical medical equipment

### Soft Real-Time

Occasional deadline misses reduce quality but may not cause complete failure.

Examples:

- Video streaming
- Some online communication systems

> **Exam trap:** Real-time refers to meeting timing constraints, not merely being fast.

---

## 49. Client-Server and Peer-to-Peer Systems

### Client-Server

Clients request services from centralized or dedicated servers.

Advantages:

- Centralized management
- Better policy enforcement
- Easier backup and administration

### Peer-to-Peer

Each node can act as both client and server.

Advantages:

- Simple resource sharing
- Reduced dependence on a central server in some designs

| Client-server | Peer-to-peer |
|---|---|
| Central service providers | Peers share directly |
| Easier centralized control | More distributed |
| Server may become a bottleneck | Management may be harder |
| Common in banking systems | Common in decentralized sharing |

---

## 50. Distributed Systems

A **distributed system** consists of multiple networked computers that coordinate to provide a unified service.

### Characteristics

- Resource sharing
- Concurrent processing
- Scalability
- Fault tolerance
- Transparency
- Communication through message exchange
- Absence of a single global clock
- Possibility of partial failures

### Types of Transparency

| Transparency | Meaning |
|---|---|
| Access | Local and remote resources are accessed similarly |
| Location | Users need not know the resource's physical location |
| Replication | Multiple copies appear as one logical resource |
| Failure | Some failures are hidden or recovered automatically |
| Migration | Resources can move without affecting access |
| Concurrency | Multiple users can share resources safely |

### Advantages

- **Scalability:** Additional nodes can increase capacity.
- **Availability:** Replicated services can continue after some failures.
- **Performance:** Workloads can be distributed across machines.
- **Resource sharing:** Nodes can share storage, processing, and services.

### Challenges

- Network latency
- Partial failures
- Data consistency
- Synchronization
- Security
- Deadlocks
- Clock coordination
- Complex monitoring and debugging

> **Exam point:** In a distributed system, one node may fail while other nodes continue operating. This is called a **partial failure**.

---

## 51. Centralized, Decentralized, and Distributed Systems

| System | Main characteristic |
|---|---|
| Centralized | One principal authority or processing location |
| Decentralized | Control is divided among multiple authorities |
| Distributed | Processing and resources are spread across interconnected nodes |

A system may be physically distributed but logically controlled by a central authority.

### Banking Example

A CBS may provide a **logically centralized customer view**, while its application servers, databases, replicas, and disaster-recovery systems are physically distributed.

---

## 52. Parallel and Distributed Computing

### Parallel Computing

Multiple processing units execute parts of a task simultaneously, often within a tightly coupled system.

### Distributed Computing

Multiple independent networked computers coordinate to solve tasks.

| Parallel computing | Distributed computing |
|---|---|
| Often tightly coupled | Usually loosely coupled |
| May share memory | Commonly uses separate memory |
| Low communication latency | Network communication introduces latency |
| Focuses on computation speed | Focuses on resource sharing, scale, and resilience |

---

## 53. Multiprocessing, Multitasking, and Multithreading

| Concept | Meaning |
|---|---|
| Multiprogramming | Multiple programs remain in memory to improve CPU utilization |
| Multitasking | CPU switches rapidly among tasks |
| Multiprocessing | System uses multiple processors or CPU cores |
| Multithreading | A process contains multiple execution threads |
| Time-sharing | CPU time is divided among users or processes |

### Process vs Thread

| Process | Thread |
|---|---|
| Independent execution unit | Lightweight execution unit within a process |
| Has a separate address space | Shares process resources and address space |
| Creation is relatively expensive | Creation is relatively inexpensive |
| Communication generally requires IPC | Threads communicate through shared memory |
| Failure is more isolated | One faulty thread may affect the process |

---

## 54. Computer Performance Metrics

| Metric | Meaning |
|---|---|
| Response time | Time required to complete one request |
| Throughput | Number of tasks completed per unit time |
| Latency | Delay before or during communication or processing |
| Bandwidth | Maximum data-transfer capacity |
| Utilization | Percentage of resource capacity being used |
| Availability | Proportion of time a system is operational |
| Reliability | Probability of correct operation over a period |
| Scalability | Ability to handle increased workload |

### Availability Formula

$$
\text{Availability}=\frac{\text{Uptime}}{\text{Uptime}+\text{Downtime}}\times100
$$

### Reliability vs Availability

- **Reliability:** How long a system operates without failure.
- **Availability:** How often the system is usable when required.

A system can achieve high availability through rapid recovery even if individual components occasionally fail.

---

## 55. Scalability

**Scalability** is the ability of a system to handle increasing demand by adding resources.

### Vertical Scaling

Adds more resources to one machine.

Examples:

- More RAM
- Faster CPU
- Additional storage

### Horizontal Scaling

Adds more machines or nodes.

Examples:

- Additional web servers
- Database replicas
- More worker nodes

| Vertical scaling | Horizontal scaling |
|---|---|
| Scale up | Scale out |
| Enhances one machine | Adds more machines |
| Simpler in some systems | Better long-term distributed scale |
| Has hardware limits | Requires coordination and distribution |
| May involve downtime | Can support incremental growth |

---

## 56. High Availability and Fault Tolerance

### High Availability

Aims to minimize downtime and keep services accessible.

### Fault Tolerance

Allows a system to continue operating correctly despite component failures.

### Common Techniques

- Redundancy
- Replication
- Clustering
- Load balancing
- Automatic failover
- Health checks
- Data backup
- Geographic distribution
- Disaster-recovery sites

### Failover

**Failover** transfers processing to a healthy standby component when the primary component fails.

### Failback

**Failback** returns processing to the original or preferred component after recovery.

> **Exam trap:** Backup protects data copies, while fault tolerance helps maintain service during a failure. They are not equivalent.

---

## 57. Clustering and Load Balancing

### Cluster

A **cluster** is a group of computers working together to improve availability, scalability, or performance.

### Cluster Types

| Type | Purpose |
|---|---|
| High-availability cluster | Maintains service after node failure |
| Load-balancing cluster | Distributes requests across nodes |
| High-performance cluster | Executes computationally intensive tasks |
| Storage cluster | Provides distributed or redundant storage |

### Load Balancer

A load balancer distributes traffic across multiple servers.

Common algorithms include:

- Round robin
- Weighted round robin
- Least connections
- Least response time
- IP hash

```text
Clients
   |
Load Balancer
   |
Server 1 - Server 2 - Server 3
```

---

## 58. Redundancy and Single Point of Failure

A **single point of failure (SPOF)** is a component whose failure can stop the entire service.

### Possible SPOFs

- One application server
- One network link
- One power source
- One database instance
- One storage controller
- One authentication server

### Redundancy

Redundancy provides additional components that can take over after failure.

```text
Primary Component + Standby Component = Reduced failure impact
```

Redundancy improves resilience only when failover is correctly configured and tested.

---

## 59. Information-System Architecture

### Three-Tier Architecture

```text
Presentation Tier
       |
Application/Business Logic Tier
       |
Data Tier
```

| Tier | Responsibility |
|---|---|
| Presentation | User interface and interaction |
| Application | Business rules and processing |
| Data | Database storage and retrieval |

### Advantages

- Separation of concerns
- Easier maintenance
- Better scalability
- Independent tier deployment
- Improved security control
- Reusable business logic

### N-Tier Architecture

An N-tier architecture separates a system into additional logical or physical layers, such as API, integration, security, caching, and reporting layers.

---

## 60. Enterprise Application Integration

**Enterprise Application Integration (EAI)** connects different organizational applications so they can exchange data and coordinate processes.

### Integration Methods

- Point-to-point connections
- Middleware
- Message queues
- Enterprise service bus
- APIs
- File transfer
- Event streaming

### Point-to-Point Problem

As the number of directly connected systems increases, the number of potential connections grows rapidly.

For $$n$$ systems, maximum pairwise connections are:

$$
\frac{n(n-1)}{2}
$$

For 5 systems:

$$
\frac{5(5-1)}{2}=10
$$

---

## 61. Middleware

**Middleware** is software that connects applications, services, databases, and operating systems.

### Functions

- Message routing
- Protocol conversion
- Data-format transformation
- Authentication
- Transaction management
- API management
- Logging
- Error handling
- Service discovery

### Examples

- Application server
- Message broker
- API gateway
- Database connector
- Enterprise service bus

> **Exam point:** Middleware acts as an intermediary between systems; it is not limited to user-interface software.

---

## 62. Message Queues

A **message queue** enables applications to communicate asynchronously.

```text
Producer -> Queue -> Consumer
```

### Benefits

- Decouples applications
- Buffers traffic spikes
- Supports asynchronous processing
- Enables retries
- Improves resilience
- Allows independent scaling

### Important Concepts

| Concept | Meaning |
|---|---|
| Producer | Sends a message |
| Consumer | Receives and processes a message |
| Queue | Stores messages until processed |
| Acknowledgement | Confirms successful processing |
| Retry | Reattempts failed processing |
| Dead-letter queue | Stores repeatedly failed messages |

> **Exam trap:** Asynchronous communication does not require the sender to wait for immediate completion by the receiver.

---

## 63. API Fundamentals

An **Application Programming Interface (API)** defines how software components request and exchange data or functionality.

### Common API Styles

| Style | Key characteristic |
|---|---|
| REST | Resource-oriented, commonly uses HTTP |
| SOAP | XML-based protocol with formal standards |
| RPC | Invokes procedures on a remote system |
| GraphQL | Client requests specified data fields |

### Common HTTP Methods

| Method | Typical purpose |
|---|---|
| GET | Retrieve a resource |
| POST | Create or submit data |
| PUT | Replace a resource |
| PATCH | Partially update a resource |
| DELETE | Remove a resource |

### HTTP Status-Code Groups

| Range | Meaning |
|---|---|
| 1xx | Informational |
| 2xx | Successful |
| 3xx | Redirection |
| 4xx | Client-side error |
| 5xx | Server-side error |

---

## 64. Synchronous and Asynchronous Processing

### Synchronous Processing

The requester waits for the operation to complete and return a response.

### Asynchronous Processing

The requester can continue other work while processing occurs separately.

| Synchronous | Asynchronous |
|---|---|
| Caller waits | Caller need not wait |
| Simpler immediate response model | Suitable for long-running tasks |
| Tight temporal coupling | Looser temporal coupling |
| Failure may directly affect caller | Queues and retries can improve resilience |

Banking systems often use synchronous processing for immediate status checks and asynchronous processing for notifications, reporting, reconciliation, and bulk jobs.

---

## 65. Transaction Processing Concepts

A **transaction** is a logical unit of work that should be completed consistently.

### ACID Properties

| Property | Meaning |
|---|---|
| Atomicity | All operations occur, or none occur |
| Consistency | Transaction preserves defined rules |
| Isolation | Concurrent transactions do not interfere improperly |
| Durability | Committed changes survive failures |

### Commit and Rollback

- **Commit:** Permanently saves a transaction.
- **Rollback:** Reverses uncommitted changes.

### Banking Example

A fund transfer should:

1. Debit the sender.
2. Credit the receiver.
3. Commit both effects together.

If the credit fails, the debit should not remain as an incomplete committed transfer.

---

## 66. Data Processing Modes

| Mode | Description |
|---|---|
| Batch processing | Groups transactions for later processing |
| Online processing | Processes interactive transactions |
| Real-time processing | Meets defined immediate timing constraints |
| Distributed processing | Shares work across systems |
| Parallel processing | Executes multiple operations simultaneously |
| Stream processing | Continuously processes incoming events |

### Stream Processing Example

A fraud-monitoring system can analyze payment events as they arrive and immediately generate an alert.

---

## 67. Management Information Systems

A **Management Information System (MIS)** converts organizational data into structured reports for management.

### MIS Characteristics

- Uses data from transaction systems.
- Produces periodic and exception reports.
- Supports planning and control.
- Focuses mainly on structured decisions.
- Summarizes operational information.

### Types of Reports

- Scheduled report
- On-demand report
- Exception report
- Summary report
- Detailed report
- Key-performance-indicator dashboard

---

## 68. Decision-Support Systems

A **Decision Support System (DSS)** supports semi-structured or unstructured decisions using data, analytical models, and interactive tools.

### DSS Components

- Data-management component
- Model-management component
- User interface
- Knowledge component, where applicable

### MIS vs DSS

| MIS | DSS |
|---|---|
| Routine structured reporting | Analytical decision support |
| Periodic reports | Interactive and ad hoc analysis |
| Mainly historical summaries | May include models and forecasts |
| Supports structured decisions | Supports semi-structured decisions |

---

## 69. Expert Systems

An **expert system** imitates the decision-making approach of a human expert within a limited domain.

### Components

| Component | Function |
|---|---|
| Knowledge base | Stores facts and rules |
| Inference engine | Applies rules to facts |
| User interface | Accepts input and presents advice |
| Explanation facility | Explains how a conclusion was reached |
| Knowledge acquisition | Adds or updates expert knowledge |

### Reasoning Approaches

- **Forward chaining:** Starts with known facts and applies rules toward conclusions.
- **Backward chaining:** Starts with a goal and checks whether supporting conditions are true.

---

## 70. Office-Automation Fundamentals

Office-automation software improves document creation, calculation, communication, scheduling, and collaboration.

### Common Categories

| Category | Purpose |
|---|---|
| Word processor | Create and format documents |
| Spreadsheet | Calculate and analyze tabular data |
| Presentation software | Create slide presentations |
| Database software | Store and query structured data |
| Email client | Send and organize email |
| Calendar | Schedule events and meetings |

### Common Keyboard Shortcuts

| Shortcut | Function |
|---|---|
| `Ctrl+C` | Copy |
| `Ctrl+V` | Paste |
| `Ctrl+X` | Cut |
| `Ctrl+Z` | Undo |
| `Ctrl+Y` | Redo |
| `Ctrl+A` | Select all |
| `Ctrl+S` | Save |
| `Ctrl+P` | Print |
| `Ctrl+F` | Find |
| `Alt+Tab` | Switch applications |

---

## 71. Spreadsheet Fundamentals

A spreadsheet organizes data into rows and columns.

### Important Terms

| Term | Meaning |
|---|---|
| Workbook | Spreadsheet file |
| Worksheet | Individual sheet |
| Cell | Intersection of row and column |
| Range | Group of cells |
| Formula | Expression beginning with `=` |
| Function | Predefined calculation |
| Cell reference | Address such as `A1` |

### Cell References

| Reference | Type |
|---|---|
| `A1` | Relative |
| `$A$1` | Absolute |
| `$A1` | Mixed, fixed column |
| `A$1` | Mixed, fixed row |

### Common Functions

```text
=SUM(A1:A10)
=AVERAGE(B1:B10)
=MAX(C1:C10)
=MIN(C1:C10)
=COUNT(D1:D10)
=IF(E1>=50,"Pass","Fail")
```

> **Exam point:** A spreadsheet formula generally begins with `=`.

---

## 72. Database File and Data Formats

### CSV

**Comma-Separated Values** stores tabular data as plain text.

Advantages:

- Simple
- Portable
- Human-readable
- Supported by many applications

Limitations:

- Weak support for nested structures
- No native data types or relationships
- Delimiter and encoding issues may occur

### JSON

**JavaScript Object Notation** represents structured data using objects, arrays, keys, and values.

```json
{
  "account_id": 101,
  "active": true,
  "roles": ["maker", "viewer"]
}
```

### XML

**Extensible Markup Language** represents hierarchical data using tags.

```xml
<account>
  <id>101</id>
  <active>true</active>
</account>
```

### CSV vs JSON vs XML

| Format | Best suited for |
|---|---|
| CSV | Simple tabular data |
| JSON | Lightweight structured API data |
| XML | Structured documents and schema-heavy integration |

---

## 73. Compression

**Compression** reduces the number of bits required to represent data.

### Lossless Compression

Original data can be reconstructed exactly.

Examples:

- ZIP
- PNG
- FLAC

### Lossy Compression

Some data is discarded to achieve greater reduction.

Examples:

- JPEG
- MP3
- Many video codecs

| Lossless | Lossy |
|---|---|
| Exact reconstruction | Approximate reconstruction |
| Suitable for text and programs | Suitable for media |
| Lower compression in many cases | Often higher compression |
| Example: ZIP | Example: JPEG |

---

## 74. Backup Fundamentals

A **backup** is a separate copy of data used for recovery.

### Backup Types

| Type | Data copied |
|---|---|
| Full | All selected data |
| Incremental | Changes since the most recent backup of any type |
| Differential | Changes since the last full backup |
| Mirror | Current replica, often without historical versions |
| Snapshot | Point-in-time state of data or a system |

### Restore Characteristics

| Backup strategy | Backup speed | Restore process |
|---|---|---|
| Full | Slowest | Simplest |
| Incremental | Fastest | Requires full backup and incremental chain |
| Differential | Moderate | Requires full backup and latest differential |

> **Exam trap:** RAID, replication, and snapshots do not automatically replace an independent backup.

---

## 75. Disaster Recovery and Business Continuity

### Disaster Recovery

Focuses on restoring IT systems, applications, and data after disruption.

### Business Continuity

Focuses on maintaining or restoring critical business operations.

| Disaster recovery | Business continuity |
|---|---|
| IT restoration focus | Broader organizational continuity |
| Systems and data | People, facilities, processes, suppliers, and IT |
| Part of continuity planning | Encompasses disaster recovery |

### RTO and RPO

- **RTO:** Targeted maximum time to restore a service.
- **RPO:** Maximum acceptable data-loss period.

If backups occur every four hours, the potential RPO may be up to four hours unless other replication controls are used.

---

## 76. Cybersecurity Fundamentals

### CIA Triad

| Objective | Meaning |
|---|---|
| Confidentiality | Prevent unauthorized disclosure |
| Integrity | Prevent unauthorized modification |
| Availability | Ensure authorized access when needed |

### AAA

| Concept | Meaning |
|---|---|
| Authentication | Verify identity |
| Authorization | Determine permitted actions |
| Accounting | Record and trace activity |

### Security Controls

- Preventive controls stop or reduce incidents.
- Detective controls identify incidents.
- Corrective controls repair damage.
- Deterrent controls discourage violations.
- Compensating controls provide alternative protection.
- Recovery controls restore systems and data.

---

## 77. Malware

| Malware | Description |
|---|---|
| Virus | Attaches to a host file and spreads when executed |
| Worm | Self-replicates across networks |
| Trojan | Disguises itself as legitimate software |
| Ransomware | Encrypts or blocks data and demands payment |
| Spyware | Secretly collects information |
| Adware | Displays unwanted advertising |
| Rootkit | Hides malicious activity and maintains privileged access |
| Keylogger | Records keystrokes |
| Bot | Infected device controlled remotely |
| Logic bomb | Activates when a specified condition occurs |

> **Recall:** A **virus needs a host**, while a **worm can self-propagate**.

---

## 78. Antivirus and Firewall

### Antivirus

Detects, blocks, quarantines, or removes malicious software.

Detection methods include:

- Signature-based detection
- Heuristic analysis
- Behavioral monitoring
- Reputation analysis

### Firewall

Filters network traffic according to security rules.

Types include:

- Packet-filtering firewall
- Stateful firewall
- Proxy or application firewall
- Next-generation firewall
- Host-based firewall
- Network firewall

> **Exam trap:** Antivirus focuses mainly on malware detection, while a firewall controls network traffic. Neither makes a system completely secure alone.

---

## 79. Cryptography Fundamentals

### Encryption

Transforms plaintext into ciphertext using an algorithm and key.

### Decryption

Transforms ciphertext back into plaintext using the appropriate key.

### Symmetric Encryption

Uses the same secret key for encryption and decryption.

Examples:

- AES
- DES
- 3DES

### Asymmetric Encryption

Uses a public-private key pair.

Examples:

- RSA
- ECC

| Symmetric | Asymmetric |
|---|---|
| Same secret key | Public-private key pair |
| Faster | Slower |
| Suitable for bulk data | Suitable for key exchange and signatures |
| Key distribution is challenging | Requires public-key trust mechanisms |

---

## 80. Hashing and Digital Signatures

### Hashing

A hash function produces a fixed-length digest from input data.

Properties include:

- Deterministic output
- One-way operation
- Fixed-size digest
- Avalanche effect
- Collision resistance

### Digital Signature

A digital signature is created using the sender's **private key** and verified using the corresponding **public key**.

It provides:

- Authentication
- Integrity
- Non-repudiation

It does not automatically provide confidentiality.

---

## 81. Access Control

### Access-Control Models

| Model | Main idea |
|---|---|
| DAC | Resource owner controls access |
| MAC | Central policy and security labels control access |
| RBAC | Access is assigned according to roles |
| ABAC | Attributes and policies determine access |

### Principle of Least Privilege

Users and programs should receive only the minimum permissions required to perform authorized tasks.

### Need to Know

Access should be limited to information necessary for a user's assigned duties.

### Segregation of Duties

Sensitive responsibilities should be divided among multiple individuals to reduce fraud and error.

---

## 82. Authentication Factors

| Category | Example |
|---|---|
| Something you know | Password or PIN |
| Something you have | Card, phone, or token |
| Something you are | Fingerprint or iris |
| Somewhere you are | Location |
| Something you do | Typing or behavioral pattern |

### MFA vs Two-Step Verification

- **MFA** uses two or more independent factor categories.
- Two-step verification may use two steps from the same category and is not necessarily true MFA.

---

## 83. Password Security

Strong password controls include:

- Adequate length
- Unique passwords
- Password-manager use
- Multi-factor authentication
- Protection against repeated login attempts
- Secure password hashing with salt
- No plaintext password storage

### Salt

A **salt** is random data added before password hashing. It helps prevent identical passwords from producing identical stored hashes and reduces the effectiveness of precomputed attacks.

---

## 84. Software Maintenance

### Maintenance Types

| Type | Purpose |
|---|---|
| Corrective | Fix defects |
| Adaptive | Adjust to a changed environment |
| Perfective | Improve performance or usability |
| Preventive | Reduce future maintenance risk |

### Patch

A **patch** modifies software to fix vulnerabilities, defects, or functional issues.

### Update vs Upgrade

- **Update:** Usually a smaller improvement or fix.
- **Upgrade:** Usually a significant move to a newer version or capability level.

---

## 85. Change and Configuration Management

### Change Management

Controls modifications to systems to reduce operational risk.

Typical steps include:

1. Raise change request.
2. Assess impact and risk.
3. Approve the change.
4. Test in a non-production environment.
5. Schedule implementation.
6. Implement and validate.
7. Roll back if necessary.
8. Document and review.

### Configuration Management

Identifies and controls system components and their approved settings.

### Baseline

A **baseline** is an approved reference configuration against which changes are measured.

---

## 86. Incident, Problem, and Service Request

| Term | Meaning |
|---|---|
| Incident | Unplanned interruption or reduction in service quality |
| Problem | Underlying cause of one or more incidents |
| Known error | Problem with a documented cause or workaround |
| Service request | Standard user request, such as access or information |
| Change | Addition, modification, or removal that may affect services |

### Example

```text
Incident -> Users cannot log in
Problem  -> Authentication database connection is exhausted
Change   -> Increase pool size and deploy corrected configuration
```

---

## 87. Logging and Monitoring

### Log

A log records system, application, security, or user events.

### Common Logs

- Authentication log
- Application log
- Database audit log
- Network-device log
- Operating-system log
- Transaction log
- Firewall log

### Monitoring

Monitoring observes the health, performance, and security of systems.

Common measures include:

- CPU utilization
- Memory usage
- Disk usage
- Response time
- Error rate
- Transaction volume
- Failed login attempts
- Service availability

### Audit Trail

An **audit trail** records who performed an action, what was done, when it occurred, and often the source and result.

---

## 88. Data-Centre Fundamentals

A **data centre** houses computing, networking, storage, power, cooling, and security infrastructure.

### Major Components

- Servers
- Storage systems
- Network equipment
- Racks
- Uninterruptible power supplies
- Generators
- Cooling systems
- Fire-detection and suppression systems
- Physical access control
- Environmental monitoring

### UPS

A **UPS** provides temporary backup power and protects equipment from power disturbances.

### Generator

A generator provides longer-duration backup power after startup.

> **Exam trap:** A UPS normally supplies immediate short-term power; a generator supports longer outages.

---

## 89. Green Computing

**Green computing** aims to reduce the environmental impact of IT.

### Practices

- Energy-efficient hardware
- Server virtualization
- Power-management settings
- Responsible electronic-waste disposal
- Efficient cooling
- Device life-cycle extension
- Workload consolidation
- Renewable-energy use

### E-Waste

Electronic waste includes discarded electrical and electronic devices. It may contain reusable materials as well as hazardous substances.

---

## 90. Emerging Computing Concepts

### Edge Computing

Processes data close to the source or user to reduce latency and bandwidth usage.

### Fog Computing

Extends cloud capabilities across intermediate network nodes between edge devices and centralized cloud systems.

### Internet of Things

The **Internet of Things (IoT)** connects physical devices equipped with sensors, software, and communication capabilities.

### Blockchain

A blockchain is a distributed, append-oriented ledger whose records are linked using cryptographic techniques and maintained according to a consensus mechanism.

> **Exam trap:** Blockchain and cryptocurrency are not identical. Cryptocurrency is one possible application of blockchain-like distributed-ledger technology.

---

## 91. High-Yield Comparisons

### RAM vs ROM

| RAM | ROM |
|---|---|
| Volatile | Non-volatile |
| Read-write working memory | Stores firmware or persistent instructions |
| Used during program execution | Used during initialization and embedded control |
| Typically faster to modify | Written less frequently |

### Primary vs Secondary Memory

| Primary memory | Secondary memory |
|---|---|
| Directly accessible by CPU | Accessed through I/O mechanisms |
| Faster | Slower |
| Lower capacity | Higher capacity |
| RAM is generally volatile | Generally non-volatile |

### Compiler vs Interpreter

| Compiler | Interpreter |
|---|---|
| Translates the whole program | Translates and executes incrementally |
| Usually generates object or executable output | Usually executes directly |
| Errors often reported after compilation | Errors detected during execution progression |
| Compiled execution is generally faster | Interpretation generally adds overhead |

### Virus vs Worm

| Virus | Worm |
|---|---|
| Requires a host file or program | Standalone self-replicating malware |
| Often spreads through user action | Commonly spreads automatically over networks |
| Activates with infected host | Exploits communication and system weaknesses |

### Internet vs Intranet

| Internet | Intranet |
|---|---|
| Public global network | Private organizational network |
| Open to broad public access | Restricted to authorized users |
| No single organizational owner | Controlled by an organization |

---

## 92. Direct-Fact Rapid Recall

| Question | Answer |
|---|---|
| What is the brain of a computer? | CPU |
| Which CPU unit performs arithmetic and logic? | ALU |
| Which register stores the next instruction address? | Program Counter |
| Which register stores the current instruction? | Instruction Register |
| Which memory is fastest? | CPU registers |
| Which RAM is commonly used for cache? | SRAM |
| Which RAM is commonly used as main memory? | DRAM |
| Which memory requires periodic refresh? | DRAM |
| Which storage uses magnetic rotating disks? | HDD |
| Which storage has no moving mechanical parts? | SSD |
| What does POST do? | Checks essential hardware during startup |
| What initializes hardware before OS loading? | BIOS or UEFI |
| Which software communicates with a hardware device? | Device driver |
| Which translator converts assembly language? | Assembler |
| Which gate outputs 1 when inputs differ? | XOR |
| Which gates are universal? | NAND and NOR |
| Which technology reads cheque characters? | MICR |
| Which technology reads filled bubbles? | OMR |
| Which technology converts printed text into editable text? | OCR |
| Which protocol sends email? | SMTP |
| Which protocols retrieve email? | POP3 and IMAP |
| Which device forwards frames using MAC addresses? | Switch |
| Which device forwards packets using IP addresses? | Router |
| Which system processes routine transactions? | TPS |
| Which system supports semi-structured decisions? | DSS |
| Which system integrates enterprise functions? | ERP |
| Which memory is volatile? | RAM |
| What does GIGO mean? | Garbage In, Garbage Out |
| Which printer is an impact printer? | Dot-matrix printer |
| Which access method is associated with magnetic tape? | Sequential access |

---

## 93. Common Exam Traps

1. **RAM is volatile**, but ROM and secondary storage are non-volatile.
2. **SRAM is faster and costlier than DRAM**.
3. **Cache commonly uses SRAM**, while main memory commonly uses DRAM.
4. **Program Counter stores the next instruction address**, not the current instruction itself.
5. **Instruction Register stores the current instruction**.
6. **OCR reads characters; OMR reads marks; MICR reads magnetic-ink characters**.
7. **A switch uses MAC addresses; a router uses IP addresses**.
8. **A modem performs modulation and demodulation**.
9. **A browser is not a search engine**.
10. **The Web is a service on the Internet**, not the entire Internet.
11. **SMTP sends email; POP3 and IMAP retrieve it**.
12. **A compiler and interpreter differ in translation approach**.
13. **Freeware is not necessarily open source**.
14. **A worm does not require a host file**, unlike a virus.
15. **Backup is not the same as RAID or replication**.
16. **A snapshot is not automatically an independent backup**.
17. **Real-time means meeting a defined deadline**, not merely processing quickly.
18. **Throughput measures completed work per unit time; latency measures delay**.
19. **Vertical scaling adds resources to one machine; horizontal scaling adds machines**.
20. **High availability minimizes downtime; fault tolerance continues operation despite failure**.
21. **Authentication verifies identity; authorization decides permissions**.
22. **Encryption is reversible with a key; hashing is designed as a one-way operation**.
23. **Digital signatures provide integrity, authentication, and non-repudiation**, not confidentiality by themselves.
24. **A UPS provides immediate short-term power; a generator supports longer outages**.
25. **Incident management restores service; problem management identifies the underlying cause**.
26. **RTO concerns restoration time; RPO concerns acceptable data loss**.
27. **A process has a separate address space; threads share process resources**.
28. **Middleware connects systems; a device driver connects the OS with hardware**.
29. **Asynchronous processing does not require the caller to wait**.
30. **ERP integrates enterprise functions; CRM focuses on customer relationships**.

---

## 94. Closed-Book Active Recall

Answer these questions without referring to the notes:

1. Explain the input-process-output cycle.
2. Differentiate data, information, knowledge, and metadata.
3. Differentiate a mainframe from a supercomputer.
4. List the five computer generations and their principal technologies.
5. Explain the fetch-decode-execute cycle.
6. Differentiate the Program Counter and Instruction Register.
7. State the functions of the data, address, and control buses.
8. Compare RISC and CISC.
9. Explain the memory hierarchy.
10. Differentiate RAM and ROM.
11. Differentiate SRAM and DRAM.
12. Define temporal and spatial locality.
13. Differentiate HDD and SSD.
14. Differentiate sequential, direct, random, and associative access.
15. Differentiate OCR, OMR, and MICR.
16. Differentiate impact and non-impact printers.
17. Explain POST, BIOS or UEFI, and the bootloader.
18. Differentiate system software, application software, firmware, and utilities.
19. Differentiate a compiler, interpreter, and assembler.
20. Explain binary, octal, decimal, and hexadecimal systems.
21. Why are NAND and NOR called universal gates?
22. Differentiate the Internet, intranet, extranet, and World Wide Web.
23. Differentiate SMTP, POP3, and IMAP.
24. Differentiate a browser and a search engine.
25. Explain TPS, MIS, DSS, ERP, and CRM.
26. Differentiate batch, online, real-time, stream, parallel, and distributed processing.
27. Differentiate client-server and peer-to-peer systems.
28. Differentiate a process and a thread.
29. Differentiate vertical and horizontal scaling.
30. Differentiate reliability, availability, latency, and throughput.
31. Explain clustering, load balancing, failover, and redundancy.
32. Explain the three-tier architecture.
33. What is middleware, and why is it used?
34. Explain message queues and dead-letter queues.
35. Differentiate synchronous and asynchronous processing.
36. State the ACID properties.
37. Differentiate MIS and DSS.
38. Differentiate full, incremental, and differential backups.
39. Differentiate disaster recovery and business continuity.
40. Explain the CIA triad and AAA.
41. Differentiate a virus, worm, Trojan, and ransomware.
42. Differentiate antivirus and firewall.
43. Differentiate symmetric encryption, asymmetric encryption, hashing, and digital signatures.
44. Explain least privilege and segregation of duties.
45. Differentiate an incident, problem, service request, and change.
46. Explain RTO and RPO.
47. Differentiate a UPS and a generator.
48. What is an audit trail?
49. Differentiate edge, fog, and cloud computing.
50. Why are blockchain and cryptocurrency not synonymous?

---

## 95. Exam-Focused Practice MCQs

### Q1

Which CPU component performs arithmetic and logical operations?

A. Control Unit  
B. ALU  
C. Program Counter  
D. Address Bus

**Answer:** B. ALU

**Explanation:** The Arithmetic Logic Unit performs arithmetic calculations and logical comparisons.

### Q2

Which register stores the address of the next instruction?

A. Instruction Register  
B. Memory Data Register  
C. Program Counter  
D. Accumulator

**Answer:** C. Program Counter

### Q3

Which memory is commonly used to implement CPU cache?

A. DRAM  
B. SRAM  
C. Magnetic tape  
D. Flash ROM

**Answer:** B. SRAM

### Q4

Which memory requires periodic refreshing?

A. SRAM  
B. DRAM  
C. ROM  
D. Cache register

**Answer:** B. DRAM

### Q5

Which sequence correctly represents the memory hierarchy from fastest to slowest?

A. RAM, registers, cache, SSD  
B. Registers, cache, RAM, SSD  
C. Cache, registers, SSD, RAM  
D. SSD, RAM, cache, registers

**Answer:** B. Registers, cache, RAM, SSD

### Q6

Which device is primarily associated with sequential access?

A. RAM  
B. CPU register  
C. Magnetic tape  
D. Cache

**Answer:** C. Magnetic tape

### Q7

Which technology detects filled bubbles on an examination sheet?

A. OCR  
B. OMR  
C. MICR  
D. RFID

**Answer:** B. OMR

### Q8

Which technology is mainly used to read characters printed on bank cheques?

A. OCR  
B. OMR  
C. MICR  
D. NFC

**Answer:** C. MICR

### Q9

Which printer is an impact printer?

A. Laser  
B. Inkjet  
C. Thermal  
D. Dot-matrix

**Answer:** D. Dot-matrix

### Q10

What is the primary function of POST?

A. Compressing user files  
B. Testing essential hardware during startup  
C. Assigning IP addresses  
D. Loading application software

**Answer:** B. Testing essential hardware during startup

### Q11

Which software allows an operating system to communicate with hardware?

A. Compiler  
B. Device driver  
C. Spreadsheet  
D. Search engine

**Answer:** B. Device driver

### Q12

Which translator converts assembly-language instructions into machine code?

A. Interpreter  
B. Compiler  
C. Assembler  
D. Loader

**Answer:** C. Assembler

### Q13

Which Boolean gate produces 1 when its two inputs are different?

A. AND  
B. OR  
C. XOR  
D. XNOR

**Answer:** C. XOR

### Q14

Which pair consists entirely of universal gates?

A. AND and OR  
B. XOR and XNOR  
C. NAND and NOR  
D. AND and NOT

**Answer:** C. NAND and NOR

### Q15

Which device forwards network frames using MAC addresses?

A. Router  
B. Switch  
C. Modem  
D. Repeater

**Answer:** B. Switch

### Q16

Which device forwards packets between networks using IP addresses?

A. Hub  
B. Switch  
C. Router  
D. Bridge

**Answer:** C. Router

### Q17

Which protocol is primarily used to send email?

A. IMAP  
B. POP3  
C. SMTP  
D. SNMP

**Answer:** C. SMTP

### Q18

Which protocol is designed to synchronize email across multiple devices?

A. IMAP  
B. FTP  
C. DHCP  
D. Telnet

**Answer:** A. IMAP

### Q19

Which statement correctly distinguishes the Web from the Internet?

A. They are exactly the same.  
B. The Internet is a service running on the Web.  
C. The Web is one of the services available through the Internet.  
D. The Web contains only email servers.

**Answer:** C. The Web is one of the services available through the Internet.

### Q20

Which information system is mainly responsible for routine business transactions?

A. DSS  
B. TPS  
C. ESS  
D. KMS

**Answer:** B. TPS

### Q21

Which system primarily supports semi-structured decision-making?

A. TPS  
B. Device driver  
C. DSS  
D. BIOS

**Answer:** C. DSS

### Q22

Which system integrates finance, human resources, procurement, and inventory?

A. ERP  
B. OCR  
C. CRM only  
D. SMTP

**Answer:** A. ERP

### Q23

Which processing method accumulates jobs and processes them together?

A. Batch processing  
B. Real-time processing  
C. Stream processing  
D. Interactive processing

**Answer:** A. Batch processing

### Q24

Which statement about real-time systems is correct?

A. They must always use a supercomputer.  
B. They must satisfy defined timing constraints.  
C. They cannot use networks.  
D. They process only financial transactions.

**Answer:** B. They must satisfy defined timing constraints.

### Q25

Which concept means adding more servers to handle an increased workload?

A. Vertical scaling  
B. Horizontal scaling  
C. Fragmentation  
D. Compilation

**Answer:** B. Horizontal scaling

### Q26

What does a load balancer primarily do?

A. Encrypt backup files  
B. Distribute requests among servers  
C. Translate source code  
D. Store firmware settings

**Answer:** B. Distribute requests among servers

### Q27

A component whose failure can stop the entire service is called a:

A. Dead-letter queue  
B. Single point of failure  
C. Cache hit  
D. Virtual machine

**Answer:** B. Single point of failure

### Q28

Which tier contains business rules in a typical three-tier architecture?

A. Presentation tier  
B. Application tier  
C. Data tier  
D. Physical tier only

**Answer:** B. Application tier

### Q29

Which component allows applications to communicate asynchronously?

A. Message queue  
B. Program Counter  
C. ALU  
D. OCR reader

**Answer:** A. Message queue

### Q30

Where are repeatedly unsuccessful messages commonly moved?

A. CPU cache  
B. Dead-letter queue  
C. Firmware register  
D. Clipboard

**Answer:** B. Dead-letter queue

### Q31

Which ACID property requires that all operations of a transaction occur or none occur?

A. Consistency  
B. Isolation  
C. Atomicity  
D. Durability

**Answer:** C. Atomicity

### Q32

Which ACID property ensures committed changes survive a system failure?

A. Atomicity  
B. Durability  
C. Isolation  
D. Consistency

**Answer:** B. Durability

### Q33

Which backup copies changes made since the most recent backup of any type?

A. Full  
B. Incremental  
C. Differential  
D. Mirror only

**Answer:** B. Incremental

### Q34

Which backup copies changes made since the last full backup?

A. Incremental  
B. Differential  
C. Transactional  
D. Virtual

**Answer:** B. Differential

### Q35

Which metric specifies the targeted maximum time to restore a service?

A. RPO  
B. RTO  
C. MTBF  
D. Bandwidth

**Answer:** B. RTO

### Q36

Which metric specifies the maximum acceptable data-loss period?

A. RPO  
B. RTO  
C. Throughput  
D. Utilization

**Answer:** A. RPO

### Q37

Which malware can independently replicate over networks?

A. Virus  
B. Worm  
C. Adware  
D. Logic bomb

**Answer:** B. Worm

### Q38

Which security tool primarily filters network traffic?

A. Compiler  
B. Firewall  
C. Spreadsheet  
D. OCR

**Answer:** B. Firewall

### Q39

Which method uses the same secret key for encryption and decryption?

A. Asymmetric encryption  
B. Symmetric encryption  
C. Hashing  
D. Digital signature

**Answer:** B. Symmetric encryption

### Q40

A digital signature is created using the sender's:

A. Public key  
B. Private key  
C. Password hash only  
D. IP address

**Answer:** B. Private key

---

## 96. Additional Practice MCQs

### Q41

Which access-control model assigns permissions according to organizational roles?

A. DAC  
B. MAC  
C. RBAC  
D. FIFO

**Answer:** C. RBAC

### Q42

Giving a user only the permissions required for assigned duties follows:

A. Maximum privilege  
B. Least privilege  
C. Open access  
D. Fail-open policy

**Answer:** B. Least privilege

### Q43

Which random value is added before password hashing to resist precomputed attacks?

A. Salt  
B. Token ring  
C. Semaphore  
D. Cache line

**Answer:** A. Salt

### Q44

Which maintenance type modifies software to function in a changed environment?

A. Corrective  
B. Adaptive  
C. Perfective  
D. Preventive

**Answer:** B. Adaptive

### Q45

An unplanned reduction in service quality is called an:

A. Incident  
B. Problem  
C. Baseline  
D. Service request

**Answer:** A. Incident

### Q46

The underlying cause of one or more incidents is called a:

A. Patch  
B. Problem  
C. Snapshot  
D. Transaction

**Answer:** B. Problem

### Q47

Which record supports tracing who performed an action and when?

A. Audit trail  
B. Cache map  
C. Search index  
D. Device register

**Answer:** A. Audit trail

### Q48

Which device provides immediate short-term backup power?

A. Router  
B. UPS  
C. Generator only  
D. Load balancer

**Answer:** B. UPS

### Q49

Which computing model processes data close to its source?

A. Batch computing  
B. Edge computing  
C. Mainframe computing only  
D. Cold storage

**Answer:** B. Edge computing

### Q50

Which statement is correct?

A. Blockchain and cryptocurrency are identical.  
B. Every blockchain requires public cryptocurrency.  
C. Cryptocurrency is one possible blockchain application.  
D. Blockchain cannot store non-financial records.

**Answer:** C. Cryptocurrency is one possible blockchain application.

### Q51

Which file format is best suited to simple tabular exchange?

A. CSV  
B. PNG  
C. MP3  
D. EXE

**Answer:** A. CSV

### Q52

Which format commonly represents lightweight nested API data?

A. JSON  
B. MICR  
C. JPEG  
D. BIOS

**Answer:** A. JSON

### Q53

Which compression method allows exact reconstruction of the original data?

A. Lossy compression  
B. Lossless compression  
C. Analog modulation  
D. Tokenization

**Answer:** B. Lossless compression

### Q54

Which is a lossless image format?

A. JPEG  
B. PNG  
C. MP3  
D. MPEG

**Answer:** B. PNG

### Q55

Which cell reference remains fixed when copied in both directions?

A. `A1`  
B. `$A$1`  
C. `$A1`  
D. `A$1`

**Answer:** B. `$A$1`

### Q56

Which spreadsheet function counts numeric cells?

A. `SUM`  
B. `COUNT`  
C. `MAX`  
D. `IF`

**Answer:** B. `COUNT`

### Q57

Which architecture gives every node the potential to act as both client and server?

A. Client-server  
B. Peer-to-peer  
C. Three-tier only  
D. Batch processing

**Answer:** B. Peer-to-peer

### Q58

Which property describes the number of tasks completed per unit time?

A. Latency  
B. Throughput  
C. RPO  
D. Locality

**Answer:** B. Throughput

### Q59

Which property measures delay?

A. Throughput  
B. Latency  
C. Durability  
D. Capacity

**Answer:** B. Latency

### Q60

Which type of transparency hides the physical location of a distributed resource?

A. Location transparency  
B. Failure transparency  
C. Concurrency transparency  
D. Format transparency

**Answer:** A. Location transparency

---

## 97. Scenario-Based Questions

### Scenario 1: Slow Application Despite Fast CPU

A system has a high clock-speed CPU, but application performance remains poor.

**Possible reasons:**

- Insufficient RAM
- Frequent disk access
- Poor cache behavior
- Slow database queries
- Network latency
- Software bottlenecks
- Lock contention

**Key rule:** CPU clock speed alone does not determine total system performance.

### Scenario 2: Repeated Server Failure

One application server hosts the entire service. Its failure makes the service unavailable.

**Classification:** **Single point of failure**.

**Repair:** Add redundant servers, health checks, load balancing, and tested failover.

### Scenario 3: Traffic Spike

A payment portal receives a sudden increase in requests, and the application becomes overloaded.

**Suitable controls:**

- Horizontal scaling
- Load balancing
- Message queues
- Caching
- Rate limiting
- Capacity monitoring

### Scenario 4: Lost Queue Messages

A consumer crashes after receiving a message but before completing processing.

**Required controls:**

- Acknowledgement after successful processing
- Message retry
- Durable queue
- Idempotent consumer
- Dead-letter queue for repeated failure

### Scenario 5: Duplicate Transaction

A client resends a request after a timeout and creates a second transaction.

**Required control:** **Idempotency key** and server-side duplicate detection.

### Scenario 6: Four-Hour Backup Interval

A database is backed up every four hours without continuous replication.

**Potential RPO:** Up to approximately four hours.

The actual RPO depends on the complete recovery design.

### Scenario 7: Service Restored in 30 Minutes

The recovery objective requires service restoration within 30 minutes.

**Metric:** **RTO**.

### Scenario 8: User Has Excessive Permissions

A clerk can modify user privileges, approve transactions, and alter audit records.

**Violated principles:**

- Least privilege
- Segregation of duties
- Need to know

### Scenario 9: Email Available on Multiple Devices

A user wants server-side email folders and synchronized message status across devices.

**Suitable protocol:** **IMAP**.

### Scenario 10: Examination Answer Sheet

A system must detect filled answer bubbles.

**Technology:** **OMR**, not OCR.

---

## 98. Error-Log Classification

| Error type | Example |
|---|---|
| Hardware confusion | Mixed CPU, ALU, register, and cache roles |
| Memory confusion | Mixed SRAM, DRAM, ROM, and flash |
| Storage confusion | Mixed HDD, SSD, tape, and optical storage |
| Input-device confusion | Mixed OCR, OMR, and MICR |
| Software confusion | Mixed driver, firmware, utility, and application |
| Translator confusion | Mixed compiler, interpreter, and assembler |
| Protocol confusion | Mixed SMTP, POP3, IMAP, and HTTP |
| Device-layer confusion | Mixed hub, switch, router, and gateway |
| Processing-mode confusion | Mixed batch, online, and real-time processing |
| Architecture confusion | Mixed client-server, peer-to-peer, and distributed systems |
| Performance confusion | Mixed latency, throughput, reliability, and availability |
| Backup confusion | Mixed full, incremental, differential, snapshot, and replication |
| Security confusion | Mixed encryption, hashing, signature, and authentication |
| ITSM confusion | Mixed incident, problem, service request, and change |
| Question-reading error | Missed words such as *not*, *except*, or *incorrect* |
| High-confidence misconception | Wrong answer selected with high confidence |
| Guessed-correct | Correct response without conceptual certainty |
| Time-pressure error | Concept known, but incorrect due to rushing |

### Required Error-Log Format

```markdown
| Question ID | Subtopic | Selected | Correct | Confidence | Error Type | Correct Rule | Retest Date |
|---|---|---|---|---|---|---|---|
| IT13_Q03 | Memory | DRAM | SRAM | High | Memory confusion | CPU cache commonly uses SRAM | Day 9 |
| IT13_Q18 | Email | POP3 | IMAP | Medium | Protocol confusion | IMAP synchronizes mail across devices | Day 10 |
```

### Repair Rule

A concept is repaired only after:

1. The correct rule is written in one sentence.
2. One fresh question is answered correctly without guessing.
3. The concept is recalled again after at least 24 hours.
4. Any high-confidence wrong answer is included in the Week 2 priority list.

---

## 99. Timed Mastery Drill

| Block | Questions | Time | Accuracy target |
|---|---:|---:|---:|
| Hardware and memory | 10 | 7 minutes | 90% |
| Software, OS, and processing | 10 | 7 minutes | 85% |
| IT systems, security, and operations | 10 | 8 minutes | 85% |
| Total | 30 | 22 minutes | At least 85% |

### Scoring

With 0.25 negative marking:

$$
\text{Score}=\text{Correct}-0.25(\text{Wrong})
$$

Accuracy among attempted questions:

$$
\text{Accuracy}=
\frac{\text{Correct}}
{\text{Correct}+\text{Wrong}}
\times100
$$

### Decision Rule

| Accuracy | Required action |
|---:|---|
| 90% or more | Move to spaced revision |
| 85%-89.99% | Pass after reviewing all errors |
| 75%-84.99% | Repair weak sections and take a 15-question retest |
| Below 75% | Repeat active recall and attempt a fresh sectional |

**Blind guessing is not allowed.** Review both wrong and guessed-correct responses.

---

## 100. Rapid-Recall Sheet

```text
CPU          -> Executes instructions
ALU          -> Arithmetic and logic
Control Unit -> Coordinates operations
PC           -> Address of next instruction
IR           -> Current instruction
Register     -> Fastest CPU storage
SRAM         -> Cache
DRAM         -> Main memory, requires refresh
ROM          -> Non-volatile firmware storage
HDD          -> Magnetic rotating storage
SSD          -> Flash storage without moving parts
OCR          -> Reads characters
OMR          -> Reads filled marks
MICR         -> Reads magnetic-ink cheque characters
POST         -> Startup hardware test
BIOS/UEFI    -> Initializes hardware and starts booting
Driver       -> OS-to-hardware communication
Compiler     -> Translates whole program
Interpreter  -> Translates and executes progressively
Assembler    -> Assembly to machine code
NAND/NOR     -> Universal gates
Switch       -> MAC-address forwarding
Router       -> IP-address forwarding
SMTP         -> Sends email
POP3/IMAP    -> Retrieves email
TPS          -> Routine transactions
MIS          -> Management reports
DSS          -> Decision support
ERP          -> Integrated enterprise functions
CRM          -> Customer relationships
RTO          -> Restoration-time objective
RPO          -> Data-loss objective
UPS          -> Immediate short-term backup power
Firewall     -> Network-traffic filtering
Antivirus    -> Malware detection
Hashing      -> One-way digest
Signature    -> Integrity, authentication, non-repudiation
```

---

## 101. Final Self-Test Checklist

- [ ] I can explain the computer generations.
- [ ] I can trace the fetch-decode-execute cycle.
- [ ] I can distinguish PC, IR, MAR, MDR, and accumulator.
- [ ] I can explain the data, address, and control buses.
- [ ] I can compare RISC and CISC.
- [ ] I can reproduce the memory hierarchy.
- [ ] I can distinguish RAM, ROM, SRAM, DRAM, cache, and flash.
- [ ] I can compare HDD, SSD, optical storage, and tape.
- [ ] I can distinguish OCR, OMR, and MICR.
- [ ] I can classify impact and non-impact printers.
- [ ] I can explain POST, BIOS or UEFI, bootloader, and booting.
- [ ] I can distinguish system software, firmware, drivers, utilities, and applications.
- [ ] I can distinguish compiler, interpreter, and assembler.
- [ ] I can perform basic number-system conversions.
- [ ] I know the basic logic gates and De Morgan's laws.
- [ ] I can distinguish Internet, intranet, extranet, and WWW.
- [ ] I can recall common protocols and ports.
- [ ] I can distinguish TPS, MIS, DSS, ERP, CRM, and KMS.
- [ ] I can distinguish batch, online, real-time, stream, parallel, and distributed processing.
- [ ] I can distinguish client-server and peer-to-peer architecture.
- [ ] I can explain processes, threads, scaling, clustering, and load balancing.
- [ ] I can distinguish latency, throughput, reliability, and availability.
- [ ] I can explain middleware, APIs, message queues, and asynchronous processing.
- [ ] I can state all ACID properties.
- [ ] I can distinguish full, incremental, differential, mirror, and snapshot backups.
- [ ] I can explain RTO, RPO, disaster recovery, and business continuity.
- [ ] I can identify common malware categories.
- [ ] I can distinguish authentication, authorization, and accounting.
- [ ] I can distinguish symmetric encryption, asymmetric encryption, hashing, and signatures.
- [ ] I can distinguish incidents, problems, service requests, and changes.
- [ ] I have reviewed every wrong and guessed-correct answer.

---

## 102. Spaced-Revision Schedule

| Revision | Timing | Activity |
|---|---|---|
| R1 | Within 24 hours | Revise rapid-recall sheet and answer 20 closed-book prompts |
| R2 | After 3 days | Attempt 25 mixed MCQs in 20 minutes |
| R3 | After 7 days | Retest wrong and guessed-correct concepts |
| R4 | After 14 days | Attempt a fresh computer-fundamentals sectional |
| Final | Before exam | Revise memory, devices, protocols, systems, security, and common traps |

---

## 103. Completion Gate

The `IT_13_Computer_Fundamentals.md` first pass is complete only when:

1. **All major fundamentals** have received one concise revision.
2. CPU registers and memory hierarchy can be recalled without notes.
3. OCR, OMR, MICR, compiler, interpreter, and assembler can be differentiated.
4. Common protocols, devices, and information systems can be identified.
5. Backup, DR, RTO, RPO, and availability concepts can be explained.
6. At least **30 topic MCQs** have been attempted.
7. Direct-fact accuracy is at least **90%**.
8. Overall topic accuracy is at least **85%**.
9. Every wrong and guessed-correct response has been classified.
10. Weak concepts have been transferred to the Week 2 repair list.

---

## 104. Week 2 Repair-List Entry

```markdown
| Priority | Subtopic | Accuracy | Avg. Time | Repeated Error | Repair Task |
|---:|---|---:|---:|---|---|
| 1 | CPU registers | 60% | 36 sec | PC/IR/MAR confusion | Redraw register table and attempt 15 MCQs |
| 2 | Memory hierarchy | 70% | 31 sec | SRAM/DRAM confusion | Revise hierarchy and attempt 10 comparisons |
| 3 | Backup types | 75% | 42 sec | Incremental/differential confusion | Solve five restore-chain scenarios |
```

### Priority Rules

| Priority | Evidence |
|---|---|
| Priority 1 | Accuracy below 70%, repeated misconception, or high-confidence wrong |
| Priority 2 | Accuracy from 70% to 81.99% or consistently slow responses |
| Priority 3 | Accuracy from 82% to 89.99% with isolated errors |
| Maintenance | Accuracy at least 90% with no guessing |

---

## 105. Final 60-Second Revision

```text
1st generation -> Vacuum tubes
2nd generation -> Transistors
3rd generation -> Integrated circuits
4th generation -> Microprocessors
5th generation -> AI-oriented advanced systems

Fetch -> Decode -> Execute -> Store
PC    -> Next instruction address
IR    -> Current instruction
MAR   -> Memory address
MDR   -> Data moving to or from memory

Registers -> Cache -> RAM -> SSD/HDD -> Tape
SRAM      -> Fast, costly, cache
DRAM      -> Refresh required, main memory
ROM       -> Non-volatile
HDD       -> Magnetic and mechanical
SSD       -> Flash and no moving parts

OCR  -> Characters
OMR  -> Marks
MICR -> Magnetic-ink cheque characters

Compiler    -> Whole program
Interpreter -> Progressive execution
Assembler   -> Assembly to machine code

Switch -> MAC
Router -> IP
SMTP   -> Send email
IMAP   -> Synchronize email
HTTP   -> Port 80
HTTPS  -> Port 443
DNS    -> Port 53
SSH    -> Port 22

TPS -> Routine transactions
MIS -> Reports
DSS -> Decisions
ERP -> Enterprise integration
CRM -> Customer relationships

Vertical scaling   -> Add resources to one machine
Horizontal scaling -> Add machines
Latency            -> Delay
Throughput         -> Work per unit time
Availability       -> Service usable
Reliability        -> Failure-free operation

Full backup         -> Everything
Incremental backup  -> Since latest backup
Differential backup -> Since last full backup
RTO                 -> Restore-time target
RPO                 -> Acceptable data-loss window

Authentication -> Who are you?
Authorization  -> What may you do?
Hashing        -> One-way digest
Encryption     -> Reversible with key
Signature      -> Integrity, authentication, non-repudiation
```