Here is your **updated README.md with all API endpoints included properly** and formatted cleanly:

---

# Assignment - CEOFactory (Backend)

## Project Overview

This project is a backend implementation for the Full Stack Developer assignment provided by CEOFactory (DWISON ADVISORY LLP). It provides APIs for user authentication and opportunity management functionalities required for the assignment. The backend is designed to be scalable, modular, and easy to integrate with a frontend application.

---

## Tech Stack Used

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT (Authentication)
* dotenv
* bcryptjs
* cors

---

## Backend Setup Instructions

1. Clone the repository:

```bash
git clone https://github.com/sourabhku88/Assignment-ceofactory-backend
```

2. Navigate to the project folder:

```bash
cd Assignment-ceofactory-backend
```

3. Install dependencies:

```bash
pnpm install
```

4. Start the development server:

```bash
pnpm run dev:start
```

---

## Environment Variables Required

Create a `.env` file in the root directory and add the following:

```env
PORT=4000
DB_URL=mongodb://localhost:27017
ALLOWED_ORIGINS=localhost:5671
JWT_SECRET=your_jwt_secret_key
```

---

## API Details

### Authentication APIs

#### Register User

```http
POST /api/auth/register
```

**Request Body**

```json
{
  "email": "test@gmail.com",
  "password": "123456",
  "name": "test"
}
```

---

#### Login User

```http
POST /api/auth/login
```

**Request Body**

```json
{
  "email": "test@gmail.com",
  "password": "123456"
}
```

---

#### Get Logged-in User

```http
GET /api/auth/me
```

**Headers**

```
Authorization: Bearer <token>
```

---

### Opportunity APIs

#### Get All Opportunities

```http
GET /api/opportunities
```

**Headers**

```
Authorization: Bearer <token>
```

---

#### Create Opportunity

```http
POST /api/opportunities
```

**Headers**

```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body**

```json
{
  "companyName": "Rigbot",
  "contactPerson": "Giri",
  "requirement": "Transportation"
}
```

---

#### Get Opportunity by ID

```http
GET /api/opportunities/:id
```

**Headers**

```
Authorization: Bearer <token>
```

---

#### Update Opportunity

```http
PUT /api/opportunities/:id
```

**Headers**

```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body**

```json
{
  "dealValue": "4550"
}
```

---

#### Delete Opportunity

```http
DELETE /api/opportunities/:id
```

**Headers**

```
Authorization: Bearer <token>
```

