
import { createContext, useState } from "react";

export const AuthContext = createContext();

function AuthProvider({ children }) {

    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const users = [
        {
            email: "admin@gmail.com",
            password: "12345",
            role: "Admin"
        },
        {
            email: "employee@gmail.com",
            password: "12345",
            role: "Employee"
        }
    ];

    const login = (email, password) => {

        const validUser = users.find(
            (u) => u.email === email && u.password === password
        );

        if (validUser) {

            const userData = {
                email: validUser.email,
                role: validUser.role
            };

            localStorage.setItem("user", JSON.stringify(userData));

            setUser(userData);

            return true;
        }

        return false;
    };

    const logout = () => {

        localStorage.removeItem("user");

        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;
