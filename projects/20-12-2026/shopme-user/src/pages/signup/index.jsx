import React from "react";
import { AuthLayout } from "../../layout";
import { NormalInput, PasswordInput } from "../../components/InputTypes";
import { Link } from "react-router-dom";

const Signup = () => {
  return (
    <AuthLayout>
      <div className="flex-1 flex flex-col justify-center items-center">
        <form className="flex flex-col gap-3 w-2/3">
          <h1 className="text-3xl text-left font-bold mb-4">SignUp</h1>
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
          <PasswordInput
            id="confirm-password"
            placeholder="Enter confirm password"
            label="Confirm Password"
            required
          />
          <button
            type="submit"
            className="w-full mt-4 bg-[#ff6255] text-white text-lg font-semibold rounded-full cursor-pointer py-2"
          >
            SignUp
          </button>
          <p className="flex justify-center gap-1">
            <span className="text-base">Already have an account? </span>
            <Link to={"/signin"}>
              <span className="font-semibold cursor-pointer">SignIn</span>
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Signup;
