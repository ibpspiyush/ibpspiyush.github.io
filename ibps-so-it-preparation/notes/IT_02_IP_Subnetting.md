**Plan:** IBPS SO IT Week 1  
**Day:** 4  
**Topic ID:** IT_02  
**Subtopic IDs:** IT_02_08, IT_02_09, IT_02_10  
**Target:** Basic CIDR and subnetting questions within **60 seconds**  
**Accuracy gate:** **85%**  
**Direct-fact target:** **90%**

---

## 1. IPv4 Fundamentals

IPv4 is a **32-bit logical address** divided into four 8-bit octets.

Example:

```text
192.168.10.25
```

Binary representation:

```text
11000000.10101000.00001010.00011001
```

Each octet can range from **0 to 255**.

### Essential facts

| Property | IPv4 |
|---|---|
| Address length | 32 bits |
| Number of octets | 4 |
| Bits per octet | 8 |
| Total addresses | 2³² |
| Notation | Dotted decimal |
| Example | 192.168.1.10 |

### Octet bit values

Memorize this sequence:

| Bit position | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Decimal value | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |

Example:

```text
11000000 = 128 + 64 = 192
11111111 = 255
11110000 = 240
```

---

## 2. Classful IPv4 Addressing

In classful addressing, IPv4 addresses are divided into Classes A, B, C, D and E.

| Class | First-octet range | Leading bits | Default mask | Default prefix | Use |
|---|---:|---|---|---|---|
| A | 1-126 | 0 | 255.0.0.0 | /8 | Very large networks |
| B | 128-191 | 10 | 255.255.0.0 | /16 | Medium networks |
| C | 192-223 | 110 | 255.255.255.0 | /24 | Small networks |
| D | 224-239 | 1110 | Not applicable | Not applicable | Multicast |
| E | 240-255 | 1111 | Not applicable | Not applicable | Experimental/reserved |

### Important exceptions

- **0.0.0.0** represents an unspecified address or default route, depending on context.
- **127.0.0.0/8** is reserved for loopback.
- **127.0.0.1** is the common localhost address.
- **255.255.255.255** is the limited broadcast address.
- Class D is used for **multicast**, not ordinary host addressing.
- Class E is reserved or experimental.
- The first octet **127** is not treated as an ordinary Class A network.

### Quick class identification

Identify the class using the first octet:

```text
10.1.2.3       -> Class A
172.16.1.5     -> Class B
192.168.1.5    -> Class C
230.10.10.10   -> Class D
245.10.10.10   -> Class E
```

> **Exam trap:** The address class and whether an address is public or private are separate questions. For example, 172.16.1.1 is Class B and private.

---

## 3. Public, Private and Special IPv4 Addresses

### Private IPv4 ranges

Private addresses are not directly routable over the public Internet.

| Private range | CIDR block | Class association |
|---|---|---|
| 10.0.0.0-10.255.255.255 | 10.0.0.0/8 | Class A |
| 172.16.0.0-172.31.255.255 | 172.16.0.0/12 | Class B |
| 192.168.0.0-192.168.255.255 | 192.168.0.0/16 | Class C |

### Fast private-address test

- Any address beginning with **10** is private.
- An address beginning with **172** is private only when its second octet is **16-31**.
- Any address beginning with **192.168** is private.

Examples:

| Address | Classification |
|---|---|
| 10.20.30.40 | Private |
| 172.15.10.1 | Public |
| 172.16.10.1 | Private |
| 172.31.255.254 | Private |
| 172.32.1.1 | Public |
| 192.168.100.1 | Private |
| 192.169.1.1 | Public |

### Important special ranges

| Address or range | Purpose |
|---|---|
| 127.0.0.0/8 | Loopback |
| 127.0.0.1 | Localhost |
| 169.254.0.0/16 | IPv4 link-local or APIPA |
| 224.0.0.0-239.255.255.255 | Multicast |
| 255.255.255.255 | Limited broadcast |
| 0.0.0.0 | Unspecified address |
| 0.0.0.0/0 | Default route |

**APIPA** addresses are automatically assigned in the **169.254.0.0/16** range when a host cannot obtain an address from DHCP.

---

## 4. Subnet Masks and CIDR

A subnet mask separates an IPv4 address into:

- **Network portion**
- **Host portion**

In CIDR notation, the prefix length indicates the number of network bits.

Example:

```text
192.168.1.20/24
```

Here:

- Network bits = 24
- Host bits = 8
- Subnet mask = 255.255.255.0

### Common CIDR-to-mask table

| CIDR | Subnet mask | Total addresses | Traditional usable hosts |
|---:|---|---:|---:|
| /8 | 255.0.0.0 | 16,777,216 | 16,777,214 |
| /16 | 255.255.0.0 | 65,536 | 65,534 |
| /20 | 255.255.240.0 | 4,096 | 4,094 |
| /21 | 255.255.248.0 | 2,048 | 2,046 |
| /22 | 255.255.252.0 | 1,024 | 1,022 |
| /23 | 255.255.254.0 | 512 | 510 |
| /24 | 255.255.255.0 | 256 | 254 |
| /25 | 255.255.255.128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 14 |
| /29 | 255.255.255.248 | 8 | 6 |
| /30 | 255.255.255.252 | 4 | 2 |
| /31 | 255.255.255.254 | 2 | Point-to-point use |
| /32 | 255.255.255.255 | 1 | Single host or route |

