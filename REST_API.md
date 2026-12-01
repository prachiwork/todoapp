REST API DESIGN – COMPLETE BEGINNER TO PRACTICAL GUIDE
Node.js + Express.js | Hinglish Notes

Level: Absolute Beginner to Intermediate
Language: Hinglish (Hindi + English)
Reference: Stack Overflow – Best practices for REST API design
Reference Article: https://stackoverflow.blog/2020/03/02/best-practices-for-rest-api-design/

TABLE OF CONTENTS
What is an API?
What is REST API?
How REST API Works
Understanding HTTP Methods
Understanding HTTP Status Codes
JSON – Request and Response
Use Nouns Instead of Verbs
Use Plural Nouns
Resource Nesting
Error Handling
Filtering, Sorting and Pagination
Security Best Practices
API Caching
API Versioning
Complete CRUD API Project
Understanding req.params, req.query and req.body
API Testing with Postman
Common REST API Mistakes
Real-World API Design Examples
Interview Questions
Practice Tasks
Final Checklist
1. WHAT IS AN API?

API stands for Application Programming Interface.

Simple language mein:

API ek medium hai jiske through do different applications ek dusre ke saath communicate kar sakti hain.

Real-Life Example

Suppose tum Zomato application use kar rahe ho.

Tum application open karte ho aur restaurants ki list dekhte ho.

Ab socho:

Restaurant ka data kahan se aa raha hai?
Restaurant ki images kahan se aa rahi hain?
Food ka price kaise display ho raha hai?
Order place karne par restaurant ko information kaise milti hai?

Iske liye frontend aur backend communicate karte hain.

Frontend API ko request bhejta hai aur backend response return karta hai.

Simple Diagram
```text
User
 |
 v
Frontend (React / Mobile App)
 |
 v
API Request
 |
 v
Backend (Node.js + Express)
 |
 v
Database (MongoDB / MySQL)
 |
 v
Backend Response
 |
 v
Frontend Displays Data
```

Example

Frontend request:

```http
GET /api/products
```


Backend response:

```json
[
  {
    "id": 1,
    "name": "Laptop",
    "price": 50000
  },
  {
    "id": 2,
    "name": "Mobile",
    "price": 20000
  }
]
```


Frontend is response ko receive karke products screen par show kar sakta hai.

Remember: API frontend aur backend ke beech communication ka medium hai.

2. WHAT IS REST API?

REST stands for Representational State Transfer.

REST ek architectural style hai jo define karta hai ki client aur server ke beech communication kaise organize honi chahiye.

REST API generally HTTP methods ka use karti hai.

Examples:

GET
POST
PUT
PATCH
DELETE

REST API mein hum resources ke through data represent karte hain.

Resource ka matlab kisi application ki entity ya object.

Examples:

Users
Products
Orders
Employees
Students
Categories
Example

Agar hamari application mein students hain, toh student ek resource hai.

```http
/api/students
```


Agar humein ek particular student chahiye:

```http
/api/students/101
```


Yahan:

students = Resource
101 = Resource ID
REST API ki Important Characteristics

1. Client-Server Architecture

Frontend aur backend separately work karte hain.

2. Stateless

Server har request ko independently process karta hai.

Server automatically previous request ka context yaad nahi rakhta.

Example:

```http
GET /api/users
Authorization: Bearer TOKEN
```


Agar next request mein authentication required hai, toh client ko valid authentication information phir se send karni hogi.

3. Cacheable

Kuch responses ko temporarily store kiya ja sakta hai taaki repeated requests par performance improve ho.

4. Uniform Interface

API endpoints consistent aur predictable hone chahiye.

5. Layered System

Client ko ye jaanne ki zaroorat nahi hoti ki request directly server tak ja rahi hai ya beech mein proxy, gateway ya load balancer hai.

3. HOW REST API WORKS

Chalo ek simple example se samajhte hain.

Suppose hum ek Student Management System bana rahe hain.

Frontend ko students ki list chahiye.

Step 1: Frontend Request
```http
GET http://localhost:3000/api/students
```

Step 2: Express Route Request Receive Karega
```javascript
app.get('/api/students', (req, res) => {
    res.json([
        {
            id: 1,
            name: "Rahul"
        },
        {
            id: 2,
            name: "Amit"
        }
    ]);
});
```

Step 3: Backend Response Send Karega
```json
[
    {
        "id": 1,
        "name": "Rahul"
    },
    {
        "id": 2,
        "name": "Amit"
    }
]
```

Step 4: Frontend Data Display Karega

Frontend response ko use karke students ki list display karega.

Is complete process ko API communication kehte hain.

4. UNDERSTANDING HTTP METHODS

REST API mein HTTP methods bahut important hain.

Ye decide karte hain ki resource ke saath kya operation perform karna hai.

CRUD ka concept yahin use hota hai.

CRUD stands for:

Create
Read
Update
Delete
HTTP Methods and CRUD
HTTP Method	CRUD Operation	Meaning
GET	Read	Data fetch karna
POST	Create	New data create karna
PUT	Update	Resource ko replace/update karna
PATCH	Update	Resource ka partial update
DELETE	Delete	Resource delete karna
4.1 GET

GET ka use data retrieve karne ke liye hota hai.

