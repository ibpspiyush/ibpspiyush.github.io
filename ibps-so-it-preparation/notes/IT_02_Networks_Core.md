# IT_02 - Computer Networks Core

**Plan:** IBPS SO IT Week 1  
**Day:** 3 - Saturday, 08 August 2026  
**Scope:** IT_02_01 to IT_02_07 and IT_02_11 to IT_02_14  
**Target:** 90 MCQs in 72 minutes  
**Accuracy gate:** 85% on direct network facts

---

## 1. OSI Model

The **OSI model** divides network communication into seven layers. Remember the order:

**Application - Presentation - Session - Transport - Network - Data Link - Physical**

Mnemonic from Layer 7 to Layer 1:

> **All People Seem To Need Data Processing**

| Layer | Main function | PDU | Address or identifier | Examples |
|---|---|---|---|---|
| 7. Application | Network services for user applications | Data | Domain, URL | HTTP, FTP, SMTP, DNS, SNMP |
| 6. Presentation | Translation, compression and encryption | Data | - | SSL/TLS, JPEG, ASCII |
| 5. Session | Establishes, manages and terminates sessions | Data | Session ID | RPC, NetBIOS |
| 4. Transport | End-to-end delivery, reliability and segmentation | Segment/Datagram | Port number | TCP, UDP |
| 3. Network | Logical addressing and routing | Packet | IP address | IP, ICMP, router |
| 2. Data Link | Framing, MAC addressing and local error detection | Frame | MAC address | Ethernet, PPP, switch |
| 1. Physical | Transmission of raw bits through media | Bits | - | Cable, hub, repeater |

### Encapsulation

At the sender:

```text
Application data
    -> Transport segment/datagram
    -> Network packet
    -> Data-link frame
    -> Physical bits
```

At the receiver, the reverse process is called **decapsulation**.

### Layer-wise facts

- **Segmentation and reassembly:** Transport layer
- **Routing and path selection:** Network layer
- **Framing and MAC addressing:** Data Link layer
- **Encryption and compression:** Presentation layer
- **Dialog control and synchronization:** Session layer
- **Transmission of bits:** Physical layer
- **Process-to-process delivery:** Transport layer
- **Node-to-node delivery:** Data Link layer
- **Source-to-destination delivery across networks:** Network layer

### Data Link sublayers

The Data Link layer has two sublayers:

| Sublayer | Function |
|---|---|
| **LLC** | Flow control, error control and identifying Network-layer protocols |
| **MAC** | Controls access to the transmission medium and handles MAC addressing |

---

## 2. TCP/IP Model and OSI Mapping

The practical Internet architecture is based on the **TCP/IP model**.

| TCP/IP layer | Corresponding OSI layer | Examples |
|---|---|---|
| Application | Application + Presentation + Session | HTTP, DNS, FTP, SMTP, SNMP |
| Transport | Transport | TCP, UDP |
| Internet | Network | IP, ICMP, IGMP |
| Network Access | Data Link + Physical | Ethernet, Wi-Fi, PPP |

Some books describe TCP/IP using five layers by separating the Data Link and Physical layers.

### OSI versus TCP/IP

| OSI | TCP/IP |
|---|---|
| Seven-layer reference model | Four-layer practical protocol suite |
| Developed by ISO | Developed around DARPA/DoD research |
| Session and Presentation are separate layers | Their functions are included in Application |
| Protocol-independent conceptual model | Built around TCP, IP and related protocols |
| Mainly used for explanation and troubleshooting | Used in real Internet communication |

---

## 3. Network Devices and Layers

| Device | Primary layer | Main function |
|---|---|---|
| Repeater | Physical | Regenerates weakened signals |
| Hub | Physical | Repeats incoming bits to every port |
| Modem | Physical | Modulation and demodulation |
| Bridge | Data Link | Connects LAN segments using MAC addresses |
| Layer-2 switch | Data Link | Forwards frames using a MAC table |
| Wireless access point | Data Link | Connects wireless devices to a wired LAN |
| Router | Network | Routes packets using IP addresses |
| Layer-3 switch | Network | Performs hardware-based routing and switching |
| Gateway | Multiple/upper layers | Connects networks using dissimilar protocols |
| Firewall | Network/Transport/Application | Filters traffic according to security rules |
| Proxy server | Application | Intermediary for application requests |
| NIC | Physical + Data Link | Connects a device to the network and provides a MAC address |

### Hub, switch and router

| Feature | Hub | Switch | Router |
|---|---|---|---|
| Primary layer | Layer 1 | Layer 2 | Layer 3 |
| Uses | Bits | MAC addresses | IP addresses |
| Collision domains | One shared domain | One per port | One per interface |
| Broadcast domains | One | One per VLAN | Separates broadcast domains |
| Traffic forwarding | To all ports | To selected port | Between networks |
| Duplex | Usually half-duplex | Usually full-duplex | Full-duplex interfaces |

### Collision and broadcast domains

- A **hub** creates one collision domain and one broadcast domain.
- A **switch** creates a separate collision domain for each port.
- A basic switch does not break the broadcast domain.
- A **router** separates broadcast domains.
- A **VLAN** creates a separate logical broadcast domain.
- Inter-VLAN communication requires a router or Layer-3 switch.

### Important switch behavior

A switch:

1. Learns the **source MAC address** of an incoming frame.
2. Records the source MAC and incoming port in its MAC table.
3. Checks the destination MAC address.
4. Forwards the frame to the known destination port.
5. Floods an unknown unicast frame to all relevant ports except the incoming port.

