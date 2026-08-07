# IT_09 - Web Technologies

> **IBPS SO IT Officer - Prelims | Week 1, Day 7**  
> **Objective:** Web technologies ka concise, exam-focused first pass with direct facts, common comparisons, security basics, and active recall.

---

## 1. Web Architecture Basics

### 1.1 Client-Server Architecture

Web applications generally **client-server model** follow karti hain:

- **Client:** Browser ya mobile application jo request bhejta hai.
- **Server:** Request process karke response return karta hai.
- **Web server:** Static resources serve karta hai aur HTTP requests handle karta hai.
- **Application server:** Business logic execute karta hai.
- **Database server:** Data ko store, retrieve, aur manage karta hai.

```text
Client/Browser
      |
 HTTP Request
      v
Web/Application Server
      |
 Database Query
      v
Database Server
      |
 HTTP Response
      v
Client/Browser
```

### 1.2 Common Web Architectures

| Architecture | Description | Exam Point |
|---|---|---|
| **1-tier** | UI, logic, aur data same system par | Simple standalone application |
| **2-tier** | Client directly database server se communicate karta hai | Client-server architecture |
| **3-tier** | Presentation, application, aur data layers separate | Security aur scalability better |
| **N-tier** | Application multiple logical layers mein divided hoti hai | Enterprise applications mein common |

### 1.3 Frontend and Backend

| Frontend | Backend |
|---|---|
| User interface handle karta hai | Server-side processing handle karta hai |
| Browser par execute hota hai | Server par execute hota hai |
| HTML, CSS, JavaScript | Java, Python, PHP, Node.js, C# |
| Client-side validation | Business logic aur database operations |

> **Exam trap:** Client-side validation fast hoti hai, lekin security ke liye **server-side validation mandatory** hai.

---

## 2. Internet, Intranet and Extranet

| Term | Access | Purpose |
|---|---|---|
| **Internet** | Public | Globally connected network |
| **Intranet** | Organization ke authorized users | Internal communication aur resources |
| **Extranet** | Selected external users | Partners, vendors, aur customers ke saath controlled access |

- **Internet** public network hai.
- **Intranet** private organizational network hai.
- **Extranet** intranet ka controlled extension hai.

---

## 3. URL, URI and Domain Name

### 3.1 URI and URL

- **URI:** Kisi resource ko identify karta hai.
- **URL:** Resource ki identity ke saath uska location aur access method batata hai.
- Har URL ek URI hai, lekin har URI necessarily URL nahi hota.

### 3.2 URL Structure

```text
https://www.example.com:443/products?id=10#details
\___/   \_____________/ \_/ \_______/ \___/ \_____/
scheme        host       port   path    query fragment
```

| Component | Example | Function |
|---|---|---|
| **Scheme** | `https` | Protocol specify karta hai |
| **Host** | `www.example.com` | Server/domain identify karta hai |
| **Port** | `443` | Service endpoint |
| **Path** | `/products` | Resource path |
| **Query string** | `?id=10` | Parameters carry karti hai |
| **Fragment** | `#details` | Page ke internal section ko identify karta hai |

> **Important:** URL fragment server ko HTTP request mein send nahi hota; browser ise client-side process karta hai.

### 3.3 Domain Name System

**DNS** human-readable domain name ko IP address mein resolve karta hai.

Example:

```text
www.example.com -> 93.184.216.34
```

Common domain levels:

- **TLD:** `.com`, `.org`, `.in`
- **Second-level domain:** `example` in `example.com`
- **Subdomain:** `www` or `mail` in `www.example.com`

---

## 4. HTTP Fundamentals

### 4.1 HTTP

**HTTP - Hypertext Transfer Protocol** web par client aur server ke beech communication ke liye application-layer protocol hai.

Key properties:

- **Stateless:** Har request independently process hoti hai.
- **Request-response based:** Client request karta hai, server response deta hai.
- Commonly **TCP** ke upar operate karta hai.
- HTTP/3 transport ke liye **QUIC over UDP** use karta hai.

### 4.2 HTTP and HTTPS

| HTTP | HTTPS |
|---|---|
| Data generally plaintext mein transmit hota hai | Data TLS se encrypted hota hai |
| Default port **80** | Default port **443** |
| Authentication/integrity built in nahi | Confidentiality, integrity, authentication provide karta hai |
| Scheme `http://` | Scheme `https://` |

> **Exam trap:** HTTPS ka matlab website automatically trustworthy ya malware-free nahi hai. Yeh mainly connection ko secure karta hai.

### 4.3 HTTP Request Structure

```http
GET /account HTTP/1.1
Host: example.com
Accept: text/html
Cookie: session_id=abc123
```

An HTTP request contains:

1. **Request line**
2. **Headers**
3. Blank line
4. Optional **message body**

### 4.4 HTTP Response Structure

```http
HTTP/1.1 200 OK
Content-Type: text/html
Content-Length: 1234

<html>...</html>
```

An HTTP response contains:

1. **Status line**
2. **Headers**
3. Blank line
4. Optional **response body**

---

## 5. HTTP Methods