> **Exam convention:** Unless the question explicitly discusses /31 point-to-point networks, calculate usable hosts using total addresses minus 2.

### Partial-octet mask values

| Network bits in octet | Binary mask | Decimal value | Block size |
|---:|---|---:|---:|
| 0 | 00000000 | 0 | 256 |
| 1 | 10000000 | 128 | 128 |
| 2 | 11000000 | 192 | 64 |
| 3 | 11100000 | 224 | 32 |
| 4 | 11110000 | 240 | 16 |
| 5 | 11111000 | 248 | 8 |
| 6 | 11111100 | 252 | 4 |
| 7 | 11111110 | 254 | 2 |
| 8 | 11111111 | 255 | 1 |

The mask sequence to memorize is:

```text
0, 128, 192, 224, 240, 248, 252, 254, 255
```

---

## 5. Core Subnetting Formulas

### Host bits

$$
\text{Host bits} = 32 - \text{CIDR prefix}
$$

### Total addresses

$$
\text{Total addresses} = 2^{\text{host bits}}
$$

### Traditional usable hosts

$$
\text{Usable hosts} = 2^{\text{host bits}} - 2
$$

The two traditionally excluded addresses are:

- Network address
- Broadcast address

### Borrowed subnet bits

For classful questions:

$$
\text{Borrowed bits} = \text{new prefix} - \text{default class prefix}
$$

### Number of subnets

Under modern subnetting:

$$
\text{Number of subnets} = 2^{\text{borrowed bits}}
$$

> **Legacy trap:** Old material may subtract 2 from the number of subnets. Modern subnetting normally permits all-zero and all-one subnets, so use $$2^n$$ unless the question explicitly asks for the obsolete convention.

---

## 6. Network, Broadcast and Host Range

For an address with a CIDR prefix:

- **Network address:** All host bits are 0.
- **Broadcast address:** All host bits are 1.
- **First usable host:** Network address + 1.
- **Last usable host:** Broadcast address - 1.

### The block-size method

Use the mask's interesting octet:

$$
\text{Block size} = 256 - \text{mask value}
$$

Subnet boundaries are multiples of the block size:

```text
0, block size, 2 x block size, 3 x block size, ...
```

The subnet containing the given IP starts at the greatest boundary less than or equal to its interesting-octet value.

---

## 7. Solved Subnetting Examples

### Example 1: 192.168.10.70/26

Convert /26 into a subnet mask:

```text
/26 = 255.255.255.192
```

Interesting octet = fourth octet.

```text
Block size = 256 - 192 = 64
```

Subnet ranges:

```text
0-63
64-127
128-191
192-255
```

The value 70 lies in the **64-127** block.

| Required value | Answer |
|---|---|
| Network address | 192.168.10.64 |
| Broadcast address | 192.168.10.127 |
| First usable host | 192.168.10.65 |
| Last usable host | 192.168.10.126 |
| Total addresses | 64 |
| Usable hosts | 62 |

---

### Example 2: 192.168.1.200/27

```text
/27 = 255.255.255.224
Block size = 256 - 224 = 32
```

Boundaries:

```text
0, 32, 64, 96, 128, 160, 192, 224
```

The value 200 lies in the **192-223** block.

| Required value | Answer |
|---|---|
| Network address | 192.168.1.192 |
| Broadcast address | 192.168.1.223 |
| First usable host | 192.168.1.193 |
| Last usable host | 192.168.1.222 |
| Usable hosts | 30 |

---

### Example 3: 172.16.35.123/20

```text
/20 = 255.255.240.0
```

Interesting octet = third octet.

```text
Block size = 256 - 240 = 16
```

Third-octet boundaries:

```text
0, 16, 32, 48, 64, ...
```

The value 35 lies in the **32-47** block.

| Required value | Answer |
|---|---|
| Network address | 172.16.32.0 |
| Broadcast address | 172.16.47.255 |
| First usable host | 172.16.32.1 |
| Last usable host | 172.16.47.254 |
| Usable hosts | 4,094 |

---

### Example 4: 10.20.140.7/18

```text
/18 = 255.255.192.0
Block size = 256 - 192 = 64
```

Interesting octet = third octet.

Boundaries:

```text
0, 64, 128, 192
```

The value 140 lies in the **128-191** block.

| Required value | Answer |
|---|---|
| Network address | 10.20.128.0 |
| Broadcast address | 10.20.191.255 |
| First usable host | 10.20.128.1 |
| Last usable host | 10.20.191.254 |
| Usable hosts | 16,382 |

---

## 8. Fast 60-Second Subnetting Method

For each question, follow this exact sequence:

1. **Convert the prefix to a mask.**
2. **Identify the interesting octet**, which is the first octet whose mask is not 255 or 0.
3. Calculate the **block size** using $$256 - \text{mask value}$$.
4. Write only the two nearby multiples containing the IP value.
5. The lower multiple is the **network boundary**.
6. The next multiple minus 1 is the **broadcast boundary**.
7. Add or subtract 1 to obtain the usable host range.

Example for 192.168.50.118/28:

```text
/28 -> 255.255.255.240
Block size -> 16
Nearby boundaries -> 112 and 128
Network -> 192.168.50.112
Broadcast -> 192.168.50.127
Host range -> 192.168.50.113 to 192.168.50.126
```

