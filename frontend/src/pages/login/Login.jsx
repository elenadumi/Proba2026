import "../sign_up/SignUp.css";
import "./Login.css";
import { useState } from "react";
import InputObrazznic from "../sign_up/input/input.jsx";
import emailImage from "../../assets/email.png";
import passwordImage from "../../assets/password.png";

export default function LoginPage({ setPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      setError("Completează toate câmpurile");
      return;
    }
    setError("");
    console.log(email, password);
  };

  return (
    <div className="signup-container login-container">
      <div className="title-wrapper">
        <p>Bine ai revenit influencer IT!</p>
      </div>
      <div className="inputs-wrapper login-inputs">
        <InputObrazznic text={"E-mail"} image={emailImage} setThing={setEmail} />
        <InputObrazznic text={"Password"} image={passwordImage} setThing={setPassword} />
      </div>
      {error && <p className="login-error">{error}</p>}
      <div className="button-wrapper">
        <button onClick={handleLogin}>Log in</button>
      </div>
      <div className="login-links">
        <a>Forgot password</a>
        <p>
          No account? Press here to{" "}
          <a onClick={() => setPage("register")}>sign up</a>
        </p>
      </div>
    </div>
  );
}