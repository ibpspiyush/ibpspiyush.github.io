# IT_11 - Banking and Payment Technology

> **IBPS SO IT Officer - Exam-Focused Notes**  
> **Day 7 | Mandatory Breadth Pass | Topic ID: IT_11**

---

## 1. Banking Technology Overview

**Banking technology** is the use of information systems, communication networks, databases, security controls, and payment infrastructure to deliver banking services.

### Major Banking Delivery Channels

| Channel | Main purpose |
|---|---|
| Branch Banking | In-person banking services |
| ATM | Cash withdrawal and basic self-service |
| Internet Banking | Banking through a web browser |
| Mobile Banking | Banking through a mobile application |
| SMS Banking | Alerts and limited request-based services |
| Phone Banking | Services through IVR or customer support |
| POS Terminal | Card-based merchant payments |
| Micro-ATM | Assisted banking through a banking correspondent |
| UPI | Instant bank-to-bank mobile payments |
| AEPS | Aadhaar-based interoperable banking services |

### Key Characteristics

- **Anywhere banking:** Customers can access services beyond their home branch.
- **Anytime banking:** Digital channels provide services outside branch hours.
- **Interoperability:** Different banks and payment systems can communicate using common standards.
- **Straight-through processing:** Transactions move through automated stages with minimal manual intervention.
- **Real-time processing:** Transactions are processed immediately or nearly immediately.

---

## 2. Core Banking Solution

A **Core Banking Solution (CBS)** is a centralized banking system that connects a bank's branches and channels to a common application and database.

### Core Banking Services

- Customer and account management
- Deposits and withdrawals
- Loan processing
- Interest calculation
- General ledger and accounting
- Fund transfers
- Cheque processing
- Transaction monitoring
- Regulatory reporting
- ATM, mobile, internet, and payment-channel integration

### CBS Architecture

```text
Customer/Channel
       |
ATM - Mobile - Internet - Branch - POS
       |
Integration/API/Middleware Layer
       |
Core Banking Application
       |
Centralized Database
       |
Payment Networks and External Systems
```

### Advantages of CBS

- **Centralized data:** Customer and account information is available across authorized branches.
- **Real-time updates:** Transactions immediately update the central account balance.
- **Anywhere banking:** Customers are not restricted to a single branch.
- **Consistent services:** Common rules and processes apply across branches.
- **Better control:** Centralized audit, monitoring, reporting, and risk management become possible.

### CBS Risks

- A central system failure can affect many branches and channels.
- Cyberattacks can have a large operational impact.
- Network availability becomes critical.
- Incorrect access privileges may expose sensitive data.
- Faulty integration can cause duplicate, delayed, or inconsistent transactions.

### Important Terms

| Term | Meaning |
|---|---|
| CIF | Customer Information File; a unique customer-level record |
| Account number | Identifier of a specific account |
| GL | General Ledger used for the bank's financial accounting |
| Maker | User who creates or initiates a transaction |
| Checker | User who verifies or authorizes the transaction |
| EOD | End-of-Day processing |
| BOD | Beginning-of-Day processing |
| STP | Straight-Through Processing without manual intervention |

> **Exam trap:** A customer may have multiple accounts, but the bank generally maintains one primary **CIF/customer ID** for that customer, subject to its deduplication and KYC processes.

---

## 3. Centralized and Distributed Banking Systems

| Basis | Centralized system | Distributed system |
|---|---|---|
| Data control | Central location or logical repository | Spread across multiple systems |
| Consistency | Easier to maintain | More coordination required |
| Availability | Central failure may have broad impact | Can offer better local resilience |
| Management | Relatively simpler | More complex |
| Scalability | Depends on central architecture | Can scale across nodes |

Modern banking systems may use a **logically centralized CBS** while physically distributing applications, databases, replicas, and disaster-recovery infrastructure.

---

## 4. Electronic Funds Transfer Systems

Electronic payment systems transfer money or payment instructions through secure networks.

### Major Indian Payment Systems

| System | Expansion | Typical use |
|---|---|---|
| NEFT | National Electronic Funds Transfer | Account-to-account fund transfer |
| RTGS | Real Time Gross Settlement | High-value, time-critical transfer |
| IMPS | Immediate Payment Service | Instant retail fund transfer |
| UPI | Unified Payments Interface | Instant mobile-based bank transfer |
| NACH | National Automated Clearing House | Bulk and recurring transactions |
| BBPS | Bharat Bill Payment System | Interoperable bill payments |
| AEPS | Aadhaar Enabled Payment System | Aadhaar-based assisted transactions |
| APBS | Aadhaar Payment Bridge System | Aadhaar-mapped benefit payments |
| CTS | Cheque Truncation System | Electronic cheque clearing |
| NETC | National Electronic Toll Collection | Electronic toll payment, commonly FASTag |

---

## 5. NEFT

**NEFT** is an electronic account-to-account fund transfer system operated by the Reserve Bank of India.

### Characteristics

- Processes transactions in **batches**.
- Supports bank-account-based transfers.
- Is available on a **24x7 basis**, including holidays, subject to system availability.
- Does not use gross settlement for each individual transaction.
- Requires beneficiary details such as account number and IFSC.
- RBI does not prescribe a minimum transaction amount.

### Simplified Flow

```text
Remitter
   |
Remitting Bank
   |
NEFT Clearing Centre
   |
Beneficiary Bank
   |
Beneficiary Account
```

### Exam Points

- NEFT is **batch-based**, not individual real-time gross settlement.
- It is different from instant retail systems such as IMPS and UPI.
- **IFSC** identifies a participating bank branch in electronic payment systems.

---

## 6. RTGS

**RTGS** transfers funds on a **real-time** and **gross** basis.

- **Real-time:** Processing occurs when the instruction is received.
- **Gross:** Each transaction is settled individually, without netting it against other transactions.
- **Final settlement:** Once settled in the central bank's books, the payment is generally final and irrevocable.

### Characteristics

- Mainly designed for **high-value** and time-critical payments.
- Available 24x7, subject to system availability.
- The prescribed minimum amount is generally **₹2 lakh**.
- No RBI-prescribed upper ceiling applies, although banks may impose channel limits.

### RTGS vs NEFT

| Feature | RTGS | NEFT |
|---|---|---|
| Settlement | Individual and gross | Batch-based net settlement |
| Processing | Real-time | Near-real-time batches |
| Typical use | High-value transfers | Retail and general transfers |
| Minimum amount | Generally ₹2 lakh | No RBI-prescribed minimum |
| Finality | Immediate after settlement | On completion of the relevant batch |

> **Recall:** RTGS = **Real-time + Gross + High-value**.

---

## 7. IMPS

**IMPS** is an instant interbank electronic fund transfer service operated through NPCI infrastructure.

### Characteristics

- Works 24x7.
- Supports immediate transfer.
- Can be accessed through mobile banking, internet banking, ATMs, and other enabled channels.
- Commonly uses account number and IFSC; supported channels may provide additional identifiers.
- Transaction limits may vary according to NPCI rules, banks, and channels.

### IMPS vs NEFT

