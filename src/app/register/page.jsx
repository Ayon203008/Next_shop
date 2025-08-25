"use client"
import React from "react";
import LoginLOttie from '../../../public/Login.json'
import Lottie from "lottie-react";
import { registerUser } from "../actions/auth/registerUser";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
export default function Register() {

  const router = useRouter()

const handleRegister = async (e) => {
  e.preventDefault();

  const name = e.target.name.value;
  const email = e.target.email.value;
  const password = e.target.password.value;

  // server action call করার সময় object পাঠাতে হবে
  const response = await registerUser({ name, email, password });

  if (response.success) {
    toast.success(response.message);
    router.push("/login")
  } else {
    alert("Error: " + response.message);
  }
};

  return (
    <div>
      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <div className="text-center lg:text-left">
            <Lottie animationData={LoginLOttie}></Lottie>
          </div>
          <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <h1 className="text-5xl font-bold text-center pt-5">Register Now!</h1>
            <div className="card-body">
              <form onSubmit={handleRegister} className="fieldset">
                <label className="label">Name</label>
                <input type="text" className="input" name="name" placeholder="Name" />
                <label className="label">Email</label>
                <input type="email" className="input" name="email" placeholder="Email" />
                <label className="label">Password</label>
                <input
                  type="password"
                  className="input"
                  placeholder="Password"
                  name="password"
                />
                <div>
                  <a className="link link-hover">Forgot password?</a>
                </div>
                <button className="btn btn-primary mt-4">Register</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