---

## 4. TCP versus UDP

Both TCP and UDP operate at the **Transport layer** and use port numbers.

| Feature | TCP | UDP |
|---|---|---|
| Full form | Transmission Control Protocol | User Datagram Protocol |
| Connection | Connection-oriented | Connectionless |
| Reliability | Reliable | Best-effort |
| Delivery order | Preserved | Not guaranteed |
| Acknowledgment | Used | Not inherently used |
| Retransmission | Supported | Not inherently supported |
| Flow control | Supported | Not inherently supported |
| Congestion control | Supported | Not inherently supported |
| Header size | Minimum 20 bytes | 8 bytes |
| PDU | Segment | Datagram |
| Speed/overhead | Higher overhead | Lower overhead |
| Broadcast/multicast | Not supported by TCP itself | Supported |
| Typical uses | Web, email, file transfer, SSH | DNS, DHCP, VoIP, streaming |

### TCP three-way handshake

```text
Client                          Server
  | -------- SYN -------------> |
  | <------ SYN-ACK ----------- |
  | -------- ACK -------------> |
  |       Connection ready       |
```

### TCP connection termination

The normal TCP termination process generally uses:

```text
FIN -> ACK -> FIN -> ACK
```

### TCP reliability mechanisms

- Sequence numbers
- Acknowledgments
- Retransmission
- Checksum
- Sliding-window flow control
- Congestion control
- Ordered delivery

### Selection rule

Use **TCP** when correct and ordered delivery is more important than delay.

Use **UDP** when low latency and low overhead are more important, or when the application provides its own reliability mechanism.

---

## 5. Application Protocols

### Web and file-transfer protocols

| Protocol | Function | Default port | Transport |
|---|---|---:|---|
| HTTP | Transfers web content | 80 | TCP |
| HTTPS | Encrypted HTTP using TLS | 443 | TCP |
| FTP control | FTP commands and control | 21 | TCP |
| FTP data | Active-mode data transfer | 20 | TCP |
| TFTP | Simple file transfer without authentication | 69 | UDP |
| SFTP | File transfer through SSH | 22 | TCP |
| Telnet | Unencrypted remote terminal access | 23 | TCP |
| SSH | Secure remote login and tunnelling | 22 | TCP |

**FTP**, **SFTP** and **TFTP** are different protocols:

- **FTP:** Uses separate control and data connections.
- **SFTP:** Runs through SSH; it is not simply FTP with TLS.
- **TFTP:** Uses UDP and provides minimal features.
- **FTPS:** FTP protected by SSL/TLS.

### Email protocols

| Protocol | Main purpose | Common port |
|---|---|---:|
| SMTP | Sending and relaying email | 25 |
| SMTP submission | Client email submission | 587 |
| SMTPS | Implicit TLS SMTP | 465 |
| POP3 | Downloads email, traditionally for local storage | 110 |
| POP3S | Secure POP3 | 995 |
| IMAP | Synchronizes and manages email on server | 143 |
| IMAPS | Secure IMAP | 993 |

### POP3 versus IMAP

| POP3 | IMAP |
|---|---|
| Primarily downloads messages | Synchronizes messages with server |
| Better suited to one-device local access | Better suited to multiple devices |
| Limited server-side folder management | Supports server-side folders and states |
| Default port 110 | Default port 143 |

### Other application protocols

| Protocol | Function |
|---|---|
| DNS | Resolves domain names and other DNS records |
| DHCP | Dynamically assigns IP configuration |
| SNMP | Monitors and manages network devices |
| NTP | Synchronizes clocks |
| LDAP | Accesses directory services |
| SIP | Establishes and manages multimedia sessions |
| RTP | Carries real-time audio/video |
| SMB | File and printer sharing |
| RDP | Remote graphical desktop access |

---

## 6. DNS, DHCP, ARP, ICMP, SNMP and SSH

## DNS

**Domain Name System** translates domain names into IP addresses and stores other resource records.

### DNS hierarchy

```text
Root
  -> Top-level domain: .com, .org, .in
      -> Second-level domain: example.com
          -> Host/subdomain: www.example.com
```

### Important DNS records

| Record | Purpose |
|---|---|
| A | Maps a hostname to an IPv4 address |
| AAAA | Maps a hostname to an IPv6 address |
| CNAME | Creates an alias for another canonical hostname |
| MX | Identifies a mail server |
| NS | Identifies an authoritative name server |
| PTR | Supports reverse DNS lookup |
| TXT | Stores arbitrary text, including verification and email-security data |
| SOA | Contains authoritative zone information |

DNS normally uses **UDP port 53** for queries. It uses **TCP port 53** for operations such as zone transfer and when a response requires TCP.

## DHCP

**Dynamic Host Configuration Protocol** automatically provides:

- IP address
- Subnet mask
- Default gateway
- DNS server
- Lease duration

### DORA sequence

```text
Discover -> Offer -> Request -> Acknowledge
```

| DHCP endpoint | Port |
|---|---:|
| Server | UDP 67 |
| Client | UDP 68 |

A DHCP client initially broadcasts because it does not yet have valid network configuration.

## ARP

**Address Resolution Protocol** obtains the MAC address associated with an IPv4 address on the local network.

```text
Known: Destination IPv4 address
Required: Destination or gateway MAC address
Result: ARP resolution
```

- ARP request: Usually broadcast
- ARP reply: Usually unicast
- ARP works within the local broadcast domain.
- For a remote destination, the sender resolves the MAC address of its **default gateway**, not the remote host.
- IPv6 uses **Neighbor Discovery Protocol**, not ARP.