| Feature | IMPS | NEFT |
|---|---|---|
| Processing | Immediate | Batch-based |
| Availability | 24x7 | 24x7 |
| Primary character | Instant retail payment | General account transfer |
| Operator/infrastructure | NPCI ecosystem | RBI |

---

## 8. Unified Payments Interface

**UPI** is an instant payment system developed by NPCI that allows bank-to-bank transfers using mobile applications and interoperable identifiers.

### Important UPI Terms

| Term | Meaning |
|---|---|
| VPA | Virtual Payment Address, such as `name@bank` |
| PSP | Payment Service Provider |
| TPAP | Third-Party Application Provider |
| Payer | Person sending money |
| Payee | Person receiving money |
| UPI PIN | Credential used to authorize a UPI debit |
| Collect request | Request sent to a payer seeking authorization |
| QR code | Machine-readable payment information |
| UPI Lite | Facility for eligible low-value transactions |
| UPI AutoPay | Recurring payment mandate facility |

### UPI Transaction Flow

```text
Payer
  |
UPI Application
  |
PSP/TPAP and NPCI Switch
  |
Remitter Bank ---- Beneficiary Bank
  |
Payee
```

### Push and Pull Transactions

- **Push/pay transaction:** The payer initiates a transfer to the payee.
- **Pull/collect transaction:** The payee requests money, but the payer must approve it.

### Security Points

- The **UPI PIN authorizes a debit** from the user's bank account.
- A user should not enter a UPI PIN merely to receive an ordinary payment.
- Collect requests must be checked for the payee name and amount.
- Screen-sharing applications and remote-access fraud are common social-engineering risks.
- A QR code can encode payment details, but scanning it does not itself guarantee legitimacy.

> **Exam trap:** **NPCI operates UPI infrastructure**, while individual banks hold customer accounts.

---

## 9. NPCI and Payment Infrastructure

**National Payments Corporation of India (NPCI)** is an umbrella organization for operating retail payment and settlement systems in India.

### Major NPCI-Linked Systems and Products

- UPI
- IMPS
- RuPay
- NACH
- AEPS
- APBS
- BBPS infrastructure through its designated subsidiary structure
- National Financial Switch
- NETC and FASTag ecosystem
- Bharat QR participation
- Cheque-related retail infrastructure in coordination with the broader banking ecosystem

### NPCI vs RBI

| Institution | Core role |
|---|---|
| RBI | Central bank, regulator, settlement authority, and operator of systems such as NEFT and RTGS |
| NPCI | Operator of multiple retail payment systems and networks |
| Banks | Maintain customer accounts and provide payment access |
| Payment applications | Provide customer-facing interfaces and services |

---

## 10. NACH

**National Automated Clearing House (NACH)** facilitates high-volume, low-value, repetitive, and periodic electronic transactions.

### NACH Credit

Used for bulk credits such as:

- Salary
- Pension
- Dividend
- Interest
- Subsidy
- Government benefit payment

### NACH Debit

Used for recurring collections such as:

- Loan EMI
- Insurance premium
- Utility bill
- Mutual-fund contribution
- Subscription payment

### Mandate

A **mandate** is the customer's authorization allowing specified debits from an account according to defined conditions.

> **Recall:** NACH is mainly associated with **bulk and recurring payments**, not one-off high-value gross settlement.

---

## 11. AEPS and APBS

### AEPS

**Aadhaar Enabled Payment System (AEPS)** enables interoperable banking services through an Aadhaar-linked bank account, generally using a business correspondent or micro-ATM.

Common services include:

- Cash withdrawal
- Balance enquiry
- Mini statement
- Aadhaar-to-Aadhaar fund transfer, where supported
- Cash deposit, where supported
- Authentication-based assisted banking

Authentication may use Aadhaar details and biometric or other permitted authentication factors.

### APBS

**Aadhaar Payment Bridge System (APBS)** routes eligible benefit and subsidy payments to an Aadhaar-mapped bank account.

### AEPS vs APBS

| Feature | AEPS | APBS |
|---|---|---|
| Main purpose | Customer-initiated banking services | Bulk benefit or subsidy credit |
| Access | BC or micro-ATM environment | Back-end payment routing |
| Typical example | Aadhaar-authenticated cash withdrawal | Direct Benefit Transfer |
| Nature | Transaction service | Payment bridge |

---

## 12. BBPS

**Bharat Bill Payment System (BBPS)** is an interoperable ecosystem for bill payments.

### Features

- Multiple biller categories
- Online and assisted channels
- Standardized payment and complaint-handling processes
- Instant or near-instant confirmation, depending on the service
- Interoperability across participating entities

Common bill categories include electricity, water, gas, telecom, DTH, loan repayment, education fees, and other approved services.

---

## 13. Cards and Card-Payment Ecosystem

### Card Types

| Card | Funding source |
|---|---|
| Debit card | Customer's linked bank account |
| Credit card | Issuer-provided credit limit |
| Prepaid card | Preloaded stored value |
| Charge card | Amount generally payable in full as specified |
| Virtual card | Digitally generated card credentials |

### Card Participants

| Participant | Role |
|---|---|
| Cardholder | Uses the card |
| Merchant | Accepts payment |
| Issuer | Issues the card to the customer |
| Acquirer | Provides card acceptance to the merchant |
| Card network | Routes and facilitates authorization and settlement |
| Payment gateway | Securely transmits online payment information |
| Payment processor | Processes transaction messages for participants |

### Card Transaction Flow

```text
Cardholder
    |
Merchant/POS
    |
Acquirer
    |
Card Network
    |
Issuer
    |
Authorization Response
```

### Authorization, Clearing, and Settlement

1. **Authorization:** Issuer verifies the card, available balance or credit, risk rules, and authentication.
2. **Clearing:** Transaction information is exchanged and obligations are calculated.
3. **Settlement:** Funds are transferred between relevant financial institutions.
4. **Merchant credit:** Acquirer credits the merchant according to the agreed cycle.

> **Exam trap:** An authorization approval does not mean the complete clearing and settlement process has already finished.

---

## 14. EMV, Chip, PIN, CVV, and Contactless Cards

### EMV

**EMV** refers to global chip-card specifications originally associated with Europay, Mastercard, and Visa.

A chip card:

- Stores and processes payment credentials securely.
- Supports dynamic transaction data.
- Is harder to clone than a magnetic-stripe card.
- May require PIN or another cardholder-verification method.

### Card Security Elements

| Element | Purpose |
|---|---|
| Card number/PAN | Identifies the card account |
| Expiry date | Indicates validity period |
| CVV/CVC | Verification value used mainly in card-not-present transactions |
| PIN | Customer authentication for supported transactions |
| EMV chip | Secure processing and dynamic transaction data |
| OTP | One-time authentication factor |
| Token | Substitute value replacing actual card details |

### Contactless Payment

Contactless cards commonly use **NFC** technology over a very short range. Transaction authentication requirements depend on applicable limits and risk controls.

> **Exam trap:** Card **PIN** and **CVV** are different. PIN is not printed on the card, while CVV is generally printed on or associated with the card credentials.

---

## 15. Tokenization

**Tokenization** replaces sensitive payment-card information with a non-sensitive substitute called a **token**.

### Example

```text
Actual card number -> Token service -> Device/Merchant-specific token
```

### Benefits

