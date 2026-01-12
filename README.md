# 📦 node-MVC-product-fetcher

A simple **Node.js MVC application** that fetches product data using a model and displays it as a JSON API via a controller.

This project demonstrates:
- MVC architecture in a Node.js project
- Separation of concerns using Model and Controller
- How to respond with a JSON API on a specific route

---

## 🧠 About

This repository implements a basic product fetching and displaying system using the **MVC pattern**.  
A GET request made to the root route (`/`) returns product data in **JSON format**, showing how backend APIs work in production-like scenarios.

---

## 🚀 Features

- Uses **Express.js** for routing
- **Model** handles data access (`src/assets/products.js`)
- **Controller** prepares and sends API responses
- JSON API that returns product data when accessed via browser or API clients

---

## 📁 Project Structure
```

node-MVC-product-fetcher/
├── src/
│ ├── controllers/
│ │ └── product.controller.js
│ ├── models/
│ │ └── product.model.js
│ ├── assets/
│ │ └── products.js
├── index.js
├── server.js
├── package.json
├── .gitignore
└── README.md
```

What You’ll See

When you visit the URL in your browser:
```bash
http://localhost:3000/
```
You will see a JSON response that looks similar to:

[
  {
    "id": 1,
    "title": "Product One",
    "price": 99.99
  },
  {
    "id": 2,
    "title": "Product Two",
    "price": 149.99
  }
]
## This shows how your backend can serve data as an API. **
🧩 MVC Explanation

Model (ProductModel)
Fetches and returns the product data from a file (src/assets/products.js).

Controller (ProductController)
Handles the incoming GET request and responds with the product data received from the model.

Server / Routes
The route for / is configured to call the getProducts() method from the controller.

## 📦 Dependencies

This project uses:

Express.js — A lightweight web framework for Node.js

Check package.json for exact versions.

## 👤 Author

Mrutunjaya Panda