## ICMP

**Internet Control Message Protocol** carries network-control and error-reporting messages.

Examples:

- Echo Request and Echo Reply used by `ping`
- Destination Unreachable
- Time Exceeded
- Redirect

`traceroute` or `tracert` relies on TTL/hop-limit expiration and associated responses to reveal intermediate hops.

ICMP does not use TCP or UDP port numbers.

## SNMP

**Simple Network Management Protocol** is used to monitor and manage network devices.

| Component | Function |
|---|---|
| Manager/NMS | Requests and processes management data |
| Agent | Runs on the managed device |
| MIB | Structured collection of managed objects |
| OID | Identifies a specific managed object |

| Operation | Meaning |
|---|---|
| GET | Reads a value |
| SET | Changes a value |
| TRAP | Agent sends an unsolicited alert |
| INFORM | Notification that expects acknowledgment |

- SNMP queries: UDP port **161**
- SNMP traps: UDP port **162**
- SNMPv3 adds authentication, integrity and encryption capabilities.

## SSH

**Secure Shell** provides:

- Secure remote login
- Command execution
- Tunnelling
- Secure file transfer through SCP/SFTP
- Key-based or password-based authentication

SSH uses **TCP port 22** and is the secure replacement for Telnet.

---

## 7. Common Port Numbers

Memorize at least the following ports.

| Port | Protocol/service | Transport |
|---:|---|---|
| 20 | FTP data, active mode | TCP |
| 21 | FTP control | TCP |
| 22 | SSH, SFTP, SCP | TCP |
| 23 | Telnet | TCP |
| 25 | SMTP relay | TCP |
| 53 | DNS | UDP/TCP |
| 67 | DHCP server | UDP |
| 68 | DHCP client | UDP |
| 69 | TFTP | UDP |
| 80 | HTTP | TCP |
| 110 | POP3 | TCP |
| 123 | NTP | UDP |
| 143 | IMAP | TCP |
| 161 | SNMP queries | UDP |
| 162 | SNMP traps | UDP |
| 389 | LDAP | UDP/TCP |
| 443 | HTTPS | TCP |
| 445 | SMB/CIFS | TCP |
| 465 | SMTPS, implicit TLS | TCP |
| 514 | Syslog | Commonly UDP |
| 587 | SMTP submission | TCP |
| 636 | LDAPS | TCP |
| 993 | IMAPS | TCP |
| 995 | POP3S | TCP |
| 1433 | Microsoft SQL Server | TCP |
| 1521 | Oracle Database listener | TCP |
| 3306 | MySQL | TCP |
| 3389 | RDP | TCP/UDP |
| 5432 | PostgreSQL | TCP |
| 8080 | Common alternative HTTP/proxy port | TCP |

### Port ranges

| Range | Category |
|---|---|
| 0-1023 | Well-known ports |
| 1024-49151 | Registered ports |
| 49152-65535 | Dynamic/private/ephemeral ports |

### Rapid port recall

```text
20/21 FTP
22 SSH
23 Telnet
25 SMTP
53 DNS
67/68 DHCP
69 TFTP
80 HTTP
110 POP3
123 NTP
143 IMAP
161/162 SNMP
443 HTTPS
445 SMB
993 IMAPS
995 POP3S
```

---

## 8. LAN, MAN, WAN and VPN

| Network | Coverage | Typical example |
|---|---|---|
| PAN | Personal area | Bluetooth connection |
| LAN | Room, building or campus | Office Ethernet |
| WLAN | Wireless local area | Wi-Fi network |
| CAN | Campus/corporate area | University network |
| MAN | City or metropolitan area | City-wide provider network |
| WAN | Large geographical area | Bank branch network or Internet |

### VPN

A **Virtual Private Network** creates a protected logical connection over an untrusted or shared network.

| VPN type | Typical use |
|---|---|
| Remote-access VPN | Connects an individual user to an organization |
| Site-to-site VPN | Connects two organizational networks |
| Intranet VPN | Connects sites within one organization |
| Extranet VPN | Provides controlled access to external partners |

A VPN may provide:

- Confidentiality through encryption
- Integrity protection
- Authentication
- Secure tunnelling

A VPN does not automatically make every endpoint or application secure.

---

## 9. Network Topologies

| Topology | Structure | Main advantage | Main disadvantage |
|---|---|---|---|
| Bus | All nodes share one backbone | Low cable requirement | Backbone failure affects the network |
| Star | Nodes connect to a central device | Easy management and fault isolation | Central-device failure affects the network |
| Ring | Nodes form a closed loop | Predictable access | A break can disrupt a basic ring |
| Mesh | Nodes have multiple interconnections | High redundancy | Expensive and complex |
| Tree | Hierarchical collection of stars | Scalable | Backbone/root dependency |
| Hybrid | Combination of topologies | Flexible | Complex design and maintenance |

### Mesh links formula

For a full mesh with $$n$$ nodes, the number of point-to-point links is:

$$
\frac{n(n-1)}{2}
$$

For example, six devices require:

$$
\frac{6(6-1)}{2}=15
$$

---

## 10. Transmission Media

Transmission media are divided into **guided** and **unguided** media.

### Guided media

| Medium | Important characteristics |
|---|---|
| Twisted pair | Low cost; common in Ethernet and telephony |
| Coaxial cable | Better shielding than twisted pair |
| Optical fibre | High bandwidth, long distance and immunity to electromagnetic interference |

### UTP versus STP