Example:

```http
GET /api/users
```


Meaning: Saare users fetch karo.

Particular user:

```http
GET /api/users/10
```


Meaning: ID 10 wala user fetch karo.

4.2 POST

POST ka use new resource create karne ke liye hota hai.

Example:

```http
POST /api/users
```


Request Body:

```json
{
    "name": "Rahul",
    "email": "rahul@gmail.com"
}
```


Backend new user create karega.

4.3 PUT

PUT ka use resource ko completely replace karne ke liye hota hai.

Example:

```http
PUT /api/users/10
```


Request Body:

```json
{
    "name": "Amit",
    "email": "amit@gmail.com",
    "age": 25
}
```


PUT generally complete representation update karne ke liye use hota hai.

4.4 PATCH

PATCH ka use resource ka kuch part update karne ke liye hota hai.

Example:

```http
PATCH /api/users/10
```


Request Body:

```json
{
    "name": "Rahul Sharma"
}
```


Sirf name update hoga. Baaki fields same rahengi.

4.5 DELETE

DELETE ka use resource delete karne ke liye hota hai.

```http
DELETE /api/users/10
```


Meaning: ID 10 wala user delete karo.

Complete CRUD Example
Operation	Method	Endpoint
Get all users	GET	/api/users
Get one user	GET	/api/users/10
Create user	POST	/api/users
Update complete user	PUT	/api/users/10
Update partial user	PATCH	/api/users/10
Delete user	DELETE	/api/users/10
5. UNDERSTANDING HTTP STATUS CODES

Jab bhi API response return karti hai, uske saath ek HTTP status code bhi hota hai.

Status code batata hai ki request successfully complete hui ya koi problem aayi.

Important Status Codes
Status Code	Meaning	When to Use
200	OK	Request successful
201	Created	New resource created
202	Accepted	Request accepted for processing
204	No Content	Successful request, no response body
400	Bad Request	Invalid input
401	Unauthorized	Authentication missing or invalid
403	Forbidden	Permission nahi hai
404	Not Found	Resource nahi mila
405	Method Not Allowed	HTTP method allowed nahi
409	Conflict	Duplicate data or conflict
422	Unprocessable Content	Validation failed
429	Too Many Requests	Rate limit exceeded
500	Internal Server Error	Server-side error
502	Bad Gateway	Upstream server issue
503	Service Unavailable	Server temporarily unavailable
Example: Successful Response
```javascript
res.status(200).json({
    success: true,
    message: "Users fetched successfully"
});
```

Example: Resource Created
```javascript
res.status(201).json({
    success: true,
    message: "User created successfully"
});
```

Example: Not Found
```javascript
res.status(404).json({
    success: false,
    message: "User not found"
});
```

Example: Server Error
```javascript
res.status(500).json({
    success: false,
    message: "Internal server error"
});
```


Important Difference:

401 = User authenticated nahi hai ya valid authentication nahi di.

403 = User authenticated hai, lekin uske paas required permission nahi hai.

Example:

Ek normal user admin dashboard access karne ki koshish karta hai.

Uski identity valid hai, lekin permission nahi hai.

Response: 403 Forbidden.

6. ACCEPT AND RESPOND WITH JSON

Stack Overflow article ka first important recommendation hai:

REST API mein JSON format accept aur return karna chahiye.

JSON stands for JavaScript Object Notation.

JSON ek lightweight data format hai jo client aur server ke beech data transfer karne ke liye use hota hai.

Example JSON
```json
{
    "name": "Rahul",
    "age": 22,
    "email": "rahul@gmail.com"
}
```

Express mein JSON Receive Karna

Modern Express mein built-in middleware available hai:

```javascript
app.use(express.json());
```


Ye middleware incoming JSON request body ko parse karta hai.

Complete Example
```javascript
const express = require('express');

const app = express();

app.use(express.json());

app.post('/api/users', (req, res) => {

    console.log(req.body);

    res.status(201).json({
        message: "User received successfully",
        data: req.body
    });

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
```

Postman Request

Method:

```http
POST
```


URL:

```http
http://localhost:3000/api/users
```


Body → raw → JSON:

```json
{
    "name": "Rahul",
    "email": "rahul@gmail.com",
    "age": 22
}
```


Response:

```json
{
    "message": "User received successfully",
    "data": {
        "name": "Rahul",
        "email": "rahul@gmail.com",
        "age": 22
    }
}
```

Why JSON?
Easy to understand.
JavaScript ke saath easily work karta hai.
Lightweight hota hai.
Almost all programming languages support karti hain.
Frontend aur backend dono easily process kar sakte hain.

Important: File upload ke case mein multipart/form-data use kiya ja sakta hai.

7. USE NOUNS INSTEAD OF VERBS IN ENDPOINTS

Ye REST API design ka bahut important rule hai.

API endpoints mein verbs ki jagah nouns use karne chahiye.

Wrong Approach
```http
GET /getUsers
```
POST /createUser
GET /getProducts
POST /createProduct
DELETE /deleteUser/10


Problem kya hai?

HTTP method already action define karta hai.

GET ka matlab retrieve karna hai.

POST ka matlab create karna hai.

DELETE ka matlab delete karna hai.

Toh endpoint mein dobara action likhne ki zaroorat nahi hai.

