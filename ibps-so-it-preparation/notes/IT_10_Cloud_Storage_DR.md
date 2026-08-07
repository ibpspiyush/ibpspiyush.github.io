# IT_10 - Cloud, Virtualization, Storage, Backup and Disaster Recovery

> **IBPS SO IT Officer - Prelims | Week 1, Day 7**  
> **Objective:** Cloud computing, virtualization, storage systems, backup methods, availability, business continuity aur disaster recovery ka concise, exam-focused first pass.

---

## 1. Cloud Computing Fundamentals

**Cloud computing** network ke through configurable computing resources ko on-demand access karne ka model hai.

Common resources:

- Servers
- Storage
- Databases
- Networking
- Applications
- Analytics
- Development platforms

### 1.1 Essential Cloud Characteristics

| Characteristic | Meaning |
|---|---|
| **On-demand self-service** | User manual provider interaction ke bina resources provision kar sakta hai |
| **Broad network access** | Resources network ke through standard devices se available hote hain |
| **Resource pooling** | Provider shared pool se multiple consumers ko resources allocate karta hai |
| **Rapid elasticity** | Demand ke according resources rapidly increase/decrease ho sakte hain |
| **Measured service** | Usage monitor, meter aur bill kiya ja sakta hai |

> **Exam trap:** Virtualization cloud ka important enabler hai, lekin virtualization aur cloud computing same concept nahi hain.

### 1.2 Cloud Benefits

- **Scalability:** Workload growth handle karna.
- **Elasticity:** Demand ke according resources automatically adjust karna.
- **Cost efficiency:** Upfront hardware cost reduce ho sakti hai.
- **Availability:** Redundant infrastructure use ki ja sakti hai.
- **Global access:** Network connectivity ke through remote access.
- **Faster provisioning:** Resources quickly deploy hote hain.
- **Managed services:** Provider infrastructure maintenance handle kar sakta hai.

### 1.3 Cloud Risks

- Vendor lock-in
- Internet dependency
- Data privacy concerns
- Compliance challenges
- Misconfiguration
- Service outage
- Uncontrolled cost growth
- Shared-responsibility misunderstanding

---

## 2. Service Models

### 2.1 IaaS

**IaaS - Infrastructure as a Service** virtualized infrastructure provide karta hai.

Provider generally manages:

- Physical servers
- Storage hardware
- Networking hardware
- Virtualization layer

Customer generally manages:

- Operating system
- Middleware
- Runtime
- Applications
- Data

Examples include virtual machines, virtual networks aur block storage.

### 2.2 PaaS

**PaaS - Platform as a Service** application development aur deployment platform provide karta hai.

Provider generally manages:

- Infrastructure
- Operating system
- Middleware
- Runtime

Customer generally manages:

- Application
- Application data

### 2.3 SaaS

**SaaS - Software as a Service** complete application internet ke through deliver karta hai.

Provider application stack ka majority manage karta hai. User application ko configure aur use karta hai.

Examples:

- Webmail
- Online office suites
- CRM applications
- Collaboration tools

### 2.4 Service-Model Comparison

| Model | Customer Mainly Manages | Provider Mainly Manages |
|---|---|---|
| **On-premises** | Entire stack | Nothing |
| **IaaS** | OS, middleware, applications, data | Hardware and virtualization |
| **PaaS** | Applications and data | Infrastructure, OS, middleware, runtime |
| **SaaS** | Usage, configuration and data governance | Complete application stack |

Memory rule:

```text
IaaS = Rent infrastructure
PaaS = Rent development platform
SaaS = Use finished software
```

> **Exam trap:** Customer ki security responsibility SaaS mein disappear nahi hoti. Identity, access, data classification aur secure configuration ab bhi important hain.

---

## 3. Cloud Deployment Models

| Model | Description | Typical Use |
|---|---|---|
| **Public cloud** | Provider infrastructure multiple customers ko serve karti hai | Flexible and scalable workloads |
| **Private cloud** | One organization ke exclusive use ke liye | Greater control and customization |
| **Hybrid cloud** | Private/on-premises aur public cloud integration | Sensitive data plus elastic workloads |
| **Community cloud** | Similar requirements wali organizations share karti hain | Government, healthcare or regulated groups |

### 3.1 Multi-Cloud

**Multi-cloud** ka meaning multiple cloud providers ki services use karna hai.

Potential benefits:

- Vendor dependency reduce karna
- Best service per workload choose karna
- Geographic or regulatory requirements
- Resilience options

Challenges:

- Management complexity
- Skill requirements
- Inconsistent security controls
- Data movement cost

> **Difference:** **Hybrid cloud** deployment environments ko combine karta hai; **multi-cloud** multiple cloud providers ko use karta hai.

---

## 4. Scalability and Elasticity

| Scalability | Elasticity |
|---|---|
| Workload growth handle karne ki capacity | Demand ke according resources dynamically adjust karna |
| Planned ya manual ho sakti hai | Often automatic and rapid |
| Long-term capacity focus | Short-term demand variation focus |

### 4.1 Vertical Scaling

Existing machine ki capacity increase karna:

- More CPU
- More RAM
- More storage

Also called **scale up**.

### 4.2 Horizontal Scaling

Additional machines or instances add karna.

Also called **scale out**.

| Vertical Scaling | Horizontal Scaling |
|---|---|
| Existing system stronger banta hai | More systems add hote hain |
| Simpler architecture ho sakti hai | Better distributed scalability |
| Hardware limit hoti hai | Application distribution required |
| Single-system failure risk remain kar sakta hai | Redundancy improve ho sakti hai |

---

## 5. Virtualization Fundamentals

**Virtualization** physical computing resources ka logical ya virtual representation create karti hai.

It enables:

- Multiple virtual machines on one host
- Hardware consolidation
- Isolation
- Rapid provisioning
- Testing and development
- Migration and recovery

### 5.1 Virtual Machine

A **virtual machine**, or VM, software-based computer environment hai jo virtual hardware par operating system aur applications run karta hai.

Each VM generally has:

- Virtual CPU
- Virtual memory
- Virtual disk
- Virtual network interface
- Guest operating system

### 5.2 Host and Guest

- **Host:** Physical system jahan virtualization run hoti hai.
- **Guest:** VM ke andar running operating system.
- **Hypervisor:** VMs create aur manage karne wali layer.

---

## 6. Hypervisor Types

### 6.1 Type 1 Hypervisor

**Type 1**, or bare-metal hypervisor, directly physical hardware par run karta hai.

Characteristics:

- Better performance
- Enterprise data centers mein common
- Stronger isolation and control
- Host OS ki requirement nahi

Examples:

- VMware ESXi
- Microsoft Hyper-V Server
- Xen
- KVM is commonly treated as a Type 1 hypervisor because it integrates with the Linux kernel

