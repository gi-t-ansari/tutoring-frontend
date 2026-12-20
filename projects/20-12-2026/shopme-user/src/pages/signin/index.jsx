import React from "react";
import { AuthLayout } from "../../layout";
import { NormalInput, PasswordInput } from "../../components/InputTypes";
import { Link } from "react-router-dom";

const SignIn = () => {
  return (
    <AuthLayout>
      <div className="flex-1 flex flex-col justify-center items-center">
        <form className="flex flex-col gap-3 w-2/3">
          <h1 className="text-3xl text-left font-bold mb-4">SignIn</h1>
          <NormalInput
            id="email"
            type="email"
            placeholder="Enter email"
            label="Email"
            required
          />
          <PasswordInput
            id="password"
            placeholder="Enter password"
            label="Password"
            required
          />
          <button
            type="submit"
            className="w-full mt-4 bg-[#ff6255] text-white text-lg font-semibold rounded-full cursor-pointer py-2"
          >
            SignIn
          </button>
          <p className="flex justify-center gap-1">
            <span className="text-base">Don’t have an account? </span>
            <Link to={"/signup"}>
              <span className="font-semibold cursor-pointer">SignUp</span>
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};

export default SignIn;
