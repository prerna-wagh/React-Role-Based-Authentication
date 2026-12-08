
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Logout from "../components/Logout";


function Admin() {

    const { user } = useContext(AuthContext);

    return (
        <div>
            <h1>Admin Page</h1>

            <h2>Welcome Admin!</h2>

            <p>Email: {user.email}</p>

            <h3>Admin Features</h3>

            <ul>
                <li>Manage Employees</li>
                <li>View All Employees</li>
                <li>Manage Users</li>
                <li>View Reports</li>
            </ul>

            <Logout/>

        </div>
    );
}

export default Admin;