### 6.2 Type 2 Hypervisor

**Type 2**, or hosted hypervisor, host operating system ke upar application ki tarah run karta hai.

Examples:

- Oracle VirtualBox
- VMware Workstation
- Parallels Desktop

### 6.3 Comparison

| Type 1 | Type 2 |
|---|---|
| Hardware par directly runs | Host OS ke upar runs |
| Bare-metal | Hosted |
| Enterprise/server use common | Desktop/testing use common |
| Lower overhead generally | Additional host-OS overhead |

> **High-frequency trap:** Type 1 hardware par directly run karta hai; Type 2 ko host operating system chahiye.

---

## 7. Virtualization Types

| Type | Virtualized Resource |
|---|---|
| **Server virtualization** | One physical server into multiple VMs |
| **Storage virtualization** | Multiple storage devices into logical storage pool |
| **Network virtualization** | Logical networks over physical infrastructure |
| **Desktop virtualization** | Desktop environment centrally host hota hai |
| **Application virtualization** | Application isolated environment mein run hoti hai |
| **OS-level virtualization** | Isolated containers same kernel share karte hain |

### 7.1 Full Virtualization

Guest OS ko generally modification ki requirement nahi hoti. Hypervisor complete hardware environment emulate/present karta hai.

### 7.2 Para-Virtualization

Guest OS hypervisor-aware hota hai aur optimized interfaces use kar sakta hai.

### 7.3 Hardware-Assisted Virtualization

Processor virtualization extensions hypervisor ko support karti hain.

Examples:

- Intel VT-x
- AMD-V

---

## 8. Containers and Virtual Machines

A **container** application aur its dependencies ko isolated environment mein package karta hai, but generally host OS kernel share karta hai.

| Virtual Machine | Container |
|---|---|
| Complete guest OS include karta hai | Host kernel share karta hai |
| Heavier | Lightweight |
| Slower startup | Fast startup |
| Strong OS-level isolation | Process-level isolation |
| Different guest OS kernels possible | Host-kernel compatibility required |
| More resource consumption | Higher deployment density |

### 8.1 Container Image

**Image** read-only template hoti hai jisse containers create hote hain.

### 8.2 Container

**Container** image ka running instance hai.

### 8.3 Container Orchestration

Container orchestration tools automate:

- Deployment
- Scaling
- Service discovery
- Load balancing
- Recovery
- Rolling updates

**Kubernetes** widely used container-orchestration platform hai.

> **Exam trap:** Docker container technology hai; Kubernetes mainly container orchestration ke liye use hota hai.

---

## 9. Virtualization Operations

### 9.1 Snapshot

A **snapshot** VM ya storage state ka point-in-time record hota hai.

Uses:

- Short-term rollback
- Testing before changes
- Patch failure recovery

Limitations:

- Long-term backup ka complete substitute nahi
- Same underlying storage failure se snapshot bhi lose ho sakta hai
- Long-lived snapshots performance affect kar sakte hain

### 9.2 Cloning

**Clone** VM ki separate copy create karta hai.

- **Full clone:** Independent copy.
- **Linked clone:** Parent image par dependent ho sakta hai.

### 9.3 Live Migration

Running VM ko minimal downtime ke saath one physical host se another host par move karna.

Uses:

- Hardware maintenance
- Load balancing
- Failure avoidance

### 9.4 VM Sprawl

Uncontrolled VM creation ke karan unused ya unmanaged VMs accumulate hona **VM sprawl** kehlata hai.

Risks:

- Cost increase
- Security gaps
- Resource wastage
- Patch-management complexity

---

## 10. Cloud Resource Concepts

### 10.1 Region

A **region** distinct geographic area hoti hai jahan cloud provider infrastructure operate karta hai.

### 10.2 Availability Zone

An **availability zone** region ke andar isolated infrastructure location hoti hai.

Multiple zones ka use:

- Higher availability
- Fault isolation
- Disaster resilience within a region

### 10.3 Edge Location

**Edge location** users ke closer content or services deliver karne ke liye use hoti hai.

Common use:

- CDN caching
- Low-latency delivery
- Edge computing

> **Exam distinction:** Region geographic area hai; availability zone region ke andar isolated location hai.

---

## 11. Load Balancing and Auto Scaling

### 11.1 Load Balancer

Load balancer incoming requests ko multiple servers ke beech distribute karta hai.

Benefits:

- Availability
- Scalability
- Better resource utilization
- Failed instance se traffic redirect karna

Common algorithms:

- Round robin
- Weighted round robin
- Least connections
- IP hash
- Least response time

### 11.2 Auto Scaling

Auto scaling demand, metrics ya schedules ke according instances increase ya decrease karta hai.

Possible triggers:

- CPU utilization
- Memory utilization
- Request count
- Queue length
- Scheduled traffic pattern

> Load balancing traffic distribute karta hai; auto scaling resource count adjust karta hai.

---

## 12. Serverless Computing

**Serverless computing** mein provider underlying infrastructure provisioning, scaling aur maintenance manage karta hai.

Customer application code ya functions par focus karta hai.

### 12.1 Function as a Service

**FaaS - Function as a Service** events ke response mein short-lived functions execute karta hai.

Benefits:

- Automatic scaling
- Pay-per-execution model
- No direct server management
- Rapid event-driven development

Limitations:

- Cold-start latency
- Execution-time limits
- Vendor dependency
- Stateless design constraints

> **Exam trap:** Serverless ka matlab servers absent nahi hain. Servers provider manage karta hai.

---

## 13. Shared Responsibility Model

Cloud security responsibility provider aur customer ke beech divide hoti hai.

### Provider Responsibility

Often called **security of the cloud**:

- Physical data center
- Physical network
- Physical hosts
- Core service infrastructure

### Customer Responsibility

Often called **security in the cloud**:

- Identity and access management
- Data protection
- Application security
- Configuration
- Guest OS patching in many IaaS cases
- Network-access rules
- Credential management

Responsibility service model ke according change hoti hai.

| Area | IaaS | PaaS | SaaS |
|---|---|---|---|
| Physical infrastructure | Provider | Provider | Provider |
| Hypervisor | Provider | Provider | Provider |
| Guest OS | Customer | Provider | Provider |
| Application | Customer | Customer | Provider |
| Data and access governance | Customer | Customer | Customer |

---

## 14. Cloud Security Basics

Important controls:

- Identity and access management
- Multi-factor authentication
- Least privilege
- Encryption at rest and in transit
- Network segmentation
- Security groups and firewalls
- Logging and monitoring
- Key management
- Backup and recovery
- Patch management
- Secure configuration
- Data-loss prevention

### 14.1 Data States