| UTP | STP |
|---|---|
| No additional metallic shielding | Includes shielding |
| Cheaper and easier to install | Better resistance to interference |
| Common in normal LAN environments | Useful in high-interference environments |

### Optical fibre

| Single-mode fibre | Multimode fibre |
|---|---|
| Small core | Larger core |
| Longer distance | Shorter distance |
| Higher bandwidth potential | More modal dispersion |
| Often uses laser | Often uses LED/VCSEL |

### Unguided media

| Medium | Characteristics |
|---|---|
| Radio waves | Broad coverage and may penetrate obstacles |
| Microwaves | Directional and generally require line of sight |
| Infrared | Short-range and does not normally penetrate walls |
| Satellite | Very large coverage but higher latency |

---

## 11. Switching Techniques

## Circuit switching

A dedicated path is established before communication begins.

- Fixed reserved resources
- Predictable communication after setup
- Inefficient when the circuit remains idle
- Traditionally associated with telephone networks

## Packet switching

Data is divided into packets that share network resources.

- Efficient use of links
- Variable delay may occur
- Used by IP networks and the Internet

### Datagram and virtual circuit

| Datagram | Virtual circuit |
|---|---|
| Each packet may be routed independently | A logical path is established |
| Packets may arrive out of order | Packets generally follow the same logical route |
| Connectionless approach | Connection-oriented logical approach |

## Message switching

The complete message is stored and forwarded at intermediate nodes. It requires substantial storage and can create high delay.

---

## 12. Multiplexing

**Multiplexing** allows multiple signals to share one communication medium.

| Technique | Basis of separation | Typical concept |
|---|---|---|
| FDM | Frequency bands | Radio/cable channels |
| TDM | Time slots | Digital communication |
| WDM | Light wavelengths | Optical fibre |
| CDM/CDMA | Unique codes | Wireless systems |
| Statistical TDM | Time assigned according to demand | More efficient dynamic use |

### Quick distinctions

- **FDM:** Different users get different frequency bands.
- **TDM:** Different users get different time slots.
- **WDM:** Different optical signals use different wavelengths.
- **CDMA:** Users share time and frequency but use different codes.
- **Statistical TDM:** Time slots are assigned dynamically based on demand.

---

## 13. Communication Modes

Communication modes describe the direction in which data can travel.

| Mode | Direction | Example |
|---|---|---|
| Simplex | One direction only | Keyboard to computer, traditional broadcast |
| Half-duplex | Both directions, but one at a time | Walkie-talkie |
| Full-duplex | Both directions simultaneously | Telephone call, switched Ethernet |

### Quick distinction

```text
Simplex:       A --------> B
Half-duplex:   A <-------> B, one direction at a time
Full-duplex:   A <=======> B, both directions simultaneously
```

### Serial versus parallel transmission

| Serial transmission | Parallel transmission |
|---|---|
| Sends bits one after another | Sends multiple bits simultaneously |
| Uses fewer communication lines | Uses multiple communication lines |
| Better for longer distances | Usually suitable for shorter distances |
| Lower interference and skew problems | May suffer from timing skew |
| Used by USB and modern network links | Traditionally used inside systems and older printer links |

### Asynchronous versus synchronous transmission

| Asynchronous | Synchronous |
|---|---|
| Data is commonly sent character by character | Data is commonly sent in blocks or frames |
| Uses start and stop bits | Uses synchronized timing |
| Simpler but has more overhead | More efficient for continuous high-volume transfer |
| Gaps between transmissions are permitted | Continuous or coordinated transmission |

### Baseband versus broadband

- **Baseband:** The entire medium's capacity is used by one digital signal at a time.
- **Broadband:** The medium is divided into multiple frequency channels.
- Traditional Ethernet is commonly described as a baseband technology.
- Cable television networks are common broadband examples.

---

## 14. Error Detection and Correction

Transmission errors occur when received bits differ from transmitted bits.

### Types of errors

| Error type | Meaning |
|---|---|
| Single-bit error | Exactly one bit is changed |
| Burst error | Two or more bits within a data unit are affected |

A burst error does not require every bit within the affected span to be incorrect.

### Parity checking

A parity bit is added so that the total number of 1s follows a chosen rule.

| Type | Rule |
|---|---|
| Even parity | Total number of 1s must be even |
| Odd parity | Total number of 1s must be odd |

**Limitation:** Simple parity reliably detects any odd number of bit errors, but it can miss an even number of bit errors. It does not correct errors.

### Two-dimensional parity

Two-dimensional parity adds parity for rows and columns. It provides better detection capability than single parity and can identify the location of some single-bit errors.

### Checksum

The sender:

1. Divides data into fixed-size words.
2. Adds the words using one's-complement arithmetic.
3. Complements the result to create the checksum.
4. Sends data with the checksum.

The receiver performs the corresponding calculation to detect corruption.

Checksums are used by protocols such as **TCP, UDP and IP**, although implementation details differ by protocol version.

### Cyclic Redundancy Check

**CRC** treats the bit sequence as a binary polynomial and performs modulo-2 division.

```text
Data bits + appended zeros
        divided by
Generator polynomial
        =
Quotient + remainder
```

The remainder is appended to the transmitted data. The receiver divides the received codeword by the same generator.

- Zero remainder generally indicates that no detectable error was found.
- CRC is particularly effective at detecting burst errors.
- Ethernet frames use a CRC-based **Frame Check Sequence**.
- CRC is an error-detection method, not normally an error-correction method.

### Hamming code

**Hamming code** adds redundant bits to detect and correct errors.

