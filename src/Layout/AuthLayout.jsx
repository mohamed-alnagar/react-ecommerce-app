import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div className="auth-container">
      <Outlet /> {/* Login, Register */}
    </div>
  );
}

export default AuthLayout;