| State | Meaning | Common Protection |
|---|---|---|
| **Data at rest** | Storage mein saved data | Disk/database encryption |
| **Data in transit** | Network par moving data | TLS, VPN |
| **Data in use** | Memory/processing mein active data | Access control and secure processing |

### 14.2 Cloud Misconfiguration

Common examples:

- Publicly exposed storage
- Overly permissive access
- Default credentials
- Open network ports
- Disabled logging
- Unencrypted sensitive data

> **Exam fact:** Cloud breaches ka common cause insecure configuration aur weak access control ho sakta hai, sirf provider infrastructure failure nahi.

---

## 15. Storage Fundamentals

Storage systems data ko persistently store karte hain.

Main categories:

- Direct-attached storage
- Network-attached storage
- Storage area network
- Block storage
- File storage
- Object storage

### 15.1 DAS

**DAS - Direct-Attached Storage** directly one computer/server se connected hota hai.

Examples:

- Internal disk
- External USB drive
- Directly attached disk enclosure

Advantages:

- Simple
- Low cost
- Low latency

Limitations:

- Limited sharing
- Scalability constraints
- Server dependency

### 15.2 NAS

**NAS - Network-Attached Storage** network par file-level storage provide karta hai.

Common protocols:

- NFS
- SMB/CIFS

Uses:

- Shared folders
- File sharing
- User directories
- Team documents

### 15.3 SAN

**SAN - Storage Area Network** dedicated high-speed network ke through block-level storage provide karta hai.

Common technologies:

- Fibre Channel
- iSCSI

Uses:

- Databases
- Enterprise servers
- High-performance storage
- Virtualization clusters

### 15.4 DAS, NAS and SAN Comparison

| DAS | NAS | SAN |
|---|---|---|
| Directly attached | Network file storage | Dedicated block-storage network |
| Usually one host focused | File-level access | Block-level access |
| Simple and inexpensive | Easy file sharing | High performance and scalability |
| Limited centralized sharing | NFS/SMB common | Fibre Channel/iSCSI common |

---

## 16. Block, File and Object Storage

### 16.1 Block Storage

Data fixed-size blocks mein store hota hai.

Characteristics:

- Operating system ko raw disk-like volume dikhta hai
- Low latency
- Databases and VM disks ke liye suitable
- File system customer/host manage kar sakta hai

### 16.2 File Storage

Data hierarchical files aur directories mein organize hota hai.

Characteristics:

- Familiar folder structure
- Shared file access
- NFS or SMB use ho sakta hai

### 16.3 Object Storage

Data objects ke form mein store hota hai.

Each object generally includes:

- Data
- Metadata
- Unique identifier

Characteristics:

- Massive scalability
- Flat namespace
- API/HTTP-based access common
- Backups, media aur unstructured data ke liye suitable

### 16.4 Comparison

| Block Storage | File Storage | Object Storage |
|---|---|---|
| Blocks | Files and directories | Objects with metadata |
| Low-level disk access | Hierarchical path access | Unique ID/API access |
| VM and database workloads | Shared file systems | Backups, archives, media |
| Highly structured by host file system | User-friendly hierarchy | Highly scalable |

> **Exam trap:** Object storage traditional disk ki tarah raw block access generally provide nahi karta.

---

## 17. HDD, SSD and Tape

| Medium | Strength | Limitation | Typical Use |
|---|---|---|---|
| **HDD** | Large capacity at lower cost | Mechanical and slower | General bulk storage |
| **SSD** | Fast and no moving parts | Higher cost per unit | OS, database, high-performance workload |
| **Magnetic tape** | Low-cost long-term retention | Slow sequential access | Archival and offline backup |

### 17.1 Sequential and Random Access

- **Tape:** Primarily sequential access.
- **Disk and SSD:** Random access support karte hain.

> **Exam fact:** Tape archival ke liye useful hai because it supports high capacity, long retention aur offline storage.

---

## 18. RAID Fundamentals

**RAID - Redundant Array of Independent Disks** multiple disks ko performance, capacity ya redundancy ke liye combine karta hai.

> RAID backup ka substitute nahi hai.

### 18.1 RAID 0

- Striping
- Minimum 2 disks
- No redundancy
- High performance
- One disk failure se entire array fail ho sakta hai

### 18.2 RAID 1

- Mirroring
- Minimum 2 disks
- High redundancy
- Usable capacity roughly 50%
- Read performance improve ho sakti hai

### 18.3 RAID 5

- Block-level striping with distributed parity
- Minimum 3 disks
- One disk failure tolerate karta hai
- Good capacity efficiency
- Write penalty due to parity

### 18.4 RAID 6

- Distributed double parity
- Minimum 4 disks
- Two simultaneous disk failures tolerate karta hai
- RAID 5 se higher write overhead

### 18.5 RAID 10

- Mirroring plus striping
- Minimum 4 disks
- High performance and redundancy
- Usable capacity roughly 50%
- Multiple failures tolerate kar sakta hai, depending on affected mirror pairs

### 18.6 RAID Comparison

| RAID | Technique | Minimum Disks | Failure Tolerance |
|---|---|---:|---:|
| **RAID 0** | Striping | 2 | 0 disks |
| **RAID 1** | Mirroring | 2 | 1 disk per mirror set |
| **RAID 5** | Striping plus single parity | 3 | 1 disk |
| **RAID 6** | Striping plus double parity | 4 | 2 disks |
| **RAID 10** | Mirroring plus striping | 4 | Depends on failed mirror pairs |

Memory rules:

```text
RAID 0 = Speed, zero redundancy
RAID 1 = Mirror
RAID 5 = One parity failure tolerance
RAID 6 = Two parity failure tolerance
RAID 10 = Mirror + stripe
```

---

## 19. Backup Fundamentals

A **backup** production data ki separate recoverable copy hoti hai.

Backup goals:

- Accidental deletion recovery
- Hardware failure recovery
- Corruption recovery
- Ransomware recovery
- Disaster recovery
- Regulatory retention

### 19.1 Full Backup

Selected data ki complete copy.

Advantages:

- Fast and simple restoration
- Self-contained backup set

Limitations:

- More storage
- Longer backup time

### 19.2 Incremental Backup

Last backup ke baad changed data copy karta hai, whether last backup full tha ya incremental.

Advantages:

- Fast backup
- Less storage

Limitations:

- Restore ke liye last full plus all subsequent incrementals chahiye
- Restore comparatively slower and complex

### 19.3 Differential Backup

Last full backup ke baad changed data copy karta hai.

Advantages:

- Restore ke liye last full plus latest differential chahiye
- Incremental se restore simpler

Limitations:

- Daily backup size increase hota hai until next full backup
- Incremental se more storage use karta hai

### 19.4 Backup-Type Comparison