- Reduces exposure of actual card data.
- Limits the usefulness of stolen merchant-side credentials.
- Can bind a token to a device, merchant, or transaction context.
- Supports safer recurring and digital payments.

### Tokenization vs Encryption vs Hashing

| Technique | Core idea |
|---|---|
| Tokenization | Replaces data with a mapped substitute |
| Encryption | Converts plaintext into ciphertext using a key |
| Hashing | Produces a fixed-size one-way digest |

---

## 16. POS, Payment Gateway, and Aggregator

### POS Terminal

A **Point of Sale terminal** captures and processes card or other electronic payments at a merchant location.

### Payment Gateway

A **payment gateway** securely transmits payment information between the merchant interface and payment-processing ecosystem.

### Payment Aggregator

A **payment aggregator** enables merchants to accept different payment methods and manages the flow of customer funds to merchants under the applicable framework.

### Comparison

| Component | Primary function |
|---|---|
| POS | Captures payment at a physical merchant |
| Payment gateway | Securely transmits online payment data |
| Payment aggregator | Onboards merchants and facilitates acceptance and fund flow |
| Card network | Connects acquirers and issuers |
| Issuer | Approves or declines the card transaction |
| Acquirer | Supports merchant acceptance |

---

## 17. QR-Based Payments

A **QR code** stores payment-related information in a machine-readable format.

### Static QR

- Usually contains fixed merchant details.
- The payer may need to enter the amount.
- Simple and inexpensive.

### Dynamic QR

- Generated for a specific transaction.
- Can include the amount, merchant, order, and reference details.
- Reduces manual-entry errors.
- Supports easier automated reconciliation.

| Feature | Static QR | Dynamic QR |
|---|---|---|
| Amount | Usually entered manually | Usually embedded |
| Transaction reference | Limited | Transaction-specific |
| Reconciliation | More manual | Easier to automate |
| Generation | Reused | Generated per transaction |

---

## 18. Cheque Truncation System

**Cheque Truncation System (CTS)** stops the physical movement of a cheque during clearing. Instead, its electronic image and relevant data are transmitted.

### CTS Flow

```text
Cheque deposited
      |
Presenting bank captures image and data
      |
Clearing House
      |
Paying bank verifies cheque
      |
Clearing and settlement
```

### Advantages

- Faster cheque clearing
- Lower physical movement and handling cost
- Reduced risk of cheque loss in transit
- Better electronic audit trail
- Improved operational efficiency

### MICR

**Magnetic Ink Character Recognition (MICR)** is used to encode and read cheque-related information printed using magnetic ink.

> **Exam trap:** CTS uses an electronic cheque image; it does not convert a cheque into an unrelated card or UPI transaction.

---

## 19. IFSC, MICR, SWIFT, and IBAN

| Identifier/System | Purpose |
|---|---|
| IFSC | Identifies a bank branch participating in Indian electronic payment systems |
| MICR | Supports automated cheque processing |
| SWIFT/BIC | Identifies financial institutions for standardized international financial messaging |
| IBAN | Standardized international bank account identifier used in participating countries |
| MMID | Mobile Money Identifier historically associated with certain IMPS modes |
| VPA | Virtual Payment Address used in UPI |

### IFSC Structure

An IFSC has **11 characters**:

```text
AAAA0BBBBBB
```

- First four characters: bank code
- Fifth character: generally `0`
- Last six characters: branch code

### SWIFT

**SWIFT** provides secure standardized financial messaging. It is not itself a customer's bank account and should not be treated as equivalent to final fund settlement.

> **Exam trap:** **Messaging and settlement are different functions.** SWIFT carries standardized messages; correspondent banks and settlement arrangements move and settle funds.

---

## 20. International and Cross-Border Payments

A cross-border payment may involve:

- Remitter and beneficiary
- Originating and beneficiary banks
- Correspondent banks
- SWIFT or another messaging network
- Foreign-exchange conversion
- Compliance and sanctions screening
- Clearing and settlement arrangements

### Nostro, Vostro, and Loro Accounts

| Term | Meaning |
|---|---|
| Nostro | "Our account with you" held by a bank in another bank, often in foreign currency |
| Vostro | "Your account with us" maintained for another bank |
| Loro | "Their account with them," referring to another bank's account held with a third bank |

The same account can be described as **Nostro** by one bank and **Vostro** by the other, depending on perspective.

---

## 21. Clearing, Netting, and Settlement

### Clearing

**Clearing** involves exchanging payment details, validating transactions, and calculating participant obligations.

### Settlement

**Settlement** is the actual discharge of financial obligations through the transfer of funds.

### Gross Settlement

Each transaction is settled separately.

### Net Settlement

Multiple transactions are offset, and only the net obligation is settled.

### Example

Bank A must pay Bank B ₹100, while Bank B must pay Bank A ₹70.

Under bilateral netting:

$$
\text{Net obligation of Bank A} = 100 - 70 = 30
$$

Bank A pays Bank B **₹30** rather than both gross amounts being transferred separately.

### Settlement Risk

**Settlement risk** is the possibility that a party fails to meet its payment obligation after other parties have acted.

Common forms include:

- Credit risk
- Liquidity risk
- Operational risk
- Legal risk
- Principal risk
- Systemic risk

---

## 22. Reconciliation

**Reconciliation** compares records from different systems to confirm that transactions were correctly processed and accounted for.

### Records Commonly Compared

- Channel or switch log
- CBS transaction record
- Payment-network record
- General-ledger entry
- Settlement report
- Merchant report

### Common Mismatches

- Debit recorded but response timed out
- Duplicate transaction
- Reversal not posted
- Merchant credited incorrectly
- Settlement amount differs
- Transaction reference missing
- Transaction successful in one system but failed in another

### Reversal

A **reversal** nullifies or compensates for a transaction that failed, timed out, or was incorrectly posted.

> **Important:** Reconciliation detects mismatches; reversal or adjustment resolves the financial effect.

---

## 23. ATM and National Financial Switch

### ATM Functions

- Cash withdrawal
- Balance enquiry
- Mini statement
- PIN-related services
- Fund transfer, where supported
- Cash or cheque deposit in supported machines

### ATM Components

- Card reader
- PIN pad
- Cash dispenser
- Receipt printer
- Display
- Network interface
- Security module
- Sensors and cameras

### ATM Transaction Flow

```text
Customer -> ATM -> ATM Switch/NFS -> Issuer Bank -> CBS
```

The **National Financial Switch (NFS)** supports interoperable ATM transaction routing among participating institutions.

### ATM Risks

- Skimming
- Card trapping
- Shoulder surfing
- Fake keypad or camera
- Malware and jackpotting
- Cash trapping
- Social engineering
- PIN compromise

---

## 24. Business Correspondent and Micro-ATM

A **Business Correspondent (BC)** provides specified banking services on behalf of a bank, especially in areas with limited branch access.

A **micro-ATM** is a portable device used by an authorized BC to perform basic interoperable transactions.

### Typical Services

- Cash withdrawal
- Cash deposit, where supported
- Balance enquiry
- Mini statement
- Account-related assisted services
- AEPS transactions
- Remittance services

### Benefits

- Financial inclusion
- Last-mile banking access
- Reduced need for full branches
- Assisted digital transactions

