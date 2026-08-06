# IT_06 - Cybersecurity and Cryptography

**Exam:** IBPS SO IT Officer  
**Stage:** Prelims  
**Day:** 6  
**Topic ID:** IT_06  
**Purpose:** Concise exam-focused notes covering security fundamentals, attacks, malware, controls, cryptography, hashing, digital signatures, authentication, network security, and scenario-based MCQs.

---

## 1. Information Security Fundamentals

**Information security** protects information and information systems against unauthorized access, disclosure, modification, destruction, or disruption.

### CIA Triad

| Principle | Meaning | Typical control |
|---|---|---|
| **Confidentiality** | Information is accessible only to authorized entities | Encryption, access control |
| **Integrity** | Information remains accurate and unaltered | Hashing, digital signatures |
| **Availability** | Information and services remain accessible when required | Redundancy, backups, failover |

### CIA Examples

- An attacker reading confidential customer data violates **confidentiality**.
- Unauthorized modification of account records violates **integrity**.
- A DDoS attack making online banking unavailable violates **availability**.

> **Exam trap:** Encryption mainly supports confidentiality. Hashing primarily supports integrity verification.

### Additional Security Properties

| Property | Meaning |
|---|---|
| **Authentication** | Verifying the identity of a user or system |
| **Authorization** | Determining what an authenticated entity may access |
| **Accountability** | Linking actions to responsible entities |
| **Non-repudiation** | Preventing a party from credibly denying an action |
| **Privacy** | Proper collection, use, storage, and disclosure of personal data |

---

## 2. Security Terminology

| Term | Meaning |
|---|---|
| **Asset** | Anything valuable that requires protection |
| **Threat** | Potential cause of harm |
| **Threat actor** | Entity capable of causing harm |
| **Vulnerability** | Weakness that may be exploited |
| **Exploit** | Method or code that takes advantage of a vulnerability |
| **Attack vector** | Path used to conduct an attack |
| **Risk** | Potential loss arising from a threat exploiting a vulnerability |
| **Control** | Safeguard used to reduce risk |
| **Exposure** | State of being subject to possible loss |
| **Incident** | Event that compromises or threatens security |

### Risk Relationship

A useful conceptual relationship is:

$$
\text{Risk} \approx \text{Likelihood} \times \text{Impact}
$$

- **Likelihood** estimates the probability of an event.
- **Impact** estimates the damage if the event occurs.

> A vulnerability alone is not an attack. It is a weakness that an attacker may exploit.

---

## 3. Security Control Classifications

### By Nature

| Control type | Description | Examples |
|---|---|---|
| **Administrative** | Policies, procedures, and human governance | Training, background checks, policies |
| **Technical** | Technology-enforced safeguards | Firewall, encryption, antivirus |
| **Physical** | Protection of facilities and equipment | Locks, guards, CCTV |

### By Function

| Control type | Purpose | Examples |
|---|---|---|
| **Preventive** | Stops an incident before it occurs | MFA, firewall, least privilege |
| **Detective** | Identifies an incident | IDS, logs, CCTV |
| **Corrective** | Repairs damage or restores operation | Patch, restore from backup |
| **Deterrent** | Discourages an attack | Warning banner, visible guards |
| **Compensating** | Alternative when primary control is unavailable | Extra monitoring |
| **Recovery** | Restores service after disruption | Disaster recovery site |

> **Exam trap:** An IDS is primarily detective, whereas an IPS can actively block traffic and is preventive as well as detective.

---

## 4. Security Principles

### Least Privilege

A user, process, or system should receive only the permissions necessary to perform its task.

### Need to Know

Access is given only when information is necessary for the assigned responsibility.

### Separation of Duties

Critical tasks are divided among multiple people so that one person cannot complete the entire sensitive process alone.

Example: One employee initiates a payment, while another approves it.

### Dual Control

Two authorized people must jointly perform a sensitive operation.

### Job Rotation

Employees periodically change roles, helping expose hidden fraud or procedural weaknesses.

### Mandatory Vacation

A person must remain away from a role for a period, allowing irregularities to surface.

### Defense in Depth

Multiple security layers are used so that failure of one control does not expose the entire system.

Example:

```text
Firewall -> MFA -> Endpoint protection -> Encryption -> Monitoring -> Backup
```

### Fail-Safe Defaults

Access should be denied unless explicitly permitted.

### Zero Trust

Zero Trust follows the principle:

```text
Never trust automatically; verify explicitly.
```

Identity, device condition, context, and requested resource are evaluated continuously.

---

## 5. Identification, Authentication, Authorization, and Accounting

The access-control sequence is commonly represented as:

```text
Identification -> Authentication -> Authorization -> Accounting
```

| Stage | Question answered |
|---|---|
| Identification | Who are you claiming to be? |
| Authentication | Can you prove that identity? |
| Authorization | What are you allowed to do? |
| Accounting/Auditing |
| Identification | Who are you claiming to be? |
| Authentication | Can you prove that identity? |
| Authorization | What are you allowed to do? |
| Accounting/Auditing | What actions did you perform? |

### Authentication Factors

| Factor | Meaning | Examples |
|---|---|---|
| **Something you know** | Knowledge factor | Password, PIN |
| **Something you have** | Possession factor | Token, smart card, OTP device |
| **Something you are** | Inherence factor | Fingerprint, iris, face |
| **Something you do** | Behavioral factor | Typing rhythm, signature pattern |
| **Somewhere you are** | Location factor | GPS or network location |

### MFA vs 2FA

- **Multi-factor authentication (MFA)** uses two or more different authentication-factor categories.
- **Two-factor authentication (2FA)** specifically uses two different factor categories.
- Password plus PIN is **not true 2FA**, because both are knowledge factors.
- Password plus fingerprint is 2FA because knowledge and inherence factors are used.

> **Exam trap:** Two credentials do not necessarily mean two factors. The credentials must belong to different factor categories.

### Authentication vs Authorization

| Authentication | Authorization |
|---|---|
| Verifies identity | Determines permissions |
| Happens before authorization | Happens after authentication |
| Example: Password verification | Example: Permission to view an account |

---

## 6. Access-Control Models

### Discretionary Access Control

In **DAC**, the resource owner decides who may access the resource.

- Flexible
- Common in general operating systems
- Permissions may be transferred by owners
- More vulnerable to accidental permission sharing

### Mandatory Access Control

In **MAC**, access is determined through centrally defined security labels and clearances.

- Users cannot freely change permissions
- Common in high-security environments
- Uses classifications such as confidential, secret, and top secret

### Role-Based Access Control

In **RBAC**, permissions are assigned to roles, and users are assigned those roles.

Example:

```text
User -> Bank Teller Role -> Deposit and Withdrawal Permissions
```

- Simplifies administration
- Supports least privilege
- Suitable for organizations with defined job functions

### Attribute-Based Access Control

In **ABAC**, decisions are based on attributes.

Common attributes include:

- User department
- Device condition
- Resource type
- Time
- Location
- Transaction value

### Access-Control Comparison

| Model | Decision basis | Typical use |
|---|---|---|
| DAC | Resource-owner discretion | General file sharing |
| MAC | Labels and clearances | Military or classified systems |
| RBAC | Organizational role | Banking and enterprise systems |
| ABAC | Contextual attributes and rules | Dynamic, fine-grained access |

---

## 7. Malware

**Malware** is malicious software designed to damage, disrupt, spy on, or gain unauthorized access to systems.

### Common Malware Types

| Malware | Main characteristic |
|---|---|
| **Virus** | Attaches to a host file and generally needs user action to spread |
| **Worm** | Self-replicates across networks without attaching to a host file |
| **Trojan horse** | Appears legitimate but contains malicious functionality |
| **Ransomware** | Encrypts or blocks data and demands payment |
| **Spyware** | Secretly monitors users and gathers information |
| **Adware** | Displays unwanted advertisements, sometimes with tracking |
| **Keylogger** | Records keystrokes |
| **Rootkit** | Hides malicious activity and maintains privileged access |
| **Backdoor** | Bypasses normal authentication or security mechanisms |
| **Bot** | Compromised device controlled remotely |
| **Botnet** | Network of remotely controlled compromised devices |
| **Logic bomb** | Activates when a specified condition is met |
| **Time bomb** | Activates at a specified time or date |
| **Fileless malware** | Operates mainly in memory or through trusted system tools |

### Virus vs Worm vs Trojan

| Virus | Worm | Trojan |
|---|---|---|
| Attaches to a host file | Standalone, self-replicating malware | Disguised as legitimate software |
| Usually requires user action | Can spread automatically | Relies on deception for installation |
| Infects files or programs | Commonly spreads through networks | Does not necessarily self-replicate |

> **Rapid rule:** Host file means **virus**; automatic network replication means **worm**; fake legitimate program means **Trojan**.

### Ransomware Response Priorities

1. Isolate affected devices.
2. Preserve evidence and logs.
3. Activate incident-response procedures.
4. Identify the affected systems and accounts.
5. Restore from verified clean backups when appropriate.
6. Patch the entry point and reset compromised credentials.
7. Monitor for reinfection or data exfiltration.

---

## 8. Social-Engineering Attacks

**Social engineering** manipulates people into revealing information or performing unsafe actions.

| Attack | Description |
|---|---|
| **Phishing** | Fraudulent messages sent to steal credentials or deliver malware |
| **Spear phishing** | Highly targeted phishing against a specific person or organization |
| **Whaling** | Phishing targeting senior executives or high-value individuals |
| **Smishing** | Phishing through SMS |
| **Vishing** | Phishing through voice calls |
| **Pharming** | Redirecting users to a fraudulent website, often through DNS manipulation |
| **Pretexting** | Creating a false scenario to obtain information |
| **Baiting** | Offering something attractive to trigger unsafe action |
| **Quid pro quo** | Offering a benefit or service in exchange for information |
| **Tailgating** | Following an authorized person into a restricted area |
| **Shoulder surfing** | Observing sensitive information over someone's shoulder |
| **Dumpster diving** | Collecting sensitive information from discarded material |

### Phishing Recognition

Common indicators include:

- Urgent or threatening language
- Mismatched sender domain
- Suspicious links or attachments
- Requests for passwords, PINs, or OTPs
- Unexpected payment instructions
- Spelling or formatting abnormalities

> **Banking rule:** Passwords, PINs, CVVs, and OTPs should not be shared in response to unsolicited communication.

---

## 9. Password and Credential Attacks

| Attack | Description |
|---|---|
| **Brute force** | Tries many possible passwords |
| **Dictionary attack** | Tries words and common password patterns |
| **Password spraying** | Tries a few common passwords against many accounts |
| **Credential stuffing** | Uses stolen username-password pairs from another breach |
| **Rainbow-table attack** | Uses precomputed hash tables to reverse weak unsalted hashes |
| **Keylogging** | Captures credentials by recording keystrokes |
| **Shoulder surfing** | Observes credentials physically |

### Password Defenses

- Use long, unique passwords or passphrases.
- Enable MFA.
- Store passwords using a slow password-hashing algorithm.
- Use a unique random salt for each password.
- Apply rate limiting and progressive delays.
- Detect breached credentials.
- Avoid password reuse.

### Salt and Pepper

- A **salt** is a unique random value stored with each password hash. It defeats identical-hash comparison and precomputed rainbow tables.
- A **pepper** is an additional secret value stored separately from the password database.

> **Exam trap:** Salting does not encrypt a password. It modifies the input before password hashing.

---

## 10. Network and Web Attacks

### Denial of Service

A **DoS attack** attempts to make a service unavailable by exhausting resources.

A **DDoS attack** uses many distributed systems, often a botnet, to attack a target.

| DoS | DDoS |
|---|---|
| Usually originates from one source or limited sources | Originates from many distributed devices |
| Easier to block by source | Harder to filter |
| Exhausts target resources | Produces larger distributed traffic volume |

### Man-in-the-Middle Attack

In a **MITM attack**, an attacker secretly intercepts and possibly modifies communication between two parties.

Controls include:

- TLS
- Certificate validation
- VPN
- Secure Wi-Fi
- Mutual authentication

### Replay Attack

An attacker captures a valid transmission and retransmits it later.

Controls include:

- Nonces
- Timestamps
- Sequence numbers
- Short-lived session tokens

### Spoofing

**Spoofing** means impersonating a trusted entity.

Examples:

- IP spoofing
- Email spoofing
- MAC spoofing
- DNS spoofing
- Caller-ID spoofing

### Sniffing

**Sniffing** captures network traffic.

- **Passive sniffing:** Merely observes traffic.
- **Active sniffing:** Manipulates network behavior to intercept traffic.

Encryption reduces the usefulness of captured data.

### Session Hijacking

An attacker takes control of a valid user session, often by stealing a session identifier.

Controls include:

- HTTPS
- Secure and HttpOnly cookies
- Session expiration
- Session-ID regeneration after login
- Protection against XSS

---

## 11. Application-Layer Attacks

### SQL Injection

SQL injection occurs when untrusted input changes the intended SQL command.

Unsafe example:

```java
String query = "SELECT * FROM users WHERE name = '" + input + "'";
```

Primary defense:

- Parameterized queries or prepared statements

Additional defenses:

- Input validation
- Least-privileged database accounts
- Safe error handling
- Web application firewall as an additional layer

> **Exam trap:** Escaping input may help in limited cases, but parameterized queries are the primary defense.

### Cross-Site Scripting

**XSS** injects malicious script into content viewed by another user.

| Type | Description |
|---|---|
| Stored XSS | Script is permanently stored and later served to users |
| Reflected XSS | Script arrives in a request and is immediately reflected |
| DOM-based XSS | Client-side script modifies the DOM unsafely |

Primary controls:

- Context-aware output encoding
- Input validation
- Content Security Policy
- Secure cookie flags

### Cross-Site Request Forgery

**CSRF** tricks an authenticated user's browser into sending an unwanted request to a trusted website.

Controls include:

- Anti-CSRF tokens
- SameSite cookies
- Re-authentication for sensitive actions
- Origin or referer validation

### SQL Injection vs XSS vs CSRF

| Attack | Primary target | Core issue |
|---|---|---|
| SQL injection | Database query | Untrusted input interpreted as SQL |
| XSS | Other users' browsers | Untrusted input interpreted as script |
| CSRF | Authenticated user session | Browser sends an unwanted trusted request |

### Buffer Overflow

A buffer overflow occurs when more data is written into a memory region than it can hold.

Possible consequences:

- Program crash
- Memory corruption
- Arbitrary-code execution

Controls include:

- Bounds checking
- Memory-safe languages
- Stack canaries
- Address-space layout randomization
- Data execution prevention

### Directory Traversal

An attacker uses path manipulation such as `../` to access files outside the intended directory.

Controls include:

- Canonical path validation
- Allow-listed file identifiers
- Restricted file permissions
- Avoiding direct use of user input in file paths

---

## 12. Firewalls and Security Devices

### Firewall

A **firewall** filters traffic according to defined security rules.

| Firewall type | Main function |
|---|---|
| Packet-filtering firewall | Examines addresses, protocols, and ports |
| Stateful firewall | Tracks active connection state |
| Proxy/application firewall | Intermediates and inspects application traffic |
| Next-generation firewall | Adds application awareness and advanced inspection |
| Web application firewall | Protects web applications against HTTP-based attacks |

### IDS vs IPS

| IDS | IPS |
|---|---|
| Intrusion Detection System | Intrusion Prevention System |
| Monitors and generates alerts | Monitors and can block malicious activity |
| Commonly deployed out of band | Commonly deployed inline |
| Primarily detective | Detective and preventive |

### Signature-Based vs Anomaly-Based Detection

| Signature-based | Anomaly-based |
|---|---|
| Detects known attack patterns | Detects deviations from normal behavior |
| Lower false positives for known threats | Can detect unknown threats |
| Misses new attacks without signatures | May produce more false positives |

### Honeypot and Honeynet

- A **honeypot** is a decoy system designed to attract and study attackers.
- A **honeynet** is a network of honeypots.

### DMZ

A **demilitarized zone** is an isolated network segment for public-facing services such as web and mail servers.

It reduces direct exposure of the internal network.

---

## 13. VPN, TLS, and Secure Protocols

### VPN

A **Virtual Private Network** creates a protected tunnel over an untrusted network.

Common uses:

- Remote employee access
- Site-to-site connectivity
- Protection on public networks

### TLS

**Transport Layer Security** provides:

- Confidentiality through encryption
- Integrity through authenticated protection
- Server authentication through certificates
- Optional client authentication

### HTTP vs HTTPS

| HTTP | HTTPS |
|---|---|
| HTTP without TLS protection | HTTP over TLS |
| Default port 80 | Default port 443 |
| Traffic may be read or modified | Traffic is encrypted and integrity-protected |

### Common Secure Protocol Replacements

| Insecure protocol | Secure alternative |
|---|---|
| HTTP | HTTPS |
| Telnet | SSH |
| FTP | SFTP or FTPS |
| POP3 | POP3S |
| IMAP | IMAPS |
| SNMPv1/v2c | SNMPv3 |

> **Exam trap:** SFTP operates through SSH. FTPS is FTP secured using TLS. They are not the same protocol.

---

## 14. Cryptography Fundamentals

**Cryptography** protects information by transforming it using algorithms and keys.

### Core Terms

| Term | Meaning |
|---|---|
| Plaintext | Original readable data |
| Ciphertext | Encrypted unreadable data |
| Encryption | Plaintext to ciphertext |
| Decryption | Ciphertext to plaintext |
| Cipher | Encryption-decryption algorithm |
| Key | Value controlling a cryptographic operation |
| Cryptanalysis | Study of breaking cryptographic systems |

### Security Goals and Mechanisms

| Goal | Common mechanism |
|---|---|
| Confidentiality | Encryption |
| Integrity | Hash or MAC |
| Authentication | Password, certificate, MAC, signature |
| Non-repudiation | Digital signature |
| Availability | Redundancy and operational controls |

---

## 15. Symmetric-Key Cryptography

In **symmetric encryption**, the same secret key is used for encryption and decryption.

```text
Plaintext + Shared Secret Key -> Ciphertext
Ciphertext + Shared Secret Key -> Plaintext
```

### Characteristics

- Fast
- Suitable for bulk-data encryption
- Requires secure key distribution
- Does not by itself provide non-repudiation

### Common Symmetric Algorithms

| Algorithm | Status or characteristic |
|---|---|
| AES | Modern block cipher and widely used |
| DES | Obsolete because of small key size |
| 3DES | Stronger than DES but slow and deprecated |
| Blowfish | Symmetric block cipher |
| ChaCha20 | Modern stream cipher |

### Block vs Stream Cipher

| Block cipher | Stream cipher |
|---|---|
| Processes fixed-size data blocks | Encrypts a stream of data units |
| Example: AES | Example: ChaCha20 |
| Uses a mode of operation for long messages | Generates a keystream |

> **Exam trap:** AES has a fixed block size of 128 bits, even when its key size is 128, 192, or 256 bits.

---

## 16. Asymmetric-Key Cryptography

In **asymmetric encryption**, each entity has a mathematically related key pair:

- **Public key:** Shared openly
- **Private key:** Kept secret

### Confidentiality Use

To send confidential data to Bob:

```text
Encrypt with Bob's public key -> Decrypt with Bob's private key
```

### Signature Use

To verify Alice's signature:

```text
Alice signs using Alice's private key
Verifier checks using Alice's public key
```

### Common Asymmetric Algorithms

| Algorithm | Primary use |
|---|---|
| RSA | Encryption and digital signatures |
| ECC | Encryption-related schemes, key agreement, and signatures |
| Diffie-Hellman | Key agreement |
| DSA | Digital signatures |
| ElGamal | Encryption and signatures in related schemes |

> **Exam trap:** Diffie-Hellman is primarily a **key-agreement** mechanism, not a direct data-encryption algorithm.

---

## 17. Symmetric vs Asymmetric Encryption

| Feature | Symmetric | Asymmetric |
|---|---|---|
| Keys | One shared secret key | Public-private key pair |
| Speed | Faster | Slower |
| Bulk-data encryption | Suitable | Usually inefficient |
| Key distribution | Difficult | Easier public-key distribution |
| Scalability | Lower for large user groups | Better |
| Non-repudiation | Not provided alone | Supported through digital signatures |
| Examples | AES, DES, ChaCha20 | RSA, ECC, ElGamal |

### Number of Symmetric Keys

For $$n$$ users who need unique pairwise symmetric keys:

$$
\text{Number of keys} = \frac{n(n-1)}{2}
$$

Example for 10 users:

$$
\frac{10(10-1)}{2} = 45
$$

For asymmetric cryptography, each user normally needs one public-private pair, producing $$2n$$ individual key values.

---

## 18. Hybrid Encryption

Real systems commonly combine symmetric and asymmetric cryptography.

1. A random symmetric session key is generated.
2. The data is encrypted using the fast symmetric key.
3. The session key is protected using asymmetric cryptography or established through key agreement.
4. The receiver obtains the session key and decrypts the data.

This approach combines:

- Symmetric encryption's speed
- Asymmetric cryptography's key-management benefits

TLS uses this broad hybrid approach.

---

## 19. Hash Functions

A **cryptographic hash function** maps input of arbitrary length to a fixed-length digest.

```text
Input -> Hash Function -> Fixed-Length Digest
```

### Important Properties

- Deterministic
- Fixed-length output
- One-way
- Sensitive to small input changes
- Preimage resistant
- Second-preimage resistant
- Collision resistant

### Common Hash Algorithms

| Algorithm | Status |
|---|---|
| MD5 | Cryptographically broken |
| SHA-1 | Collision-broken and unsuitable for secure signatures |
| SHA-2 | Secure family including SHA-256 and SHA-512 |
| SHA-3 | Modern alternative hash family |

### Hashing Characteristics

- Hashing is not encryption.
- It does not use a decryption key.
- The original message cannot normally be reconstructed from a secure digest.
- Different inputs can theoretically collide because the output space is finite.

> **Exam trap:** Hashing mainly verifies integrity. It does not provide confidentiality.

---

## 20. Message Authentication Code

A **MAC** verifies message integrity and authenticity using a shared secret key.

### HMAC

**HMAC** combines a cryptographic hash function with a secret key.

It provides:

- Integrity
- Message authentication

It does not provide:

- Confidentiality
- Public non-repudiation

### Hash vs MAC vs Digital Signature

| Mechanism | Secret or private key required | Integrity | Authentication | Non-repudiation |
|---|---:|---:|---:|---:|
| Hash | No | Yes | No | No |
| MAC/HMAC | Shared secret | Yes | Yes | No |
| Digital signature | Signer's private key | Yes | Yes | Yes |

> A shared-key MAC cannot prove which holder generated it because both parties possess the same secret.

---

## 21. Digital Signatures

A **digital signature** provides:

- Integrity
- Authentication of the signer
- Non-repudiation

### Signing Process

1. A hash of the message is generated.
2. The signer signs the digest using the signer's private key.
3. The message and signature are sent.

### Verification Process

1. The receiver calculates a new hash of the received message.
2. The receiver verifies the signature using the signer's public key.
3. The calculated and authenticated digest values are compared.

```text
Message -> Hash -> Sign with sender's private key -> Signature
Signature -> Verify with sender's public key
```

### What a Digital Signature Does Not Provide Automatically

A digital signature does not automatically provide confidentiality. If confidentiality is also required, the message must additionally be encrypted.

### Encryption vs Digital Signature

| Encryption for confidentiality | Digital signature |
|---|---|
| Encrypt using receiver's public key | Sign using sender's private key |
| Decrypt using receiver's private key | Verify using sender's public key |
| Protects secrecy | Provides integrity, authentication, and non-repudiation |

---

## 22. Public-Key Infrastructure

**PKI** manages public keys and digital certificates.

### PKI Components

| Component | Function |
|---|---|
| Certificate Authority | Issues and signs digital certificates |
| Registration Authority | Verifies identity before certificate issuance |
| Digital certificate | Binds an identity to a public key |
| Certificate repository | Stores or distributes certificates |
| CRL | Lists revoked certificates |
| OCSP | Provides online certificate-status checking |

### Digital Certificate

A certificate commonly contains:

- Subject identity
- Subject public key
- Issuer
- Serial number
- Validity period
- Signature algorithm
- CA's digital signature

### Certificate Validation

A verifier checks:

1. Trusted issuer or certificate chain
2. CA signature
3. Validity period
4. Hostname or identity
5. Revocation status
6. Intended key usage

> **Exam trap:** A certificate contains the subject's **public key**, not the private key.

### CRL vs OCSP

| CRL | OCSP |
|---|---|
| Downloadable revocation list | Online status query |
| May become large or stale | More current status checking |
| Periodically published | Checked for a specific certificate |

---

## 23. Key Management

Strong algorithms can still fail if keys are poorly managed.

### Key Lifecycle

1. Generation
2. Distribution or establishment
3. Storage
4. Usage
5. Rotation
6. Revocation
7. Archival where required
8. Destruction

### Key-Management Rules

- Generate keys using secure randomness.
- Protect private and symmetric keys.
- Rotate keys according to risk and policy.
- Revoke compromised keys promptly.
- Never embed long-term secrets directly in source code.
- Use hardware security modules for sensitive cryptographic operations where appropriate.

### Key Escrow

**Key escrow** stores a copy of a cryptographic key with an authorized third party for recovery or regulated access.

---

## 24. Data States and Protection

| Data state | Meaning | Typical protection |
|---|---|---|
| Data at rest | Stored data | Disk or database encryption |
| Data in transit | Data moving across a network | TLS, VPN |
| Data in use | Data being processed | Access controls, secure memory handling |

### Tokenization vs Encryption

| Tokenization | Encryption |
|---|---|
| Replaces sensitive data with a non-sensitive token | Converts plaintext into ciphertext |
| Mapping is kept in a secure token vault | Decryption uses a key |
| Common for payment-card data | Used broadly for confidential data |

### Masking

**Data masking** hides some or all sensitive data for display or testing.

Example:

```text
Card number: XXXX-XXXX-XXXX-1234
```

---

## 25. Security Policies and Operations

### Patch Management

Patch management includes:

1. Asset identification
2. Vulnerability assessment
3. Patch testing
4. Prioritization
5. Deployment
6. Verification
7. Documentation

### Vulnerability Assessment vs Penetration Testing

| Vulnerability assessment | Penetration testing |
|---|---|
| Identifies and prioritizes weaknesses | Attempts controlled exploitation |
| Broad coverage | Often focused and deeper |
| Frequently automated | Includes significant manual analysis |
| Answers "What weaknesses exist?" | Answers "Can they be exploited?" |

### Security Audit

A security audit evaluates whether controls, policies, and practices meet defined requirements.

### Log Management

Security logs support:

- Incident detection
- Investigation
- Accountability
- Compliance
- Trend analysis

Logs should be time-synchronized, access-controlled, centralized where appropriate, and protected against tampering.

---

## 26. Incident Response

A common incident-response lifecycle is:

```text
Preparation -> Detection and Analysis -> Containment
-> Eradication -> Recovery -> Lessons Learned
```