| Method | Primary Purpose | Idempotent | Safe |
|---|---|---:|---:|
| **GET** | Resource retrieve karna | Yes | Yes |
| **POST** | Data submit/create/process karna | No | No |
| **PUT** | Resource ko replace/create karna | Yes | No |
| **PATCH** | Resource ko partially update karna | Usually no guarantee | No |
| **DELETE** | Resource delete karna | Yes | No |
| **HEAD** | GET jaise headers retrieve karna, body ke bina | Yes | Yes |
| **OPTIONS** | Supported communication options/methods discover karna | Yes | Yes |
| **TRACE** | Diagnostic request loop-back | Yes | Yes |

### 5.1 Safe and Idempotent Methods

- **Safe method:** Intended server state ko change nahi karta.
- **Idempotent method:** Same request multiple times perform karne ka intended effect one request ke effect jaisa hota hai.

> **Exam trap:** `DELETE` idempotent hai, lekin safe nahi. `POST` generally neither safe nor idempotent hai.

### 5.2 GET vs POST

| GET | POST |
|---|---|
| Mainly data retrieve karta hai | Data submit ya process karta hai |
| Parameters commonly URL mein | Data commonly request body mein |
| Bookmark/cache kiya ja sakta hai | Normally bookmark nahi hota |
| Sensitive data ke liye unsuitable | HTTPS ke saath sensitive submission ke liye use ho sakta hai |
| URL length limitations ho sakti hain | Larger payload support karta hai |

> **Security fact:** POST by itself encryption provide nahi karta. Secure transmission ke liye **HTTPS** required hai.

---

## 6. HTTP Status Codes

### 6.1 Status-Code Classes

| Range | Category | Meaning |
|---|---|---|
| **1xx** | Informational | Request processing information |
| **2xx** | Success | Request successfully handled |
| **3xx** | Redirection | Further action or another location |
| **4xx** | Client error | Request/client-side problem |
| **5xx** | Server error | Server request fulfill nahi kar saka |

### 6.2 Important Status Codes

| Code | Name | Meaning |
|---:|---|---|
| **200** | OK | Request successful |
| **201** | Created | New resource created |
| **204** | No Content | Success, but response body nahi |
| **301** | Moved Permanently | Permanent redirection |
| **302** | Found | Temporary redirection commonly used |
| **304** | Not Modified | Cached version use ki ja sakti hai |
| **400** | Bad Request | Malformed/invalid request |
| **401** | Unauthorized | Authentication required or failed |
| **403** | Forbidden | Server understood, access denied |
| **404** | Not Found | Resource unavailable |
| **405** | Method Not Allowed | HTTP method supported nahi |
| **408** | Request Timeout | Request time limit exceed |
| **429** | Too Many Requests | Rate limit exceeded |
| **500** | Internal Server Error | Generic server error |
| **502** | Bad Gateway | Upstream server se invalid response |
| **503** | Service Unavailable | Server temporarily unavailable |
| **504** | Gateway Timeout | Upstream server response timeout |

> **High-frequency distinction:**  
> **401** = authentication issue.  
> **403** = identity known ho sakti hai, but permission denied.

---

## 7. HTTP Versions

| Version | Main Feature |
|---|---|
| **HTTP/1.0** | Generally separate connection per request |
| **HTTP/1.1** | Persistent connections, Host header, pipelining support |
| **HTTP/2** | Binary framing, multiplexing, header compression |
| **HTTP/3** | QUIC over UDP, faster connection setup, improved loss handling |

- **Multiplexing** ek connection par multiple streams allow karta hai.
- HTTP/2 generally TCP use karta hai.
- HTTP/3 **QUIC** use karta hai, jo UDP ke upar operate karta hai.

---

## 8. HTML

### 8.1 HTML Basics

**HTML - HyperText Markup Language** web page ka structure define karta hai.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Sample Page</title>
</head>
<body>
  <h1>IBPS SO IT</h1>
  <p>Web Technologies</p>
</body>
</html>
```

### 8.2 Common HTML Tags

| Tag | Purpose |
|---|---|
| `<html>` | Root element |
| `<head>` | Metadata container |
| `<title>` | Browser tab title |
| `<body>` | Visible content |
| `<h1>` to `<h6>` | Headings |
| `<p>` | Paragraph |
| `<a>` | Hyperlink |
| `<img>` | Image |
| `<ul>`, `<ol>`, `<li>` | Lists |
| `<table>` | Table |
| `<form>` | Input form |
| `<input>` | Input control |
| `<div>` | Block-level generic container |
| `<span>` | Inline generic container |

### 8.3 Semantic HTML

Semantic elements content ka meaning clearly indicate karte hain:

- `<header>`
- `<nav>`
- `<main>`
- `<section>`
- `<article>`
- `<aside>`
- `<footer>`

Benefits:

- Better accessibility
- Better search-engine understanding
- More maintainable structure

### 8.4 Block and Inline Elements

- **Block-level element:** New line se start hota hai aur generally available width occupy karta hai.
- **Inline element:** Content jitni required space leta hai aur same line mein flow karta hai.

Examples:

| Block-level | Inline |
|---|---|
| `<div>` | `<span>` |
| `<p>` | `<a>` |
| `<h1>` | `<strong>` |
| `<section>` | `<img>` |

---

## 9. HTML Forms

Forms user input collect karne ke liye use hote hain.

```html
<form action="/login" method="post">
  <label for="username">Username</label>
  <input id="username" name="username" type="text" required>

  <label for="password">Password</label>
  <input id="password" name="password" type="password" required>

  <button type="submit">Login</button>