| Type | Copies Changes Since | Backup Speed | Restore Requirement |
|---|---|---|---|
| **Full** | Complete selected dataset | Slowest | Latest full |
| **Incremental** | Most recent backup | Fastest | Full plus every incremental |
| **Differential** | Most recent full | Medium | Full plus latest differential |

### 19.5 Example

Assume Sunday ko full backup hua:

| Day | Incremental Backup | Differential Backup |
|---|---|---|
| Monday | Monday changes | Monday changes |
| Tuesday | Tuesday changes only | Monday plus Tuesday changes |
| Wednesday | Wednesday changes only | Monday through Wednesday changes |

> **High-frequency trap:** Incremental last backup se changes leta hai; differential last **full** backup se changes leta hai.

---

## 20. Other Backup Methods

### 20.1 Mirror Backup

Source ka exact current copy maintain karta hai.

Risk:

- Source se deleted/corrupted data mirror mein replicate ho sakta hai.
- Historical versions necessarily available nahi hote.

### 20.2 Snapshot

Point-in-time storage state preserve karta hai.

- Fast creation
- Quick rollback
- Same storage system par dependent ho sakta hai
- Independent backup ka replacement nahi

### 20.3 Continuous Data Protection

**CDP** data changes continuously or nearly continuously capture karta hai.

Benefits:

- Very low potential data loss
- Multiple recovery points

### 20.4 Image-Based Backup

Entire system image capture karta hai, including:

- OS
- Applications
- Configuration
- Data

Bare-metal recovery ke liye useful ho sakta hai.

---

## 21. Backup Storage Strategies

### 21.1 3-2-1 Rule

Maintain:

- **3** copies of data
- **2** different storage media
- **1** copy off-site

Improved versions ransomware resilience ke liye offline ya immutable copy include kar sakti hain.

### 21.2 Off-Site Backup

Backup primary location se geographically separate location par store hota hai.

Protects against:

- Fire
- Flood
- Theft
- Site-wide disaster

### 21.3 Offline Backup

Backup normal production network se disconnected rehta hai.

Also called **air-gapped backup** in appropriate implementations.

### 21.4 Immutable Backup

Defined retention period ke during backup modify ya delete nahi kiya ja sakta.

Useful against:

- Ransomware
- Malicious deletion
- Accidental alteration

> **Exam trap:** Replication availability improve karti hai, but backup ki historical recovery capability automatically provide nahi karti.

---

## 22. Backup Lifecycle

A reliable backup process includes:

1. Data identify and classify karna.
2. Backup type and frequency select karna.
3. Retention period define karna.
4. Backup encrypt karna.
5. Separate location par copy maintain karna.
6. Backup-job success monitor karna.
7. Restore testing perform karna.
8. Expired backups securely dispose karna.

> Backup successful report hona enough nahi hai. **Restore testing** recovery capability verify karta hai.

---

## 23. Recovery Objectives

### 23.1 Recovery Point Objective

**RPO** maximum acceptable data-loss period define karta hai.

Example:

- RPO = 30 minutes
- Organization maximum 30 minutes ka recent data lose karna accept kar sakti hai

Lower RPO generally requires:

- More frequent backups
- Replication
- Continuous protection
- Higher cost

### 23.2 Recovery Time Objective

**RTO** disruption ke baad service restore karne ka maximum acceptable time define karta hai.

Example:

- RTO = 2 hours
- Service ko 2 hours ke andar restore karna target hai

### 23.3 RPO vs RTO

| RPO | RTO |
|---|---|
| Acceptable data loss | Acceptable downtime |
| Past mein kitna data lose ho sakta hai | Future mein kitni der service unavailable reh sakti hai |
| Backup/replication frequency drive karta hai | Recovery design and speed drive karta hai |

Memory rule:

```text
RPO = How much data can be lost?
RTO = How long can service remain down?
```

---

## 24. Availability Concepts

### 24.1 High Availability

**High availability**, or HA, component failures ke bawajood service downtime minimize karne ke liye design hai.

Mechanisms:

- Redundancy
- Clustering
- Load balancing
- Health checks
- Automatic failover
- Multiple availability zones

### 24.2 Fault Tolerance

**Fault tolerance** system ko component failure ke baad interruption ke bina ya near-zero interruption ke saath operate karne deta hai.

Generally HA se stronger requirement hai.

### 24.3 Redundancy

Critical components ki duplicate capacity maintain karna.

Examples:

- Multiple power supplies
- Multiple network links
- Multiple servers
- Replicated storage

### 24.4 Failover and Failback

- **Failover:** Primary failure par secondary system ko service transfer karna.
- **Failback:** Primary system restore hone ke baad service wapas transfer karna.

---

## 25. Clustering

A **cluster** multiple interconnected systems ka group hai jo coordinated service provide karta hai.

Types:

| Cluster Type | Main Goal |
|---|---|
| **High-availability cluster** | Service continuity |
| **Load-balancing cluster** | Workload distribution |
| **Compute cluster** | Parallel processing |
| **Storage cluster** | Distributed or redundant storage |

### 25.1 Active-Active

Multiple nodes simultaneously requests serve karte hain.

Advantages:

- Better resource utilization
- Higher throughput

Challenges:

- Data consistency
- More complex coordination

### 25.2 Active-Passive

Primary node active hota hai; standby node failure ke time takeover karta hai.

Advantages:

- Simpler failover design

Limitation:

- Standby resources normal operation mein underutilized ho sakte hain

---

## 26. Replication

**Replication** data ko one system/location se another par copy aur synchronize karti hai.

### 26.1 Synchronous Replication

Write tab complete maana ja sakta hai jab primary aur replica dono update ho jayein.

Advantages:

- Minimal or zero committed-data loss
- Strong consistency

Limitations:

- Higher latency
- Geographic distance sensitivity

### 26.2 Asynchronous Replication

Primary write complete hone ke baad replica later update hoti hai.

Advantages:

- Lower application latency
- Long-distance replication ke liye suitable

Limitations:

- Failure ke time recent data lose ho sakta hai

### 26.3 Comparison

| Synchronous | Asynchronous |
|---|---|
| Primary and replica updates closely coordinated | Replica updates later |
| Lower RPO potential | Some data loss possible |
| Higher latency | Lower primary-write latency |
| Short distance commonly preferred | Long distance commonly practical |

---

## 27. Business Continuity and Disaster Recovery

### 27.1 Business Continuity

**Business continuity**, or BC, disruption ke during critical business operations continue karne ka broader plan hai.

Includes:

- People
- Processes
- Facilities
- Communication
- Suppliers
- Technology

### 27.2 Disaster Recovery

**Disaster recovery**, or DR, disruption ke baad IT systems, applications aur data restore karne par focused hai.

> **Difference:** Business continuity broader organizational continuity hai; disaster recovery uska technology-focused subset hai.

