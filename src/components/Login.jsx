
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const { login } = useContext(AuthContext);

    const navigate = useNavigate();

    const handleLogin = (e) => {

        e.preventDefault();

        if (!email || !password) {
            setError("Please enter email and password");
            return;
        }

        const success = login(email, password);

        if (success) {
            navigate("/dashboard", { replace: true });
        } 
        else {
            setError("Invalid email or password");
        }
    };

    return (
        <div>
            <h2>Login</h2>

            <form onSubmit={handleLogin}>

    <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
    />

    <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
    />

    <button type="submit">Login</button>

    {error && <p style={{ color: "red" }}>{error}</p>}

</form>
        </div>
    );
}

export default Login;