</form>
```

Important attributes:

| Attribute | Purpose |
|---|---|
| **action** | Form data kis URL par submit hoga |
| **method** | GET ya POST |
| **name** | Submitted parameter ka name |
| **type** | Input type |
| **required** | Mandatory input |
| **placeholder** | Input hint |
| **value** | Default/current value |

### 9.1 Form Encodings

| Encoding | Use |
|---|---|
| `application/x-www-form-urlencoded` | Default ordinary form data |
| `multipart/form-data` | File upload |
| `text/plain` | Rarely used |

> **Exam fact:** File upload form ke liye `multipart/form-data` use hota hai.

---

## 10. CSS

### 10.1 CSS Basics

**CSS - Cascading Style Sheets** HTML content ki presentation aur layout control karta hai.

```css
p {
  color: navy;
  font-size: 16px;
}
```

### 10.2 Applying CSS

| Type | Location | Example |
|---|---|---|
| **Inline** | Element ke `style` attribute mein | `<p style="color:red">` |
| **Internal** | `<head>` ke `<style>` block mein | `<style>p {...}</style>` |
| **External** | Separate `.css` file | `<link rel="stylesheet" href="style.css">` |

- **External CSS** maintainability aur reuse ke liye preferred hai.
- Inline CSS highly specific hoti hai, but maintain karna difficult hota hai.

### 10.3 CSS Selectors

| Selector | Syntax | Selects |
|---|---|---|
| Element | `p` | All `<p>` elements |
| Class | `.note` | `class="note"` elements |
| ID | `#header` | `id="header"` element |
| Universal | `*` | All elements |
| Attribute | `input[type="text"]` | Matching attributes |
| Descendant | `div p` | `<div>` ke andar all `<p>` |
| Child | `div > p` | `<div>` ke direct child `<p>` |

> **Exam fact:** Class selector uses `.` and ID selector uses `#`.

### 10.4 CSS Box Model

Every element is treated as a box:

```text
Margin
  Border
    Padding
      Content
```

- **Content:** Actual text/image
- **Padding:** Content aur border ke beech space
- **Border:** Element ki boundary
- **Margin:** Element ke bahar space

### 10.5 CSS Specificity

General priority:

```text
Inline style > ID selector > Class/attribute/pseudo-class > Element selector
```

`!important` normal cascade ko override kar sakta hai, subject to cascade rules.

---

## 11. JavaScript

### 11.1 JavaScript Basics

**JavaScript** web pages mein behavior aur interactivity add karta hai.

Uses:

- Form validation
- DOM manipulation
- Event handling
- Asynchronous requests
- Dynamic content updates

```javascript
const button = document.querySelector("#submit");

button.addEventListener("click", () => {
  console.log("Button clicked");
});
```

### 11.2 `var`, `let` and `const`

| Keyword | Scope | Redeclaration | Reassignment |
|---|---|---:|---:|
| `var` | Function-scoped | Allowed | Allowed |
| `let` | Block-scoped | Same scope mein not allowed | Allowed |
| `const` | Block-scoped | Same scope mein not allowed | Not allowed |

> **Exam trap:** `const` object ki binding reassign nahi ho sakti, lekin object ke internal properties modify ho sakte hain.

### 11.3 JavaScript Data Types

Primitive types:

- String
- Number
- BigInt
- Boolean
- Undefined
- Null
- Symbol

Non-primitive:

- Object

### 11.4 Equality Operators

| Operator | Meaning |
|---|---|
| `==` | Type conversion ke baad equality |
| `===` | Value aur type dono ki strict equality |
| `!=` | Loose inequality |
| `!==` | Strict inequality |

Example:

```javascript
5 == "5";   // true
5 === "5";  // false
```

### 11.5 Events

Common browser events:

- `click`
- `submit`
- `change`
- `input`
- `keydown`
- `load`
- `mouseover`

---

## 12. DOM and BOM

### 12.1 DOM

**DOM - Document Object Model** HTML/XML document ko tree of objects ke form mein represent karta hai.

JavaScript DOM ke through:

- Elements select kar sakta hai
- Content change kar sakta hai
- Attributes modify kar sakta hai
- New elements create/delete kar sakta hai
- Events attach kar sakta hai

```javascript
const heading = document.getElementById("title");
heading.textContent = "Web Technologies";
```

### 12.2 DOM Tree

```text
Document
└── html
    ├── head
    │   └── title
    └── body
        ├── h1
        └── p
```

### 12.3 BOM

**BOM - Browser Object Model** browser window aur browser-related objects ko represent karta hai.

Common objects:

- `window`
- `navigator`
- `location`
- `history`
- `screen`

> **Difference:** DOM document content handle karta hai; BOM browser environment handle karta hai.

---

## 13. AJAX, Fetch and Asynchronous Communication

### 13.1 AJAX

**AJAX - Asynchronous JavaScript and XML** browser ko full page reload ke bina server se data exchange karne deta hai.

Despite its name:

- XML mandatory nahi hai.
- Modern applications commonly **JSON** use karti hain.

Traditional object:

```javascript
const xhr = new XMLHttpRequest();
```

Modern approach:

```javascript
fetch("/api/users")
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((error) => console.error(error));
```

### 13.2 Synchronous vs Asynchronous

| Synchronous | Asynchronous |
|---|---|
| Operation complete hone tak execution wait/block kar sakta hai | Other work continue kar sakta hai |
| Simple flow | Better responsiveness |
| Long operation UI freeze kar sakti hai | Web applications ke liye suitable |

---

## 14. XML and JSON

### 14.1 XML

**XML - Extensible Markup Language** structured data represent aur transport karta hai.

```xml
<user>
  <id>101</id>
  <name>Aman</name>
</user>
```

Features:

- Custom tags
- Hierarchical structure
- Self-descriptive
- Case-sensitive
- Closing tags required
- Schema/DTD validation possible

### 14.2 JSON

**JSON - JavaScript Object Notation** lightweight data-interchange format hai.

```json
{
  "id": 101,
  "name": "Aman",
  "active": true
}
```

### 14.3 XML vs JSON

| XML | JSON |
|---|---|
| Tag-based | Key-value based |
| More verbose | More compact |
| Attributes and namespaces support | Simpler object/array structure |
| DTD/XSD validation possible | JSON Schema se validation possible |
| Document-centric use cases mein useful | Web APIs mein very common |

> **Exam fact:** JSON language-independent data format hai, despite its JavaScript-origin name.

---

## 15. Cookies, Sessions and Web Storage

HTTP stateless hai, isliye state maintain karne ke liye additional mechanisms use hote hain.

### 15.1 Cookies

Cookie small data hai jo browser store karta hai aur matching requests ke saath server ko send kar sakta hai.

Uses:

- Session identifier
- Preferences
- Tracking
- Personalization

Important cookie attributes:

| Attribute | Function |
|---|---|
| **Expires/Max-Age** | Cookie lifetime |
| **Secure** | Cookie only secure connections par send hoti hai |
| **HttpOnly** | JavaScript access restrict karta hai |
| **SameSite** | Cross-site request behavior control karta hai |
| **Domain** | Valid host/domain scope |
| **Path** | Valid URL path scope |

> **Security fact:** `HttpOnly` cookie theft via many XSS scenarios ko reduce karta hai, while `Secure` transmission ko HTTPS tak limit karta hai.

### 15.2 Sessions

- Session data generally **server-side** maintain hota hai.
- Client often only a **session ID** cookie store karta hai.
- Sessions login state aur user-specific data maintain kar sakti hain.

### 15.3 Local Storage and Session Storage

| Feature | Cookie | `localStorage` | `sessionStorage` |
|---|---|---|---|
| Sent automatically with HTTP requests | Yes | No | No |
| Typical capacity | Small | Larger | Larger |
| Lifetime | Configurable | Explicitly clear hone tak | Tab/session close hone tak |
| JavaScript access | Unless HttpOnly | Yes | Yes |
| Main use | Session/tracking | Persistent client data | Per-tab temporary data |

> **Exam trap:** Sensitive tokens ko insecure browser storage mein rakhna risky ho sakta hai because XSS JavaScript-readable storage access kar sakta hai.

---

## 16. Stateless and Stateful Applications

### Stateless

- Server har request ko independent treat karta hai.
- Request mein processing ke liye required context hona chahiye.
- Horizontal scaling comparatively easier hoti hai.

### Stateful

- Server client/session state maintain karta hai.
- Previous interactions next request ko affect karte hain.
- Session synchronization/scaling complexity badh sakti hai.

> HTTP protocol stateless hai, but web applications sessions ke through stateful behavior implement kar sakti hain.

---

## 17. Web Services

A **web service** network ke through machine-to-machine communication enable karta hai.

### 17.1 SOAP

**SOAP - Simple Object Access Protocol**

- Protocol hai.
- XML-based messaging use karta hai.
- WSDL ke saath service contract define ho sakta hai.
- WS-Security jaise standards support karta hai.
- More structured but generally verbose.

### 17.2 REST

**REST - Representational State Transfer**

- Architectural style hai, protocol nahi.
- Resources ko URIs se identify karta hai.
- HTTP methods use karta hai.
- Stateless interaction prefer karta hai.
- JSON commonly used, but mandatory nahi.

### 17.3 SOAP vs REST

| SOAP | REST |
|---|---|
| Protocol | Architectural style |
| XML required | JSON, XML, text, etc. possible |
| More verbose | Usually lightweight |
| WSDL commonly used | OpenAPI commonly used, but required nahi |
| Formal enterprise standards | Web/mobile APIs mein common |
| Built-in protocol conventions strict | Flexible design constraints |