### 27.3 Business Impact Analysis

**BIA - Business Impact Analysis** critical business functions aur disruption impact identify karta hai.

It helps determine:

- Critical processes
- Dependencies
- Financial impact
- Operational impact
- RTO
- RPO
- Recovery priorities

### 27.4 Risk Assessment

Risk assessment identifies:

- Threats
- Vulnerabilities
- Likelihood
- Impact
- Existing controls
- Required treatment

---

## 28. Disaster-Recovery Sites

### 28.1 Hot Site

Fully equipped, operationally ready alternate site.

Characteristics:

- Hardware and network available
- Data may be continuously replicated
- Fastest recovery
- Highest cost

### 28.2 Warm Site

Partial infrastructure and updated resources available.

Characteristics:

- Some setup or data restoration required
- Medium recovery speed
- Medium cost

### 28.3 Cold Site

Basic physical facility with minimal technology resources.

Characteristics:

- Hardware and data setup required
- Slowest recovery
- Lowest cost

### 28.4 Mobile Site

Portable recovery facility disaster location ke near deploy ki ja sakti hai.

### 28.5 Site Comparison

| Site | Readiness | Recovery Speed | Cost |
|---|---|---|---|
| **Hot site** | Highest | Fastest | Highest |
| **Warm site** | Partial | Medium | Medium |
| **Cold site** | Minimal | Slowest | Lowest |

Memory rule:

```text
Hot = Ready now
Warm = Partly ready
Cold = Empty/basic facility
```

---

## 29. Disaster-Recovery Plan

A DR plan generally includes:

- Scope and objectives
- Roles and responsibilities
- Emergency contacts
- Critical systems list
- Dependencies
- Recovery sequence
- Backup locations
- RTO and RPO
- Failover procedures
- Communication plan
- Vendor details
- Testing schedule
- Return-to-normal procedure

### 29.1 Recovery Priority

Systems generally business impact ke according recover kiye jate hain:

1. Life-safety and critical infrastructure
2. Core transaction systems
3. Identity, network and communication services
4. Customer-facing services
5. Supporting systems
6. Non-critical systems

---

## 30. DR Testing Methods

| Test Type | Description |
|---|---|
| **Checklist review** | Plan documents verify kiye jate hain |
| **Tabletop exercise** | Team hypothetical disaster scenario discuss karti hai |
| **Simulation** | Controlled scenario mein response rehearse hota hai |
| **Parallel test** | Recovery systems run hote hain without shutting primary |
| **Full-interruption test** | Primary operations stop karke alternate system activate hota hai |

Risk generally checklist se full-interruption test ki taraf increase hota hai.

> **Exam fact:** Full-interruption test most realistic ho sakta hai, but highest operational risk carry karta hai.

---

## 31. Backup vs Replication vs Archiving

| Backup | Replication | Archiving |
|---|---|---|
| Recovery ke liye separate copy | Availability ke liye synchronized copy | Long-term retention ke liye historical data |
| Multiple versions possible | Current state quickly copy ho sakti hai | Rarely accessed data |
| Deletion/corruption recovery | Failover and continuity | Compliance and storage optimization |
| Scheduled or continuous | Often near real-time | Retention-policy driven |

> **Critical distinction:** Bad data, corruption ya ransomware replication ke through replica tak propagate ho sakta hai. Versioned, isolated backup recovery ke liye essential hai.

---

## 32. Data Deduplication and Compression

### 32.1 Deduplication

Duplicate data blocks or files ko identify karke only one unique copy store karta hai.

Benefits:

- Storage reduction
- Backup bandwidth reduction
- Faster transfer in some systems

Types:

- File-level deduplication
- Block-level deduplication
- Source-side deduplication
- Target-side deduplication

### 32.2 Compression

Data representation ko encode karke required storage reduce karti hai.

Difference:

- **Deduplication:** Repeated copies eliminate karti hai.
- **Compression:** Individual data representation ka size reduce karti hai.

---

## 33. Storage Tiering

**Storage tiering** data ko performance, cost aur access frequency ke according different storage levels par place karta hai.

| Tier | Characteristics | Use |
|---|---|---|
| **Hot storage** | Fast, frequently accessed, expensive | Active databases and transactions |
| **Warm storage** | Moderate access and cost | Recent backups and reports |
| **Cold storage** | Infrequent access, low cost | Long-term backup and archive |
| **Archive storage** | Lowest cost, slow retrieval | Compliance retention |

---

## 34. Data Retention and Secure Disposal

### 34.1 Retention Policy

Defines:

- Data kitne time tak retain hoga
- Kis legal/business purpose ke liye
- Storage location
- Access restrictions
- Deletion schedule

### 34.2 Secure Disposal

Methods:

- Cryptographic erasure
- Secure overwrite
- Degaussing for supported magnetic media
- Physical destruction
- Provider-controlled secure deletion

> Simple file deletion data ko immediately physical medium se remove nahi karta.

---

## 35. Data Center Concepts

### 35.1 Power Protection

- UPS
- Backup generators
- Redundant power supplies
- Multiple power feeds

### 35.2 Environmental Protection

- Cooling
- Fire suppression
- Humidity control
- Water-leak detection
- Temperature monitoring

### 35.3 Physical Security

- Access cards
- Biometrics
- CCTV
- Security guards
- Mantraps
- Visitor logs

### 35.4 Redundant Design

Common redundancy notation:

- **N:** Required capacity only
- **N+1:** Required capacity plus one extra component
- **2N:** Complete duplicate capacity

---

## 36. Green Computing

**Green computing** IT resources ka environmentally responsible design, use aur disposal hai.

Methods:

- Server consolidation
- Virtualization
- Power-efficient hardware
- Dynamic resource allocation
- Efficient cooling
- Device sleep modes
- E-waste recycling
- Renewable-energy usage
- Storage optimization

---

## 37. High-Yield Comparisons

### 37.1 Virtualization vs Cloud

| Virtualization | Cloud Computing |
|---|---|
| Physical resources ko virtual resources mein divide karta hai | Resources ko network ke through services ke form mein deliver karta hai |
| Technology/enabler | Service-delivery model |
| Metering mandatory nahi | Measured service key characteristic hai |
| One data center ke andar ho sakta hai | Broad network access and self-service expected |

### 37.2 VM vs Container

| VM | Container |
|---|---|
| Guest OS included | Host kernel shared |
| Heavy | Lightweight |
| Slower startup | Faster startup |
| More resource isolation | Higher density |

### 37.3 Snapshot vs Backup

| Snapshot | Backup |
|---|---|
| Point-in-time state | Separate recovery copy |
| Same system/storage par dependent ho sakta hai | Independent storage/location par ho sakta hai |
| Fast rollback | Long-term recovery |
| Backup ka complete substitute nahi | Disaster and retention recovery ke liye designed |

