

import { BrowserRouter, Routes, Route } from "react-router-dom";

import AuthProvider from "./context/AuthContext";

import Login from "./components/Login";
import ProtectedRoute from "./components/ProtectedRoute";

import Unauthorized from "./components/Unauthorized";

import Dashboard from "./pages/Dashboard";
import UserManagement from "./pages/UserManagement";
import EmployeeList from "./pages/EmployeeList";
import MyProfile from "./pages/MyProfile";

import "./App.css";
import RoleBasedRoute from "./components/RoleBasedroute";

function App() {

    return (

        <BrowserRouter>

            <AuthProvider>

                <Routes>

                    {/* Login */}
                    <Route path="/" element={<Login />} />

                    {/* All logged-in users */}
                    <Route element={<ProtectedRoute />}>

                        <Route
                            path="/dashboard"
                            element={<Dashboard />}
                        />

                        <Route
                            path="/profile"
                            element={<MyProfile />}
                        />

                        {/* Admin Only */}
                        <Route element={<RoleBasedRoute
                        
                        role="Admin" />}>

                            <Route
                                path="/users"
                                element={<UserManagement />}
                            />

                            <Route
                                path="/employees"
                                element={<EmployeeList />}
                            />

                        </Route>

                    </Route>

                    {/* Unauthorized */}
                    <Route
                        path="/unauthorized"
                        element={<Unauthorized />}
                    />

                </Routes>

            </AuthProvider>

        </BrowserRouter>
    );
}

export default App;
