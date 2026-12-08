


import Navbar from "../components/Navbar";

function UserManagement() {

    return (
        <div className="page-container">

            <Navbar />

            <div className="dashboard-content">

                <h1>User Management</h1>

                <p>Welcome to User Management.</p>

                <h3>Manage Application Users</h3>

                <ul>
                    <li>Add New User</li>
                    <li>View Users</li>
                    <li>Update User Details</li>
                    <li>Delete Users</li>
                </ul>

            </div>

        </div>
    );
}

export default UserManagement;
