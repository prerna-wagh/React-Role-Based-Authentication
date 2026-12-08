
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";

function Dashboard() {

    const { user } = useContext(AuthContext);

    return (
        <div className="page-container">

            <Navbar />

            <div className="dashboard-content">

                <h1>Welcome to Dashboard</h1>

                <h2>Hello, {user.email}</h2>

                <p>
                    Your Role: <strong>{user.role}</strong>
                </p>

                <p>
                    Welcome to your application dashboard.
                </p>

            </div>

        </div>
    );
}

export default Dashboard;