For $$m$$ data bits and $$r$$ redundant bits, the standard requirement is:

$$
2^r \geq m+r+1
$$

For 4 data bits:

$$
2^3 \geq 4+3+1
$$

Therefore, 3 redundant bits are required.

Hamming-code parity bits are placed at positions that are powers of two:

```text
1, 2, 4, 8, 16, ...
```

Basic Hamming code can correct a single-bit error. With an additional overall parity bit, **SECDED** can provide single-error correction and double-error detection.

### Error-control comparison

| Method | Detection | Correction |
|---|---|---|
| Simple parity | Limited | No |
| Two-dimensional parity | Better than simple parity | Limited cases |
| Checksum | Moderate | No |
| CRC | Strong burst-error detection | No |
| Hamming code | Detects and locates errors | Single-bit correction in basic form |

---

## 15. Flow Control

**Flow control** prevents a fast sender from overwhelming a slow receiver.

### Stop-and-Wait

The sender transmits one frame and waits for acknowledgment before sending the next.

```text
Sender ---- Frame 1 ----> Receiver
Sender <----- ACK 1 ----- Receiver
Sender ---- Frame 2 ----> Receiver
```

- Simple to implement
- Requires little receiver buffering
- Inefficient on links with high propagation delay
- Only one unacknowledged frame is normally in transit

### Sliding Window

The sender can transmit multiple frames before receiving acknowledgments.

- Better link utilization
- Uses sequence numbers
- The window controls the amount of unacknowledged data
- TCP uses a byte-oriented sliding-window mechanism

Flow control and congestion control are not identical:

| Flow control | Congestion control |
|---|---|
| Protects the receiver | Protects the network |
| Sender adapts to receiver capacity | Sender adapts to network conditions |
| Concerned with receiver buffer availability | Concerned with excessive traffic and network overload |

---

## 16. Automatic Repeat Request

**ARQ** combines error detection, acknowledgments, timeouts and retransmission.

### Stop-and-Wait ARQ

- Sender sends one frame.
- Sender waits for an acknowledgment.
- If acknowledgment does not arrive before timeout, the frame is retransmitted.
- Sequence numbers help detect duplicate frames.

### Go-Back-N ARQ

When an error or loss occurs:

- The receiver usually accepts only the next expected frame.
- The sender retransmits the erroneous or lost frame and all subsequent outstanding frames.
- The receiver window is typically 1.
- It requires less receiver buffering than Selective Repeat.

### Selective Repeat ARQ

When an error or loss occurs:

- Only the specific missing or damaged frames are retransmitted.
- The receiver can buffer correctly received out-of-order frames.
- It is more efficient but more complex than Go-Back-N.

### ARQ comparison

| Feature | Stop-and-Wait | Go-Back-N | Selective Repeat |
|---|---|---|---|
| Outstanding frames | One | Multiple | Multiple |
| Retransmission | One frame | Lost/error frame and later outstanding frames | Only missing/error frames |
| Receiver buffering | Minimal | Low | Higher |
| Efficiency | Lowest | Moderate | Highest |
| Complexity | Lowest | Moderate | Highest |

For an $$m$$-bit sequence number field:

- Maximum Go-Back-N sender-window size:

$$
2^m-1
$$

- Maximum Selective Repeat window size:

$$
2^{m-1}
$$

---

## 17. Medium Access Control

When multiple devices share a medium, access-control methods determine who may transmit.

### ALOHA

| Method | Transmission rule | Maximum theoretical efficiency |
|---|---|---:|
| Pure ALOHA | Transmit whenever data is ready | Approximately 18.4% |
| Slotted ALOHA | Transmit only at slot boundaries | Approximately 36.8% |

Slotted ALOHA reduces the collision window and is more efficient.

### CSMA

**Carrier Sense Multiple Access** requires a station to listen before transmitting.

- **1-persistent:** Transmit immediately when the channel becomes idle.
- **Non-persistent:** Wait for a random time when the channel is busy.
- **p-persistent:** In a slotted system, transmit with probability $$p$$ when the channel is idle.

### CSMA/CD

**Carrier Sense Multiple Access with Collision Detection** is associated with traditional shared, half-duplex Ethernet.

1. Listen to the channel.
2. Transmit if it is idle.
3. Detect a collision while transmitting.
4. Send a jam signal.
5. Wait using binary exponential backoff.
6. Retry.

Modern switched full-duplex Ethernet does not experience collisions and does not require CSMA/CD during normal full-duplex operation.

### CSMA/CA

**Carrier Sense Multiple Access with Collision Avoidance** is associated with IEEE 802.11 wireless LANs.

It may use:

- Interframe waiting periods
- Random backoff
- Acknowledgments
- RTS/CTS
- Network Allocation Vector

Wireless devices generally avoid collisions because reliable collision detection while transmitting is difficult.

### Collision domain recap

- Hub-based Ethernet: Collisions are possible.
- Half-duplex shared Ethernet: CSMA/CD is used.
- Full-duplex switched Ethernet: No collision domain contention.
- Wireless LAN: CSMA/CA is used.

---

## 18. Wireless Basics

## IEEE 802 standards

| Standard | Technology |
|---|---|
| IEEE 802.3 | Ethernet |
| IEEE 802.11 | Wireless LAN |
| IEEE 802.15 | Wireless personal-area networking |
| IEEE 802.16 | Broadband wireless access/WiMAX |

### Wi-Fi generations

