import { useState } from "react";
import { auth, googleProvider, githubProvider } from "./firebase";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup
} from "firebase/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signupEmail = async () => {
    await createUserWithEmailAndPassword(auth, email, password);
    alert("Email signup success");
  };

  const loginEmail = async () => {
    await signInWithEmailAndPassword(auth, email, password);
    alert("Email login success");
  };

  const loginGoogle = async () => {
    await signInWithPopup(auth, googleProvider);
    alert("Google login success");
  };

  const loginGithub = async () => {
    await signInWithPopup(auth, githubProvider);
    alert("GitHub login success");
  };

  return (
    <div>
      <h2>Firebase Auth</h2>

      <input
        type="email"
        placeholder="Email"
        onChange={e => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={e => setPassword(e.target.value)}
      />

      <br />

      <button onClick={signupEmail}>Sign Up (Email)</button>
      <button onClick={loginEmail}>Login (Email)</button>

      <hr />

      <button onClick={loginGoogle}>Login with Google</button>
      <button onClick={loginGithub}>Login with GitHub</button>
    </div>
  );
}
