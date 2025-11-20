Role-Based Access & Product API
Simple backend API for users, admins, and products using Node.js, Express, MongoDB, and JWT authentication.
=================================================================================

Setup

1. Install dependencies
   npm install

2. Create a .env file

You create a .env file to store things like your MongoDB connection string, JWT secret, and port number.

3. Start the server
   npm start

4. MongoDB Setup

Created a free MongoDB Atlas cluster

Copied the database connection string

# Added it to the .env file

Testing With Postman

Used Postman to test all routes

Registered a user → logged in → copied the token

Added the token in:

Authorization > Bearer <token>

===============================================================================
Tested user routes and admin-only routes

Auth Routes

POST /api/v1/auth/register – Register user

POST /api/v1/auth/login – Login user/admin

GET /api/v1/user/profile – User profile

GET /api/v1/admin/users – Admin: get all users

# DELETE /api/v1/admin/users/:id – Admin: delete user

Product Routes

POST /api/v1/products – Create product

GET /api/v1/products – Get all products

GET /api/v1/products/:id – Get product

PATCH /api/v1/products/:id – Update product

DELETE /api/v1/products/:id – Delete product