| IEEE standard | Common band information | Key point |
|---|---|---|
| 802.11b | 2.4 GHz | Older, up to 11 Mbps nominal rate |
| 802.11a | 5 GHz | Older, up to 54 Mbps nominal rate |
| 802.11g | 2.4 GHz | Up to 54 Mbps nominal rate |
| 802.11n | 2.4/5 GHz | Introduced broad MIMO use |
| 802.11ac | Primarily 5 GHz | Wider channels and improved MIMO |
| 802.11ax | 2.4/5 GHz, with 6 GHz in Wi-Fi 6E | OFDMA and improved efficiency |

### Wireless terms

| Term | Meaning |
|---|---|
| SSID | Name identifying a wireless network |
| BSSID | Identifier generally associated with an access point radio/MAC |
| Access point | Connects wireless stations to a distribution network |
| Hotspot | Location or service providing wireless network access |
| Infrastructure mode | Devices communicate through an access point |
| Ad hoc mode | Devices communicate directly without an access point |
| Roaming | Moving between access points while retaining network connectivity |
| MIMO | Uses multiple antennas for improved capacity or reliability |

### Wireless security

| Mechanism | Security status |
|---|---|
| WEP | Obsolete and insecure |
| WPA | Transitional improvement over WEP |
| WPA2 | Commonly uses AES-based CCMP |
| WPA3 | Stronger modern protection and improved authentication |

**Exam fact:** WEP uses RC4 and has serious weaknesses. WPA2 with AES/CCMP is much stronger than WEP.

### Bluetooth, NFC and infrared

| Technology | Typical use |
|---|---|
| Bluetooth | Short-range peripheral and personal-area communication |
| NFC | Very short-range contactless communication |
| Infrared | Short-range line-of-sight communication |

---

## 19. Ethernet Fundamentals

Ethernet is standardized primarily under **IEEE 802.3**.

### Ethernet addresses

A standard MAC address is **48 bits** long and is commonly written as 12 hexadecimal digits.

```text
00:1A:2B:3C:4D:5E
```

| Address type | Meaning |
|---|---|
| Unicast | Identifies one interface |
| Broadcast | Delivered to all hosts in the broadcast domain |
| Multicast | Delivered to a selected group |

The Ethernet broadcast MAC address is:

```text
FF:FF:FF:FF:FF:FF
```

### Ethernet frame fields

A standard Ethernet frame contains:

- Destination MAC address
- Source MAC address
- Type/Length field
- Payload
- Frame Check Sequence

### Ethernet facts

- Minimum standard Ethernet frame size: **64 bytes**, from Destination MAC through FCS.
- Maximum standard Ethernet frame size: **1518 bytes**, excluding preamble and SFD.
- Standard Ethernet payload: **46 to 1500 bytes**.
- Standard Ethernet MTU: **1500 bytes**.
- FCS uses CRC for error detection.
- A switch forwards Ethernet frames using destination MAC addresses.

---

## 20. Important Networking Distinctions

### MAC address versus IP address versus port

| Identifier | Scope | Main purpose | Example |
|---|---|---|---|
| MAC address | Local network/link | Identifies an interface for frame delivery | `00:1A:2B:3C:4D:5E` |
| IP address | Internetwork | Identifies a logical host/interface location | `192.168.1.10` |
| Port number | Host/process | Identifies an application process or service | 443 |

A complete transport communication endpoint is commonly identified by a **socket**, which combines an IP address with a port number.

### Bandwidth, throughput and latency

| Term | Meaning |
|---|---|
| Bandwidth | Maximum theoretical capacity of a communication channel |
| Throughput | Actual data-transfer rate achieved |
| Goodput | Useful application data delivered per unit time |
| Latency | Time required for data to travel from source to destination |
| Jitter | Variation in packet delay |
| Packet loss | Packets that fail to reach their destination |

### Unicast, broadcast, multicast and anycast

| Type | Communication pattern |
|---|---|
| Unicast | One sender to one receiver |
| Broadcast | One sender to all devices in a broadcast domain |
| Multicast | One sender to an interested group |
| Anycast | One sender to one of several possible receivers, usually the nearest by routing |

IPv6 does not use broadcast; it uses multicast and other addressing mechanisms.

---

## 21. High-Yield Direct Facts

1. **OSI has seven layers; TCP/IP is commonly represented with four layers.**
2. **Transport-layer identifiers are port numbers.**
3. **Network-layer logical addressing uses IP addresses.**
4. **Data Link-layer local delivery uses MAC addresses.**
5. **A hub works at Layer 1 and forwards signals to all ports.**
6. **A switch primarily works at Layer 2 and uses a MAC table.**
7. **A router works at Layer 3 and separates broadcast domains.**
8. **TCP is connection-oriented; UDP is connectionless.**
9. **TCP header minimum is 20 bytes; UDP header is 8 bytes.**
10. **DNS uses port 53 over UDP and TCP.**
11. **DHCP uses UDP ports 67 and 68.**
12. **ARP resolves an IPv4 address to a local MAC address.**
13. **ICMP does not use TCP or UDP ports.**
14. **SSH uses TCP port 22; Telnet uses TCP port 23.**
15. **HTTP uses port 80; HTTPS uses port 443.**
16. **SMTP sends email; POP3 and IMAP retrieve or synchronize email.**
17. **SNMP queries use UDP 161; traps use UDP 162.**
18. **A VLAN creates a separate broadcast domain.**
19. **CSMA/CD is associated with shared half-duplex Ethernet.**
20. **CSMA/CA is associated with wireless LANs.**
21. **CRC is strong for burst-error detection.**
22. **Hamming code can correct a single-bit error in its basic form.**
23. **Go-Back-N retransmits the lost frame and later outstanding frames.**
24. **Selective Repeat retransmits only missing or damaged frames.**
25. **Full-duplex allows simultaneous communication in both directions.**
26. **Optical fibre is immune to electromagnetic interference.**
27. **Packet switching is used by IP networks.**
28. **WDM is used with optical-fibre wavelengths.**
29. **IEEE 802.3 represents Ethernet; IEEE 802.11 represents WLAN.**
30. **A standard MAC address is 48 bits.**

