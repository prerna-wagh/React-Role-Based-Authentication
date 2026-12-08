
import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import Logout from "./Logout";

function Navbar() {

    const { user } = useContext(AuthContext);

    return (
        <nav className="navbar">

            <h2>My Application</h2>

            <div className="nav-links">

                <Link to="/dashboard">Dashboard</Link>

                {user.role === "Admin" && (
                    <>
                        <Link to="/users">User Management</Link>

                        <Link to="/employees">Employee List</Link>
                    </>
                )}

                <Link to="/profile">My Profile</Link>

                <Logout />

            </div>

        </nav>
    );
}

export default Navbar;
