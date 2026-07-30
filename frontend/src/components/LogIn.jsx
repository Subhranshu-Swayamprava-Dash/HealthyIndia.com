import React, { useState, useContext } from "react";
import { assets } from "../photos/assets";
import { StoreContext } from "../context/StoreContext";
import axios from "axios";

const LogIn = ({ setShowLogin }) => {
  const [currState, setCurrState] = useState("Log-In");
  const { url, setToken } = useContext(StoreContext);

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const onLogin = async (event) => {
    event.preventDefault();

    let newUrl = url;
    if (currState === "Log-In") {
      newUrl += "/api/user/login";
    } else {
      newUrl += "/api/user/register";
    }

    const response = await axios.post(newUrl, data);

    if (response.data.success) {
      setToken(response.data.token);
      localStorage.setItem("token", response.data.token);
      setShowLogin(false);
    } else {
      alert(response.data.message);
    }
  };

  return (
    <div className="absolute inset-0 z-10 bg-black/60 grid">
      <form
        onSubmit={onLogin}
        className="w-[max(23vw,330px)] bg-white p-6 rounded-xl flex flex-col gap-6 place-self-center text-sm border shadow-[25px_25px_60px_rgba(0,134,255,0.35)]
"
      >
       
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-[#24393f]">{currState}</h2>
          <img
            src={assets.cross_icon}
            alt="close"
            className="w-4 cursor-pointer"
            onClick={() => setShowLogin(false)}
          />
        </div>

        
        <div className="flex flex-col gap-3">
          {currState !== "Log-In" && (
            <input
              type="text"
              name="name"
              value={data.name}
              onChange={onChangeHandler}
              placeholder="Enter Your Name"
              className="w-full p-3 rounded-lg border border-gray-400 text-black focus:outline-none focus:border-[#24393f]"
            />
          )}

          <input
            type="email"
            name="email"
            value={data.email}
            onChange={onChangeHandler}
            placeholder="Enter Your Email"
            className="w-full p-3 rounded-lg border border-gray-400 text-black focus:outline-none focus:border-[#24393f]"
          />

          <input
            type="password"
            name="password"
            value={data.password}
            onChange={onChangeHandler}
            placeholder="Enter Your Password"
            className="w-full p-3 rounded-lg border border-gray-400 text-black focus:outline-none focus:border-[#24393f]"
          />
        </div>

       
        <button
          type="submit"
          className="w-full py-3 bg-[#3feee5] text-black rounded-lg font-bold transition hover:bg-[#24393f] hover:text-white"
        >
          {currState === "Sign-Up" ? "Create Account" : "Log-In"}
        </button>

       
        <div className="flex items-start gap-2">
          <input type="checkbox" className="mt-1" />
          <p className="text-black text-sm">
            I agree to the terms of use & privacy policy
          </p>
        </div>

       
        {currState === "Log-In" ? (
          <p className="text-black text-sm">
            Create a new account?{" "}
            <span
              className="text-[#24393f] font-medium cursor-pointer"
              onClick={() => setCurrState("Sign-Up")}
            >
              Click here
            </span>
          </p>
        ) : (
          <p className="text-black text-sm">
            Already have an account?{" "}
            <span
              className="text-[#24393f] font-medium cursor-pointer"
              onClick={() => setCurrState("Log-In")}
            >
              Sign-In here
            </span>
          </p>
        )}
      </form>
    </div>
  );
};

export default LogIn;