---

## 25. Digital Banking Security

### Security Objectives

| Objective | Meaning |
|---|---|
| Confidentiality | Prevent unauthorized disclosure |
| Integrity | Prevent unauthorized alteration |
| Availability | Keep services accessible |
| Authentication | Verify identity |
| Authorization | Permit only approved actions |
| Non-repudiation | Provide evidence against denial of an action |
| Accountability | Trace actions to responsible entities |

### Authentication Factors

| Factor | Example |
|---|---|
| Something you know | Password, PIN |
| Something you have | Phone, card, hardware token |
| Something you are | Fingerprint, iris |
| Somewhere you are | Location signal |
| Something you do | Behavioral pattern |

**Multi-factor authentication** uses factors from two or more independent categories.

### Common Controls

- Encryption in transit and at rest
- Multi-factor authentication
- HSM-backed key management
- Role-based access control
- Maker-checker authorization
- Transaction limits
- Device binding
- Fraud monitoring
- Secure coding
- Patch management
- Network segmentation
- Audit logs
- Backup and disaster recovery
- Security incident response

---

## 26. Hardware Security Module

A **Hardware Security Module (HSM)** is a tamper-resistant device used to securely generate, store, and use cryptographic keys.

### Banking Uses

- PIN processing
- Card-key management
- Digital signatures
- Payment-message authentication
- Certificate-key protection
- Encryption and decryption operations

> **Exam point:** An HSM protects cryptographic keys and performs sensitive cryptographic operations; it is not simply an ordinary database backup device.

---

## 27. Maker-Checker and Segregation of Duties

The **maker-checker principle** separates transaction initiation from authorization.

```text
Maker creates transaction
          |
Checker independently verifies
          |
Transaction is authorized or rejected
```

### Benefits

- Reduces fraud
- Prevents accidental errors
- Supports accountability
- Enforces segregation of duties
- Produces an auditable approval trail

A maker should not ordinarily approve the same sensitive transaction they created.

---

## 28. Banking Frauds and Attacks

| Threat | Description |
|---|---|
| Phishing | Fraudulent email or website used to steal information |
| Smishing | Phishing through SMS |
| Vishing | Voice-call-based fraud |
| Pharming | Redirecting users to a fraudulent site |
| Skimming | Illegally copying card magnetic-stripe data |
| SIM swap | Fraudulently obtaining control of a victim's mobile number |
| Credential stuffing | Trying reused leaked credentials |
| Account takeover | Unauthorized control of a customer's account |
| Card-not-present fraud | Misuse of card details without the physical card |
| Mule account | Account used to receive or transfer illicit money |
| Remote-access fraud | Manipulating a victim into installing screen-sharing or control software |
| QR-code fraud | Using misleading QR codes or payment requests |
| ATM jackpotting | Forcing an ATM to dispense cash through malware or physical compromise |

### Safe-Practice Facts

- Never share OTP, PIN, CVV, password, or UPI PIN.
- Verify collect requests before approval.
- Do not install remote-access software on instructions from an unknown caller.
- Use official applications and websites.
- Report suspicious transactions quickly through official channels.
- A genuine bank employee should not ask for secret authentication credentials.

---

## 29. Fraud Detection

Banks combine rules, analytics, device intelligence, and behavioral monitoring.

### Common Detection Signals

- Unusual transaction value
- New device or location
- Impossible travel
- Multiple failed authentication attempts
- Rapid transfer to new beneficiaries
- Sudden change in customer behavior
- Repeated small transactions
- Multiple accounts linked to the same suspicious device
- Unusual merchant or beneficiary pattern

### False Positives and False Negatives

| Outcome | Meaning |
|---|---|
| True positive | Fraud correctly detected |
| True negative | Legitimate transaction correctly accepted |
| False positive | Legitimate transaction incorrectly flagged |
| False negative | Fraud incorrectly accepted |

In banking, a high false-negative rate increases fraud loss, while a high false-positive rate harms customer experience and may block legitimate payments.

---

## 30. KYC, AML, and CFT

### KYC

**Know Your Customer (KYC)** refers to identifying and verifying customers and understanding the nature of their relationship with the institution.

### Customer Due Diligence

Common components include:

- Customer identification
- Identity and address verification
- Beneficial-owner identification
- Risk classification
- Purpose and intended nature of relationship
- Ongoing monitoring
- Periodic information updates

### AML

**Anti-Money Laundering (AML)** controls aim to prevent criminals from disguising illegally obtained funds as legitimate.

### CFT

**Combating the Financing of Terrorism (CFT)** focuses on detecting and preventing funds used for terrorist activities.

### Money-Laundering Stages

| Stage | Meaning |
|---|---|
| Placement | Introducing illicit money into the financial system |
| Layering | Creating complex transactions to obscure the trail |
| Integration | Reintroducing funds as apparently legitimate wealth |

### Monitoring Concepts

- Suspicious transaction monitoring
- Sanctions screening
- Customer risk rating
- Beneficial-ownership checks
- Enhanced due diligence
- Record retention
- Regulatory reporting

> **Exam trap:** KYC is not a one-time document collection exercise; it includes **ongoing due diligence and monitoring**.

---

## 31. Digital Signature and PKI in Banking

A **digital signature** supports:

- Authentication
- Integrity
- Non-repudiation

### Simplified Process

```text
Sender's message
      |
Hash function
      |
Message digest
      |
Signed using sender's private key
      |
Digital signature
```

Verification uses the sender's public key and compares the digest with a newly computed digest.

### PKI Components

- Public and private keys
- Digital certificate
- Certificate Authority
- Registration Authority
- Certificate revocation mechanism
- Certificate repository

> **Exam trap:** A digital signature primarily provides integrity, authentication, and non-repudiation. It does not automatically provide confidentiality.

---

## 32. Banking APIs and Open Banking Concepts

An **Application Programming Interface (API)** allows authorized systems to exchange data or request services in a controlled manner.

### Banking API Uses

- Balance enquiry
- Account validation
- Payment initiation
- Transaction-status enquiry
- Customer onboarding
- Reconciliation
- Merchant payment integration
- Consent-based data sharing

### API Security Controls

- TLS
- OAuth or token-based authorization
- Digital signatures
- Request timestamps and nonces
- Rate limiting
- Input validation
- API gateway
- Audit logs
- Key rotation
- Consent management

### Idempotency

An **idempotent payment request** can be retried without causing an unintended duplicate financial transaction.

Example:

```text
First request with key ABC123 -> Payment processed
Retry with key ABC123         -> Existing result returned
```

Idempotency is important when a client does not receive a response because of a network timeout.

---

## 33. Banking Middleware and Switches

### Middleware

**Middleware** connects applications and enables communication, transformation, routing, security, and transaction management.

### Payment Switch

A **payment switch** routes transaction messages between channels, banks, processors, and payment networks.

### Common Switch Functions

- Message routing
- Format conversion
- Authentication support
- Transaction validation
- Timeout handling
- Duplicate detection
- Logging
- Response-code mapping
- Reversal generation
- HSM integration

### ISO 8583

**ISO 8583** is a messaging standard commonly associated with card-originated financial transaction messages.

