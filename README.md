1. **`README.md`** – with instructions, endpoint documentation, and examples
2. **`.env.example`** – showing environment variables
3. **Project structure** – all files you need for your repo

---

## **1️⃣ README.md**

````md
# Express.js RESTful API Assignment

This project is a RESTful API built with **Express.js** for managing products.  
It includes CRUD operations, middleware for logging, authentication, validation, advanced error handling, and features like filtering, pagination, search, and product statistics.

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18 or higher
- npm or yarn
- Postman, Insomnia, or curl for testing

### Installation
1. Clone the repository:
```bash
git clone <your-repo-url>
cd <your-repo-folder>
````

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file from `.env.example`:

```bash
cp .env.example .env
```

4. Run the server:

```bash
node server.js
```

Server runs on `http://localhost:3000`

---

## 🛠️ Environment Variables

Create a `.env` file with:

```
PORT=3000
API_KEY=mysecretkey
```

---

## 📂 API Endpoints

### 1. Root

* **GET /**
* **Description:** Hello World route
* **Response:** `Hello World!`

### 2. Products CRUD

> All `/api/products` routes require header:

```
x-api-key: mysecretkey
```

| Method | Endpoint            | Description                                               |
| ------ | ------------------- | --------------------------------------------------------- |
| GET    | /api/products       | Get all products (supports filtering, search, pagination) |
| GET    | /api/products/:id   | Get product by ID                                         |
| POST   | /api/products       | Create a new product                                      |
| PUT    | /api/products/:id   | Update an existing product                                |
| DELETE | /api/products/:id   | Delete a product                                          |
| GET    | /api/products/stats | Get product statistics (count by category)                |

---

### 3. Query Parameters (Optional for GET /api/products)

* `category` – Filter by category
* `search` – Search by name
* `page` – Page number for pagination (default 1)
* `limit` – Number of items per page (default all)

---

## 📦 Example Requests

### GET all products

```
GET /api/products
Headers: x-api-key: mysecretkey
```

### POST create product

```
POST /api/products
Headers: x-api-key: mysecretkey
Body (JSON):
{
  "name": "Table",
  "description": "Wooden dining table",
  "price": 150,
  "category": "furniture",
  "inStock": true
}
```

### GET product stats

```
GET /api/products/stats
Headers: x-api-key: mysecretkey
```

Response:

```json
{
  "electronics": 2,
  "kitchen": 2,
  "furniture": 1
}
```

---

## ✅ Error Handling

| Status | Error Type          | Description                          |
| ------ | ------------------- | ------------------------------------ |
| 400    | ValidationError     | Invalid product data or unauthorized |
| 401    | ValidationError     | Missing or incorrect API key         |
| 404    | NotFoundError       | Product not found                    |
| 500    | InternalServerError | Server error                         |

---

## 🧪 Testing

Use Postman, Insomnia, or curl to test all endpoints with the required headers and request bodies.

````

---

## **2️⃣ .env.example**

```env
# Server port
PORT=3000

# API key for authentication
API_KEY=mysecretkey
````

---

## **3️⃣ Project Structure**

```
project-root/
│
├─ server.js          # Full Express.js API with CRUD, middleware, error handling, advanced features
├─ package.json       # npm dependencies
├─ package-lock.json  # npm lock file
├─ README.md          # Documentation & instructions
├─ .env.example       # Environment variable example
└─ node_modules/      # Installed dependencies
```

---

### ✅ Next Steps

1. Copy the provided `server.js` (latest version with advanced features) to your repo.
2. Add `README.md` and `.env.example` as shown above.
3. Initialize git, commit, and push:

```bash
git init
git add .
git commit -m "Initial commit: Express.js RESTful API with CRUD, middleware, error handling, and advanced features"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

---