---

## 22. Common Exam Traps

- **DNS is not UDP-only.** Normal queries commonly use UDP, but DNS can also use TCP.
- **ARP does not resolve a domain name.** DNS resolves names; ARP resolves local IPv4 addresses to MAC addresses.
- **A switch does not normally separate broadcast domains.** Routers and VLANs do.
- **A switch learns from the source MAC address**, then forwards based on the destination MAC address.
- **HTTPS is not a separate Transport-layer protocol.** It is HTTP protected by TLS, normally over TCP.
- **SFTP is not FTPS.** SFTP operates through SSH; FTPS is FTP protected by TLS.
- **ICMP has no port number.** Ports belong to Transport-layer protocols such as TCP and UDP.
- **UDP is not always unreliable at the application level.** The protocol itself does not guarantee delivery, but applications may add reliability.
- **Full-duplex Ethernet does not use collision detection** in ordinary switched operation.
- **Flow control and congestion control differ.** One protects the receiver; the other protects the network.
- **Error detection is not error correction.** CRC detects errors but does not normally correct them.
- **A remote host's MAC address is not required by the sender.** The sender uses the default gateway's MAC address.
- **WEP is not secure**, even if a long key is configured.
- **Bandwidth is not the same as throughput.**
- **A repeater regenerates a signal; a router selects routes.**

---

## 23. Closed-Book Active Recall

Answer without looking at the notes.

### OSI and devices

1. Write all seven OSI layers in order.
2. State the PDU of Layers 1, 2, 3 and 4.
3. Which layer performs routing?
4. Which layer handles framing?
5. Which layer performs segmentation?
6. Which OSI layers are merged into the TCP/IP Application layer?
7. At which primary layers do hub, switch and router operate?
8. Which device separates broadcast domains?
9. From which field does a switch learn its MAC table?
10. What happens to an unknown unicast frame?

### TCP, UDP and protocols

11. Give four differences between TCP and UDP.
12. Write the TCP three-way handshake.
13. What is the minimum TCP-header size?
14. What is the UDP-header size?
15. Name three TCP applications and three UDP applications.
16. Differentiate FTP, SFTP, FTPS and TFTP.
17. Differentiate POP3 and IMAP.
18. Which protocol securely replaces Telnet?
19. Which protocol synchronizes system clocks?
20. Which protocol is used for directory access?

### Core services and ports

21. Write the DHCP DORA sequence.
22. State DHCP server and client ports.
23. What does ARP resolve?
24. What address is resolved for a remote destination?
25. Name four ICMP message types.
26. State SNMP query and trap ports.
27. What is the purpose of an MIB?
28. Recall at least 15 common ports.
29. Which DNS record maps a name to IPv6?
30. Which DNS record identifies a mail server?

### Media, switching and access

31. Differentiate circuit and packet switching.
32. Differentiate FDM, TDM, WDM and CDMA.
33. Differentiate simplex, half-duplex and full-duplex.
34. Compare single-mode and multimode fibre.
35. Which medium is immune to electromagnetic interference?
36. Differentiate CSMA/CD and CSMA/CA.
37. Where is collision detection used?
38. Why is collision avoidance used in wireless networks?
39. What is the difference between infrastructure and ad hoc mode?
40. What do SSID and BSSID represent?

### Error and flow control

41. State the limitation of a parity bit.
42. Which method is particularly effective for burst-error detection?
43. State the Hamming-code redundancy condition.
44. Differentiate Stop-and-Wait, Go-Back-N and Selective Repeat.
45. Differentiate flow control and congestion control.
46. State the maximum window size for Go-Back-N with $$m$$ sequence bits.
47. State the maximum Selective Repeat window size.
48. What is SECDED?
49. What does an Ethernet FCS perform?
50. Why is Stop-and-Wait inefficient on long-delay links?

---

## 24. Port Recall Drill

Fill these from memory before checking the answer line.

```text
FTP data      ___
FTP control   ___
SSH           ___
Telnet        ___
SMTP          ___
DNS           ___
DHCP server   ___
DHCP client   ___
TFTP          ___
HTTP          ___
POP3          ___
NTP           ___
IMAP          ___
SNMP query    ___
SNMP trap     ___
HTTPS         ___
SMB           ___
SMTP submit   ___
IMAPS         ___
POP3S         ___
RDP           ___
```

### Answer line

```text
20, 21, 22, 23, 25, 53, 67, 68, 69, 80, 110,
123, 143, 161, 162, 443, 445, 587, 993, 995, 3389
```

### Reverse recall

Write the service without checking:

```text
22   -> ________
53   -> ________
67   -> ________
68   -> ________
80   -> ________
110  -> ________
123  -> ________
143  -> ________
161  -> ________
162  -> ________
443  -> ________
445  -> ________
993  -> ________
995  -> ________
```

---

## 25. Protocol-to-Layer Drill

Complete from memory.