Key ideas include:

- Message Type Indicator
- Bitmap
- Data elements
- Processing code
- Transaction amount
- System trace audit number
- Response code

> **Exam point:** ISO 8583 defines a financial transaction **message structure**; it is not a database-management system.

---

## 34. Payment Transaction States

A digital payment can pass through states such as:

| State | Meaning |
|---|---|
| Initiated | Request created |
| Pending | Final response not yet received |
| Authorized | Issuer approved the transaction |
| Declined | Transaction rejected |
| Successful | Payment completed according to system rules |
| Failed | Payment could not be completed |
| Reversed | Debit or transaction effect rolled back |
| Refunded | Merchant or beneficiary returns funds through a separate process |
| Settled | Financial obligation discharged |

### Reversal vs Refund

| Reversal | Refund |
|---|---|
| Usually corrects a failed or incomplete transaction | Returns money after a completed payment |
| Often system-generated | Usually merchant or service initiated |
| May occur quickly after timeout or failure | May follow business approval and take longer |
| Restores the original debit effect | Creates a return transaction |

---

## 35. Banking Availability and Disaster Recovery

Digital payment services require high availability because downtime can affect customers, merchants, and other banks.

### Key Metrics

| Metric | Meaning |
|---|---|
| RTO | Maximum targeted time to restore a service |
| RPO | Maximum acceptable data-loss window |
| MTBF | Mean time between failures |
| MTTR | Mean time to repair or restore |
| Uptime | Percentage of time a service remains available |

### Banking Resilience Controls

- Redundant servers and network links
- Database replication
- Active-active or active-passive architecture
- Disaster-recovery site
- Regular backup
- Failover testing
- Capacity planning
- DDoS protection
- Business continuity plans
- Incident communication procedures

---

## 36. Financial Inclusion Technologies

Technology supports financial inclusion through:

- Basic banking accounts
- Business correspondents
- Micro-ATMs
- AEPS
- Mobile banking
- USSD-based services
- Direct Benefit Transfer
- RuPay cards
- Interoperable payment systems
- Digital KYC mechanisms permitted under applicable rules

### USSD Banking

**USSD** can deliver menu-based services over mobile networks without requiring conventional mobile data access. Service availability and supported functions depend on participating banks and telecom infrastructure.

---

## 37. Digital Currency Concepts

### Central Bank Digital Currency

A **Central Bank Digital Currency (CBDC)** is digital central-bank money.

India's CBDC is commonly referred to as the **digital rupee or e₹**.

### CBDC vs Bank Deposit vs Cryptocurrency

| Feature | CBDC | Commercial-bank deposit | Decentralized cryptocurrency |
|---|---|---|---|
| Issuer | Central bank | Commercial bank | Typically no central issuer |
| Liability of | Central bank | Commercial bank | Depends on protocol and asset |
| Legal status | Determined by sovereign framework | Deposit claim on bank | Varies by jurisdiction |
| Value stability | Denominated in sovereign currency | Denominated in sovereign currency | Often volatile |
| Control | Central-bank framework | Bank and regulatory framework | Distributed protocol |

> **Exam trap:** CBDC is not the same as UPI. UPI is a **payment interface/system**, while CBDC is a **form of digital central-bank money**.

---

## 38. High-Yield Comparisons

### NEFT vs RTGS vs IMPS vs UPI

| Feature | NEFT | RTGS | IMPS | UPI |
|---|---|---|---|---|
| Nature | Electronic fund transfer | Gross settlement system | Instant retail transfer | Instant interoperable payment interface |
| Processing | Batch-based | Individual real-time | Immediate | Immediate |
| Main operator | RBI | RBI | NPCI ecosystem | NPCI ecosystem |
| Typical use | General transfers | High-value transfers | Instant account transfer | Mobile and QR payments |
| Key identifier | Account and IFSC | Account and IFSC | Account/IFSC or supported identifier | VPA, QR, account details |
| Availability | 24x7 | 24x7 | 24x7 | 24x7 |

### Debit Card vs Credit Card

| Debit card | Credit card |
|---|---|
| Uses linked-account funds | Uses an approved credit line |
| Balance is generally debited promptly | Amount becomes part of the card bill |
| Spending depends on account balance and limits | Spending depends on available credit and limits |
| Issued against an eligible bank account | Issued after credit assessment or secured arrangement |

### Acquirer vs Issuer

| Acquirer | Issuer |
|---|---|
| Supports the merchant | Supports and issues to the cardholder |
| Receives merchant-side transaction | Approves or declines based on card account |
| Facilitates merchant settlement | Bills or debits the cardholder |

### Clearing vs Settlement

| Clearing | Settlement |
|---|---|
| Exchanges and validates payment information | Transfers funds to discharge obligations |
| Calculates participant positions | Completes financial obligation |
| Occurs before settlement | Follows clearing in many systems |

---

## 39. Direct-Fact Rapid Recall

| Question | Answer |
|---|---|
| Who operates NEFT and RTGS? | RBI |
| Who operates major Indian retail payment systems such as UPI and IMPS? | NPCI |
| Which system uses real-time gross settlement? | RTGS |
| Which system is batch-based? | NEFT |
| Which system is used for recurring bulk debit and credit? | NACH |
| Which system enables Aadhaar-authenticated assisted transactions? | AEPS |
| Which system routes Aadhaar-linked benefit payments? | APBS |
| Which system supports interoperable bill payment? | BBPS |
| Which system removes physical cheque movement? | CTS |
| What identifies an Indian bank branch electronically? | IFSC |
| What is used for standardized international financial messaging? | SWIFT |
| What protects cryptographic keys in payment systems? | HSM |
| What replaces card details with a substitute? | Tokenization |
| What routes payment messages? | Payment switch |
| What separates initiation and approval? | Maker-checker |
| What does CVV help verify? | Card credentials, especially in card-not-present use |
| What does NFC support in cards? | Contactless short-range communication |
| What does CBS centralize? | Banking applications, customer/account processing, and data access |
| What is gross settlement? | Individual settlement without netting |
| What is net settlement? | Settlement of the net obligation after offsetting transactions |

---

## 40. Common Exam Traps

1. **UPI PIN is used to authorize a debit**, not to receive a normal incoming payment.
2. **NEFT is batch-based**, although it operates continuously in frequent batches.
3. **RTGS settles transactions individually**, without netting.
4. **Authorization is not settlement**.
5. **SWIFT is primarily a messaging network**, not a customer's fund-holding account.
6. **AEPS and APBS are different**: customer transaction service vs benefit-payment routing.
7. **Tokenization is not hashing**.
8. **Digital signature does not automatically encrypt the message**.
9. **Static QR and dynamic QR differ in transaction-specific information**.
10. **A refund is not the same as a reversal**.
11. **Issuer serves the cardholder; acquirer serves the merchant**.
12. **CTS transmits cheque images instead of physically moving the cheque**.
13. **CBS enables centralized processing, but physical infrastructure may still be distributed**.
14. **KYC includes ongoing monitoring**, not just initial verification.
15. **NPCI and RBI have different roles** in the payment ecosystem.

---

## 41. Closed-Book Active Recall

Answer without looking at the notes:

1. What is CBS, and how does it enable anywhere banking?
2. Differentiate NEFT, RTGS, IMPS, and UPI.
3. Explain real-time gross settlement.
4. Differentiate clearing and settlement.
5. Differentiate an issuer and an acquirer.
6. Explain the roles of NPCI and RBI in payment systems.
7. What is the difference between AEPS and APBS?
8. What is NACH primarily used for?
9. Explain authorization, clearing, and settlement in a card transaction.
10. Differentiate static and dynamic QR codes.
11. What is tokenization?
12. Differentiate reversal and refund.
13. What is the purpose of an HSM?
14. Explain the maker-checker principle.
15. Differentiate IFSC, MICR, SWIFT, and VPA.
16. What does CTS eliminate?
17. Explain Nostro and Vostro from the perspective of two banks.
18. State the three stages of money laundering.
19. What is idempotency, and why is it important in payment APIs?
20. Differentiate CBDC and UPI.

---

## 42. Exam-Focused Practice MCQs

### Q1

Which payment system settles each transaction individually and in real time?

A. NACH  
B. NEFT  
C. RTGS  
D. CTS

**Answer:** C. RTGS

**Explanation:** RTGS performs real-time gross settlement, meaning each transaction is settled individually.

### Q2

Which institution operates UPI?

A. SEBI  
B. NPCI  
C. IRDAI  
D. NABARD

**Answer:** B. NPCI

### Q3

Which system is most closely associated with recurring loan EMI collection?

A. NACH Debit  
B. RTGS  
C. CTS  
D. APBS

**Answer:** A. NACH Debit

### Q4

In a card transaction, the bank that issues the card is called the:

A. Acquirer  
B. Issuer  
C. Merchant  
D. Aggregator

**Answer:** B. Issuer

### Q5

The bank supporting the merchant's card acceptance is called the:

A. Issuer  
B. Acquirer  
C. Beneficiary  
D. Remitter

**Answer:** B. Acquirer

### Q6

Which technology replaces an actual card number with a substitute value?

A. Hash collision  
B. Tokenization  
C. Fragmentation  
D. Multiplexing

**Answer:** B. Tokenization

### Q7

Which system eliminates the physical movement of cheques during clearing?

A. CBS  
B. CTS  
C. IMPS  
D. BBPS

**Answer:** B. CTS

### Q8

A UPI collect request must be:

A. Automatically settled  
B. Approved by the payer  
C. Approved by the merchant's acquirer only  
D. Processed through CTS

**Answer:** B. Approved by the payer

### Q9

Which one is primarily a standardized international financial-messaging system?

A. SWIFT  
B. IFSC  
C. MICR  
D. NACH

**Answer:** A. SWIFT

### Q10

What does an HSM primarily protect?

A. Printed account statements  
B. Cryptographic keys  
C. ATM cash trays  
D. Customer passbooks

**Answer:** B. Cryptographic keys

### Q11

Which system is used for Aadhaar-mapped benefit payments?

A. AEPS  
B. APBS  
C. RTGS  
D. NETC

**Answer:** B. APBS

### Q12

A legitimate transaction incorrectly blocked by a fraud-detection system is a:

A. True positive  
B. True negative  
C. False positive  
D. False negative

**Answer:** C. False positive

### Q13

The stage of money laundering involving complex transactions to obscure the trail is:

A. Placement  
B. Layering  
C. Integration  
D. Authorization

**Answer:** B. Layering

### Q14

Which control prevents the creator of a sensitive transaction from independently approving it?

A. Tokenization  
B. Maker-checker  
C. Load balancing  
D. Data compression

**Answer:** B. Maker-checker

### Q15

Which statement is correct?

A. UPI PIN is required to receive every payment.  
B. CVV and PIN are the same.  
C. Authorization and settlement are different stages.  
D. SWIFT directly maintains all customer bank balances.

**Answer:** C. Authorization and settlement are different stages.

### Q16

A transaction that timed out, debited the customer, and was later automatically undone has undergone:

A. Refund  
B. Reversal  
C. Layering  
D. Netting

**Answer:** B. Reversal

### Q17

A QR code generated separately for a specific amount and order is:

A. Static QR  
B. Dynamic QR  
C. MICR QR  
D. NACH QR

**Answer:** B. Dynamic QR

### Q18

Which identifier normally contains 11 characters and identifies an Indian bank branch?

A. IFSC  
B. VPA  
C. CVV  
D. PAN of card

**Answer:** A. IFSC

### Q19

Which statement about digital signatures is correct?

A. They guarantee service availability.  
B. They provide integrity, authentication, and non-repudiation.  
C. They always hide the content from the receiver.  
D. They replace the need for private keys.

**Answer:** B. They provide integrity, authentication, and non-repudiation.

### Q20

Which facility is primarily used for interoperable bill payment?

A. BBPS  
B. RTGS  
C. CTS  
D. APBS

**Answer:** A. BBPS

---

## 43. Error-Log Classification

Classify every wrong and guessed-correct response using one category:

| Error type | Example |
|---|---|
| Fact confusion | Confused NEFT with RTGS |
| Role confusion | Confused issuer with acquirer |
| System confusion | Confused AEPS with APBS |
| Process-order error | Mixed authorization, clearing, and settlement |
| Identifier confusion | Mixed IFSC, MICR, SWIFT, and VPA |
| Security-concept error | Confused encryption, hashing, and tokenization |
| Fraud-classification error | Confused phishing, vishing, and smishing |
| Terminology error | Confused reversal with refund |
| Question-reading error | Missed words such as *not*, *incorrect*, or *except* |
| High-confidence misconception | Selected a wrong answer with high confidence |
| Guessed-correct | Correct answer without clear conceptual knowledge |
| Time-pressure error | Knew the concept but answered incorrectly due to rushing |

### Required Error-Log Format

```markdown
| Question ID | Topic | Selected | Correct | Confidence | Error Type | Correct Rule | Retest Date |
|---|---|---|---|---|---|---|---|
| IT11_Q01 | RTGS | NEFT | RTGS | High | Fact confusion | RTGS is real-time and gross | Day 9 |
| IT11_Q08 | UPI | Automatic | Payer approval | Medium | Process error | Collect request requires payer authorization | Day 10 |
```

### Review Rules

- Review **every wrong answer**.
- Review every **guessed-correct answer**.
- Prioritize **high-confidence wrong answers**, because they indicate misconceptions.
- Write the correct rule in one concise sentence.
- Retest the same concept with a different question.
- Do not mark a concept repaired until it is answered correctly twice without guessing.

---

## 44. Timed Mastery Drill

Complete this drill after closed-book recall.

| Block | Questions | Time | Target |
|---|---:|---:|---:|
| Payment systems | 10 | 7 minutes | 90% |
| Cards and payment processing | 10 | 8 minutes | 85% |
| Banking systems and security | 10 | 8 minutes | 85% |
| Total | 30 | 23 minutes | At least 85% |

### Scoring

With 0.25 negative marking:

$$
\text{Score} = \text{Correct} - 0.25(\text{Wrong})
$$

Accuracy among attempted questions:

$$
\text{Accuracy} = \frac{\text{Correct}}{\text{Correct}+\text{Wrong}}\times 100
$$

