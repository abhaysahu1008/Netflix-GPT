import React, { useRef, useState } from "react";
import Header from "./Header";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../utils/firebase";
import { checkValidation } from "../utils/validateForm";

const Login = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState({});

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const handleForm = async () => {
    const email = emailRef.current.value;
    const password = passwordRef.current.value;
    const name = nameRef.current?.value;

    const validationErrors = isSignUp
      ? checkValidation(email, password, name)
      : checkValidation(email, password);

    setError(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      if (isSignUp) {
        const userCred = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

        await updateProfile(userCred.user, {
          displayName: name,
          photoURL:
            "https://lh3.googleusercontent.com/a/ACg8ocJYQT1jKHLkmFY-qjaNzKO-AlPKRVMMJALAQXmBI636TXl5be2l=s360-c-no",
        });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (err) {
      setError({ firebase: err.message });
    }
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <Header />

      <img
        className="absolute inset-0 h-full w-full object-cover z-0"
        src="https://assets.nflxext.com/ffe/siteui/vlv3/f86b16bf-4c16-411c-8357-22d79beed09c/web/IN-en-20251222-TRIFECTA-perspective_d4acb127-f63f-4a98-ad0b-4317b0b3e500_small.jpg"
        alt="Background"
      />

      <div className="absolute inset-0 bg-black opacity-60 z-10"></div>

      <div className="relative z-20 flex h-full items-center justify-center">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleForm();
          }}
          className="flex w-[400px] max-w-[90%] flex-col gap-4 rounded bg-black bg-opacity-60 p-8 text-white"
        >
          <h1 className="text-3xl font-bold">
            {isSignUp ? "Sign Up" : "Sign In"}
          </h1>

          {isSignUp && (
            <>
              <input
                ref={nameRef}
                type="text"
                placeholder="Name"
                className="rounded bg-gray-700 p-3"
              />
              <p className="text-red-500 text-sm">{error.name}</p>
            </>
          )}

          <input
            ref={emailRef}
            type="email"
            placeholder="Email"
            className="rounded bg-gray-700 p-3"
          />
          <p className="text-red-500 text-sm">{error.email}</p>

          <input
            ref={passwordRef}
            type="password"
            placeholder="Password"
            className="rounded bg-gray-700 p-3"
          />
          <p className="text-red-500 text-sm">{error.password}</p>

          <p className="text-red-500 text-sm">{error.firebase}</p>

          <button className="bg-red-600 p-3 rounded font-bold" type="submit">
            {isSignUp ? "Create Account" : "Login"}
          </button>

          <p
            className="cursor-pointer text-gray-400"
            onClick={() => setIsSignUp(!isSignUp)}
          >
            {isSignUp
              ? "Already have an account? Sign In"
              : "New to Netflix? Sign Up"}
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