Correct Approach
```http
GET /api/users
```
POST /api/users
GET /api/products
POST /api/products
DELETE /api/users/10


Yahan:

GET = Action
POST = Action
DELETE = Action
users = Resource
products = Resource
Remember This Rule

HTTP Method = What to do

Endpoint = Which resource to work with

Example:

```http
DELETE /api/products/50
```


DELETE tells what to do.

products/50 tells which resource to delete.

8. USE PLURAL NOUNS FOR COLLECTIONS

REST API endpoints mein generally plural nouns use karna better hota hai.

Wrong
```http
/api/user
/api/product
/api/order
```

Better
```http
/api/users
/api/products
/api/orders
```


Why?

Consistency maintain karna easy hota hai.

Example

All users:

```http
GET /api/users
```


Single user:

```http
GET /api/users/10
```


All products:

```http
GET /api/products
```


Single product:

```http
GET /api/products/50
```


Yahan collection ke liye plural noun use ho raha hai.

Individual resource ke liye usi collection ke saath ID use ho rahi hai.

9. NESTING RESOURCES

Kabhi-kabhi ek resource doosre resource ke andar related hota hai.

Example:

Ek article ke multiple comments ho sakte hain.
Ek user ke multiple orders ho sakte hain.
Ek product ki multiple reviews ho sakti hain.

Aise cases mein nested endpoints use kar sakte hain.

Example 1: User and Orders
```http
GET /api/users/10/orders
```


Meaning:

User ID 10 ke saare orders fetch karo.

Example 2: Article and Comments
```http
GET /api/articles/5/comments
```


Meaning:

Article ID 5 ke saare comments fetch karo.

Example 3: Product and Reviews
```http
GET /api/products/20/reviews
```


Meaning:

Product ID 20 ki reviews fetch karo.

Express Example
```javascript
app.get('/api/users/:userId/orders', (req, res) => {

    const userId = req.params.userId;

    res.json({
        message: `Orders of user ${userId}`
    });

});
```

Nested Routes Ko Overuse Mat Karo

Ye unnecessarily complicated ho sakta hai:

```http
/api/users/10/orders/20/products/5/reviews
```


Bahut zyada nesting se endpoint samajhna difficult ho jata hai.

Better approach:

```http
/api/reviews/5
```


Ya:

```http
/api/products/5/reviews
```


Use case ke according simple aur logical endpoint choose karo.

10. HANDLE ERRORS GRACEFULLY

Professional API mein error handling bahut important hoti hai.

Suppose user kisi aise product ko access karna chahta hai jo database mein exist hi nahi karta.

Aise case mein server crash nahi hona chahiye.

Instead meaningful error response return karna chahiye.

Bad Error Response
```json
{
    "error": "Something went wrong"
}
```


Ye helpful nahi hai.

Better Error Response
```json
{
    "success": false,
    "message": "Product not found"
}
```

Consistent Error Response Structure
```json
{
    "success": false,
    "message": "Validation failed",
    "errors": [
        {
            "field": "email",
            "message": "Invalid email address"
        }
    ]
}
```

Express Example
```javascript
app.get('/api/users/:id', (req, res) => {

    const userId = Number(req.params.id);

    const user = users.find(u => u.id === userId);

    if (!user) {

        return res.status(404).json({
            success: false,
            message: "User not found"
        });

    }

    res.status(200).json({
        success: true,
        data: user
    });

});
```

Centralized Error Handling

Express mein error-handling middleware use kar sakte hain.

```javascript
app.use((err, req, res, next) => {

    console.error(err);

    res.status(err.status || 500).json({
        success: false,
        message: err.status
            ? err.message
            : "Internal server error"
    });

});
```


Important: Error middleware ko routes ke baad register karna chahiye.

Validation Example
```javascript
app.post('/api/users', (req, res) => {

    const { name, email } = req.body;

    if (!name || !email) {

        return res.status(400).json({
            success: false,
            message: "Name and email are required"
        });

    }

    res.status(201).json({
        success: true,
        message: "User created successfully"
    });

});
```


Remember:

400 = Invalid request.
401 = Authentication problem.
403 = Permission problem.
404 = Resource not found.
409 = Conflict.
500 = Unexpected server error.

Production mein sensitive technical details, database credentials, stack traces aur internal information client ko expose nahi karni chahiye.

11. FILTERING, SORTING AND PAGINATION

Ye REST API design ka very important topic hai.

Suppose tumhare paas 1 lakh products hain.

Agar frontend ek hi request mein saare products mangta hai, toh:

Response bahut large ho jayega.
Server par load badhega.
Database par unnecessary queries hongi.
Application slow ho sakti hai.

Isliye Filtering, Sorting aur Pagination use karte hain.

11.1 Filtering

Filtering ka matlab specific condition ke basis par data fetch karna.

Example:

Humein sirf electronics category ke products chahiye.

```http
GET /api/products?category=electronics
```


Multiple filters:

```http
GET /api/products?category=electronics&price=50000
```