### 37.4 HA vs DR

| High Availability | Disaster Recovery |
|---|---|
| Local/component failure downtime reduce karta hai | Major disruption ke baad restore karta hai |
| Automatic failover common | Alternate site and recovery plan common |
| Continuous service focus | Recovery after disaster focus |

---

## 38. Common IBPS Exam Traps

1. Cloud ke five essential characteristics mein **measured service** included hai.
2. **IaaS** mein customer generally guest OS manage karta hai.
3. **SaaS** complete application deliver karta hai.
4. Public cloud ka meaning data automatically public hona nahi hai.
5. Hybrid cloud private/on-premises aur public environments combine karta hai.
6. Multi-cloud multiple providers use karta hai.
7. Scalability aur elasticity identical nahi hain.
8. Type 1 hypervisor hardware par directly run karta hai.
9. Type 2 hypervisor host OS par run karta hai.
10. Containers host kernel share karte hain.
11. Snapshot long-term independent backup ka replacement nahi hai.
12. Region ke andar multiple availability zones ho sakti hain.
13. Load balancer traffic distribute karta hai; auto scaling instance count adjust karta hai.
14. Serverless mein servers provider manage karta hai.
15. NAS file-level storage provide karta hai.
16. SAN generally block-level storage provide karta hai.
17. RAID 0 redundancy provide nahi karta.
18. RAID 1 mirroring use karta hai.
19. RAID 5 one disk failure tolerate karta hai.
20. RAID 6 two disk failures tolerate karta hai.
21. RAID backup ka substitute nahi hai.
22. Incremental backup last backup ke baad changes copy karta hai.
23. Differential backup last full backup ke baad changes copy karta hai.
24. RPO data-loss tolerance hai.
25. RTO downtime tolerance hai.
26. Hot site fastest and most expensive hai.
27. Cold site slowest and least expensive hai.
28. Business continuity disaster recovery se broader hai.
29. Replication backup nahi hai.
30. Restore test backup usability verify karta hai.

---

## 39. Rapid-Recall Sheet

| Prompt | Answer |
|---|---|
| Cloud's five characteristics | Self-service, network access, pooling, elasticity, measured service |
| Infrastructure service | IaaS |
| Development platform service | PaaS |
| Finished application service | SaaS |
| Exclusive organizational cloud | Private cloud |
| Multiple providers | Multi-cloud |
| Increase machine capacity | Vertical scaling |
| Add more machines | Horizontal scaling |
| Bare-metal hypervisor | Type 1 |
| Hosted hypervisor | Type 2 |
| VM manager | Hypervisor |
| Containers share | Host OS kernel |
| Container orchestrator | Kubernetes |
| Point-in-time state | Snapshot |
| Exact VM copy | Clone |
| Geographic cloud area | Region |
| Region's isolated location | Availability zone |
| Traffic distributor | Load balancer |
| Event-driven cloud execution | FaaS |
| Directly connected storage | DAS |
| Network file storage | NAS |
| Dedicated block network | SAN |
| File protocols | NFS and SMB |
| SAN technologies | Fibre Channel and iSCSI |
| Striping without redundancy | RAID 0 |
| Mirroring | RAID 1 |
| Single distributed parity | RAID 5 |
| Double distributed parity | RAID 6 |
| Mirroring plus striping | RAID 10 |
| Complete data copy | Full backup |
| Changes since last backup | Incremental |
| Changes since last full | Differential |
| Acceptable data loss | RPO |
| Acceptable downtime | RTO |
| Fastest recovery site | Hot site |
| Cheapest recovery site | Cold site |
| IT recovery after disruption | Disaster recovery |
| Broad operational continuity | Business continuity |
| Current synchronized copy | Replication |
| Long-term retained data | Archive |
| Three copies, two media, one off-site | 3-2-1 backup rule |

---

## 40. Closed-Book Active Recall

Notes close karke in questions ka answer bolo ya likho:

1. Cloud computing ki five essential characteristics kya hain?
2. IaaS, PaaS aur SaaS mein customer aur provider responsibilities kaise differ karti hain?
3. Public, private, hybrid aur community cloud ko compare karo.
4. Hybrid cloud aur multi-cloud mein exact difference kya hai?
5. Scalability aur elasticity mein difference kya hai?
6. Vertical aur horizontal scaling ko examples ke saath explain karo.
7. Virtualization aur cloud computing same kyun nahi hain?
8. Type 1 aur Type 2 hypervisor mein difference kya hai?
9. Full virtualization, para-virtualization aur hardware-assisted virtualization kya hain?
10. VM aur container ke at least four differences batao.
11. Container image aur running container mein difference kya hai?
12. Kubernetes ka primary purpose kya hai?
13. Snapshot, clone aur backup ko differentiate karo.
14. Live migration kya hai aur iska use kab hota hai?
15. Region, availability zone aur edge location mein difference kya hai?
16. Load balancing aur auto scaling ka role kya hai?
17. Serverless computing mein "serverless" ka actual meaning kya hai?
18. Cloud shared-responsibility model explain karo.
19. Data at rest, in transit aur in use ke protections kya hain?
20. DAS, NAS aur SAN mein difference kya hai?
21. Block, file aur object storage ke suitable use cases batao.
22. RAID 0, 1, 5, 6 aur 10 ka minimum disk count aur fault tolerance recall karo.
23. Full, incremental aur differential backup compare karo.
24. Snapshot independent backup ka replacement kyun nahi hai?
25. 3-2-1 backup rule kya hai?
26. Offline aur immutable backup ransomware recovery mein kaise help karte hain?
27. RPO aur RTO mein difference kya hai?
28. High availability aur fault tolerance ko differentiate karo.
29. Active-active aur active-passive clustering mein difference kya hai?
30. Synchronous aur asynchronous replication compare karo.
31. Business continuity aur disaster recovery mein difference kya hai?
32. BIA ka purpose kya hai?
33. Hot, warm aur cold site ko recovery speed aur cost ke according arrange karo.
34. DR testing ke main methods kya hain?
35. Backup, replication aur archiving ke objectives kya hain?
36. Deduplication aur compression mein difference kya hai?
37. Hot, warm, cold aur archive storage tiers kab use hote hain?
38. Restore testing mandatory kyun hai?
39. RAID backup ka substitute kyun nahi hai?
40. N, N+1 aur 2N redundancy ka meaning kya hai?

---

## 41. Self-Test MCQs

### Q1

Cloud computing ki essential characteristic kaunsi hai?

A. Fixed resource allocation  
B. Manual provisioning only  
C. Measured service  
D. Single-user hardware  

### Q2

IaaS mein customer generally kya manage karta hai?

A. Physical data center  
B. Physical network switches  
C. Guest operating system  
D. Hypervisor hardware  