| Phase | Main activity |
|---|---|
| Preparation | Policies, tools, teams, and training |
| Detection and analysis | Confirm and assess the incident |
| Containment | Limit damage and spread |
| Eradication | Remove malware and root cause |
| Recovery | Restore and monitor services |
| Lessons learned | Improve controls and procedures |

### Evidence Handling

Important practices include:

- Preserve original evidence.
- Document every transfer and action.
- Record timestamps.
- Create forensic copies where required.
- Maintain chain of custody.
- Avoid unnecessary changes to affected systems.

**Chain of custody** documents who collected, handled, transferred, and stored evidence.

---

## 27. Business Continuity and Backups

### Backup Types

| Backup | Data copied | Restore characteristic |
|---|---|---|
| Full | All selected data | Fastest and simplest restore |
| Incremental | Changes since the most recent backup of any type | Fast backup, slower restore |
| Differential | Changes since the last full backup | Increasing backup size, moderate restore |

### Restore Requirements

- **Full backup:** Restore the latest full backup.
- **Incremental:** Restore the latest full backup and every subsequent incremental backup.
- **Differential:** Restore the latest full backup and the latest differential backup.

### RPO and RTO

- **Recovery Point Objective:** Maximum acceptable amount of data loss measured in time.
- **Recovery Time Objective:** Maximum acceptable time to restore service.

Example:

- RPO of 15 minutes means up to 15 minutes of recent data may be lost.
- RTO of 2 hours means service should be restored within 2 hours.

### 3-2-1 Backup Rule

Maintain:

- 3 copies of data
- On 2 different media types
- With 1 copy off-site or isolated

> Backups must be tested. An untested backup does not guarantee successful recovery.

---

## 28. Cloud-Security Concepts

### Shared Responsibility

Cloud security responsibilities are divided between the provider and customer.

The exact division depends on the service model:

| Model | Customer responsibility generally |
|---|---|
| IaaS | OS, applications, identities, and data |
| PaaS | Applications, identities, configuration, and data |
| SaaS | Identities, access, configuration, and data usage |

The provider generally protects the underlying physical infrastructure, with more layers managed by the provider as the service model moves from IaaS to SaaS.

### Common Cloud Risks

- Misconfigured storage
- Excessive privileges
- Insecure APIs
- Exposed credentials
- Lack of logging
- Weak tenant isolation
- Unencrypted sensitive data

---

## 29. Common IBPS Exam Traps

1. Authentication verifies identity; authorization determines access rights.
2. Password plus PIN is not true 2FA because both are knowledge factors.
3. Virus needs a host; worm self-replicates independently.
4. Trojan disguises itself as legitimate software.
5. IDS alerts; IPS can block.
6. Hashing does not provide confidentiality.
7. Encryption is reversible with the proper key; hashing is designed to be one-way.
8. Digital signatures use the sender's private key for signing.
9. Signature verification uses the sender's public key.
10. Confidential encryption for a receiver uses the receiver's public key.
11. AES is symmetric; RSA is asymmetric.
12. Diffie-Hellman performs key agreement.
13. HMAC requires a shared secret.
14. A digital certificate contains a public key, not a private key.
15. A CA signs certificates.
16. Salt should be unique and may be stored with the hash.
17. HTTPS is HTTP protected by TLS.
18. SFTP uses SSH; FTPS uses TLS.
19. SQL injection targets database queries.
20. XSS executes malicious script in a user's browser.
21. CSRF abuses an authenticated browser session.
22. DoS and DDoS primarily threaten availability.
23. A replay attack resends captured valid communication.
24. Least privilege reduces unnecessary access.
25. RPO concerns acceptable data loss; RTO concerns restoration time.

---

## 30. Rapid-Recall Tables

### Attack Classification

| Scenario | Classification |
|---|---|
| Fake bank email seeking credentials | Phishing |
| Targeted email to a specific employee | Spear phishing |
| Fraudulent SMS | Smishing |
| Fraudulent voice call | Vishing |
| DNS redirection to a fake site | Pharming |
| Many bots flooding a service | DDoS |
| Captured valid request sent again | Replay |
| Attacker intercepts both endpoints | MITM |
| Malicious SQL inserted into input | SQL injection |
| Script runs in another user's browser | XSS |
| Browser sends an unwanted authenticated action | CSRF |

### Cryptography Recall

| Requirement | Mechanism |
|---|---|
| Confidentiality | Encryption |
| Integrity only | Hash |
| Shared-secret integrity and authentication | HMAC |
| Integrity, signer authentication, non-repudiation | Digital signature |
| Fast bulk encryption | Symmetric encryption |
| Scalable public-key operations | Asymmetric cryptography |
| Password storage | Salted slow password hash |
| Secure web traffic | HTTPS/TLS |

### Algorithm Recall

| Algorithm | Category |
|---|---|
| AES | Symmetric block cipher |
| DES | Obsolete symmetric block cipher |
| ChaCha20 | Symmetric stream cipher |
| RSA | Asymmetric encryption/signature algorithm |
| ECC | Public-key cryptography |
| Diffie-Hellman | Key agreement |
| DSA | Digital signature algorithm |
| SHA-256 | Cryptographic hash |
| HMAC | Keyed message-authentication mechanism |

---

## 31. Closed-Book Active Recall

Notes band karke in questions ke answers bolo ya likho:

1. CIA triad ke three components examples ke saath explain karo.
2. Threat, vulnerability, exploit aur risk mein difference kya hai?
3. Preventive, detective aur corrective control ke examples do.
4. Least privilege aur need-to-know mein difference kya hai?
5. Authentication aur authorization mein difference kya hai?
6. Five authentication-factor categories kya hain?
7. Password plus PIN true 2FA kyon nahi hai?
8. DAC, MAC, RBAC aur ABAC compare karo.
9. Virus, worm aur Trojan mein difference kya hai?
10. Ransomware incident ke first response steps kya honge?
11. Phishing, spear phishing, smishing aur vishing classify karo.
12. Password spraying aur credential stuffing mein kya difference hai?
13. Salt rainbow-table attacks ko kaise reduce karta hai?
14. DoS aur DDoS mein difference kya hai?
15. MITM aur replay attack mein difference kya hai?
16. SQL injection ka primary defense kya hai?
17. XSS aur CSRF mein difference kya hai?
18. IDS aur IPS compare karo.
19. Stateful firewall kya track karta hai?
20. Symmetric aur asymmetric encryption compare karo.
21. AES, RSA aur Diffie-Hellman ko classify karo.
22. Hashing encryption se kaise different hai?
23. Hash, HMAC aur digital signature compare karo.
24. Digital signature create aur verify kaise hota hai?
25. Receiver ko confidential message bhejne ke liye kis key se encrypt karoge?
26. Digital certificate mein private key hoti hai ya public key?
27. CA, CRL aur OCSP ka kya role hai?
28. Full, incremental aur differential backup compare karo.
29. RPO aur RTO mein difference kya hai?
30. Incident-response lifecycle correct order mein batao.

### Active-Recall Gate

MCQs tab start karo jab:

- Kam se kam **26 of 30** answers bina notes ke sahi de sako.
- Encryption, hashing, HMAC aur digital signatures correctly differentiate kar sako.
- At least 10 common attacks ko scenario se identify kar sako.
- AES, RSA, ECC, Diffie-Hellman aur SHA-256 classify kar sako.
- Authentication, authorization aur access-control models clear hon.

---

## 32. Security-Scenario Solving Method

Har scenario-based question ke liye:

1. **Target identify karo:** Data, identity, application, network ya availability?
2. **Security property identify karo:** Confidentiality, integrity, availability, authentication ya non-repudiation?
3. **Attack clue mark karo:** Email, SMS, script, SQL, flooding, interception ya replay?
4. **Control category check karo:** Preventive, detective, corrective ya recovery?
5. **Best control choose karo:** Root cause ko address karne wala control select karo.
6. **Cryptographic objective check karo:** Secrecy, integrity, authentication ya signature?
7. **Key ownership mark karo:** Sender ya receiver; public ya private?
8. **Distractor eliminate karo:** Related but incomplete control ko remove karo.

### Key-Direction Template

| Objective | Operation |
|---|---|
| Send confidentially to receiver | Encrypt with receiver's public key |
| Receiver reads confidential message | Decrypt with receiver's private key |
| Sender creates signature | Sign with sender's private key |
| Receiver verifies sender | Verify with sender's public key |

---

## 33. Practice MCQs

### Q1. Which CIA principle is primarily affected when a banking website becomes inaccessible because of a DDoS attack?

A. Confidentiality  
B. Integrity  
C. Availability  
D. Non-repudiation

### Q2. A weakness in an unpatched server is called:

A. Threat actor  
B. Vulnerability  
C. Exploit result  
D. Security policy

### Q3. Which is primarily a detective control?

A. Firewall rule blocking a port  
B. Intrusion Detection System  
C. Data restoration  
D. Multi-factor authentication

### Q4. Which principle gives users only the permissions required for their job?

A. Open access  
B. Least privilege  
C. Job enrichment  
D. Single sign-on

### Q5. Password plus fingerprint represents:

A. Single-factor authentication  
B. Two-factor authentication  
C. Two knowledge factors  
D. Authorization

### Q6. Which access-control model assigns permissions to job functions?

A. DAC  
B. MAC  
C. RBAC  
D. Ruleless access

### Q7. Which malware can spread automatically across networks without attaching to a host file?

A. Virus  
B. Worm  
C. Trojan  
D. Logic bomb

### Q8. A fraudulent SMS asking a customer to verify banking credentials is:

A. Vishing  
B. Smishing  
C. Whaling  
D. Pharming

### Q9. Trying a few common passwords against many accounts is:

A. Credential stuffing  
B. Password spraying  
C. Rainbow-table attack  
D. Session fixation

### Q10. Which attack primarily threatens availability?

A. DDoS  
B. Shoulder surfing  
C. Data masking  
D. Digital signing

### Q11. Resending a previously captured valid authentication message is:

A. Replay attack  
B. Buffer overflow  
C. SQL injection  
D. Tailgating

### Q12. The strongest primary defense against SQL injection is:

A. Longer passwords  
B. Prepared statements  
C. Data compression  
D. Antivirus scanning

### Q13. Which attack executes injected script in a victim's browser?

A. SQL injection  
B. XSS  
C. CSRF  
D. ARP only

### Q14. Which system is normally deployed inline and can block malicious traffic?

A. IDS  
B. IPS  
C. Honeypot only  
D. Log archive

### Q15. Which algorithm is symmetric?

A. RSA  
B. ECC  
C. AES  
D. Diffie-Hellman

### Q16. Which mechanism is primarily used for key agreement?

A. SHA-256  
B. Diffie-Hellman  
C. AES  
D. HMAC

### Q17. Which property is not provided by hashing alone?

A. Fixed-length digest  
B. Integrity checking  
C. Confidentiality  
D. Change detection

### Q18. HMAC requires:

A. No key  
B. A shared secret key  
C. Only a public key  
D. Only a private key

### Q19. A digital signature is created using:

A. Receiver's private key  
B. Receiver's public key  
C. Sender's private key  
D. Sender's public key

### Q20. A digital signature is verified using:

A. Sender's public key  
B. Sender's private key  
C. Receiver's private key  
D. A symmetric encryption key only

### Q21. To send confidential data to Bob using public-key encryption, Alice should encrypt it using:

A. Alice's private key  
B. Alice's public key  
C. Bob's private key  
D. Bob's public key

### Q22. Which entity issues and signs digital certificates?

A. IDS  
B. Certificate Authority  
C. Firewall  
D. DNS resolver

### Q23. A digital certificate normally contains:

A. Subject's private key  
B. Subject's public key  
C. User's password  
D. Symmetric session keys

### Q24. Which password-storage measure defeats precomputed rainbow tables?

A. Salting  
B. Compression  
C. Encoding  
D. Token expiration

### Q25. Which backup copies changes since the last full backup?

A. Incremental  
B. Differential  
C. Mirror only  
D. Transaction log only

### Q26. Which backup set is required to restore from incremental backups?

A. Latest incremental only  
B. Latest full and latest incremental only  
C. Latest full and every later incremental  
D. Every historical full backup

### Q27. RPO measures:

A. Maximum acceptable service restoration time  
B. Maximum acceptable data loss in time  
C. Password-reset frequency  
D. Incident-detection rate

### Q28. Which incident-response phase removes malware and the root cause?

A. Preparation  
B. Containment  
C. Eradication  
D. Recovery testing only

### Q29. HTTPS is:

A. HTTP over SSH  
B. HTTP over TLS  
C. HTTP over FTP  
D. A hashing protocol

### Q30. Which statement is correct?

A. SFTP and FTPS are identical.  
B. SFTP uses SSH, while FTPS uses TLS.  
C. SFTP uses TLS only.  
D. FTPS uses SSH only.

---

## 34. MCQ Answer Key and Explanations

