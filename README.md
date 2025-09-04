# E-Commerce Platform Documentation

## Table of Contents

1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Features](#features)
5. [Authentication System](#authentication-system)
6. [User Roles](#user-roles)
7. [Components](#components)
8. [Pages](#pages)
9. [API Integration](#api-integration)
10. [Getting Started](#getting-started)
11. [Deployment](#deployment)

## Project Overview

This project is an e-commerce platform with distinct user and admin interfaces. It allows users to browse products, add them to a cart, place orders, and manage their profile. Administrators can manage products, monitor orders, and control the platform.

## Tech Stack

- **Frontend Framework**: React (v19.1.1)
- **Routing**: React Router DOM (v7.7.1)
- **UI Framework**: React Bootstrap (v2.10.10) with Bootstrap (v5.3.7)
- **State Management**: React Context API
- **Notifications**: Notyf (v3.10.0) and SweetAlert2 (v11.22.2)
- **Testing Libraries**: Jest, React Testing Library
- **Development Environment**: Create React App

## Project Structure

```
src/
  ├── App.js                 # Main application component and routing
  ├── index.js               # Application entry point
  ├── index.css              # Global styles
  ├── components/            # Reusable UI components
  │   ├── AdminLanding.js    # Admin dashboard component
  │   ├── AppNavbar.js       # Navigation bar component
  │   ├── ProductCard.js     # Product display component
  │   └── ...
  ├── context/
  │   └── UserContext.js     # User authentication context
  └── pages/                 # Main application pages
      ├── Home.js            # Home page (different for admin/user)
      ├── Login.js           # User login
      ├── Register.js        # User registration
      ├── Products.js        # Products listing page
      ├── Cart.js            # Shopping cart
      └── ...
```

## Features

### User Features

- User registration and authentication
- Browse active products
- Add products to cart
- Manage shopping cart
- Place orders
- View order history
- Update profile information

### Admin Features

- Admin dashboard
- Product management (add, update, activate/deactivate)
- View and manage all orders
- Monitor sales and inventory

## Authentication System

The authentication system uses JSON Web Tokens (JWT) stored in local storage. The `UserContext` provides user information throughout the application.

### Authentication Flow

1. User logs in via the `/login` endpoint
2. Backend validates credentials and returns a JWT token
3. Frontend stores the token in local storage
4. The UserContext is updated with user details
5. Protected routes check for authentication status

## User Roles

The application has two main roles:

1. **Regular Users**

   - Can browse products
   - Can manage their own cart
   - Can place and view their orders
   - Can update their profile

2. **Administrators**
   - Have access to admin dashboard
   - Can manage all products (add, edit, activate/deactivate)
   - Can view and manage all orders
   - Have additional management features

## Components

### Core Components

#### AppNavbar

The navigation bar that adapts based on user role (admin/regular user) with different styling and menu options.

#### ProductCard

Displays individual product information with add-to-cart functionality for regular users.

#### AdminProductCard

An enhanced product card with admin functions like editing and toggling product visibility.

#### CartItemCard

Displays items in the user's shopping cart with quantity control.

#### FeaturedProducts

Showcases highlighted products on the homepage.

#### Footer

The site footer with links and copyright information.

### Admin Components

#### AdminLanding

The admin dashboard with quick access to management features.

#### AdminProductsView

Interface for administrators to manage all products.

#### OrdersAdminView

Interface for administrators to view and manage all customer orders.

#### UpdateProductModal

Modal for editing product information.

### User Components

#### HomeLanding

The homepage display for regular users.

#### ProductsView

Product browsing interface for regular users.

#### UserOrders

Interface for users to view their order history.

## Pages

### Authentication Pages

#### Login

Handles user authentication with email and password.

#### Register

Handles new user registration with form validation.

#### Logout

Handles user logout by clearing authentication tokens.

### User Pages

#### Home

Landing page that shows different content based on user role.

#### Products

Displays products with filtering options.

#### Cart

Displays the user's shopping cart with checkout functionality.

#### Orders

Shows the user's order history.

#### Profile

Allows users to view and update their profile information.

### Admin Pages

#### CreateProduct

Interface for adding new products to the catalog.

#### ManageOrder

Detailed view for managing a specific order.

## API Integration

The application integrates with a backend API using environment variables to manage the API endpoint. All API calls use the `fetch` API with appropriate headers for authentication when needed.

### Key API Endpoints

- **User Authentication**: `/users/login`, `/users/register`
- **User Management**: `/users/details`
- **Products**: `/products/all`, `/products/active`
- **Cart Management**: `/cart/get-cart`, `/cart/add-to-cart`
- **Orders**: `/orders/checkout`, `/orders/all-orders`

## Getting Started

### Prerequisites

- Node.js (recommended latest LTS version)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env` file with the following variables:
   ```
   REACT_APP_API_BASE_URL=your_api_endpoint
   ```
4. Start the development server:
   ```
   npm start
   ```

### Environment Variables

- `REACT_APP_API_BASE_URL`: Base URL for the backend API

## Deployment

The application can be built for production using:

```
npm run build
```

This creates an optimized build in the `build` folder that can be deployed to any static hosting service.

### Recommended Hosting Options

- Netlify
- Vercel
- AWS Amplify
- GitHub Pages