### Q3

Complete ready-to-use application kis service model mein milti hai?

A. IaaS  
B. PaaS  
C. SaaS  
D. DAS  

### Q4

Private infrastructure aur public cloud ka integrated use kya kehlata hai?

A. Community cloud  
B. Hybrid cloud  
C. Multi-tenancy  
D. Edge storage  

### Q5

Demand ke according resources ka rapid automatic adjustment kya hai?

A. Archiving  
B. Elasticity  
C. Deduplication  
D. Mirroring  

### Q6

Bare-metal hypervisor kaunsa hai?

A. Type 1  
B. Type 2  
C. Hosted application  
D. Guest OS  

### Q7

Containers aur VMs ke baare mein correct statement kaunsa hai?

A. Every container complete guest OS include karta hai  
B. Containers generally host OS kernel share karte hain  
C. VMs always containers se faster start hoti hain  
D. Containers ko isolation nahi milta  

### Q8

Container orchestration ke liye commonly kaunsi technology use hoti hai?

A. RAID  
B. Kubernetes  
C. SMTP  
D. NFS  

### Q9

Point-in-time VM ya storage state kya kehlata hai?

A. Snapshot  
B. Archive  
C. Failback  
D. Cold site  

### Q10

Load balancer ka primary function kya hai?

A. Backup encrypt karna  
B. Incoming traffic multiple servers mein distribute karna  
C. Data archive karna  
D. Guest OS install karna  

### Q11

Network ke through file-level storage kaunsa provide karta hai?

A. NAS  
B. SAN  
C. RAID 0  
D. Hypervisor  

### Q12

SAN generally kis type ka access provide karta hai?

A. Object-level only  
B. Block-level  
C. Browser-level  
D. Process-level  

### Q13

Backups, media files aur highly scalable unstructured data ke liye suitable storage kaunsi hai?

A. Object storage  
B. CPU cache  
C. Register storage  
D. Virtual memory  

### Q14

Kaunsa RAID level redundancy provide nahi karta?

A. RAID 0  
B. RAID 1  
C. RAID 5  
D. RAID 6  

### Q15

RAID 5 minimum kitni disks require karta hai?

A. 1  
B. 2  
C. 3  
D. 4  

### Q16

Two simultaneous disk failures tolerate karne wala standard parity RAID kaunsa hai?

A. RAID 0  
B. RAID 1  
C. RAID 5  
D. RAID 6  

### Q17

Last successful backup ke baad changed data ka backup kya kehlata hai?

A. Full backup  
B. Incremental backup  
C. Differential backup  
D. Archive  

### Q18

Last full backup ke baad changed data ka backup kya kehlata hai?

A. Incremental  
B. Differential  
C. Mirror  
D. Snapshot only  

### Q19

Maximum acceptable data-loss period ko kya kehte hain?

A. RTO  
B. RPO  
C. SLA  
D. MTTR  

### Q20

Maximum acceptable service-restoration time kya hai?

A. RPO  
B. RTO  
C. RAID  
D. BIA  

### Q21

Sabse ready aur fastest disaster-recovery site kaunsi hai?

A. Cold site  
B. Warm site  
C. Hot site  
D. Archive site  

### Q22

Business continuity aur disaster recovery mein correct relation kya hai?

A. DR, BC se broader hai  
B. BC only database recovery cover karta hai  
C. DR, broader BC planning ka technology-focused part hai  
D. Dono unrelated hain  

### Q23

Primary aur replica dono update hone ke baad write complete karne wali replication kaunsi hai?

A. Asynchronous  
B. Synchronous  
C. Differential  
D. Incremental  

### Q24

Backup ki actual recoverability verify karne ka best method kya hai?

A. Backup job ka success message dekhna  
B. Restore testing karna  
C. File name check karna  
D. Storage capacity increase karna  

### Q25

3-2-1 backup rule mein "1" kya represent karta hai?

A. One user account  
B. One RAID controller  
C. One off-site copy  
D. One full backup only  

### Q26

Ransomware ke against defined retention period tak modification prevent karne wali backup kaunsi hai?

A. Volatile backup  
B. Immutable backup  
C. Incremental cache  
D. Active replica  

### Q27

Availability improve karne ke liye current data ki synchronized copy kya hai?

A. Replication  
B. Archiving  
C. Compression  
D. Secure deletion  

### Q28

Low-cost, long-term retention aur slow retrieval ke liye suitable tier kaunsa hai?

A. Hot storage  
B. CPU cache  
C. Archive storage  
D. RAM disk  

### Q29

Duplicate data blocks eliminate karne ki technique kya hai?

A. Compression  
B. Deduplication  
C. Encryption  
D. Striping  

### Q30

Cloud provider physical infrastructure manage kare aur customer identities, data aur configurations manage kare - yeh kis concept ko describe karta hai?

A. Shared responsibility model  
B. RAID parity  
C. Vertical scaling  
D. Sequential access  

---

## 42. Answer Key

| Question | Answer | Core Reason |
|---:|---:|---|
| 1 | **C** | Measured service cloud ki essential characteristic hai |
| 2 | **C** | IaaS customer generally guest OS manage karta hai |
| 3 | **C** | SaaS finished application provide karta hai |
| 4 | **B** | Hybrid cloud private aur public environments combine karta hai |
| 5 | **B** | Elasticity demand ke according dynamic adjustment hai |
| 6 | **A** | Type 1 directly hardware par run karta hai |
| 7 | **B** | Containers generally host kernel share karte hain |
| 8 | **B** | Kubernetes container orchestration platform hai |
| 9 | **A** | Snapshot point-in-time state record karta hai |
| 10 | **B** | Load balancer traffic distribute karta hai |
| 11 | **A** | NAS network-based file storage provide karta hai |
| 12 | **B** | SAN generally block-level access provide karta hai |
| 13 | **A** | Object storage scalable unstructured data ke liye suitable hai |
| 14 | **A** | RAID 0 striping karta hai, redundancy nahi |
| 15 | **C** | RAID 5 ko minimum 3 disks chahiye |
| 16 | **D** | RAID 6 double parity se two failures tolerate karta hai |
| 17 | **B** | Incremental most recent backup ke baad changes leta hai |
| 18 | **B** | Differential last full backup ke baad changes leta hai |
| 19 | **B** | RPO acceptable data loss define karta hai |
| 20 | **B** | RTO acceptable recovery time define karta hai |
| 21 | **C** | Hot site highest readiness provide karta hai |
| 22 | **C** | DR broader business-continuity planning ka IT-focused part hai |
| 23 | **B** | Synchronous replication both sides update coordinate karti hai |
| 24 | **B** | Restore test actual recovery verify karta hai |
| 25 | **C** | One copy off-site honi chahiye |
| 26 | **B** | Immutable backup unauthorized modification resist karti hai |
| 27 | **A** | Replication current synchronized copy maintain karti hai |
| 28 | **C** | Archive tier long-term infrequent access ke liye hota hai |
| 29 | **B** | Deduplication duplicate blocks/files eliminate karti hai |
| 30 | **A** | Cloud security responsibilities provider aur customer mein divided hoti hain |

