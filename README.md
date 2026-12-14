# Travlr Getaways - CS 465 Full Stack Development

Author: Ahmed Ahmed
University: Southern New Hampshire University
Course: CS 465 - Full Stack Development
Project: Final Full Stack Web Application

## Project Overview

Travlr Getaways is a full stack travel management application
developed using the MEAN stack. The application includes a
customer-facing Express and Handlebars website and an Angular
single-page application for administrative trip management.

## Technologies Used

- MongoDB
- Mongoose
- Express.js
- Angular
- Node.js
- Handlebars
- Bootstrap
- Passport.js
- JSON Web Tokens (JWT)
- Postman
- Vitest

## Prerequisites

- Node.js and npm
- MongoDB Community Server or MongoDB Atlas
- A modern web browser
- Git (optional)

## Environment Setup

1. Open a terminal in the project root directory.
2. Install backend dependencies:

   npm ci

3. Copy the environment configuration template:

   cp .env.example .env

4. Configure DB_URI in the .env file using your own MongoDB
   Atlas connection string or local MongoDB instance.

5. Generate a secure JWT secret:

   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

6. Replace the JWT_SECRET placeholder in .env with the
   generated secret.

The .env file is intentionally excluded from version control
to protect database credentials and authentication secrets.

## Database Setup

Configure a MongoDB database and ensure the DB_URI environment
variable points to that database.

Sample trip data is provided in data/trips.json.

To populate a new, empty development database, run:

    node seed.js

WARNING: The seed script may delete existing trip records.
Do not run it against a database containing important data.

## Running the Backend

From the project root directory, run:

    npm start

The Express server runs at:

    http://localhost:3000

The customer-facing travel website is available at:

    http://localhost:3000/travel

## Running the Angular SPA

Open a second terminal and run:

    cd app_admin
    npm ci
    npm start

The administrative SPA is available at:

    http://localhost:4200

## Authentication Setup

Use Postman to send a POST request to:

    http://localhost:3000/api/register

Select Body, raw, and JSON. Example development account:

    {
      "name": "Test Administrator",
      "email": "admin@example.com",
      "password": "ExampleTestPassword123!"
    }

Use your registered email and password to log in through:

    http://localhost:4200/login

Use a unique password for your own development account.

## RESTful API Endpoints

| Method | Endpoint | Authentication |
|--------|----------|----------------|
| GET | /api/trips | Public |
| GET | /api/trips/:tripCode | Public |
| POST | /api/trips | JWT required |
| PUT | /api/trips/:tripCode | JWT required |
| DELETE | /api/trips/:tripCode | JWT required |
| POST | /api/register | Public |
| POST | /api/login | Public |

Protected requests require the following HTTP header:

    Authorization: Bearer YOUR_JWT_TOKEN

## Security Implementation

- Password hashing with PBKDF2 and individual salts
- JWT authentication and token expiration
- Passport.js local authentication strategy
- Protected trip creation, update, and deletion endpoints
- Angular authentication service
- Angular route guards
- HTTP authorization interceptor
- Conditional administrative interface controls
- Environment variables for sensitive configuration

The application implements course-level authentication.
Separate role-based authorization is not implemented.

## Testing

The application was tested using Postman, browser interaction,
and Angular unit tests.

Verified functionality includes:

- User registration and login
- Invalid credential rejection
- Unauthorized API request rejection
- Trip creation, retrieval, updating, and deletion
- Angular login and logout
- Protected administrative routes
- Conditional administrative controls

To run Angular unit tests:

    cd app_admin
    npx ng test --watch=false

Final recorded unit test results: 7 passed, 0 failed.

To generate a production build:

    npx ng build

The production build completed successfully during final testing.

## Known Limitations

This application is an educational development project.
Additional dependency remediation, role-based access control,
and production security hardening are recommended before
public deployment.

## AI Acknowledgment

Generative AI tools, including ChatGPT, were used to assist
with debugging, implementation guidance, testing, and
documentation. The application was tested and reviewed
by the student.