### Mental shortcut

For the interesting-octet value $$x$$ and block size $$B$$:

$$
\text{Network boundary} = \left\lfloor \frac{x}{B} \right\rfloor B
$$

$$
\text{Broadcast boundary} = \text{Network boundary} + B - 1
$$

---

## 9. Selecting a Prefix from Host Requirements

Choose the smallest number of host bits that satisfies:

$$
2^h - 2 \geq \text{required hosts}
$$

Then:

$$
\text{Prefix} = 32 - h
$$

### Common host requirements

| Required hosts | Host bits needed | Selected prefix | Usable hosts |
|---:|---:|---:|---:|
| 2 | 2 | /30 | 2 |
| 6 | 3 | /29 | 6 |
| 14 | 4 | /28 | 14 |
| 30 | 5 | /27 | 30 |
| 50 | 6 | /26 | 62 |
| 62 | 6 | /26 | 62 |
| 100 | 7 | /25 | 126 |
| 126 | 7 | /25 | 126 |
| 200 | 8 | /24 | 254 |
| 500 | 9 | /23 | 510 |
| 1,000 | 10 | /22 | 1,022 |

### Example

A network needs 100 usable host addresses.

```text
2^6 - 2 = 62       -> insufficient
2^7 - 2 = 126      -> sufficient
```

Therefore:

```text
Host bits = 7
Prefix = 32 - 7 = /25
Mask = 255.255.255.128
```

---

## 10. Number of Subnets

### Example: Class C network divided using /27

A Class C network has default prefix /24.

```text
Borrowed bits = 27 - 24 = 3
Number of subnets = 2^3 = 8
Host bits = 32 - 27 = 5
Usable hosts per subnet = 2^5 - 2 = 30
```

### Example: Class B network divided using /20

A Class B network has default prefix /16.

```text
Borrowed bits = 20 - 16 = 4
Number of subnets = 2^4 = 16
Host bits = 32 - 20 = 12
Usable hosts per subnet = 2^12 - 2 = 4,094
```

---

## 11. Same-Subnet Questions

Two IPv4 addresses belong to the same subnet when applying the same subnet mask produces the same network address.

### Example

```text
IP 1: 192.168.1.70/26
IP 2: 192.168.1.100/26
```

For /26, block size is 64.

```text
70  -> block 64-127
100 -> block 64-127
```

Both belong to:

```text
192.168.1.64/26
```

Therefore, they are in the **same subnet**.

Now compare 192.168.1.130/26:

```text
130 -> block 128-191
```

It belongs to a different subnet.

---

## 12. Binary AND Method

The network address can also be calculated by performing a bitwise AND between the IP address and subnet mask.

Example:

```text
IP address:  192.168.1.70
Mask:        255.255.255.192
```

Last octet:

```text
70  = 01000110
192 = 11000000
AND = 01000000 = 64
```

Therefore:

```text
Network address = 192.168.1.64
```

Use the **block-size method** for speed and the **binary AND method** for verification or unusual questions.

---

## 13. CIDR and Route Aggregation

**CIDR**, or Classless Inter-Domain Routing, replaces strict class boundaries with variable-length prefixes.

Benefits include:

- Efficient address allocation
- Flexible subnet sizes
- Reduced address wastage
- Route aggregation
- Smaller routing tables

### Route aggregation example

These four contiguous /24 networks can be summarized:

```text
192.168.0.0/24
192.168.1.0/24
192.168.2.0/24
192.168.3.0/24
```

Combined summary:

```text
192.168.0.0/22
```

A /22 contains four /24 blocks.

### Longest-prefix matching

When multiple routes match a destination, a router selects the route with the **longest matching prefix**.

Example routing table:

```text
10.0.0.0/8
10.20.0.0/16
10.20.30.0/24
```

For destination 10.20.30.50, all three routes match, but **10.20.30.0/24** is selected because /24 is the longest and most specific prefix.

> **Exam trap:** The longest prefix wins, not necessarily the route listed first.

---

## 14. IPv6 Fundamentals

IPv6 was developed mainly to address IPv4 address exhaustion.

| Property | IPv4 | IPv6 |
|---|---|---|
| Address size | 32 bits | 128 bits |
| Notation | Dotted decimal | Colon-separated hexadecimal |
| Broadcast | Supported | Not supported |
| Address resolution | ARP | Neighbor Discovery |
| Configuration | Manual or DHCP | SLAAC, DHCPv6 or manual |
| Header checksum | Present | Not present |
| Header structure | Variable | Simplified fixed base header |
| Fragmentation | Routers and sender may fragment | Source host performs fragmentation |
| Security support | IPsec optional | IPsec support standardized |

### IPv6 notation

An IPv6 address contains eight groups of four hexadecimal digits:

```text
2001:0db8:0000:0000:0000:ff00:0042:8329
```

Each hexadecimal digit represents 4 bits.

```text
8 groups x 4 digits x 4 bits = 128 bits
```

### IPv6 abbreviation rules

Leading zeros in a group may be omitted:

```text
0db8 -> db8
0042 -> 42
```

One continuous sequence of all-zero groups may be replaced by `::`.

Full address:

```text
2001:0db8:0000:0000:0000:ff00:0042:8329
```

