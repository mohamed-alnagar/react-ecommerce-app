import { useRef, useState } from "react";
import "./Register.css";
import { useNavigate } from "react-router-dom";

function Register() {
  const usernameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const confirmPasswordRef = useRef(null);
  const phoneRef = useRef(null);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const username = usernameRef.current.value.trim();
    const email = emailRef.current.value.trim();
    const password = passwordRef.current.value;
    const confirmPassword = confirmPasswordRef.current.value;
    const phone = phoneRef.current.value.trim();

    // Validation
    if (!username || !email || !password || !confirmPassword || !phone) {
      setError("Please fill in all fields");
      setSuccess("");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setSuccess("");
      return;
    }

    setError("");
    setSuccess("");

    const userData = { username, email, password, phone };
    setLoading(true);

    fetch("https://fakestoreapi.com/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    })
      .then(() => {
        setSuccess("Registration successful! Redirecting to login...");
        // Reset all fields
        usernameRef.current.value = "";
        emailRef.current.value = "";
        passwordRef.current.value = "";
        confirmPasswordRef.current.value = "";
        phoneRef.current.value = "";
        // Redirect to login after 1.5 seconds
        setTimeout(() => navigate("/login"), 1500);
      })
      .catch((err) => {
        console.error(err);
        setError("Registration failed!");
      })
      .finally(() => setLoading(false));
  }

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <h1>Register</h1>
        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}

        <label htmlFor="username">
          Username<span className="required">*</span>
        </label>
        <input type="text" id="username" ref={usernameRef} disabled={loading} />

        <label htmlFor="email">
          Email<span className="required">*</span>
        </label>
        <input type="email" id="email" ref={emailRef} disabled={loading} />

        <label htmlFor="password">
          Password<span className="required">*</span>
        </label>
        <input type="password" id="password" ref={passwordRef} minLength={6} disabled={loading} />

        <label htmlFor="confirmPassword">
          Confirm Password<span className="required">*</span>
        </label>
        <input type="password" id="confirmPassword" ref={confirmPasswordRef} disabled={loading} />

        <label htmlFor="phone">
          Phone<span className="required">*</span>
        </label>
        <input type="tel" id="phone" ref={phoneRef} disabled={loading} />

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
}

export default Register;
