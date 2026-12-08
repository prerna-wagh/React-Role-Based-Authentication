import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Logout from "./Logout";

function Employee(){
    const{user}=useContext(AuthContext);
    return(
        <div>

            <h1>Employee Page</h1>
            <h2>Welcome Employee</h2>
            <p>Email:{user.email}</p>
            <h3>Employee Features</h3>
            <ul>
                <li>View profile</li>
                <li>View Task</li>
                <li>Update Personal details</li>


            </ul>
        <Logout/>
        </div>
    )
}
export default Employee;