Compressed address:

```text
2001:db8::ff00:42:8329
```

> `::` can appear only **once** in an IPv6 address; otherwise, the number of omitted zero groups would be ambiguous.

### Expanding an IPv6 address

Compressed:

```text
2001:db8::5
```

There are three visible groups:

```text
2001, db8, 5
```

Five zero groups are missing:

```text
2001:0db8:0000:0000:0000:0000:0000:0005
```

---

## 15. IPv6 Address Types

| Type | Prefix or example | Purpose |
|---|---|---|
| Global unicast | 2000::/3 | Publicly routable address |
| Link-local | fe80::/10 | Communication on the local link |
| Unique local | fc00::/7 | Private-like internal addressing |
| Multicast | ff00::/8 | One-to-many delivery |
| Loopback | ::1 | Localhost |
| Unspecified | :: | No assigned address |

### IPv6 delivery modes

- **Unicast:** One sender to one receiver.
- **Multicast:** One sender to multiple selected receivers.
- **Anycast:** Same address assigned to multiple interfaces; traffic reaches the nearest one according to routing.
- **Broadcast:** Not used in IPv6.

### IPv4 and IPv6 equivalences

| IPv4 concept | IPv6 counterpart |
|---|---|
| 127.0.0.1 | ::1 |
| 0.0.0.0 | :: |
| APIPA 169.254.0.0/16 | Link-local fe80::/10 |
| ARP | Neighbor Discovery Protocol |
| Broadcast | Multicast |
| DHCP configuration | SLAAC and/or DHCPv6 |

---

## 16. NAT Fundamentals

**Network Address Translation** modifies IP address information as traffic passes through a router or firewall.

The most common use is translating private IPv4 addresses into public IPv4 addresses.

### Why NAT is used

- Conserves public IPv4 addresses
- Allows private addressing inside an organization
- Hides internal addressing structure
- Simplifies some internal address changes

> NAT is not a complete security mechanism. A firewall enforces traffic-control policy; NAT primarily performs address translation.

### Types of NAT

| NAT type | Mapping | Key point |
|---|---|---|
| Static NAT | One private address to one public address | Fixed one-to-one mapping |
| Dynamic NAT | Private addresses to a public-address pool | Mapping selected dynamically |
| PAT or NAPT | Many private addresses to one/few public addresses using ports | Many-to-one translation |

### Static NAT

```text
10.0.0.10 <-> 203.0.113.10
```

The mapping remains fixed.

### Dynamic NAT

```text
Private hosts -> pool of available public addresses
```

A public address is assigned from the configured pool when needed.

### PAT

PAT differentiates sessions using transport-layer port numbers.

```text
10.0.0.10:5001 -> 203.0.113.5:30001
10.0.0.20:5001 -> 203.0.113.5:30002
```

Both internal devices share the same public IP but use different translated ports.

PAT is also called:

- **NAT overload**
- **Port Address Translation**
- **Network Address and Port Translation**

### SNAT and DNAT

| Type | Changed field | Common use |
|---|---|---|
| SNAT | Source address | Outbound Internet access |
| DNAT | Destination address | Publishing an internal server |
| Port forwarding | Destination address and/or port | Redirecting incoming traffic |

---

## 17. Routing Fundamentals

Routing is the process of selecting a path for packets between networks.

A router operates primarily at the **Network layer**, or OSI Layer 3.

### Basic routing table fields

| Field | Meaning |
|---|---|
| Destination network | Target network |
| Prefix or mask | Size of the target network |
| Next hop | Next router to receive the packet |
| Outgoing interface | Interface used to send the packet |
| Metric | Cost associated with the route |

### Routing types

| Type | Description |
|---|---|
| Directly connected route | Automatically known from an active interface |
| Static route | Manually configured |
| Dynamic route | Learned through a routing protocol |
| Default route | Used when no more-specific route matches |

### Static routing

Advantages:

- Simple in small networks
- Predictable
- No routing-update overhead

Disadvantages:

- Manual maintenance
- Poor scalability
- Does not automatically adapt to topology changes

### Dynamic routing

Advantages:

- Automatically learns routes
- Adapts to network changes
- Better scalability

Disadvantages:

- Uses processing, memory and bandwidth
- More complex than static routing

### Default route

IPv4 default route:

```text
0.0.0.0/0
```

IPv6 default route:

```text
::/0
```

The default route is used only when no more-specific routing-table entry matches.

---

## 18. Routing Protocol Classification

### Interior and exterior protocols

| Category | Scope | Example |
|---|---|---|
| IGP | Within an autonomous system | RIP, OSPF |
| EGP | Between autonomous systems | BGP |

### Common routing protocols

| Protocol | Type | Main metric or approach |
|---|---|---|
| RIP | Distance-vector IGP | Hop count |
| OSPF | Link-state IGP | Cost |
| BGP | Path-vector EGP | Path attributes, including AS path |

### RIP

- Uses **hop count** as its metric.
- Maximum usable hop count is **15**.
- A hop count of **16** means unreachable.
- It is a distance-vector routing protocol.

### OSPF

- It is a **link-state** routing protocol.
- Uses a cost metric.
- Uses Dijkstra's shortest-path-first algorithm.
- Supports hierarchical design using areas.

### BGP