Express Example
```javascript
const products = [
    {
        id: 1,
        name: "Laptop",
        category: "electronics",
        price: 50000
    },
    {
        id: 2,
        name: "Mobile",
        category: "electronics",
        price: 20000
    },
    {
        id: 3,
        name: "Chair",
        category: "furniture",
        price: 5000
    }
];

app.get('/api/products', (req, res) => {

    const { category } = req.query;

    let result = [...products];

    if (category) {
        result = result.filter(
            product => product.category === category
        );
    }

    res.json(result);

});
```


Request:

```http
GET /api/products?category=electronics
```


Response:

```json
[
    {
        "id": 1,
        "name": "Laptop",
        "category": "electronics",
        "price": 50000
    },
    {
        "id": 2,
        "name": "Mobile",
        "category": "electronics",
        "price": 20000
    }
]
```

11.2 Sorting

Sorting ka matlab data ko kisi field ke according arrange karna.

Example:

Price low to high:

```http
GET /api/products?sort=price&order=asc
```


Price high to low:

```http
GET /api/products?sort=price&order=desc
```

Express Example
```javascript
app.get('/api/products', (req, res) => {

    const { sort, order = 'asc' } = req.query;

    let result = [...products];

    if (sort === 'price') {

        result.sort((a, b) => {

            if (order === 'desc') {
                return b.price - a.price;
            }

            return a.price - b.price;

        });

    }

    res.json(result);

});
```


Important: Real applications mein sorting field ko whitelist karna chahiye. Arbitrary user input ko database query mein directly use mat karo.

11.3 Pagination

Pagination ka matlab data ko small pages mein divide karna.

Suppose database mein 1000 products hain.

Hum ek request mein sirf 10 products return karna chahte hain.

Request:

```http
GET /api/products?page=1&limit=10
```


Next page:

```http
GET /api/products?page=2&limit=10
```

Pagination Formula
```javascript
const skip = (page - 1) * limit;
```


Example:

Page = 1

Limit = 10

```javascript
skip = (1 - 1) * 10;
// 0
```


Page = 2

```javascript
skip = (2 - 1) * 10;
// 10
```


Page = 3

```javascript
skip = (3 - 1) * 10;
// 20
```

Complete Pagination Example
```javascript
app.get('/api/products', (req, res) => {

    let page = parseInt(req.query.page) || 1;
    let limit = parseInt(req.query.limit) || 10;

    page = Math.max(page, 1);
    limit = Math.min(Math.max(limit, 1), 100);

    const skip = (page - 1) * limit;

    const totalProducts = products.length;

    const result = products.slice(
        skip,
        skip + limit
    );

    res.json({
        success: true,
        currentPage: page,
        limit: limit,
        totalProducts: totalProducts,
        totalPages: Math.ceil(totalProducts / limit),
        data: result
    });

});
```

Example Response
```json
{
    "success": true,
    "currentPage": 1,
    "limit": 10,
    "totalProducts": 100,
    "totalPages": 10,
    "data": []
}
```


Real database mein MongoDB ke liye skip() aur limit() ya large datasets ke liye cursor-based pagination use ki ja sakti hai.

Summary
Feature	Purpose
Filtering	Specific data find karna
Sorting	Data arrange karna
Pagination	Data ko pages mein divide karna
12. MAINTAIN GOOD SECURITY PRACTICES

API security ko kabhi ignore nahi karna chahiye.

Suppose tum ek banking application bana rahe ho.

Kya ek normal user doosre user ka bank balance access kar sakta hai?

Obviously nahi.

Isliye API mein security implement karna important hai.

12.1 HTTPS

HTTP aur HTTPS mein main difference security ka hai.

HTTPS encrypted communication provide karta hai.

Sensitive information ko internet par securely transfer karne ke liye HTTPS use karo.

12.2 Authentication

Authentication ka matlab:

User kaun hai?

Example:

User email aur password se login karta hai.

Backend credentials verify karta hai aur successful login ke baad token issue kar sakta hai.

Example request:

```http
GET /api/profile
Authorization: Bearer YOUR_TOKEN
```

12.3 Authorization

Authorization ka matlab:

User kya kar sakta hai?

Example:

Application mein do roles hain:

Admin
User

Admin:

Users dekh sakta hai.
Users delete kar sakta hai.
Products create kar sakta hai.

Normal user:

Products dekh sakta hai.
Apna profile update kar sakta hai.

Authorization ensure karti hai ki user sirf allowed operations perform kare.

12.4 Never Trust Client Input

Frontend se aane wale data ko blindly trust mat karo.

Example:

```javascript
const { email, password } = req.body;
```


Is data ko validate karna zaroori hai.

Check karo:

Email valid hai?
Password required length ka hai?
Required fields present hain?
Data expected type ka hai?

Validation ke liye Zod, Joi ya express-validator use kar sakte ho.

12.5 Password Hashing

Passwords ko database mein plain text mein store nahi karna chahiye.

Password hashing ke liye bcrypt ya Argon2 jaise tools use karo.

Example:

```javascript
const bcrypt = require('bcrypt');

const hashedPassword = await bcrypt.hash(password, 12);
```


Login ke time:

```javascript
const isMatch = await bcrypt.compare(
    enteredPassword,
    storedHashedPassword
);
```


Password ko kabhi plain text mein store mat karo.

12.6 Rate Limiting

Rate limiting ka matlab ek specific time period mein requests ki maximum limit define karna.

Example:

Ek IP address se 15 minutes mein maximum 100 requests allow karna.

Isse abuse aur excessive requests ko reduce karne mein help milti hai.

Express mein express-rate-limit use kar sakte hain.

12.7 Other Security Practices
Helmet middleware use karo.
CORS properly configure karo.
SQL injection aur NoSQL injection se protect karo.
Sensitive data response mein expose mat karo.
Environment variables mein secrets store karo.
Input validation zaroor karo.
Authorization har protected resource par enforce karo.
13. CACHE DATA TO IMPROVE PERFORMANCE

Caching ka matlab frequently accessed data ko temporarily store karna.

Suppose tumhari application mein ek popular product hai.

Har user jab product page open karta hai toh database se same data fetch ho raha hai.

Isse unnecessary database queries badh sakti hain.

Caching se frequently requested data ko temporarily store kar sakte hain.

Without Caching
```text
Client Request
      |
      v
    Server
      |
      v
   Database
      |
      v
    Response
```


Har request par database query execute ho sakti hai.

With Caching
```text
Client Request
      |
      v
    Server
      |
      v
     Cache
      |
      |-- Data Available --> Response
      |
      |-- Data Missing
               |
               v
            Database
               |
               v
             Cache
               |
               v
            Response
```

Types of Caching
Browser Cache
CDN Cache
In-Memory Cache
Redis Cache
Database Cache
Redis Example Concept
```text
Client
  |
  v
Express API
  |
  v
Check Redis Cache
  |
  |-- Available --> Return Cached Data
  |
  |-- Not Available
           |
           v
        Database
           |
           v
       Store in Redis
           |
           v
        Response
```

Important Things

Caching se application fast ho sakti hai.

Lekin ek problem bhi hai:

Cached data outdated ho sakta hai.

Example:

Product price database mein update ho gaya, lekin cache mein old price available hai.

Isliye cache expiration aur invalidation properly manage karna important hai.

Cache-Control Header

HTTP response mein cache behavior define karne ke liye Cache-Control header use kar sakte hain.

```javascript
app.get('/api/products', (req, res) => {

    res.set('Cache-Control', 'public, max-age=60');

    res.json(products);

});
```


Yahan max-age=60 ka matlab response ko 60 seconds tak fresh maana ja sakta hai.

Sensitive user-specific responses ko public cache nahi karna chahiye.

14. VERSIONING OUR APIs

API versioning ka matlab API ke different versions maintain karna.

Suppose tumhari application ka first version live hai.

```http
GET /api/v1/users
```


Ab tumne new features add kiye aur response structure change kar diya.

Purane frontend ko problem ho sakti hai.

Isliye old API ko immediately break karne ke bajaye new version create kar sakte hain.

```http
GET /api/v2/users
```

Example

Version 1 Response:

```json
{
    "name": "Rahul"
}
```


Version 2 Response:

```json
{
    "firstName": "Rahul",
    "lastName": "Sharma",
    "fullName": "Rahul Sharma"
}
```


Agar existing clients old response use kar rahe hain, toh v1 temporarily maintain kar sakte hain.

Express Example
```javascript
app.get('/api/v1/users', (req, res) => {

    res.json({
        version: "v1",
        data: {
            name: "Rahul"
        }
    });

});

app.get('/api/v2/users', (req, res) => {

    res.json({
        version: "v2",
        data: {
            firstName: "Rahul",
            lastName: "Sharma"
        }
    });

});
```

Why Versioning?
Old clients break nahi hote.
New features safely introduce kar sakte hain.
Backward compatibility maintain kar sakte hain.
API changes ko gradually release kar sakte hain.

Common approach:

```http
/api/v1/users
/api/v2/users
/api/v3/users
```


Har small change ke liye new version banana zaroori nahi hai. Versioning mainly breaking changes ke liye useful hoti hai.

15. COMPLETE CRUD API PROJECT USING NODE.JS + EXPRESS

Ab tak humne individual concepts samjhe.

Ab ek practical project banate hain.

Project Name:

Student Management REST API

Is project mein hum students ko:

Create karenge.
Read karenge.
Update karenge.
Delete karenge.

Initially data JavaScript array mein store hoga.

Note: Ye learning example hai. Server restart hone par array ka data reset ho jayega. Real application mein database use karenge.

Step 1: Create Project

Terminal open karo.

```bash
mkdir student-api
```
cd student-api


Node.js project initialize karo.

```bash
npm init -y
```


Express install karo.

```bash
npm install express
```


Development ke liye nodemon install karo.

```bash
npm install --save-dev nodemon
```

Step 2: Create Files

Project structure:

```text
student-api/
|
|-- node_modules/
|
|-- package.json
|
|-- server.js
```

Step 3: Update package.json

Scripts mein ye add karo:

```json
{
    "scripts": {
        "start": "node server.js",
        "dev": "nodemon server.js"
    }
}
```


Existing package.json ki baaki properties ko preserve karna.

