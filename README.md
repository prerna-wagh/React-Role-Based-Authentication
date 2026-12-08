# React Role-Based Authentication

A React application that demonstrates user authentication and role-based access control using React and React Router.

## About the Project

This project allows users to log in based on their role (Admin or Employee). Each role has access to specific pages and features.

The application uses React Context API to manage authentication state and React Router to handle navigation and protected routes.

## Features

- Login functionality with email and password.
- Form validation.
- Authentication state management using Context API.
- Protected routes for authenticated users.
- Role-based access control.
- Dynamic navigation based on user role.
- Logout functionality.
- Unauthorized access handling.
- Responsive user interface.

## User Roles and Permissions

| Page | Admin | Employee |
|---|---|---|
| Dashboard | Yes | Yes |
| User Management | Yes | No |
| Employee List | Yes | No |
| My Profile | Yes | Yes |

## Technologies Used

- React.js
- JavaScript
- React Router DOM
- Context API
- HTML
- CSS
- Vite
- Local Storage

## Project Structure

```text
src/
├── components/
│   ├── Login.jsx
│   ├── Logout.jsx
│   ├── Navbar.jsx
│   ├── ProtectedRoute.jsx
│   ├── RoleBasedroute.jsx
│   └── Unauthorized.jsx
│
├── context/
│   └── AuthContext.jsx
│
├── pages/
│   ├── Admin.jsx
│   ├── Dashboard.jsx
│   ├── EmployeeList.jsx
│   ├── MyProfile.jsx
│   └── UserManagement.jsx
│
├── App.jsx
├── App.css
└── main.jsx
```

## Installation and Setup

1. Clone the repository:


git clone https://github.com/prerna-wagh/React-Role-Based-Authentication.git

2. Navigate to the project folder:


cd React-Role-Based-Authentication


3. Install dependencies:


npm install


4. Start the development server:


npm run dev


5. Open the local URL displayed in your terminal.

Learning Outcomes

Through this project, I practiced:

React functional components and hooks.

React Context API for state management.

React Router and navigation.

Protected routes.

Authentication and authorization.

Role-based access control.

Local Storage.

Author

Prerna Wagh

GitHub: prerna-wagh