- It is a **path-vector** routing protocol.
- Operates between autonomous systems on the Internet.
- Uses TCP port **179**.
- Considers multiple path attributes rather than only hop count.

---

## 19. High-Yield Comparison Table

| Concept | Key distinction |
|---|---|
| Public vs private IP | Public is Internet-routable; private requires translation for normal Internet access |
| Classful vs CIDR | Classful uses fixed boundaries; CIDR uses variable prefix lengths |
| Network vs broadcast | Network has all host bits 0; broadcast has all host bits 1 |
| Static NAT vs dynamic NAT | Fixed mapping vs mapping from a pool |
| NAT vs PAT | Address translation vs address-and-port translation |
| Static vs dynamic routing | Manual routes vs automatically learned routes |
| IPv4 vs IPv6 | 32-bit dotted decimal vs 128-bit hexadecimal |
| Unicast vs multicast | One-to-one vs one-to-many selected receivers |
| Broadcast vs anycast | One-to-all local delivery vs delivery to the nearest of multiple instances |
| RIP vs OSPF | Distance-vector/hop count vs link-state/cost |
| IGP vs EGP | Within an autonomous system vs between autonomous systems |

---

## 20. Common Exam Traps

1. **172.x.x.x is not always private.** Only 172.16.0.0 through 172.31.255.255 is private.
2. **192.x.x.x is not always private.** Only 192.168.0.0/16 is the standard private block.
3. **Network and broadcast addresses are not ordinary host addresses** in traditional subnet questions.
4. **/24 does not always imply Class C.** CIDR is classless.
5. **A smaller prefix represents a larger network.** For example, /16 is larger than /24.
6. **IPv6 does not use broadcast.**
7. **NAT and PAT are not identical.** PAT also uses port numbers.
8. **ARP is associated with IPv4.** IPv6 uses Neighbor Discovery.
9. **The default route is the least-specific route.**
10. **Longest-prefix matching selects the most-specific route.**
11. **A /32 identifies one IPv4 address.**
12. **A /30 traditionally provides two usable host addresses.**
13. **The `::` abbreviation can be used only once in an IPv6 address.**
14. **RIP's maximum usable hop count is 15.**
15. **A subnet mask must contain contiguous 1 bits followed by contiguous 0 bits.**

---

## 21. Rapid-Recall Sheet

```text
IPv4 length                 = 32 bits
IPv6 length                 = 128 bits
Class A first octet         = 1-126
Class B first octet         = 128-191
Class C first octet         = 192-223
Class D                     = 224-239, multicast
Class E                     = 240-255, reserved/experimental

Private A block             = 10.0.0.0/8
Private B block             = 172.16.0.0/12
Private C block             = 192.168.0.0/16
IPv4 loopback               = 127.0.0.1
IPv4 APIPA                  = 169.254.0.0/16
Limited broadcast           = 255.255.255.255
IPv4 default route          = 0.0.0.0/0

IPv6 loopback               = ::1
IPv6 unspecified            = ::
IPv6 link-local             = fe80::/10
IPv6 multicast              = ff00::/8
IPv6 default route          = ::/0

Host bits                   = 32 - prefix
Total addresses             = 2^(host bits)
Traditional usable hosts    = 2^(host bits) - 2
Block size                  = 256 - mask value

/25 = 128 addresses, 126 usable
/26 = 64 addresses, 62 usable
/27 = 32 addresses, 30 usable
/28 = 16 addresses, 14 usable
/29 = 8 addresses, 6 usable
/30 = 4 addresses, 2 usable

Static NAT                  = one-to-one fixed mapping
Dynamic NAT                 = mapping from a public pool
PAT                         = many-to-one using ports
RIP metric                  = hop count
OSPF type                   = link-state
BGP type                    = path-vector
```

---

## 22. Closed-Book Active Recall

Answer these without checking the notes:

1. How many bits are present in IPv4 and IPv6?
2. State all three private IPv4 ranges.
3. What is the purpose of 127.0.0.1?
4. What does an address in 169.254.0.0/16 generally indicate?
5. What is the subnet mask for /20, /22, /26 and /29?
6. How many usable hosts are available in /25, /27 and /30?
7. What is the block-size formula?
8. What are the network and broadcast addresses for 192.168.1.70/26?
9. How do static NAT, dynamic NAT and PAT differ?
10. What is the IPv4 default route?
11. What is longest-prefix matching?
12. Does IPv6 support broadcast?
13. What do `::1`, `::`, `fe80::/10` and `ff00::/8` represent?
14. Which protocol replaces ARP in IPv6?
15. How do RIP, OSPF and BGP differ?
16. What is the maximum usable hop count in RIP?
17. How is the required prefix calculated from a host requirement?
18. Why can `::` appear only once in an IPv6 address?
19. What is the difference between IGP and EGP?
20. Which route matches 10.20.30.50 more specifically: 10.0.0.0/8 or 10.20.0.0/16?

**Recall gate:** Continue only after answering at least **17 of 20** correctly.

---

## 23. Timed Subnetting Drill

Target: Complete each question in **60 seconds or less**.

### Questions