Step 4: Create server.js
```javascript
const express = require('express');

const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());

// Temporary database
let students = [
    {
        id: 1,
        name: "Rahul",
        email: "rahul@gmail.com",
        age: 22
    },
    {
        id: 2,
        name: "Amit",
        email: "amit@gmail.com",
        age: 24
    }
];

// =================================
// 1. GET ALL STUDENTS
// =================================

app.get('/api/v1/students', (req, res) => {

    res.status(200).json({
        success: true,
        total: students.length,
        data: students
    });

});


// =================================
// 2. GET SINGLE STUDENT
// =================================

app.get('/api/v1/students/:id', (req, res) => {

    const id = Number(req.params.id);

    const student = students.find(
        student => student.id === id
    );

    if (!student) {

        return res.status(404).json({
            success: false,
            message: "Student not found"
        });

    }

    res.status(200).json({
        success: true,
        data: student
    });

});


// =================================
// 3. CREATE STUDENT
// =================================

app.post('/api/v1/students', (req, res) => {

    const { name, email, age } = req.body;

    if (!name || !email || age === undefined) {

        return res.status(400).json({
            success: false,
            message: "Name, email and age are required"
        });

    }

    const emailExists = students.some(
        student => student.email === email
    );

    if (emailExists) {

        return res.status(409).json({
            success: false,
            message: "Email already exists"
        });

    }

    const newStudent = {
        id: students.length
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name,
        email,
        age
    };

    students.push(newStudent);

    res.status(201).json({
        success: true,
        message: "Student created successfully",
        data: newStudent
    });

});


// =================================
// 4. UPDATE STUDENT
// =================================

app.put('/api/v1/students/:id', (req, res) => {

    const id = Number(req.params.id);

    const { name, email, age } = req.body;

    const studentIndex = students.findIndex(
        student => student.id === id
    );

    if (studentIndex === -1) {

        return res.status(404).json({
            success: false,
            message: "Student not found"
        });

    }

    if (!name || !email || age === undefined) {

        return res.status(400).json({
            success: false,
            message: "All fields are required for PUT"
        });

    }

    students[studentIndex] = {
        id,
        name,
        email,
        age
    };

    res.status(200).json({
        success: true,
        message: "Student updated successfully",
        data: students[studentIndex]
    });

});


// =================================
// 5. PARTIAL UPDATE STUDENT
// =================================

app.patch('/api/v1/students/:id', (req, res) => {

    const id = Number(req.params.id);

    const student = students.find(
        student => student.id === id
    );

    if (!student) {

        return res.status(404).json({
            success: false,
            message: "Student not found"
        });

    }

    const allowedFields = ['name', 'email', 'age'];

    for (const key of Object.keys(req.body)) {

        if (!allowedFields.includes(key)) {

            return res.status(400).json({
                success: false,
                message: `Invalid field: ${key}`
            });

        }

    }

    Object.assign(student, req.body);

    res.status(200).json({
        success: true,
        message: "Student updated successfully",
        data: student
    });

});


// =================================
// 6. DELETE STUDENT
// =================================

app.delete('/api/v1/students/:id', (req, res) => {

    const id = Number(req.params.id);

    const studentExists = students.some(
        student => student.id === id
    );

    if (!studentExists) {

        return res.status(404).json({
            success: false,
            message: "Student not found"
        });

    }

    students = students.filter(
        student => student.id !== id
    );

    res.status(200).json({
        success: true,
        message: "Student deleted successfully"
    });

});


// =================================
// SERVER
// =================================

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});
```

Step 5: Start Server
```bash
npm run dev
```


Output:

```text
Server running on port 3000
```


Ab tumhari API ready hai.

16. UNDERSTANDING req.params, req.query AND req.body

Express.js mein ye teen concepts bahut important hain.

Beginners ko inmein confusion hota hai.

Chalo examples se samajhte hain.

16.1 req.params

Jab URL ke andar dynamic value hoti hai, toh usko access karne ke liye req.params use hota hai.

Example:

```http
GET /api/users/10
```


Route:

```javascript
app.get('/api/users/:id', (req, res) => {

    console.log(req.params.id);

});
```


Output:

```text
10
```


Yahan :id ek route parameter hai.

16.2 req.query

Jab URL mein question mark ke baad query parameters hote hain, toh unko access karne ke liye req.query use hota hai.

Example:

```http
GET /api/users?age=22&city=Vadodara
```


Route:

```javascript
app.get('/api/users', (req, res) => {

    console.log(req.query);

});
```


Output:

```javascript
{
    age: "22",
    city: "Vadodara"
}
```


Note: Query values generally strings hoti hain.

16.3 req.body

Jab client POST, PUT ya PATCH request ke saath data send karta hai, toh Express mein req.body se access kar sakte hain.

Example:

```http
POST /api/users
```


Request Body:

```json
{
    "name": "Rahul",
    "age": 22
}
```


Route:

```javascript
app.post('/api/users', (req, res) => {

    console.log(req.body);

});
```


Output:

```javascript
{
    name: "Rahul",
    age: 22
}
```


Iske liye app.use(express.json()) required hai jab request JSON format mein ho.

Difference Between Them
Property	Data Comes From	Example
req.params	URL path	/users/10
req.query	URL query string	/users?age=22
req.body	Request body	JSON data
Easy Trick
```text
/users/10
       |
       v
   req.params

/users?age=22
       |
       v
    req.query

POST /users
Body: { name: "Rahul" }
       |
       v
    req.body
```

17. API TESTING WITH POSTMAN

