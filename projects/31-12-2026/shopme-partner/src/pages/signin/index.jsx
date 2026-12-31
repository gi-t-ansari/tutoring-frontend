import React from "react";
import { NormalInput, PasswordInput } from "../../components/InputTypes";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { BASE_URL } from "../../utils/constants";
import { SigninApi } from "../../api/SigninApi";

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
});

const SignIn = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ resolver: yupResolver(schema) });

  const navigate = useNavigate();

  const handleSignIn = async (data) => {
    const response = await SigninApi(data);

    if (response === "success") {
      navigate("/");
      reset();
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-center items-center">
      <form
        className="flex flex-col gap-3 w-2/3 lg:w-3/4 max-sm:w-full"
        onSubmit={handleSubmit(handleSignIn)}
      >
        <h1 className="text-3xl text-left font-bold mb-4">SignIn</h1>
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
        <button
          type="submit"
          className="w-full mt-4 bg-[#ff6255] text-white text-lg font-semibold rounded-full cursor-pointer py-2"
        >
          SignIn
        </button>
        <p className="flex justify-center gap-1">
          <span className="text-base">Don’t have an account? </span>
          <Link to={"/signup"}>
            <span className="font-semibold cursor-pointer text-[#ff6255]">
              SignUp
            </span>
          </Link>
        </p>
      </form>
    </div>
  );
};

export default SignIn;