1. Find the network address of 192.168.5.77/26.
2. Find the broadcast address of 192.168.10.145/28.
3. Find the usable host range of 172.16.50.10/20.
4. How many usable hosts does a /27 network provide?
5. Which prefix is required for 50 usable hosts?
6. Are 10.1.1.65/26 and 10.1.1.120/26 in the same subnet?
7. Find the network address of 192.168.2.250/29.
8. Find the broadcast address of 10.20.140.7/18.
9. How many /27 subnets can be created from one /24 network?
10. Which prefix is required for 500 usable hosts?

### Answers

| Question | Answer |
|---:|---|
| 1 | 192.168.5.64 |
| 2 | 192.168.10.159 |
| 3 | 172.16.48.1-172.16.63.254 |
| 4 | 30 |
| 5 | /26 |
| 6 | Yes; both are in 10.1.1.64/26 |
| 7 | 192.168.2.248 |
| 8 | 10.20.191.255 |
| 9 | 8 |
| 10 | /23 |

---

## 24. Topic-Wise Practice MCQs

### Q1

Which IPv4 address is private?

A. 172.15.1.1  
B. 172.20.1.1  
C. 172.32.1.1  
D. 192.169.1.1

**Answer:** B

**Explanation:** The private 172 block extends from 172.16.0.0 through 172.31.255.255.

---

### Q2

What is the subnet mask for /27?

A. 255.255.255.128  
B. 255.255.255.192  
C. 255.255.255.224  
D. 255.255.255.240

**Answer:** C

---

### Q3

How many traditionally usable host addresses exist in a /28 subnet?

A. 8  
B. 14  
C. 16  
D. 30

**Answer:** B

**Explanation:** A /28 has four host bits, giving 16 total addresses and 14 traditionally usable host addresses.

---

### Q4

Which IPv6 address represents loopback?

A. `::`  
B. `::1`  
C. `fe80::1`  
D. `ff00::1`

**Answer:** B

---

### Q5

Which NAT type allows multiple private devices to share one public IP by using port numbers?

A. Static NAT  
B. Dynamic NAT  
C. PAT  
D. DNAT only

**Answer:** C

---

### Q6

Which routing protocol uses hop count as its metric?

A. OSPF  
B. RIP  
C. BGP  
D. ARP

**Answer:** B

---

### Q7

What is the network address of 192.168.10.130/26?

A. 192.168.10.0  
B. 192.168.10.64  
C. 192.168.10.128  
D. 192.168.10.192

**Answer:** C

---

### Q8

Which statement about IPv6 is correct?

A. It uses 32-bit addresses.  
B. It depends on broadcast for address resolution.  
C. It uses colon-separated hexadecimal notation.  
D. Its loopback address is 127.0.0.1.

**Answer:** C

---

### Q9

A router has matching routes 10.0.0.0/8, 10.20.0.0/16 and 10.20.30.0/24. Which route is selected for 10.20.30.50?

A. 10.0.0.0/8  
B. 10.20.0.0/16  
C. 10.20.30.0/24  
D. 0.0.0.0/0

**Answer:** C

**Explanation:** The router selects the longest matching prefix.

---

### Q10

Which address is an IPv4 link-local address?

A. 10.0.0.1  
B. 127.0.0.1  
C. 169.254.10.20  
D. 224.0.0.1

**Answer:** C

---

### Q11

What is the broadcast address of 192.168.1.70/26?

A. 192.168.1.63  
B. 192.168.1.64  
C. 192.168.1.126  
D. 192.168.1.127

**Answer:** D

**Explanation:** A /26 has a block size of 64. The address 70 belongs to the 64-127 block, so the broadcast address is 192.168.1.127.

---

### Q12

Which subnet mask corresponds to /20?

A. 255.255.192.0  
B. 255.255.224.0  
C. 255.255.240.0  
D. 255.255.248.0

**Answer:** C

---

### Q13

A /29 subnet provides how many total and usable addresses?

A. 8 total and 6 usable  
B. 8 total and 8 usable  
C. 16 total and 14 usable  
D. 6 total and 4 usable

**Answer:** A

---

### Q14

Which address is the network address for 172.16.35.123/20?

A. 172.16.16.0  
B. 172.16.32.0  
C. 172.16.35.0  
D. 172.16.48.0

**Answer:** B

**Explanation:** For /20, the third-octet mask is 240 and the block size is 16. The value 35 belongs to the 32-47 block.

---

### Q15

What is the IPv6 equivalent of an unspecified IPv4 address?

A. `::`  
B. `::1`  
C. `ff00::`  
D. `fe80::`

**Answer:** A

---

### Q16

Which IPv6 prefix identifies link-local addresses?

A. `2000::/3`  
B. `fc00::/7`  
C. `fe80::/10`  
D. `ff00::/8`

**Answer:** C

---

### Q17

Which statement about IPv6 is incorrect?

A. IPv6 uses 128-bit addresses.  
B. IPv6 supports broadcast communication.  
C. IPv6 uses Neighbor Discovery instead of ARP.  
D. IPv6 addresses use hexadecimal notation.

**Answer:** B

**Explanation:** IPv6 does not use broadcast. It uses multicast and anycast where appropriate.

---

### Q18

Which NAT method uses a fixed one-to-one mapping?

A. Static NAT  
B. Dynamic NAT  
C. PAT  
D. NAT overload

**Answer:** A

---

### Q19

Which field is modified by SNAT?

A. Source IP address  
B. Destination IP address  
C. Subnet mask  
D. TTL only