| Item | Correct layer |
|---|---|
| HTTP | ________ |
| TCP | ________ |
| UDP | ________ |
| IP | ________ |
| ICMP | ________ |
| Ethernet | ________ |
| Router | ________ |
| Switch | ________ |
| Hub | ________ |
| MAC address | ________ |
| Port number | ________ |
| Encryption/compression in OSI | ________ |

### Answers

| Item | Correct layer |
|---|---|
| HTTP | Application |
| TCP | Transport |
| UDP | Transport |
| IP | Network |
| ICMP | Network |
| Ethernet | Data Link/Physical specifications |
| Router | Network |
| Switch | Data Link |
| Hub | Physical |
| MAC address | Data Link |
| Port number | Transport |
| Encryption/compression in OSI | Presentation |

---

## 26. Day 3 Practice Execution

Complete the **90-question Networks Core test in 72 minutes** after notes and active recall.

### Recommended blocks

| Block | Questions | Time | Focus |
|---|---:|---:|---|
| Block 1 | 30 | 24 minutes | OSI, TCP/IP, devices and TCP/UDP |
| Block 2 | 30 | 24 minutes | Protocols, services and ports |
| Block 3 | 30 | 24 minutes | Media, switching, multiplexing, errors and wireless |

Do not check explanations between questions within a timed block.

### Review every response classified as

- **Wrong:** The selected answer was incorrect.
- **Guessed-correct:** The selected answer was correct, but the concept was uncertain.
- **Slow-correct:** The answer was correct but took too long.
- **Unattempted:** The question could not be solved confidently.
- **High-confidence wrong:** The selected answer was wrong despite strong confidence.

### Error types

| Error type | Meaning |
|---|---|
| Concept gap | Rule or concept was not understood |
| Fact-recall gap | Port, layer, standard or definition was forgotten |
| Confusion pair | Two similar concepts were mixed |
| Question-reading error | Keyword, exception or negative wording was missed |
| Overthinking | A direct fact was changed without evidence |
| Time-pressure error | Correct method was known but execution was rushed |
| Blind guess | Option selected without elimination; prohibited by the plan |

---

## 27. Error-Log Template

```markdown
| Q. No. | Subtopic | Result | Confidence | Time | Error type | Correct concept | Retest |
|---:|---|---|---|---:|---|---|---|
|  |  | Wrong/Guessed-correct/Slow-correct | Low/Medium/High |  |  |  | D+1/D+3/D+7 |
```

For every wrong or guessed-correct answer, record one concise correction:

```text
Wrong belief:
Correct rule:
Why my option failed:
One comparison fact:
Retest date:
```

### Result tracker

```markdown
| Metric | Block 1 | Block 2 | Block 3 | Total |
|---|---:|---:|---:|---:|
| Attempted |  |  |  |  |
| Correct |  |  |  |  |
| Wrong |  |  |  |  |
| Unattempted |  |  |  |  |
| Guessed-correct |  |  |  |  |
| Accuracy |  |  |  |  |
| Average time/question |  |  |  |  |
```

Calculate accuracy as:

$$
\text{Accuracy}=\frac{\text{Correct}}{\text{Attempted}}\times 100
$$

For the direct-fact accuracy gate:

$$
\text{Direct-fact accuracy}=
\frac{\text{Correct direct-fact questions}}
{\text{Attempted direct-fact questions}}\times 100
$$

---

## 28. Spaced-Revision Schedule

| Revision | Task |
|---|---|
| Same day | Review every wrong and guessed-correct answer |
| D+1 | Recall OSI layers, devices, TCP/UDP and all common ports |
| D+3 | Retest wrong questions and rewrite protocol-layer mapping |
| D+7 | Complete a mixed Networks recall test |
| D+14 | Review only unresolved and repeated errors |

Each revision must prioritize:

1. High-confidence wrong answers
2. Repeated confusion pairs
3. Ports and protocol-layer facts
4. Slow questions
5. Remaining low-confidence concepts

---

## 29. Day 3 Maintenance Work

The day is not complete without the three maintenance sections.

| Section | Topics | Target | Time |
|---|---|---:|---:|
| Reasoning | Blood Relations and Direction Sense | 40 questions | 50 minutes |
| Quantitative Aptitude | Simplification, percentage and fraction conversion | 40 questions | 60 minutes |
| English | Pronouns, modifiers and one short RC passage | 25 questions | 45 minutes |

Review all wrong and guessed-correct responses from these sections as well.

---

## 30. Final Completion Gate

Mark Day 3 complete only when every item below is satisfied.

```markdown
- [ ] Completed concise notes for all assigned Networks subtopics.
- [ ] Recalled the seven OSI layers without notes.
- [ ] Mapped protocols and devices to their correct layers.
- [ ] Recalled at least 15 common port numbers.
- [ ] Explained TCP versus UDP with suitable use cases.
- [ ] Completed 90 Networks MCQs in three timed blocks.
- [ ] Achieved at least 85% accuracy on direct network facts.
- [ ] Reviewed every wrong answer.
- [ ] Reviewed every guessed-correct answer.
- [ ] Updated the error log.
- [ ] Scheduled D+1, D+3 and D+7 revisions.
- [ ] Completed 40 Reasoning questions.
- [ ] Completed 40 Quantitative Aptitude questions.
- [ ] Completed 25 English questions and one RC passage.
```

If direct network-fact accuracy is below **85%**, Day 3 requires a repair block:

1. Revise only failed fact categories for 20 minutes.
2. Perform closed-book recall for 10 minutes.
3. Attempt a 20-question targeted retest.
4. Review all wrong and guessed-correct answers again.
5. Do not use blind guessing.