Postman ek tool hai jisse hum APIs ko test kar sakte hain.

Frontend banaye bina bhi API requests send kar sakte hain.

Test 1: Get All Students

Method:

```http
GET
```


URL:

```text
http://localhost:3000/api/v1/students
```

Test 2: Get Single Student

Method:

```http
GET
```


URL:

```text
http://localhost:3000/api/v1/students/1
```

Test 3: Create Student

Method:

```http
POST
```


URL:

```text
http://localhost:3000/api/v1/students
```


Body → raw → JSON:

```json
{
    "name": "Priya",
    "email": "priya@gmail.com",
    "age": 21
}
```


Expected Status:

```http
201 Created
```

Test 4: Update Student

Method:

```http
PUT
```


URL:

```text
http://localhost:3000/api/v1/students/1


Body:
```

```json
{
    "name": "Rahul Sharma",
    "email": "rahulsharma@gmail.com",
    "age": 23
}
```


Expected Status:

```http
200 OK
```

Test 5: Partial Update

Method:

```http
PATCH
```


URL:

```text
http://localhost:3000/api/v1/students/1


Body:
```

```json
{
    "name": "Rahul Updated"
}
```

Test 6: Delete Student

Method:

```http
DELETE
```


URL:

```text
http://localhost:3000/api/v1/students/1
```


Expected Status:

```http
200 OK
```

18. COMMON REST API MISTAKES

Beginners generally ye mistakes karte hain.

Mistake 1: Using Verbs in Endpoints

Wrong:

```http
GET /getUsers
```
POST /createUser


Correct:

```http
GET /users
```
POST /users

Mistake 2: Incorrect HTTP Methods

Wrong:

```http
GET /users
```


Using GET to create a user.

Correct:

```http
POST /users
```

Mistake 3: Returning Everything at Once

Wrong:

```http
GET /products
```


Returning lakhs of records without pagination.

Better:

```http
GET /products?page=1&limit=10
```

Mistake 4: Not Using Correct Status Codes

Wrong:

```javascript
res.status(200).json({
    message: "User not found"
});
```


Better:

```javascript
res.status(404).json({
    message: "User not found"
});
```

Mistake 5: No Input Validation

Client se aane wale data ko bina validate kiye database mein save kar dena.

Mistake 6: Exposing Sensitive Data

Password, secret keys, internal database details ya unnecessary personal data response mein return nahi karna chahiye.

Mistake 7: Inconsistent Response Structure

Kabhi response:

```json
{
    "data": []
}
```


Aur kabhi:

```json
{
    "result": []
}
```


Without any reason structure change karna avoid karo.

Consistency maintain karo.

Mistake 8: Deeply Nested Endpoints

Unnecessarily long URLs avoid karo.

19. REAL-WORLD API DESIGN EXAMPLES

Ab kuch real-world applications ke endpoints design karte hain.

19.1 E-Commerce Application

Resources:

Users
Products
Categories
Orders
Reviews
Cart

Endpoints:

Method	Endpoint	Purpose
GET	/api/v1/products	Get all products
GET	/api/v1/products/10	Get one product
POST	/api/v1/products	Create product
PATCH	/api/v1/products/10	Update product
DELETE	/api/v1/products/10	Delete product
GET	/api/v1/categories	Get categories
GET	/api/v1/users/5/orders	Get user orders
POST	/api/v1/orders	Create order
GET	/api/v1/orders/100	Get order details
GET	/api/v1/products/10/reviews	Get product reviews
19.2 Blog Application

Resources:

Users
Posts
Comments
Categories

Endpoints:

```http
GET    /api/v1/posts
```
GET    /api/v1/posts/10
POST   /api/v1/posts
PATCH  /api/v1/posts/10
DELETE /api/v1/posts/10

GET    /api/v1/posts/10/comments
POST   /api/v1/posts/10/comments
DELETE /api/v1/comments/5

19.3 Banking Application

Resources:

Users
Accounts
Transactions

Endpoints:

```http
GET  /api/v1/accounts
```
GET  /api/v1/accounts/10
GET  /api/v1/accounts/10/transactions
POST /api/v1/transfers
GET  /api/v1/transactions/100


Important: Banking applications mein authentication, authorization, transaction integrity, audit logs aur security bahut critical hote hain.

20. INTERVIEW QUESTIONS AND ANSWERS
Q1. What is REST API?

REST API is an API that follows REST architectural constraints and uses HTTP-based communication to interact with resources.

Q2. What is the difference between PUT and PATCH?

PUT generally replaces a complete resource representation.

PATCH updates only selected fields of a resource.

Q3. What is the difference between POST and PUT?

POST is commonly used to create a new resource.

PUT is commonly used to replace a resource at a known URI.

POST is generally not idempotent, while PUT is idempotent when implemented according to HTTP semantics.

Q4. What is idempotency?

Idempotency ka matlab same request multiple times execute karne par intended server-side result same rehna.

Example:

```http
GET /users/10
```


Multiple times call karne par resource change nahi hota.

DELETE request bhi idempotent semantics follow karti hai: resource first request mein delete ho sakta hai, subsequent requests mein already absent rahega.

Q5. What is statelessness?

Server har request ko independently process karta hai.

