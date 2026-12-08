import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";

function MyProfile(){
    const{user}=useContext(AuthContext);
    return(
        <div className="page-container">
            <Navbar/>
            <div className="dashboard-content">

                <h1>My Profile</h1>
                <h3>User Information</h3>
                <p>Email:{user.email}</p>
                <p>Role:{user.role}</p>
            </div>

        </div>
    );
}
export default MyProfile;