### Decision Rule

| Accuracy | Action |
|---:|---|
| 90% or more | Topic is ready for spaced revision |
| 85%-89.99% | Pass, but revise all weak facts |
| 75%-84.99% | Repair weak sections and take a 15-question retest |
| Below 75% | Repeat active recall and take a fresh sectional |

**No blind guessing:** Leave a question unattempted when elimination is not possible.

---

## 45. Rapid-Recall Sheet

### Payment-System Operators

| System | Operator or principal institution |
|---|---|
| NEFT | RBI |
| RTGS | RBI |
| UPI | NPCI |
| IMPS | NPCI |
| NACH | NPCI |
| AEPS | NPCI |
| APBS | NPCI |
| RuPay | NPCI |
| NFS | NPCI |
| NETC | NPCI ecosystem |
| BBPS | NPCI Bharat BillPay ecosystem |

### One-Line Definitions

| Term | Rapid recall |
|---|---|
| CBS | Centralized processing of customer accounts and banking operations |
| NEFT | Batch-based electronic fund transfer |
| RTGS | Individual real-time gross settlement |
| IMPS | Instant interbank retail fund transfer |
| UPI | Instant interoperable mobile payment system |
| NACH | Bulk and recurring debit or credit system |
| AEPS | Aadhaar-authenticated assisted banking |
| APBS | Aadhaar-mapped benefit-payment routing |
| BBPS | Interoperable bill-payment ecosystem |
| CTS | Electronic cheque-image clearing |
| NFS | Interoperable ATM-switching network |
| IFSC | Indian bank-branch identifier for electronic transfers |
| SWIFT | Standardized international financial messaging network |
| Tokenization | Replacement of sensitive data with a substitute token |
| HSM | Tamper-resistant protection and use of cryptographic keys |
| Reconciliation | Comparison of records across systems |
| Reversal | Undoing the financial effect of a failed or incomplete transaction |
| Refund | Return of funds after a completed payment |
| Clearing | Validation and calculation of payment obligations |
| Settlement | Final discharge of financial obligations |

### Security Recall

```text
Phishing = Email or fake website
Smishing = SMS
Vishing = Voice call
Skimming = Card-data copying
SIM swap = Fraudulent control of mobile number
Mule account = Account used to move illicit funds
HSM = Cryptographic-key protection
MFA = Independent authentication-factor categories
Maker-checker = Initiator and authorizer separated
```

---

## 46. Frequently Confused Pairs

### NEFT and RTGS

- **NEFT:** Batch processing; no RBI-prescribed minimum.
- **RTGS:** Real-time gross settlement; generally minimum ₹2 lakh.

### UPI and IMPS

- **UPI:** Uses VPA, QR, collect requests, and app-based interoperability.
- **IMPS:** Instant account transfer infrastructure commonly using account and IFSC or supported identifiers.

### AEPS and APBS

- **AEPS:** Customer performs an Aadhaar-authenticated transaction.
- **APBS:** Benefits are routed to an Aadhaar-mapped account.

### Issuer and Acquirer

- **Issuer:** Serves the cardholder and approves or declines.
- **Acquirer:** Serves the merchant and enables acceptance.

### Authentication and Authorization

- **Authentication:** Confirms who the user is.
- **Authorization:** Determines what the authenticated user can do.

### Clearing and Settlement

- **Clearing:** Computes obligations.
- **Settlement:** Transfers funds to discharge obligations.

### Reversal and Refund

- **Reversal:** Corrects a failed, timed-out, or incomplete transaction.
- **Refund:** Returns money after a completed transaction.

### Tokenization and Encryption

- **Tokenization:** Replaces sensitive data with a mapped token.
- **Encryption:** Converts data into ciphertext using a cryptographic key.

### CVV and PIN

- **CVV:** Card verification value, especially relevant to card-not-present transactions.
- **PIN:** Secret customer credential used to authorize supported transactions.

### KYC and AML

- **KYC:** Identifies, verifies, and assesses the customer.
- **AML:** Detects and prevents laundering of illicit funds.

---

## 47. Scenario-Based Questions

### Scenario 1: UPI Timeout

A customer's account is debited, but the merchant does not receive a final success response.

**Likely issue:** The transaction may be pending because of a timeout or communication failure.

**Required process:**

1. Check transaction identifiers across the UPI application, switch, bank, and CBS.
2. Reconcile the records.
3. Determine the final transaction state.
4. Generate or process a reversal if the transaction failed.
5. Avoid creating duplicate payment instructions during uncertain status.

### Scenario 2: Duplicate API Request

A merchant retries the same request after a network timeout, causing two debits.

**Missing control:** **Idempotency** or effective duplicate detection.

A unique idempotency key should ensure that repeated submission of the same logical request does not produce another payment.

### Scenario 3: Suspicious Collect Request

A fraudster tells a customer to approve a UPI collect request to receive a refund.

**Correct interpretation:** Approving the request may debit the customer's account. A UPI PIN should not be entered merely to receive an ordinary payment.

### Scenario 4: Card Transaction Approved but Merchant Not Settled

The issuer approved the card transaction, but the merchant has not yet received funds.

**Reason:** Authorization is complete, but clearing and settlement may still be pending.

### Scenario 5: Legitimate Payment Blocked

A genuine customer payment is blocked by fraud analytics.

**Classification:** **False positive**.

### Scenario 6: Stolen Credentials Accepted

A fraudulent transaction passes undetected.

**Classification:** **False negative**.

### Scenario 7: Benefit Transfer

A government agency sends benefits using Aadhaar as the routing basis.

**Relevant system:** **APBS**, not AEPS.

### Scenario 8: Recurring EMI

A bank needs to collect monthly loan installments under customer authorization.

**Relevant mechanism:** **NACH Debit mandate** or another permitted recurring-payment mechanism.

---

## 48. Additional Practice MCQs

### Q21

Which component primarily routes transaction messages between banks and payment networks?

A. Payment switch  
B. Compiler  
C. Data warehouse  
D. Hypervisor

**Answer:** A. Payment switch

### Q22

Which ISO standard is commonly associated with card-originated financial transaction messages?

A. ISO 9001  
B. ISO 8583  
C. ISO 14001  
D. ISO 27017

**Answer:** B. ISO 8583

### Q23

Which control is most useful for preventing duplicate payments after an API timeout?

A. Compression  
B. Idempotency key  
C. Defragmentation  
D. Index normalization

**Answer:** B. Idempotency key

### Q24

Which statement about clearing is correct?

A. It is identical to customer authentication.  
B. It includes exchanging transaction details and calculating obligations.  
C. It always physically transfers cash.  
D. It happens only after final settlement.

**Answer:** B. It includes exchanging transaction details and calculating obligations.

### Q25

A bank's account maintained with another bank in a foreign country is called, from the first bank's perspective:

A. Vostro account  
B. Nostro account  
C. Demat account  
D. Escrow account

**Answer:** B. Nostro account

### Q26

What is the main purpose of reconciliation?

A. Encrypt every database field  
B. Compare records and detect transaction mismatches  
C. Generate a card PIN  
D. Replace settlement

**Answer:** B. Compare records and detect transaction mismatches

### Q27

