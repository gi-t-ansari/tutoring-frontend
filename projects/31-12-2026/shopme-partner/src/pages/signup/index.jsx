import React from "react";
import { NormalInput, PasswordInput } from "../../components/InputTypes";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { SignupApi } from "../../api/SignupApi";

const schema = yup.object({
  email: yup
    .string()
    .trim()
    .required("Email is required.")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Please enter valid email.",
    ),

  password: yup
    .string()
    .trim()
    .required("Password is required.")
    .min(8, "Password must be at least 8 characters.")
    .max(20, "Password must not be more than 20 characters.")
    .matches(/[A-Z]/, "Password must include a capital letter.")
    .matches(/[a-z]/, "Password must include a small letter.")
    .matches(/[0-9]/, "Password must include a number.")
    .matches(/[^A-Za-z0-9]/, "Password must include a special character."),

  confirmPassword: yup
    .string()
    .trim()
    .required("Confirm password is required.")
    .oneOf([yup.ref("password")], "Passwords must match."),
});

const Signup = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ resolver: yupResolver(schema) });

  const navigate = useNavigate();

  const handleSignUp = async (data) => {
    const response = await SignupApi({ ...data, role: 2 });

    if (response === "success") {
      navigate("/signin");
      reset();
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-center items-center">
      <form
        className="flex flex-col gap-3 w-2/3 lg:w-3/4 max-sm:w-full"
        onSubmit={handleSubmit(handleSignUp)}
      >
        <h1 className="text-3xl text-left font-bold mb-4">SignUp</h1>
        <NormalInput
          id="email"
          type="email"
          placeholder="Enter email"
          label="Email"
          register={register}
          hasError={errors?.email}
          errorText={errors?.email?.message}
          required
        />
        <PasswordInput
          id="password"
          placeholder="Enter password"
          label="Password"
          register={register}
          hasError={errors?.password}
          errorText={errors?.password?.message}
          required
        />
        <PasswordInput
          id="confirmPassword"
          placeholder="Enter confirm password"
          label="Confirm Password"
          register={register}
          hasError={errors?.password}
          errorText={errors?.password?.message}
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
            <span className="font-semibold cursor-pointer text-[#ff6255]">
              SignIn
            </span>
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;
