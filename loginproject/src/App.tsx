
import { useState, type FormEvent } from "react";
import { Link, Navigate, Route, Routes } from "react-router-dom";

import lightningLogo from "./assets/lightning.jfif";

import Button from "./components/Button";
import FormGroup from "./components/label&input";
import Heading from "./components/Heading";
import Input from "./components/Input";
import PasswordInput from "./components/Passinput";
import SocialButton from "./components/socialmediabutton";

// LOGIN PAGE
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [emailError, setEmailError] = useState("");

  // Check whether the email is correct
  function validateEmail(value: string) {
    const isValid =
      value.trim().toLowerCase() === "william@gmail.com";

    if (!isValid) {
      setEmailError(
        "No account found with this email, please sign up."
      );
      return false;
    }

    setEmailError("");
    return true;
  }

  // Handle email changes
  function handleEmailChange(value: string) {
    setEmail(value);
    setMessage("");

    // Remove the error immediately when the correct email is entered
    if (value.trim().toLowerCase() === "william@gmail.com") {
      setEmailError("");
    }
  }

  // Handle login submission
  function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const isValid = validateEmail(email);

    if (!isValid) {
      setMessage("");
      return;
    }

    setMessage(
      "Login form submitted. Authentication is not connected yet."
    );
  }

  return (
    <main className="page-shell">
      <section className="auth-card">

        {/* LOGO */}
        <div className="brand-mark">
          <img src={lightningLogo} alt="Logo" />
        </div>

        <Heading>Login</Heading>

        <p className="auth-subtitle">
          Enter your details to login.
        </p>

        {/* LOGIN FORM */}
        <form className="auth-form" onSubmit={handleLogin}>

          {/* EMAIL */}
          <FormGroup label="Email" htmlFor="login-email">
            <Input
              id="login-email"
              type="email"
              placeholder="Enter your Email"
              value={email}
              className={emailError ? "field-input--error" : ""}
              onChange={(e) => handleEmailChange(e.target.value)}
              onBlur={(e) => validateEmail(e.target.value)}
              required
            />

            {emailError && (
              <p className="input-error" role="alert">
                {emailError}
              </p>
            )}
          </FormGroup>

          {/* PASSWORD LABEL */}
          <div className="label-row">
            <label
              className="field-label"
              htmlFor="login-password"
            >
              Password
            </label>

            <a href="#forgot-password" className="text-link">
              Forgot Password?
            </a>
          </div>

          {/* PASSWORD INPUT */}
          <PasswordInput
            id="login-password"
            placeholder="Enter your password"
            value={password}
            onChange={(value) => {
              setPassword(value);
              setMessage("");
            }}
          />

          {/* SUCCESS MESSAGE */}
          {message && (
            <p className="form-message" role="status">
              {message}
            </p>
          )}

          {/* LOGIN BUTTON */}
          <Button type="submit">
            Login
          </Button>

        </form>

        {/* DIVIDER */}
        <div className="divider">
          <span>or</span>
        </div>

        {/* SOCIAL LOGIN */}
        <div className="social-stack">

          <SocialButton provider="google">
            Continue with Google
          </SocialButton>

          <SocialButton provider="apple">
            Continue with Apple
          </SocialButton>

        </div>

        {/* FOOTER */}
        <p className="auth-footer">
          Don't have an account yet?{" "}
          <Link to="/signup">Sign up</Link>
        </p>

      </section>
    </main>
  );
}


// SIGNUP PAGE
function Signup() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [dob, setDob] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleSignup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (password !== confirmPassword) {
      setMessage("Passwords must match.");
      return;
    }

    if (password.length < 8) {
      setMessage(
        "Password must contain at least 8 characters."
      );
      return;
    }

    setMessage("Signup form submitted successfully.");
  }

  return (
    <main className="page-shell">
      <section className="auth-card signup-card">

        <Heading>Create Account</Heading>

        <p className="auth-subtitle">
          Fill in the following information.
        </p>

        {/* SIGNUP FORM */}
        <form className="auth-form" onSubmit={handleSignup}>

          {/* FULL NAME */}
          <FormGroup label="Full Name" htmlFor="full-name">
            <Input
              id="full-name"
              type="text"
              placeholder="Enter your Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </FormGroup>

          {/* EMAIL */}
          <FormGroup label="Email" htmlFor="signup-email">
            <Input
              id="signup-email"
              type="email"
              placeholder="Enter your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </FormGroup>

          {/* DATE OF BIRTH */}
          <FormGroup label="Date of Birth" htmlFor="dob">
            <Input
              id="dob"
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              required
            />
          </FormGroup>

          {/* PASSWORD */}
          <FormGroup label="Password" htmlFor="signup-password">
            <PasswordInput
              id="signup-password"
              placeholder="Enter your Password"
              value={password}
              onChange={setPassword}
            />
          </FormGroup>

          {/* CONFIRM PASSWORD */}
          <FormGroup
            label="Confirm Password"
            htmlFor="confirm-password"
          >
            <PasswordInput
              id="confirm-password"
              placeholder="Confirm your Password"
              value={confirmPassword}
              onChange={setConfirmPassword}
            />
          </FormGroup>

          {/* VALIDATION MESSAGE */}
          {message && (
            <p className="form-message" role="alert">
              {message}
            </p>
          )}

          {/* SAVE BUTTON */}
          <Button type="submit">
            Save
          </Button>

        </form>

        {/* FOOTER */}
        <p className="auth-footer">
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>

      </section>
    </main>
  );
}


// ROUTING
function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/signup"
        element={<Signup />}
      />

      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />
    </Routes>
  );
}

export default App;