Client ko required context aur authentication information request ke saath provide karni hoti hai.

Q6. What is the difference between 401 and 403?

401 means valid authentication credentials are missing or invalid.

403 means user does not have permission to access the resource.

Q7. What is pagination?

Large datasets ko smaller pages mein divide karna pagination kehlata hai.

Q8. Why should we use plural nouns?

Consistency aur predictable resource naming maintain karne ke liye.

Q9. Why should we use JSON?

JSON lightweight, readable aur most programming languages ke saath compatible hai.

Q10. What is API versioning?

Different API versions maintain karna taaki breaking changes existing clients ko affect na karein.

Q11. What is caching?

Frequently accessed data temporarily store karna taaki performance improve ho aur repeated database requests reduce ho sakein.

Q12. What is the difference between authentication and authorization?

Authentication = Who are you?

Authorization = What are you allowed to do?

Q13. What is middleware in Express?

Middleware ek function hota hai jo request aur response cycle ke beech execute hota hai.

Example:

```javascript
app.use(express.json());
```

Q14. What is the difference between req.params and req.query?

req.params URL path parameters access karta hai.

req.query URL query parameters access karta hai.

Q15. What is HTTP 201?

201 Created ka use successful resource creation ke baad hota hai.

21. PRACTICE TASKS

Ab tumhare learning ke liye kuch tasks hain.

Inhe khud implement karna.

Beginner Level
Express server create karo.
GET /api/books endpoint banao.
GET /api/books/:id endpoint banao.
POST /api/books endpoint banao.
DELETE /api/books/:id endpoint banao.
PUT /api/books/:id endpoint banao.
PATCH /api/books/:id endpoint banao.
Intermediate Level
Duplicate email validation implement karo.
Proper status codes return karo.
Error handling implement karo.
Search functionality add karo.
Filtering implement karo.
Sorting implement karo.
Pagination implement karo.
API versioning implement karo.
Advanced Level
MongoDB connect karo.
Mongoose models create karo.
User registration API banao.
Login API banao.
Password hashing implement karo.
JWT authentication implement karo.
Admin/user authorization implement karo.
Rate limiting implement karo.
Redis caching implement karo.
API documentation create karo.
22. FINAL REST API DESIGN CHECKLIST

Professional REST API banate waqt ye checklist follow karo.

API Naming
Resources ke liye nouns use karo.
Collection names plural rakho.
Consistent URL structure maintain karo.
Unnecessary deep nesting avoid karo.
API versioning consider karo.
HTTP Methods
GET for reading.
POST for creating.
PUT for complete replacement.
PATCH for partial updates.
DELETE for deleting.
Responses
JSON response return karo.
Correct HTTP status codes use karo.
Consistent response structure rakho.
Meaningful error messages return karo.
Sensitive information expose mat karo.
Performance
Filtering implement karo.
Sorting implement karo.
Pagination implement karo.
Appropriate caching use karo.
Database queries optimize karo.
Security
HTTPS use karo.
Authentication implement karo.
Authorization implement karo.
Input validation karo.
Password hash karo.
Rate limiting use karo.
Environment variables use karo.
Sensitive data protect karo.
23. RECOMMENDED LEARNING ROADMAP

Agar tum Node.js aur Express mein beginner ho, toh is order mein topics learn karo.

Phase 1 – Fundamentals

JavaScript fundamentals
Node.js basics
npm and package.json
Express.js introduction
Routing
Middleware
Request and Response
Error handling

Phase 2 – REST API

HTTP methods
HTTP status codes
CRUD operations
req.params
req.query
req.body
JSON
REST API naming conventions
API testing with Postman

Phase 3 – Database

MongoDB basics
Mongoose
Schema and Model
CRUD with MongoDB
Relationships
Database validation

Phase 4 – Authentication and Security

User registration
Login
bcrypt password hashing
JWT authentication
Authentication middleware
Authorization
Role-based access control
Security best practices

Phase 5 – Advanced Backend

Filtering
Sorting
Pagination
API versioning
Redis caching
Rate limiting
Logging
Testing
API documentation
Deployment
24. FINAL SUMMARY

REST API design ka main goal hai APIs ko:

Easy to understand
Consistent
Secure
Scalable
Maintainable
Performant

banana.

Important rules:

JSON format use karo.
Endpoints mein nouns use karo, verbs nahi.
Collection names plural rakho.
HTTP methods correctly use karo.
Related resources ko logically nest karo.
Proper HTTP status codes return karo.
Error handling implement karo.
Filtering, sorting aur pagination provide karo.
Security best practices follow karo.
Caching use karo where appropriate.
Breaking changes ke liye API versioning use karo.

One Important Thing to Remember:

REST API sirf GET, POST, PUT aur DELETE routes create karne ka naam nahi hai.

Ek achhi REST API woh hoti hai jiska design predictable ho, jise frontend easily consume kar sake, jo secure ho aur future mein maintain karna easy ho.

Happy Learning! 🚀

REFERENCE

Original article:

Best practices for REST API design – Stack Overflow

https://stackoverflow.blog/2020/03/02/best-practices-for-rest-api-design/

These notes expand the article's main recommendations with additional beginner-friendly explanations, Node.js + Express examples, and practical exercises.

End of Documentation