> **Exam trap:** REST only JSON tak limited nahi hai, aur SOAP ka full form "Simple Object Access Protocol" hai.

---

## 18. RESTful API Concepts

A well-designed REST API resources par operate karti hai.

```text
GET    /users       -> users retrieve
GET    /users/10    -> user 10 retrieve
POST   /users       -> new user create
PUT    /users/10    -> user 10 replace
PATCH  /users/10    -> user 10 partially update
DELETE /users/10    -> user 10 delete
```

REST constraints include:

- Client-server
- Statelessness
- Cacheability
- Uniform interface
- Layered system
- Optional code-on-demand

### 18.1 API

**API - Application Programming Interface** software components ke beech defined communication interface hai.

Every web service is an API, but every API necessarily web-based nahi hoti.

---

## 19. Authentication and Authorization

| Authentication | Authorization |
|---|---|
| User kaun hai? | User kya access kar sakta hai? |
| Identity verification | Permission verification |
| Password, OTP, biometrics | Roles, privileges, access policies |
| Authorization se pehle generally hoti hai | Authentication ke baad generally hoti hai |

### 19.1 Common Authentication Methods

- Username and password
- OTP
- Multi-factor authentication
- Session-based authentication
- Token-based authentication
- Digital certificates
- Biometrics

### 19.2 Tokens and JWT

**JWT - JSON Web Token** compact token format hai.

A JWT generally contains:

```text
Header.Payload.Signature
```

- **Header:** Algorithm and token type
- **Payload:** Claims
- **Signature:** Integrity/authenticity verification

> **Critical trap:** Standard signed JWT payload **encrypted nahi hota**. Base64URL-encoded payload readable ho sakta hai. Signature tampering detect karti hai.

### 19.3 OAuth 2.0

**OAuth 2.0** delegated authorization framework hai.

Example: User kisi application ko password share kiye bina limited account access grant karta hai.

> OAuth primarily **authorization** ke liye hai. Authentication layer commonly **OpenID Connect** add karta hai.

---

## 20. Same-Origin Policy and CORS

### 20.1 Origin

Origin is combination of:

```text
scheme + host + port
```

Examples:

```text
https://example.com:443
http://example.com:80
```

Different scheme, host, ya port means different origin.

### 20.2 Same-Origin Policy

Browser security mechanism jo one origin ke scripts ko another origin ke resources access karne se restrict karta hai.

### 20.3 CORS

**CORS - Cross-Origin Resource Sharing** HTTP headers ke through controlled cross-origin access allow karta hai.

Important header:

```http
Access-Control-Allow-Origin: https://trusted.example
```

- CORS browser-enforced mechanism hai.
- Server allowed origins/methods/headers declare karta hai.
- Non-simple cross-origin requests ke liye browser **preflight OPTIONS request** send kar sakta hai.

> **Exam trap:** CORS authentication mechanism ya firewall nahi hai.

---

## 21. Web Servers, Proxy and CDN

### 21.1 Web Server

Web server HTTP requests receive karke content deliver karta hai.

Examples:

- Apache HTTP Server
- Nginx
- Microsoft IIS

### 21.2 Forward Proxy and Reverse Proxy

| Forward Proxy | Reverse Proxy |
|---|---|
| Client ki taraf se act karta hai | Server ki taraf se act karta hai |
| Client identity hide/control kar sakta hai | Backend servers hide/protect karta hai |
| Filtering aur access control | Load balancing, caching, TLS termination |
| Client generally proxy aware hota hai | Client backend architecture se unaware ho sakta hai |

### 21.3 CDN

**CDN - Content Delivery Network** geographically distributed servers ka network hai.

Benefits:

- Lower latency
- Faster static-content delivery
- Reduced origin-server load
- Better availability
- DDoS absorption mein help

---

## 22. Caching

Caching frequently used resources ki copies store karta hai.

Cache locations:

- Browser cache
- Proxy cache
- CDN cache
- Server/application cache

Benefits:

- Faster response
- Lower bandwidth consumption
- Reduced server load

Common headers:

```http
Cache-Control: max-age=3600
ETag: "abc123"
Last-Modified: Wed, 12 Aug 2026 08:00:00 GMT
```

- **Cache-Control:** Caching rules define karta hai.
- **ETag:** Resource version identifier.
- **304 Not Modified:** Client cached resource reuse kar sakta hai.

---

## 23. Web Security Threats

### 23.1 SQL Injection

Attacker unsafe input ke through SQL query ka meaning modify karta hai.

Vulnerable idea:

```text
SELECT * FROM users
WHERE username = 'input'
AND password = 'input';
```

Prevention:

- Parameterized queries/prepared statements
- Input validation
- Least-privilege database account
- Safe ORM usage
- Detailed database errors users ko expose na karna

> **Primary defense:** Parameterized queries.

### 23.2 Cross-Site Scripting

**XSS** attacker-controlled script ko trusted web page context mein execute karata hai.

Types:

| Type | Description |
|---|---|
| **Stored XSS** | Malicious content server/database mein persist hota hai |
| **Reflected XSS** | Payload request se immediate response mein reflect hota hai |
| **DOM-based XSS** | Client-side DOM manipulation vulnerability |

Prevention:

- Context-aware output encoding
- Input sanitization where appropriate
- Content Security Policy
- Avoid unsafe DOM APIs
- HttpOnly session cookies

### 23.3 Cross-Site Request Forgery

**CSRF** authenticated user's browser ko unwanted request send karne ke liye trick karta hai.

Prevention:

- Anti-CSRF tokens
- `SameSite` cookies
- Origin/Referer validation
- Sensitive actions ke liye re-authentication
- State-changing actions ke liye GET avoid karna

### 23.4 Clickjacking

Attacker victim ko disguised/embedded interface par unintended click karata hai.

Prevention:

- `X-Frame-Options`
- CSP `frame-ancestors`

### 23.5 Session Hijacking and Fixation

- **Session hijacking:** Attacker valid session ID steal/use karta hai.
- **Session fixation:** Attacker victim ko attacker-known session ID use karwata hai.

Prevention:

- HTTPS
- Secure and HttpOnly cookies
- Login ke baad session ID regenerate karna
- Session expiration
- Logout par server-side invalidation

### 23.6 Directory Traversal

Attacker file paths manipulate karke unauthorized files access karta hai.

Example pattern:

```text
../../etc/passwd
```

Prevention:

- User input ko direct file path na banana
- Allowlisted filenames/paths
- Canonical path validation
- Least privilege

### 23.7 Command Injection

Unsafe input operating-system command mein include hone se arbitrary command execution ho sakta hai.

Prevention:

- Shell commands avoid karna
- Safe APIs use karna
- Strict allowlist validation
- Least privilege

---

## 24. TLS and Certificates

**TLS - Transport Layer Security** secure network communication provide karta hai.

Main security goals:

- **Confidentiality:** Data encrypted hota hai.
- **Integrity:** Unauthorized modification detect hota hai.
- **Authentication:** Certificate server identity verify karne mein help karta hai.

### 24.1 Digital Certificate

Certificate generally contains:

- Subject/domain identity
- Public key
- Issuer/Certificate Authority
- Validity period
- Serial number
- CA digital signature

### 24.2 Certificate Authority

**CA** digital certificates issue aur sign karti hai.

Browser checks:

- Trusted issuer
- Valid date range
- Matching hostname
- Valid signature
- Revocation-related information where applicable

> **Exam trap:** Digital certificate private key contain nahi karta; it contains the subject's **public key**.

---

## 25. MIME Types

**MIME - Multipurpose Internet Mail Extensions** content type identify karta hai.

Common MIME types:

| Content | MIME Type |
|---|---|
| HTML | `text/html` |
| CSS | `text/css` |
| JavaScript | `text/javascript` |
| JSON | `application/json` |
| XML | `application/xml` |
| PDF | `application/pdf` |
| JPEG | `image/jpeg` |
| PNG | `image/png` |
| Form data | `application/x-www-form-urlencoded` |

HTTP header example:

```http
Content-Type: application/json
```

---

## 26. WebSocket

**WebSocket** client aur server ke beech persistent, full-duplex communication provide karta hai.

Use cases:

- Chat applications
- Live notifications
- Online gaming
- Real-time dashboards

| HTTP | WebSocket |
|---|---|
| Request-response model | Full-duplex communication |
| Each interaction request driven | Either side data send kar sakta hai |
| General web-resource transfer | Real-time communication |

- WebSocket handshake initially HTTP se start ho sakta hai.
- Schemes: `ws://` and secure `wss://`.

---

## 27. Responsive Web Design

Responsive design web page ko different screen sizes ke according adapt karta hai.

Main techniques:

- Flexible layouts
- Relative units
- Flexible images
- CSS media queries
- Mobile-first design

```css
@media (max-width: 768px) {
  .container {
    width: 100%;
  }
}
```

---

## 28. Search Engine and Browser Concepts

### 28.1 Browser

Browser web resources request, interpret, aur display karta hai.

Core functions:

- HTML parsing
- CSS styling
- JavaScript execution
- DOM construction
- Network requests
- Local storage and cookie management

### 28.2 Search Engine

Search engine web content ko crawl, index, aur rank karta hai.

Basic process:

```text
Crawling -> Indexing -> Ranking -> Search Results
```

> Browser and search engine same nahi hain. Chrome ek browser hai; Google Search ek search engine hai.

---

## 29. High-Yield Comparisons

### 29.1 HTML, CSS and JavaScript

| Technology | Primary Role |
|---|---|
| **HTML** | Structure |
| **CSS** | Presentation |
| **JavaScript** | Behavior |

### 29.2 Cookie, Cache and Session

| Term | Main Role |
|---|---|
| **Cookie** | Client-side small state/identifier |
| **Session** | Server-side user state |
| **Cache** | Performance ke liye resource copy |

### 29.3 XSS, CSRF and SQL Injection