| Q | Answer | Explanation |
|---:|:---:|---|
| 1 | C | DDoS makes a service unavailable. |
| 2 | B | An unpatched weakness is a vulnerability. |
| 3 | B | IDS primarily detects and alerts. |
| 4 | B | Least privilege limits permissions to what is necessary. |
| 5 | B | Password and fingerprint are different factors. |
| 6 | C | RBAC assigns permissions to organizational roles or job functions. |
| 7 | B | A worm is standalone malware that can self-replicate across networks. |
| 8 | B | SMS-based phishing is called smishing. |
| 9 | B | Password spraying tries a small number of common passwords against many accounts. |
| 10 | A | DDoS exhausts resources and primarily affects availability. |
| 11 | A | A replay attack captures and retransmits valid communication. |
| 12 | B | Prepared statements keep user input separate from SQL instructions. |
| 13 | B | XSS causes injected script to execute in another user's browser. |
| 14 | B | An IPS is normally inline and can actively block malicious traffic. |
| 15 | C | AES is a symmetric block cipher. |
| 16 | B | Diffie-Hellman is primarily a key-agreement mechanism. |
| 17 | C | Hashing does not hide data and therefore does not provide confidentiality. |
| 18 | B | HMAC combines a hash function with a shared secret key. |
| 19 | C | The sender signs using the sender's private key. |
| 20 | A | The sender's public key is used to verify the signature. |
| 21 | D | Confidential data for Bob is encrypted using Bob's public key. |
| 22 | B | A Certificate Authority issues and digitally signs certificates. |
| 23 | B | A certificate binds the subject's identity to the subject's public key. |
| 24 | A | A unique salt prevents effective use of precomputed rainbow tables. |
| 25 | B | A differential backup stores changes made since the last full backup. |
| 26 | C | Incremental restoration needs the latest full backup and every subsequent incremental backup. |
| 27 | B | RPO specifies the maximum acceptable data loss measured in time. |
| 28 | C | Eradication removes malware, compromised artifacts, and the root cause. |
| 29 | B | HTTPS is HTTP protected using TLS. |
| 30 | B | SFTP operates over SSH, whereas FTPS secures FTP using TLS. |

### Practice Accuracy Gate

| Score | Required action |
|---:|---|
| 27-30 correct | Proceed to the timed combined test |
| 24-26 correct | Review mistakes and retest weak areas |
| 20-23 correct | Repeat cryptography and attack-classification recall |
| Below 20 | Revisit the core notes before attempting more questions |

---

## 35. Error Classification

Every wrong and guessed-correct response must receive one error category.

| Error type | Meaning | Repair action |
|---|---|---|
| Concept gap | Definition or security concept was unknown | Revise the relevant section and explain it aloud |
| Attack confusion | Similar attacks were mixed up | Recreate the attack-comparison table |
| Control confusion | Control type or purpose was misunderstood | Identify its nature and function separately |
| Key-direction error | Sender, receiver, public, or private key was mixed up | Draw the four-row key-direction table |
| Algorithm confusion | Algorithm was assigned to the wrong category | Recreate the algorithm recall table |
| Scenario-reading error | Important clue in the question was overlooked | Underline the target, attack clue, and objective |
| Overgeneralization | A related but incomplete control was selected | Identify the control that addresses the root cause |
| Blind guessing | Option selected without a defensible reason | Record elimination logic before answering |
| Time-pressure error | Concept was known but retrieval was slow | Solve five questions of the same pattern under time |
| High-confidence error | Incorrect answer was marked with high confidence | Give it highest repair priority and retest later |

### Error-Log Entry Template

```markdown
## Error ID: D6-IT06-001

- Question ID:
- Subtopic:
- Attempted answer:
- Correct answer:
- Confidence: Low / Medium / High
- Attempt type: Knowledge / Elimination / Guess
- Error type:
- Important clue missed:
- Why my answer was wrong:
- Correct rule:
- Similar trap:
- Repair action:
- Retest date:
- Retest result:
```

> **Mandatory:** Guessed-correct responses must also enter the error log. A correct option reached through incorrect reasoning is not mastered.

---

## 36. High-Yield Scenario Map

| Scenario clue | Most likely answer |
|---|---|
| Service flooded by thousands of infected devices | DDoS using a botnet |
| Malware attached to an executable file | Virus |
| Malware spreads independently over a network | Worm |
| Apparently legitimate application contains malware | Trojan |
| Senior executive receives a targeted fraudulent email | Whaling |
| User receives a fraudulent banking SMS | Smishing |
| User receives a fraudulent voice call | Vishing |
| Browser is redirected through manipulated DNS | Pharming |
| Same common password tried across many accounts | Password spraying |
| Credentials leaked elsewhere are reused automatically | Credential stuffing |
| Captured valid transaction is retransmitted | Replay attack |
| Attacker secretly intercepts both communicating parties | MITM |
| User input modifies a database command | SQL injection |
| Malicious JavaScript executes in another user's browser | XSS |
| Logged-in browser performs an unwanted action | CSRF |
| Security system monitors and alerts | IDS |
| Security system blocks suspicious traffic inline | IPS |
| Public-facing servers isolated from internal systems | DMZ |
| Decoy system attracts attackers | Honeypot |
| Public key is bound to an identity | Digital certificate |

---

## 37. Cryptography Decision Map

Use the required security objective to select the mechanism.

| Requirement | Correct mechanism |
|---|---|
| Hide bulk data efficiently | Symmetric encryption |
| Send confidential data using a public-key pair | Encrypt with receiver's public key |
| Recover received confidential data | Decrypt with receiver's private key |
| Detect whether data changed | Cryptographic hash |
| Verify integrity and authenticity using a shared secret | HMAC |
| Establish a shared key over an insecure channel | Diffie-Hellman |
| Establish signer authenticity and non-repudiation | Digital signature |
| Create a signature | Sign with sender's private key |
| Verify a signature | Verify with sender's public key |
| Bind identity to a public key | Digital certificate |
| Verify certificate revocation online | OCSP |
| Store passwords securely | Unique salt plus slow password hash |

### Three Critical Distinctions

#### Encryption

```text
Purpose: Confidentiality
Property: Reversible with the proper key
Output: Ciphertext
```

#### Hashing

```text
Purpose: Integrity verification
Property: One-way transformation
Output: Fixed-length digest
```

#### Digital Signature

```text
Purpose: Integrity + authentication + non-repudiation
Creation: Sender's private key
Verification: Sender's public key
```

---

## 38. Combined Day 6 Test Allocation

The locked Day 6 requirement is a combined Programming/OOP and Cybersecurity test.

| Component | Mandatory floor | Full target |
|---|---:|---:|
| Programming and OOP | 30 questions | 40 questions |
| Cybersecurity and Cryptography | 30 questions | 40 questions |
| Combined total | 60 questions | 80 questions |
| Mandatory time | 48 minutes | 64 minutes |

### Attempt Rules

1. Attempt without notes.
2. Do not use blind guessing.
3. Mark uncertain questions for review.
4. Record confidence as low, medium, or high.
5. Review every wrong response.
6. Review every guessed-correct response.
7. Record the time used for each topic.
8. Retest weak concepts after error analysis.

### Suggested Question Distribution

| Security subtopic | Questions in full test |
|---|---:|
| Fundamentals, controls, and access management | 8 |
| Malware and social engineering | 7 |
| Network and application attacks | 8 |
| Firewalls, IDS/IPS, TLS, and VPN | 5 |
| Symmetric and asymmetric cryptography | 5 |
| Hashing, HMAC, and digital signatures | 4 |
| PKI, certificates, backups, and incident response | 3 |

---

## 39. Result-Tracking Template

