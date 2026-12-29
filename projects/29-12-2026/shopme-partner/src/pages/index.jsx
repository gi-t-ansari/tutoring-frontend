import { lazy, Suspense } from "react";
import CircularProgress from "../components/CircularProgress";

const LazySignIn = lazy(() => import("./signin"));
const LazySignUp = lazy(() => import("./signup"));

const LazyDashboard = lazy(() => import("./dashboard"));
const LazyProducts = lazy(() => import("./products"));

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

export const Dashboard = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyDashboard {...props} />
  </Suspense>
);

export const Products = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyProducts {...props} />
  </Suspense>
);