| Attack | Primary Target | Core Defense |
|---|---|---|
| **XSS** | Browser mein script execution | Context-aware output encoding |
| **CSRF** | Authenticated user's unwanted action | CSRF token and SameSite |
| **SQL Injection** | Database query manipulation | Parameterized queries |

### 29.4 Authentication, Authorization and Encryption

| Concept | Question Answered |
|---|---|
| **Authentication** | Who are you? |
| **Authorization** | What can you access? |
| **Encryption** | How is data kept confidential? |

---

## 30. Common IBPS Exam Traps

1. **HTTP is stateless**, but applications sessions se state maintain kar sakti hain.
2. **HTTPS uses TLS** and normally port **443**.
3. **401** authentication issue hai; **403** permission denial hai.
4. **GET** safe and idempotent hai; **POST** generally neither.
5. **DELETE** idempotent hai but safe nahi.
6. **HTML** programming language nahi, markup language hai.
7. **CSS** presentation control karta hai.
8. **JavaScript** Java ke same nahi hai.
9. **XML** aur HTML dono markup languages hain, but XML data representation par focused hai.
10. **JSON** JavaScript tak limited nahi hai.
11. **SOAP** protocol hai; **REST** architectural style hai.
12. **REST** mein JSON mandatory nahi hai.
13. **JWT signature encryption nahi hoti**.
14. **OAuth** primarily authorization hai.
15. **CORS** browser-controlled cross-origin mechanism hai.
16. **Cookies** requests ke saath automatically send ho sakti hain; web storage nahi.
17. **DOM** document represent karta hai; **BOM** browser environment.
18. **AJAX** ke liye XML mandatory nahi.
19. **CDN** latency aur origin load reduce karta hai.
20. **Digital certificate public key contain karta hai**, private key nahi.

---

## 31. Rapid-Recall Sheet

| Prompt | Answer |
|---|---|
| HTTP full form | Hypertext Transfer Protocol |
| HTTPS default port | 443 |
| HTTP default port | 80 |
| Structure language | HTML |
| Presentation language | CSS |
| Client-side behavior | JavaScript |
| Document tree representation | DOM |
| Browser environment model | BOM |
| Data-interchange formats | JSON and XML |
| File-upload encoding | `multipart/form-data` |
| Permanent redirect | 301 |
| Not found | 404 |
| Authentication required | 401 |
| Access forbidden | 403 |
| Generic server error | 500 |
| Server temporarily unavailable | 503 |
| REST nature | Architectural style |
| SOAP nature | Protocol |
| Web API data format commonly used | JSON |
| Cross-origin control | CORS |
| Persistent client storage | `localStorage` |
| Per-tab storage | `sessionStorage` |
| Real-time full-duplex protocol | WebSocket |
| Distributed content delivery | CDN |
| SQL injection primary defense | Parameterized queries |
| XSS primary defense | Output encoding |
| CSRF primary defense | Anti-CSRF token |
| Secure cookie transport flag | Secure |
| Cookie JavaScript restriction | HttpOnly |
| HTTP/3 transport | QUIC over UDP |

---

## 32. Closed-Book Active Recall

Notes close karke in questions ka answer bolo ya likho:

1. HTTP stateless hone ka kya meaning hai?
2. URL ke six main components identify karo.
3. GET, POST, PUT, PATCH aur DELETE mein difference batao.
4. Safe aur idempotent method mein difference kya hai?
5. HTTP status-code classes 1xx se 5xx tak explain karo.
6. 401 aur 403 mein exact difference kya hai?
7. HTML, CSS aur JavaScript ke roles kya hain?
8. DOM aur BOM mein difference kya hai?
9. Cookies, sessions, local storage aur session storage compare karo.
10. SOAP aur REST ke at least four differences batao.
11. REST ke main constraints kaun se hain?
12. Authentication aur authorization mein difference kya hai?
13. JWT ke three components kaun se hain?
14. OAuth 2.0 ka primary purpose kya hai?
15. Same-origin policy aur CORS ka relation kya hai?
16. Forward proxy aur reverse proxy mein difference kya hai?
17. CDN ke four benefits batao.
18. XSS, CSRF aur SQL injection ko classify karo.
19. TLS ke three security goals kya hain?
20. Digital certificate ke main contents kya hain?
21. AJAX mein XML mandatory kyun nahi hai?
22. HTTP/2 aur HTTP/3 ka primary difference kya hai?
23. WebSocket HTTP request-response se kaise different hai?
24. `Secure`, `HttpOnly`, aur `SameSite` cookie flags explain karo.
25. CSS box model ke four components recall karo.

---

## 33. Self-Test MCQs

### Q1

HTTP ka default behavior kya hai?

A. Stateful  
B. Stateless  
C. Connectionless at application logic only  
D. Peer-to-peer  

### Q2

Client authenticated nahi hai. Most appropriate status code kya hai?

A. 400  
B. 401  
C. 403  
D. 404  

### Q3

Kaunsa HTTP method safe aur idempotent dono hai?

A. POST  
B. PATCH  
C. GET  
D. CONNECT  

### Q4

File upload form mein commonly kaunsa encoding use hota hai?

