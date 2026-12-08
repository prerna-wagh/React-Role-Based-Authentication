import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";

function Logout(){
    const{logout}=useContext(AuthContext);
    const navigate=useNavigate();
    const handleLogout=()=>{
        logout();
        navigate("/",{replace:true});
    };
    return(
        <button onClick={handleLogout}>
            Logout
        </button>
    );
}
export default Logout;