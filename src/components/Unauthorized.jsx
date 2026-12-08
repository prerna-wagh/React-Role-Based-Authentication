import { Link } from "react-router-dom";

function Unauthorized(){
    return(
        <div>
            <h1>403-unautorized access</h1>
            <h2>You don't have permission to access this page</h2>
            <Link to="/dashboard">
            Go to dashboard
            
            </Link>
        </div>
    );
}
export default Unauthorized;