Which payment identifier has a bank code, a reserved fifth character, and a branch code?

A. IFSC  
B. CVV  
C. VPA  
D. OTP

**Answer:** A. IFSC

### Q28

Which is an example of something a user *has*?

A. Password  
B. Fingerprint  
C. Hardware token  
D. Behavioral pattern

**Answer:** C. Hardware token

### Q29

Which money-laundering stage introduces illicit cash into the financial system?

A. Placement  
B. Layering  
C. Integration  
D. Settlement

**Answer:** A. Placement

### Q30

Which security property ensures that data has not been altered without authorization?

A. Availability  
B. Integrity  
C. Compression  
D. Scalability

**Answer:** B. Integrity

### Q31

In a maker-checker system, the checker:

A. Initiates and approves the same transaction  
B. Independently verifies or authorizes the maker's transaction  
C. Replaces the payment network  
D. Generates customer passwords

**Answer:** B. Independently verifies or authorizes the maker's transaction

### Q32

Which payment state means that participant financial obligations have been discharged?

A. Initiated  
B. Pending  
C. Settled  
D. Marked for review

**Answer:** C. Settled

### Q33

Which account is associated with moving illegal funds on behalf of criminals?

A. Salary account  
B. Mule account  
C. Nostro account  
D. Escrow account

**Answer:** B. Mule account

### Q34

Which service is most closely associated with electronic toll collection?

A. NETC  
B. CTS  
C. APBS  
D. NACH Credit

**Answer:** A. NETC

### Q35

Which statement about a dynamic QR code is correct?

A. It cannot identify a merchant.  
B. It usually includes transaction-specific information.  
C. It always requires manual amount entry.  
D. It is a magnetic-stripe technology.

**Answer:** B. It usually includes transaction-specific information.

### Q36

Which attack fraudulently transfers control of a victim's mobile number?

A. SIM swap  
B. Hash collision  
C. SQL join  
D. Tokenization

**Answer:** A. SIM swap

### Q37

Which technology is commonly used for contactless card communication?

A. NFC  
B. FTP  
C. SMTP  
D. MICR

**Answer:** A. NFC

### Q38

Which statement correctly describes SWIFT?

A. It is a standardized financial messaging network.  
B. It is an Indian branch code.  
C. It is a card-verification value.  
D. It is a cheque image.

**Answer:** A. It is a standardized financial messaging network.

### Q39

A transaction processed separately without offsetting it against other transactions uses:

A. Net settlement  
B. Gross settlement  
C. Layering  
D. Tokenization

**Answer:** B. Gross settlement

### Q40

A customer has three accounts with the same bank. The customer-level identifier is generally the:

A. CVV  
B. CIF  
C. MICR  
D. MTTR

**Answer:** B. CIF

---

## 49. Final Self-Test Checklist

Mark an item complete only when it can be explained without notes.

- [ ] I can explain CBS and its major risks.
- [ ] I can compare NEFT, RTGS, IMPS, and UPI.
- [ ] I know which systems are associated with RBI and NPCI.
- [ ] I can distinguish AEPS, APBS, NACH, BBPS, CTS, and NETC.
- [ ] I can explain issuer, acquirer, merchant, and card-network roles.
- [ ] I can trace authorization, clearing, and settlement.
- [ ] I can distinguish static and dynamic QR codes.
- [ ] I can distinguish tokenization, encryption, and hashing.
- [ ] I know the purposes of IFSC, MICR, SWIFT, VPA, and CVV.
- [ ] I can explain reconciliation, reversal, and refund.
- [ ] I can explain maker-checker and segregation of duties.
- [ ] I can identify common banking frauds.
- [ ] I know the stages of money laundering.
- [ ] I can explain KYC, AML, and ongoing monitoring.
- [ ] I can explain HSM, MFA, digital signatures, and PKI.
- [ ] I understand payment switches, ISO 8583, and idempotency.
- [ ] I can distinguish CBDC from UPI and a bank deposit.
- [ ] I have reviewed every wrong and guessed-correct response.

---

## 50. Spaced-Revision Schedule

| Revision | Timing | Activity |
|---|---|---|
| R1 | Within 24 hours | Read rapid-recall tables and answer 20 active-recall prompts |
| R2 | After 3 days | Attempt 25 mixed MCQs under a 20-minute limit |
| R3 | After 7 days | Retest all wrong and guessed-correct concepts |
| R4 | After 14 days | Attempt a fresh banking-technology sectional |
| Final revision | Before exam | Revise operators, systems, identifiers, transaction stages, and security traps |

---

## 51. Completion Gate

The `IT_11_Banking_Payment_Technology.md` first pass is complete only when:

1. **All major payment systems** have been revised at least once.
2. NEFT, RTGS, IMPS, and UPI can be compared without notes.
3. NPCI and RBI system roles can be recalled accurately.
4. Card authorization, clearing, and settlement can be traced.
5. At least **30 topic MCQs** have been attempted.
6. Direct-fact accuracy is at least **90%**.
7. Mixed-topic accuracy is at least **85%**.
8. Every wrong and guessed-correct answer is classified.
9. High-confidence wrong answers have been retested.
10. Weak concepts have been added to the Week 2 repair list.

---

## 52. Week 2 Repair-List Entry

Use this format after the timed test:

```markdown
| Priority | Subtopic | Accuracy | Avg. Time | Repeated Error | Repair Task |
|---:|---|---:|---:|---|---|
| 1 | Payment-system operators | 60% | 32 sec | RBI/NPCI confusion | Revise operator table and attempt 15 MCQs |
| 2 | Card transaction flow | 70% | 45 sec | Issuer/acquirer confusion | Draw flow twice and attempt 10 scenarios |
| 3 | Reversal vs refund | 75% | 28 sec | Terminology confusion | Revise state table and retest 5 questions |
```

### Priority Rules

- **Priority 1:** Accuracy below 70%, repeated misconception, or high-confidence wrong answer.
- **Priority 2:** Accuracy from 70% to 81.99% or slow response time.
- **Priority 3:** Accuracy from 82% to 89.99% with isolated errors.
- **Maintenance only:** Accuracy at least 90% with no guessing.

---

## 53. Final 60-Second Revision

```text
CBS       -> Centralized banking processing
NEFT      -> RBI, batch-based
RTGS      -> RBI, real-time gross, high-value
IMPS      -> NPCI, instant account transfer
UPI       -> NPCI, VPA/QR/mobile payment
NACH      -> Bulk and recurring payments
AEPS      -> Aadhaar-authenticated customer transaction
APBS      -> Aadhaar-mapped benefit transfer
BBPS      -> Interoperable bill payment
CTS       -> Electronic cheque-image clearing
NFS       -> ATM transaction switching
Issuer    -> Cardholder's bank
Acquirer  -> Merchant's bank
HSM       -> Cryptographic-key protection
Token     -> Substitute for sensitive card data
Clearing  -> Validate and calculate obligations
Settlement-> Transfer funds and discharge obligations
Reversal  -> Undo failed transaction effect
Refund    -> Return funds after completed payment
SWIFT     -> International financial messaging
IFSC      -> Indian bank-branch identification
KYC       -> Customer identification and ongoing due diligence
AML       -> Prevention and detection of money laundering
```