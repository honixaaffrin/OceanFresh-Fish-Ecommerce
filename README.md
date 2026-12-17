# OceanFresh – Fish E-Commerce Website

A full-stack Fish E-Commerce Website built using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

## Project Overview

OceanFresh is a responsive seafood shopping website that displays seafood products by category. It includes an admin dashboard to manage products with complete CRUD functionality.

## Technologies Used

- **Frontend:** React.js, Vite, HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **ODM:** Mongoose
- **API:** REST API

## Features

### Customer Homepage
- Responsive homepage design
- Hero section and navigation
- Seafood categories
- Dynamic product listing from MongoDB
- Product search functionality
- Category filtering
- Product availability display

### Admin Dashboard
- Add new products
- View all products
- Edit existing products
- Delete products
- Product form validation

## Product Details

Each product contains:

- Product name
- Description
- Category
- Price
- Image URL
- Stock quantity

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/products` | Create a product |
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product by ID |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

## Project Structure

```text
FishEcommerce/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── admin/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd FishEcommerce
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Database

MongoDB Atlas is used to store product information. Product data is retrieved and managed through Express REST APIs.

## Author

**Honixa Affrin G A**

B.E. Computer Science and Engineering