---

## 43. Timed Mini-Test Instructions

Self-test ko mastery check ki tarah dobara attempt karo:

| Metric | Target |
|---|---:|
| **Questions** | 30 |
| **Time limit** | 24 minutes |
| **Accuracy gate** | At least 85% |
| **Direct-fact target** | At least 90% |
| **Maximum wrong answers at 85% gate** | 4 |
| **Blind guessing** | Not allowed |

Attempt ke time har question ko confidence tag do:

- **H:** High confidence
- **M:** Medium confidence
- **L:** Low confidence
- **G:** Guessed

Correct hone ke baad bhi **G** aur uncertain **L** responses ko review karna mandatory hai.

---

## 44. Error-Log Classification

Wrong aur guessed-correct answers ko in categories mein classify karo:

| Error Type | Example |
|---|---|
| **Fact recall** | RAID minimum disk count bhoolna |
| **Concept confusion** | Scalability ko elasticity samajhna |
| **Responsibility confusion** | IaaS mein guest OS provider ko assign karna |
| **Storage confusion** | NAS ko block-level storage bolna |
| **Backup-sequence error** | Incremental aur differential mix karna |
| **Recovery-objective confusion** | RPO aur RTO interchange karna |
| **Availability confusion** | Backup ko replication samajhna |
| **DR-site confusion** | Warm aur cold site mix karna |
| **Terminology error** | Hypervisor aur guest OS confuse karna |
| **Question-reading error** | "Not correct" ya "except" miss karna |
| **High-confidence wrong** | High confidence ke saath incorrect answer |
| **Guessed-correct** | Concept clarity ke bina correct answer |

Recommended entry:

```markdown
| Question ID | Subtopic | Selected | Correct | Confidence | Error Type | Correct Rule | Retest |
|---|---|---|---|---|---|---|---|
| IT10-Q01 | Backup Types | Differential | Incremental | High | Backup-sequence error | Incremental = changes since latest backup | D+1 |
```

### Error Priority

| Priority | Condition | Required Action |
|---|---|---|
| **P1** | High-confidence wrong | Concept revise and same-day retest |
| **P2** | Repeated error | Add to Week 2 repair list |
| **P3** | Guessed-correct | Rule recall and D+1 retest |
| **P4** | Slow but correct | Add speed drill |
| **P5** | Isolated low-confidence wrong | Concise revision |

---

## 45. Spaced-Revision Schedule

| Revision | Timing | Task |
|---|---|---|
| **R0** | Same day | Wrong and guessed-correct analysis |
| **R1** | D+1 | Rapid-recall sheet plus error-log retest |
| **R2** | D+3 | 20 mixed MCQs without notes |
| **R3** | D+7 | Timed cloud-storage-DR sectional |
| **R4** | D+14 | Final rapid recall and weak-fact test |

Revision ke time complete notes reread mat karo. Pehle closed-book recall karo, phir sirf missed sections revise karo.

---

## 46. Week 2 Repair Triggers

Topic ko Week 2 repair list mein add karo when:

- Overall accuracy **85% se below** ho.
- Direct-fact accuracy **90% se below** ho.
- Same concept par two or more errors hon.
- High-confidence wrong answer mile.
- Guessed-correct answers **10% se zyada** hon.
- Average time **48 seconds per question se zyada** ho.
- RAID, backup types, RPO/RTO ya DR sites mein confusion remain kare.
- Service-model responsibility matrix bina notes recall na ho.

Recommended ranking formula:

$$
\text{Repair Score}
=
(100-\text{Accuracy})
+
2(\text{High-Confidence Wrong})
+
(\text{Guessed Correct})
+
(\text{Repeated Errors})
$$

Higher **Repair Score** means higher repair urgency.

---

## 47. Completion Gate

`IT_10_Cloud_Storage_DR.md` tab complete mana jayega jab:

- [ ] Cloud ki five essential characteristics closed-book recall ho.
- [ ] IaaS, PaaS aur SaaS responsibilities correctly map kar sako.
- [ ] Public, private, hybrid, community aur multi-cloud differentiate kar sako.
- [ ] Scalability, elasticity, vertical scaling aur horizontal scaling explain kar sako.
- [ ] Type 1 aur Type 2 hypervisor identify kar sako.
- [ ] VM, container, snapshot, clone aur live migration compare kar sako.
- [ ] Region, availability zone, load balancing aur auto scaling ke roles recall ho.
- [ ] Shared-responsibility model correctly explain kar sako.
- [ ] DAS, NAS, SAN aur block, file, object storage differentiate kar sako.
- [ ] RAID 0, 1, 5, 6 aur 10 ke facts recall ho.
- [ ] Full, incremental aur differential backup correctly compare kar sako.
- [ ] 3-2-1 rule, offline backup aur immutable backup explain kar sako.
- [ ] RPO aur RTO bina confusion differentiate kar sako.
- [ ] HA, fault tolerance, replication, failover aur failback ke roles clear hon.
- [ ] Business continuity aur disaster recovery ka relationship clear ho.
- [ ] Hot, warm aur cold sites ko readiness, speed aur cost ke basis par rank kar sako.
- [ ] All wrong aur guessed-correct responses error log mein classified hon.
- [ ] Direct-fact accuracy **at least 90%** ho.
- [ ] Overall topic accuracy **at least 85%** ho.
- [ ] Weak subtopics evidence ke basis par Week 2 repair list mein add hon.

---

## 48. Final 60-Second Recall

```text
Cloud = On-demand, pooled, elastic, measured network resources

IaaS = Customer manages OS upward
PaaS = Customer manages application and data
SaaS = Provider manages application stack

Type 1 = Bare metal
Type 2 = Hosted

VM = Guest OS
Container = Shared host kernel
Kubernetes = Container orchestration

DAS = Direct storage
NAS = File-level network storage
SAN = Block-level storage network

RAID 0 = Striping, no redundancy
RAID 1 = Mirroring
RAID 5 = One parity, one failure
RAID 6 = Double parity, two failures
RAID 10 = Mirror plus stripe

Incremental = Since latest backup
Differential = Since latest full backup

RPO = Acceptable data loss
RTO = Acceptable downtime

Hot site = Fastest and costliest
Warm site = Partially ready
Cold site = Slowest and cheapest

Backup = Historical recovery
Replication = Availability
Archive = Long-term retention

BC = Business-wide continuity
DR = IT recovery
```