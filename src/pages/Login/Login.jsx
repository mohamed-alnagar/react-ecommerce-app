import { useState } from "react"
import { useNavigate } from "react-router-dom";
import "./Login.css"
import Register from "../Register/Register";  
import { Link } from "react-router-dom";
function Login() {

const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
   const handleSubmit = (e) => {
    e.preventDefault();
    // Validation simple
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    // Fake login (replace with API call)
    if (email === "admin@example.com" && password === "123456") {
      setError("");
      alert("Login successful!");
      navigate("/"); // Redirect to home
    } else {
      setError("Invalid email or password");
    }
  };
 return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>
        {error && <p className="error">{error}</p>}

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
      <p className="login-register-link">
        Don't have an account?{" "}
        <Link to="/register" className="link" >Register here</Link>
      </p>
    </div>
  );
}

export default Login;