**Answer:** A

---

### Q20

Which routing protocol is classified as link-state?

A. RIP  
B. OSPF  
C. BGP  
D. FTP

**Answer:** B

---

### Q21

What does a RIP hop count of 16 represent?

A. Directly connected network  
B. Best available route  
C. Unreachable network  
D. Default route

**Answer:** C

---

### Q22

Which protocol is used for routing between autonomous systems?

A. ARP  
B. OSPF only  
C. BGP  
D. DHCP

**Answer:** C

---

### Q23

What is the default IPv4 route?

A. 127.0.0.0/8  
B. 255.255.255.255/32  
C. 0.0.0.0/0  
D. 169.254.0.0/16

**Answer:** C

---

### Q24

A network requires 200 usable host addresses. Which is the smallest suitable prefix?

A. /23  
B. /24  
C. /25  
D. /26

**Answer:** B

**Explanation:** A /24 provides 256 total addresses and 254 traditionally usable host addresses. A /25 provides only 126 usable addresses.

---

### Q25

What is the block size for the mask 255.255.255.224?

A. 16  
B. 32  
C. 64  
D. 128

**Answer:** B

**Explanation:** Block size = 256 - 224 = 32.

---

### Q26

What is the last usable host address in 192.168.10.128/27?

A. 192.168.10.158  
B. 192.168.10.159  
C. 192.168.10.160  
D. 192.168.10.190

**Answer:** A

**Explanation:** The subnet covers 128-159. Its broadcast address is 159, making 158 the last usable host.

---

### Q27

Which pair belongs to the same /28 subnet?

A. 192.168.1.15 and 192.168.1.16  
B. 192.168.1.17 and 192.168.1.30  
C. 192.168.1.30 and 192.168.1.32  
D. 192.168.1.47 and 192.168.1.48

**Answer:** B

**Explanation:** A /28 has blocks of 16. Both addresses belong to the 16-31 block.

---

### Q28

Which prefix provides 62 traditionally usable hosts?

A. /25  
B. /26  
C. /27  
D. /28

**Answer:** B

---

### Q29

How many /27 subnets can be created from a /24 network?

A. 4  
B. 6  
C. 8  
D. 16

**Answer:** C

**Explanation:** Three bits are borrowed, so the number of subnets is $$2^3 = 8$$.

---

### Q30

Which address is a valid host address in 192.168.5.64/26?

A. 192.168.5.64  
B. 192.168.5.65  
C. 192.168.5.127  
D. 192.168.5.128

**Answer:** B

**Explanation:** The network address is .64, broadcast is .127, and the usable range is .65-.126.

---

## 25. Subnetting Numerical Practice Set

Complete these questions before checking the answer table. The target is **30 questions in 30 minutes**, with no blind guessing.

### Questions

1. Find the subnet mask for /25.
2. Find the subnet mask for /26.
3. Find the subnet mask for /28.
4. Find the subnet mask for /30.
5. How many usable hosts are available in /23?
6. How many usable hosts are available in /24?
7. How many usable hosts are available in /29?
8. Which smallest prefix supports 30 usable hosts?
9. Which smallest prefix supports 60 usable hosts?
10. Which smallest prefix supports 1,000 usable hosts?
11. Find the network address of 192.168.1.100/25.
12. Find the broadcast address of 192.168.1.100/25.
13. Find the usable host range of 192.168.1.100/25.
14. Find the network address of 192.168.10.190/26.
15. Find the broadcast address of 192.168.10.190/26.
16. Find the usable host range of 192.168.10.190/26.
17. Find the network address of 10.10.10.77/28.
18. Find the broadcast address of 10.10.10.77/28.
19. Find the usable host range of 10.10.10.77/28.
20. Find the network address of 172.20.200.15/19.
21. Find the broadcast address of 172.20.200.15/19.
22. Find the usable host range of 172.20.200.15/19.
23. Are 192.168.1.10/27 and 192.168.1.30/27 in the same subnet?
24. Are 192.168.1.30/27 and 192.168.1.40/27 in the same subnet?
25. How many /28 subnets can be created from a /24 network?
26. How many /26 subnets can be created from a /24 network?
27. How many /22 subnets can be created from a Class B /16 network?
28. Identify the most-specific match for 10.10.5.20 from `/8`, `/16`, `/24` routes.
29. Summarize four contiguous /24 networks beginning at 192.168.8.0.
30. Is 172.32.1.1 a private IPv4 address?

### Answer key

| Q | Answer |
|---:|---|
| 1 | 255.255.255.128 |
| 2 | 255.255.255.192 |
| 3 | 255.255.255.240 |
| 4 | 255.255.255.252 |
| 5 | 510 |
| 6 | 254 |
| 7 | 6 |
| 8 | /27 |
| 9 | /26 |
| 10 | /22 |
| 11 | 192.168.1.0 |
| 12 | 192.168.1.127 |
| 13 | 192.168.1.1-192.168.1.126 |
| 14 | 192.168.10.128 |
| 15 | 192.168.10.191 |
| 16 | 192.168.10.129-192.168.10.190 |
| 17 | 10.10.10.64 |
| 18 | 10.10.10.79 |
| 19 | 10.10.10.65-10.10.10.78 |
| 20 | 172.20.192.0 |
| 21 | 172.20.223.255 |
| 22 | 172.20.192.1-172.20.223.254 |
| 23 | Yes; both belong to 192.168.1.0/27 |
| 24 | No; they belong to 192.168.1.0/27 and 192.168.1.32/27 |
| 25 | 16 |
| 26 | 4 |
| 27 | 64 |
| 28 | /24 |
| 29 | 192.168.8.0/22 |
| 30 | No |