```markdown
# W1_D6_OOP_SECURITY Result

## Test Details

| Field | Value |
|---|---|
| Test ID | W1_D6_OOP_SECURITY |
| Questions | 60 mandatory / 80 full |
| Time limit | 48 minutes / 64 minutes |
| Mode | Closed-book and timed |
| Date | 2026-08-11 |

## Overall Result

| Metric | Result |
|---|---:|
| Attempted | |
| Correct | |
| Wrong | |
| Unattempted | |
| Marked for review | |
| Guessed-correct | |
| Accuracy | |
| Average time per question | |

## Topic Result

| Topic | Attempted | Correct | Accuracy |
|---|---:|---:|---:|
| Programming and OOP | | | |
| Cybersecurity and Cryptography | | | |

## Security Subtopic Result

| Subtopic | Attempted | Correct | Accuracy |
|---|---:|---:|---:|
| Security fundamentals and controls | | | |
| Authentication and access control | | | |
| Malware and social engineering | | | |
| Network and application attacks | | | |
| Security devices and protocols | | | |
| Symmetric and asymmetric cryptography | | | |
| Hashing, HMAC, and signatures | | | |
| PKI and certificates | | | |
| Incident response and backups | | | |

## Error Summary

| Error type | Count |
|---|---:|
| Concept gap | |
| Attack confusion | |
| Control confusion | |
| Key-direction error | |
| Algorithm confusion | |
| Scenario-reading error | |
| Blind guess | |
| Time-pressure error | |
| High-confidence wrong | |
```

### Accuracy Formula

$$
\text{Accuracy} = \frac{\text{Correct answers}}{\text{Attempted questions}} \times 100
$$

Do not include unattempted questions in the accuracy denominator, but track them separately.

---

## 40. Repair Rules

Apply repairs according to actual test performance.

| Result | Repair requirement |
|---|---|
| Direct-security accuracy at least 85% | Completion gate passed |
| Direct-security accuracy 75%-84% | Review all errors and attempt a 10-question retest |
| Direct-security accuracy below 75% | Repeat active recall and attempt a 20-question retest |
| High-confidence wrong answer | Mandatory detailed error-log entry |
| Guessed-correct answer | Treat as an error and retest the concept |
| Key-direction mistake | Repeat signature and encryption table three times |
| Attack-classification mistake | Solve five fresh scenario questions |
| Repeated error type | Add it to the Week 2 repair list |

### Retest Gate

A weak subtopic is repaired only when:

- At least **9 of 10** fresh direct questions are correct.
- The rule can be explained without notes.
- No blind guessing is used.
- The same misconception does not repeat.

---

## 41. Day 6 IT_06 Execution Checklist

1. **Diagnostic recall - 15 minutes**
   - CIA triad
   - Authentication factors
   - Malware classification
   - Common attacks
   - Encryption, hashing, and signatures

2. **Concise-notes pass - 60 to 75 minutes**
   - Security fundamentals and controls
   - Attacks and malware
   - Network and application security
   - Cryptography and PKI
   - Incident response and backups

3. **Closed-book recall - 25 minutes**
   - Answer all 30 recall questions.
   - Target at least 26 correct.

4. **Cybersecurity MCQs - 30 questions**
   - Recommended time: 24 minutes.
   - Use no notes during the attempt.

5. **Wrong and guessed-correct review - 25 to 35 minutes**
   - Assign an error category.
   - Write the exact security rule.
   - Record the missed scenario clue.

6. **Weak-area retest - 10 questions**
   - Use fresh questions.
   - Target at least 9 correct.

### IT_06 Completion Gate

- [ ] CIA triad and additional security properties explained.
- [ ] Authentication and authorization differentiated.
- [ ] Authentication factors and access-control models recalled.
- [ ] Common malware and social-engineering attacks classified.
- [ ] SQL injection, XSS, and CSRF differentiated.
- [ ] IDS, IPS, firewall, DMZ, and honeypot differentiated.
- [ ] Symmetric and asymmetric cryptography compared.
- [ ] Encryption, hashing, HMAC, and digital signatures differentiated.
- [ ] Public/private key directions recalled correctly.
- [ ] Certificate, CA, CRL, and OCSP roles explained.
- [ ] At least 30 Cybersecurity questions attempted.
- [ ] Every wrong and guessed-correct response reviewed.
- [ ] Direct-security accuracy reached at least **85%**.

---

## 42. Day 6 Maintenance Tasks

IT topics ke baad locked maintenance floor complete karna mandatory hai.

| Section | Topic | Target | Time |
|---|---|---:|---:|
| Reasoning | One easy circular-seating or floor-based set | 15 questions | 30 minutes |
| Quantitative Aptitude | Percentage, Ratio, Average | 20 questions | 30 minutes |
| English | Cloze Test and one short RC passage | 15 questions | 25 minutes |

### Maintenance Rules

- Accuracy and time record karo.
- Wrong answers ka short review karo.
- Blind guessing mat karo.
- Heavy internship day par bhi maintenance tasks skip nahi honge.
- Unfinished mandatory work next available repair block mein move hoga.

---

## 43. Final One-Minute Revision

```text
CIA:
Confidentiality = prevent unauthorized disclosure
Integrity = prevent unauthorized modification
Availability = maintain access to services

Access:
Authentication = verify identity
Authorization = determine permissions
Least privilege = only necessary access
RBAC = access according to role

Malware:
Virus = host file
Worm = self-replicating network spread
Trojan = disguised malicious program
Ransomware = encrypt or block and demand payment

Social engineering:
Email = phishing
Targeted email = spear phishing
SMS = smishing
Voice = vishing
DNS redirection = pharming

Web attacks:
SQL injection = malicious database input
XSS = script in victim's browser
CSRF = unwanted request through authenticated browser

Security devices:
IDS = detect and alert
IPS = detect and block
DMZ = isolate public-facing systems
Honeypot = decoy system

Cryptography:
AES = symmetric
RSA and ECC = asymmetric
Diffie-Hellman = key agreement
SHA-256 = hash
HMAC = keyed integrity and authentication

Confidential message:
Encrypt with receiver's public key
Decrypt with receiver's private key

Digital signature:
Sign with sender's private key
Verify with sender's public key

Hash = integrity, not confidentiality
HMAC = integrity and shared-key authentication
Signature = integrity, authentication, non-repudiation

Certificate:
Contains subject's public key
Issued and signed by a CA
CRL and OCSP check revocation

Backup:
Incremental = changes since latest backup
Differential = changes since latest full backup
RPO = acceptable data loss
RTO = acceptable recovery time
```

---

## 44. Notes Completion Status

| Requirement | Status |
|---|---|
| Security fundamentals and CIA triad | Complete |
| Authentication and access control | Complete |
| Malware and social engineering | Complete |
| Network and application attacks | Complete |
| Security controls and devices | Complete |
| Symmetric and asymmetric cryptography | Complete |
| Hashing, HMAC, and signatures | Complete |
| PKI and certificate concepts | Complete |
| Incident response and backups | Complete |
| Active-recall prompts | Complete |
| Practice MCQs | Complete |
| Error-review framework | Complete |