A. `text/plain`  
B. `application/json`  
C. `multipart/form-data`  
D. `text/html`  

### Q5

Which is correct?

A. SOAP architectural style hai  
B. REST protocol hai  
C. SOAP XML-based protocol hai  
D. REST only XML support karta hai  

### Q6

JavaScript access ko restrict karne wala cookie attribute kaunsa hai?

A. Secure  
B. HttpOnly  
C. Domain  
D. Max-Age  

### Q7

SQL injection ka strongest primary defense kya hai?

A. CSS validation  
B. Prepared statements  
C. URL shortening  
D. Client-side alerts  

### Q8

DOM kya represent karta hai?

A. Database transaction  
B. Browser history only  
C. Document as an object tree  
D. Domain name records  

### Q9

HTTP/3 primarily kis transport technology ko use karta hai?

A. SMTP  
B. QUIC over UDP  
C. FTP over TCP  
D. ICMP  

### Q10

CORS kis purpose ke liye use hota hai?

A. Database encryption  
B. Controlled cross-origin browser access  
C. Password hashing  
D. DNS resolution  

### Q11

JWT ka kaunsa statement correct hai?

A. Payload always encrypted hota hai  
B. JWT mein signature nahi hoti  
C. Signed JWT integrity verify kar sakta hai  
D. JWT only server-side session storage hai  

### Q12

Full-duplex persistent web communication ke liye suitable technology kaunsi hai?

A. WebSocket  
B. CSS  
C. DNS  
D. XML Schema  

### Q13

Status code 304 ka meaning kya hai?

A. Created  
B. Not Modified  
C. Forbidden  
D. Bad Gateway  

### Q14

CSRF ke against direct defense kaunsa hai?

A. Anti-CSRF token  
B. SQL index  
C. XML parser  
D. DNS caching  

### Q15

Digital certificate commonly kya contain karta hai?

A. Subject ka private key  
B. Subject ka public key  
C. User ka plaintext password  
D. Database session ID  

---

## 34. Answer Key

| Question | Answer | Core Reason |
|---:|---:|---|
| 1 | **B** | HTTP is stateless |
| 2 | **B** | 401 indicates authentication required/failed |
| 3 | **C** | GET is safe and idempotent |
| 4 | **C** | File uploads use multipart encoding |
| 5 | **C** | SOAP is an XML-based protocol |
| 6 | **B** | HttpOnly blocks normal JavaScript cookie access |
| 7 | **B** | Prepared statements separate code and data |
| 8 | **C** | DOM represents a document as an object tree |
| 9 | **B** | HTTP/3 uses QUIC over UDP |
| 10 | **B** | CORS permits controlled cross-origin access |
| 11 | **C** | Signature provides integrity verification |
| 12 | **A** | WebSocket supports full-duplex communication |
| 13 | **B** | 304 means cached content remains valid |
| 14 | **A** | Anti-CSRF token validates intended requests |
| 15 | **B** | Certificate binds identity to a public key |

---

## 35. Error-Log Classification

Wrong aur guessed-correct answers ko in categories mein record karo:

| Error Type | Example |
|---|---|
| **Fact recall** | HTTP port ya status code bhoolna |
| **Concept confusion** | Authentication vs authorization |
| **Comparison error** | SOAP vs REST mix karna |
| **Security confusion** | XSS aur CSRF ko interchange karna |
| **Method confusion** | PUT vs PATCH |
| **Terminology error** | URL vs URI |
| **Overgeneralization** | Assume karna ki REST always JSON use karta hai |
| **Question-reading error** | "Not correct" ignore karna |
| **High-confidence wrong** | Wrong answer with high confidence |
| **Guessed-correct** | Correct answer without concept certainty |

Recommended entry:

```markdown
| Question ID | Topic | Selected | Correct | Confidence | Error Type | Correct Rule | Retest Date |
|---|---|---|---|---|---|---|---|
| IT09-Q01 | HTTP Status | 403 | 401 | High | Concept confusion | 401 = unauthenticated; 403 = forbidden | D+1 |
```

---

## 36. Completion Gate

`IT_09_Web_Technologies.md` tab complete mana jayega jab:

- [ ] Web architecture, Internet, intranet aur extranet ka first pass complete ho.
- [ ] URL, URI, DNS, HTTP aur HTTPS ke direct facts recall ho.
- [ ] HTTP methods, safe/idempotent behavior aur major status codes differentiate kar sako.
- [ ] HTML, CSS, JavaScript, DOM aur BOM ke roles explain kar sako.
- [ ] XML, JSON, AJAX, cookies, sessions aur web storage compare kar sako.
- [ ] SOAP, REST, API, JWT, OAuth, CORS aur WebSocket ke core concepts recall ho.
- [ ] SQL injection, XSS aur CSRF ko classify karke unki primary defenses bata sako.
- [ ] Closed-book active-recall questions attempt ho.
- [ ] Self-test ke wrong aur guessed-correct answers error log mein record ho.
- [ ] Direct-fact accuracy **at least 90%** ho.
- [ ] Topic accuracy **at least 85%** ho.