### Scoring gate

| Score | Status | Required action |
|---:|---|---|
| 27-30 | Mastery level | Proceed to the timed subnetting test |
| 24-26 | Acceptable | Review every wrong answer, then proceed |
| 20-23 | Repair required | Revise masks and block-size method |
| Below 20 | Foundation weak | Repeat Sections 4-10 before retesting |

---

## 26. Error-Analysis Framework

Every wrong or guessed-correct answer must be recorded. Use the following structure:

```markdown
| Question | Subtopic | My answer | Correct answer | Confidence | Error type | Correct rule | Retest date |
|---|---|---|---|---|---|---|---|
| 14 | Network address | 192.168.10.64 | 192.168.10.128 | High | Wrong block boundary | /26 blocks are 0, 64, 128, 192 | D+1 |
```

### Error types

| Error type | Meaning |
|---|---|
| Concept gap | Rule or concept was unknown |
| Recall failure | Rule was learned but not recalled |
| Mask-conversion error | CIDR was converted to the wrong mask |
| Block-size error | Incorrect subtraction or boundary |
| Host/broadcast confusion | Network, host and broadcast roles were mixed |
| Range-selection error | Correct block size but wrong containing block |
| Arithmetic error | Calculation mistake |
| Reading error | Prefix, IP or requirement was misread |
| Time-pressure error | Correct method but rushed execution |
| Guessing error | Answer selected without sufficient reasoning |

### Mandatory review rule

Review:

- Every **wrong answer**
- Every **guessed-correct answer**
- Every correct answer taking more than **60 seconds**
- Every high-confidence wrong answer as a priority repair item

---

## 27. Spaced-Revision Schedule

| Revision point | Task |
|---|---|
| Same day | Reattempt all wrong and guessed-correct questions |
| D+1 | Recall masks, host counts and private ranges without notes |
| D+3 | Complete 10 mixed subnetting questions |
| D+7 | Complete a 15-question timed subnetting retest |
| D+14 | Recall IPv6, NAT and routing facts |
| Pre-exam | Revise rapid-recall sheet and error log |

---

## 28. Day 4 Subnetting Test Protocol

Use the question bank:

```text
../question-banks/IT/IT_02_SUBNETTING_40.json
```

Execute the mandatory test:

| Field | Requirement |
|---|---|
| Test ID | W1_D4_SUBNETTING |
| Type | Numerical |
| Questions | 30 |
| Time | 30 minutes |
| Timing | After subnetting revision |
| Blind guessing | Not allowed |
| Wrong-answer review | Mandatory |
| Guessed-correct review | Mandatory |
| Accuracy gate | 85% |
| Speed target | Basic CIDR questions within 60 seconds |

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

### Accuracy calculation

$$
\text{Accuracy} = \frac{\text{Correct answers}}{\text{Attempted questions}} \times 100
$$

For 30 questions:

| Correct | Accuracy | Gate status |
|---:|---:|---|
| 30 | 100% | Passed |
| 29 | 96.67% | Passed |
| 28 | 93.33% | Passed |
| 27 | 90% | Passed |
| 26 | 86.67% | Passed |
| 25 | 83.33% | Failed |
| 24 | 80% | Failed |

To cross the **85% accuracy gate**, score at least **26 correct out of 30 attempted**.

---

## 29. Final Completion Checklist

Mark the file complete only when every mandatory item is satisfied:

- [ ] I can identify Class A, B, C, D and E addresses.
- [ ] I can recall all three private IPv4 ranges.
- [ ] I can recall the common CIDR masks from /20 to /30.
- [ ] I can calculate total and usable host counts.
- [ ] I can determine network and broadcast addresses.
- [ ] I can determine first and last usable host addresses.
- [ ] I can solve basic CIDR questions within 60 seconds.
- [ ] I can select a prefix from the required host count.
- [ ] I can determine whether two addresses share a subnet.
- [ ] I can explain IPv6 notation and compression.
- [ ] I can identify major IPv6 address types.
- [ ] I can differentiate static NAT, dynamic NAT and PAT.
- [ ] I understand default routing and longest-prefix matching.
- [ ] I can differentiate RIP, OSPF and BGP.
- [ ] I completed the 30-question timed subnetting test.
- [ ] I reviewed every wrong and guessed-correct answer.
- [ ] I updated the error log.
- [ ] I scheduled spaced revision.

---

## 30. Definition of Done

`IT_02_IP_Subnetting.md` is complete only when:

1. Basic CIDR questions are consistently solved within **60 seconds**.
2. The timed subnetting test is completed within **30 minutes**.
3. Final subnetting accuracy is at least **85%**.
4. Direct IPv4, IPv6, NAT and routing facts reach approximately **90% accuracy**.
5. Every wrong and guessed-correct answer is analyzed.
6. Weak subnetting patterns are entered into the error log.
7. The D+1, D+3 and D+7 revisions are scheduled.
