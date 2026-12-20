// export { default as SignIn } from "./signin";
// export { default as SignUp } from "./signup";

export { default as Home } from "./home";
export { default as Cart } from "./cart";
export { default as Orders } from "./orders";
export { default as Wallet } from "./wallet";
export { default as Profile } from "./profile";
export { default as Terms } from "./terms";
export { default as About } from "./about";
export { default as Privacy } from "./privacy";
export { default as Faqs } from "./faqs";

import { lazy, Suspense } from "react";
import CircularProgress from "../components/CircularProgress";

const LazySignIn = lazy(() => import("./signin"));
const LazySignUp = lazy(() => import("./signup"));

export const SignIn = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazySignIn {...props} />
  </Suspense>
);

export const SignUp = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazySignUp {...props} />
  </Suspense>
);
