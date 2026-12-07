
"use client";

import { FirebaseError } from "firebase/app";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import Button from "./Button";
import FormGroup from "./label&input";
import Heading from "./Heading";
import Input from "./Input";
import PasswordInput from "./Passinput";
import SocialButton from "./socialmediabutton";

import { useRouter } from "next/navigation";

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";

import { auth } from "@/lib/firebase";

// ==============================
// LOGIN PAGE
// ==============================

export function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [emailError, setEmailError] = useState("");

  function handleEmailChange(value: string) {
    setEmail(value);
    setMessage("");
    setEmailError("");
  }

  // EMAIL AND PASSWORD LOGIN
  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage("");
    setEmailError("");

    try {
      await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      // Go to the movie website after successful login
      router.replace("/home");

    } catch (error) {
      if (error instanceof FirebaseError) {
        setEmailError(
          error.code === "auth/invalid-credential"
            ? "Incorrect email or password. Please try again."
            : `Login failed: ${error.code}`
        );
      } else {
        setEmailError("Something went wrong. Please try again.");
      }
    }
  }

  // GOOGLE LOGIN
  async function handleGoogleLogin() {
    setMessage("");
    setEmailError("");

    try {
      const provider = new GoogleAuthProvider();

      await signInWithPopup(auth, provider);

      // Go to the movie website after Google login
      router.replace("/home");

    } catch (error) {
      if (error instanceof FirebaseError) {
        setEmailError(`Google login failed: ${error.code}`);
      } else {
        setEmailError("Google login failed. Please try again.");
      }
    }
  }

  return (
    <main className="page-shell">
      <section className="auth-card">

        {/* LOGO */}
        <div className="brand-mark">
          <img src="/lightning.jfif" alt="Logo" />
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
              required
            />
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
              setEmailError("");
            }}
          />

          {/* ERROR MESSAGE */}
          {emailError && (
            <p className="input-error" role="alert">
              {emailError}
            </p>
          )}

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
          <SocialButton
            provider="google"
            onClick={handleGoogleLogin}
            >
            Continue with Google
          </SocialButton>

          <SocialButton provider="apple">
            Continue with Apple
          </SocialButton>

        </div>

        {/* FOOTER */}
        <p className="auth-footer">
          Don't have an account yet?{" "}
          <Link href="/signup">Sign up</Link>
        </p>

      </section>
    </main>
  );
}


// ==============================
// SIGNUP PAGE
// ==============================

export function Signup() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [dob, setDob] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  // CREATE ACCOUNT
  async function handleSignup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage("");

    if (password !== confirmPassword) {
      setMessage("Passwords must match.");
      return;
    }

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    try {
      const cred = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      await updateProfile(cred.user, {
        displayName: fullName,
      });

      // Go to the movie website after successful signup
      router.replace("/home");

    } catch (error) {
      if (error instanceof FirebaseError) {
        switch (error.code) {
          case "auth/email-already-in-use":
            setMessage("This email already has an account. Please log in.");
            break;

          case "auth/weak-password":
            setMessage("Please choose a stronger password.");
            break;

          case "auth/invalid-email":
            setMessage("Please enter a valid email address.");
            break;

          case "auth/operation-not-allowed":
            setMessage(
              "Email and password authentication is not enabled in Firebase."
            );
            break;

          default:
            setMessage(`Firebase error: ${error.code}`);
        }
      } else {
        setMessage("Something went wrong. Please try again.");
      }
    }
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
            Create Account
          </Button>

        </form>

        {/* FOOTER */}
        <p className="auth-footer">
          Already have an account?{" "}
          <Link href="/login">Login</Link>
        </p>

      </section>
    </main>
  );
}
