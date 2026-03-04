# Food Life - Full Stack MERN Application

A complete food delivery and management platform built with the MERN stack (MongoDB, Express, React, Node.js). This application allows users to discover food items and enables food partners to manage and showcase their products.

## Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Setup](#environment-setup)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Features](#features)
- [Architecture](#architecture)
- [Development Guidelines](#development-guidelines)
- [Troubleshooting](#troubleshooting)

## Project Overview

**Food Life** is a full-stack web application that facilitates:
- User authentication and registration (two roles: User and Food Partner)
- Food item listing and management
- Food partner profiles and storefronts
- Image upload and storage using ImageKit
- Secure API communication with JWT authentication
- Responsive UI built with React

## Tech Stack

### Frontend
- **Framework:** React 19.2.0
- **Build Tool:** Vite 7.3.1
- **Routing:** React Router DOM 7.13.0
- **HTTP Client:** Axios 1.13.5
- **Styling:** Tailwind CSS, Custom CSS
- **Linting:** ESLint

### Backend
- **Runtime:** Node.js
- **Framework:** Express 5.2.1
- **Database:** MongoDB 9.2.1
- **Authentication:** JWT, Bcrypt 6.0.0
- **File Upload:** Multer 2.0.2, ImageKit
- **Environment Management:** Dotenv

### Database
- **MongoDB** - Local instance on `mongodb://localhost:27017/food-life`

## Project Structure

```
food-life/
├── Backend/                          # Node.js Express server
│   ├── server.js                    # Entry point
│   ├── package.json
│   └── src/
│       ├── app.js                   # Express app configuration
│       ├── controllers/             # Route handlers
│       │   ├── auth.controller.js
│       │   ├── food.controller.js
│       │   └── food-partner.controller.js
│       ├── routes/                  # API route definitions
│       │   ├── auth.routes.js
│       │   ├── food.routes.js
│       │   └── food-partner.routes.js
│       ├── models/                  # MongoDB schemas
│       │   ├── user.model.js
│       │   ├── food.model.js
│       │   └── foodpartner.model.js
│       ├── middleware/              # Custom middleware
│       │   └── auth.middleware.js
│       ├── services/                # Business logic
│       │   └── storage.service.js
│       └── db/
│           └── db.js                # Database connection
│
├── Frontend/                         # React Vite application
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── eslint.config.js
│   └── src/
│       ├── main.jsx                 # Entry point
│       ├── App.jsx                  # Root component
│       ├── App.css
│       ├── assets/                  # Stylesheets
│       │   ├── auth.css
│       │   └── theme.css
│       ├── components/              # Reusable components
│       ├── pages/                   # Page components
│       │   ├── auth/
│       │   │   ├── UserRegister.jsx
│       │   │   ├── UserLogin.jsx
│       │   │   ├── PartnerRegister.jsx
│       │   │   └── PartnerLogin.jsx
│       │   ├── food-partner/
│       │   │   ├── profile.jsx
│       │   │   ├── profile.css
│       │   │   └── createFoodPartner.jsx
│       │   └── general/
│       │       ├── home.jsx
│       │       ├── home.css
│       │       ├── FoodPartnerBar.jsx
│       │       └── FoodPartnerBar.css
│       └── routes/
│           └── AppRoutes.jsx        # Route configuration
│
└── package.json                     # Root package configuration
```

## Prerequisites

Before you begin, ensure you have installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (Local or Atlas) - [Download](https://www.mongodb.com/try/download/community)
- **Git** - [Download](https://git-scm.com/)

Verify installations:
```bash
node --version
npm --version
mongod --version
```

## Installation

### 1. Clone/Navigate to Project Directory
```bash
cd food-life
```

### 2. Install Backend Dependencies
```bash
cd Backend
npm install
```

### 3. Install Frontend Dependencies
```bash
cd ../Frontend
npm install
```

## Environment Setup

### Backend Configuration

Create a `.env` file in the `Backend/` directory with the following variables:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/food-life

# JWT Configuration
JWT_SECRET=m3NHfYS2W0cpV67KjwcjJ/y9fO4CdRDiG1/a9uo+f2I=

# ImageKit Configuration (for file uploads)
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint

# Server Configuration
PORT=3000
NODE_ENV=development
```

### Frontend Configuration

The frontend is pre-configured to connect to:
- **API Base URL:** `http://localhost:3000`
- **Frontend Port:** `5173` (via Vite)

## Running the Application

### Start MongoDB (Local Instance)
```bash
# Windows
mongod

# Mac/Linux
mongod --dbpath /path/to/your/data
```

### Terminal 1 - Start Backend Server
```bash
cd Backend
npm start
# or for development with auto-reload
npm install -g nodemon
nodemon server.js
```

The backend will run on: **http://localhost:3000**

### Terminal 2 - Start Frontend Development Server
```bash
cd Frontend
npm run dev
```

The frontend will run on: **http://localhost:5173**

### Build for Production

**Backend:** (No build needed, runs directly with Node.js)

**Frontend:**
```bash
cd Frontend
npm run build
```

Production build output will be in `Frontend/dist/`

## API Endpoints

### Authentication Routes (`/api/auth`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/register-user` | Register a new user |
| POST | `/login-user` | Login user |
| POST | `/register-partner` | Register food partner |
| POST | `/login-partner` | Login food partner |
| POST | `/logout` | Logout user/partner |

### Food Routes (`/api/food`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Get all food items |
| GET | `/:id` | Get food item by ID |
| POST | `/create` | Create new food item (requires auth) |
| PUT | `/:id` | Update food item (requires auth) |
| DELETE | `/:id` | Delete food item (requires auth) |

### Food Partner Routes (`/api/food-partner`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/:id` | Get food partner profile |
| POST | `/create` | Create food partner profile (requires auth) |
| PUT | `/:id` | Update partner profile (requires auth) |
| GET | `/:id/foods` | Get all foods by partner |

## Features

### User Features
- ✅ User registration with email and password
- ✅ Secure login/logout with JWT tokens
- ✅ Browse all available food items
- ✅ View food partner profiles and stores
- ✅ Responsive UI with Tailwind CSS

### Food Partner Features
- ✅ Food partner registration and authentication
- ✅ Create and manage food items
- ✅ Upload food images via ImageKit
- ✅ Maintain partner profile and store information
- ✅ View their catalog of food items
- ✅ Update/delete food listings

### Security Features
- ✅ Password hashing with Bcrypt
- ✅ JWT-based authentication
- ✅ Protected API routes with middleware
- ✅ CORS configuration for cross-origin requests
- ✅ Secure cookie handling

## Architecture

### Client-Server Communication

```
┌─────────────────┐
│   React UI      │
│  (Port 5173)    │
└────────┬────────┘
         │ (HTTP/REST)
         │ Axios Requests
         │
┌────────▼────────┐
│  Express API    │
│  (Port 3000)    │
└────────┬────────┘
         │ (Database Queries)
         │ Mongoose ODM
         │
┌────────▼────────┐
│   MongoDB       │
│  (localhost:270217)    │
└─────────────────┘
```

### Authentication Flow

1. **Registration:** User/Partner credentials → Bcrypt hashing → Store in DB
2. **Login:** Credentials verification → JWT token generation → Store in cookies
3. **Protected Routes:** Extract JWT from cookies → Verify token → Attach user/partner to request → Process request
4. **Logout:** Clear authentication cookies

### File Upload Flow

1. User selects image → Multer handles file upload
2. File sent to ImageKit → Secure storage
3. ImageKit URL stored in database
4. URL displayed in frontend

## Development Guidelines

### Backend Development

1. **Controllers:** Handle request logic and responses
2. **Routes:** Define API endpoints and middleware
3. **Models:** Define database schemas using Mongoose
4. **Middleware:** Authentication and request validation
5. **Services:** Reusable business logic (e.g., file operations)

### Frontend Development

1. **Pages:** Full page components with routes
2. **Components:** Reusable UI components
3. **Routes:** Define all application routes in `AppRoutes.jsx`
4. **Styling:** Use Tailwind CSS or CSS modules
5. **State Management:** React hooks (useState, useEffect, useContext)

### Best Practices

- **Backend:**
  - Validate all user inputs
  - Use meaningful error messages
  - Keep controllers thin, move logic to services
  - Use consistent error response format
  - Add request logging for debugging

- **Frontend:**
  - Component modularity and reusability
  - Proper error handling for API calls
  - Loading states during API requests
  - Form validation before submission
  - Responsive design for all screen sizes

## Code Standards

### Naming Conventions
- **Variables/Functions:** camelCase
- **Components:** PascalCase
- **Constants:** UPPER_SNAKE_CASE
- **Routes:** kebab-case

### File Organization
- Keep related files together
- Use descriptive file names
- Maintain consistent folder structure

## Troubleshooting

### MongoDB Connection Issues
```
Error: connect ECONNREFUSED 127.0.0.1:27017
Solution: Ensure MongoDB is running (mongod command)
```

### Port Already in Use
```
Error: listen EADDRINUSE :::3000
Solution: Change PORT in .env or kill process using port 3000
```

### CORS Errors
```
Error: Cross-Origin Request Blocked
Solution: Verify CORS origin in Backend app.js matches frontend URL
```

### JWT Token Expired
```
Error: Unauthorized
Solution: Clear browser cookies and login again
```

### Frontend can't reach Backend API
```
Error: Cannot GET http://localhost:3000/...
Solution: Ensure backend server is running on port 3000
```

## Future Enhancements

- [ ] Order management system
- [ ] Payment integration (Stripe/Razorpay)
- [ ] Real-time notifications
- [ ] Rating and review system
- [ ] Advanced search and filtering
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Deployment to cloud (Heroku, AWS, etc.)
- [ ] Mobile app (React Native)
- [ ] Analytics and reporting

## Deployment

### Backend Deployment
- Deploy to: Heroku, AWS EC2, DigitalOcean, or Render
- Update `.env` with production database URI
- Set `NODE_ENV=production`

### Frontend Deployment
- Build: `npm run build`
- Deploy `dist/` folder to: Vercel, Netlify, or AWS S3

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Commit with clear messages
5. Push and create a pull request

## License

This project is licensed under the ISC License.

## Support

For issues and questions:
1. Check the troubleshooting section
2. Review code comments in relevant files
3. Check MongoDB and backend logs
4. Verify environment variables

---

**Happy Coding! 🚀**

Last Updated: February 2026
