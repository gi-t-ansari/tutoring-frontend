import { lazy, Suspense } from "react";
import CircularProgress from "../components/CircularProgress";

const LazySignIn = lazy(() => import("./signin"));
const LazySignUp = lazy(() => import("./signup"));
const LazyHome = lazy(() => import("./home"));
const LazyCart = lazy(() => import("./cart"));
const LazyOrders = lazy(() => import("./orders"));
const LazyWallet = lazy(() => import("./wallet"));
const LazyProfile = lazy(() => import("./profile"));
const LazyTerms = lazy(() => import("./terms"));
const LazyPrivacy = lazy(() => import("./privacy"));
const LazyAbout = lazy(() => import("./about"));
const LazyFaqs = lazy(() => import("./faqs"));
const LazyContactUs = lazy(() => import("./contact-us"));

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

export const Home = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyHome {...props} />
  </Suspense>
);

export const Cart = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyCart {...props} />
  </Suspense>
);

export const Orders = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyOrders {...props} />
  </Suspense>
);

export const Wallet = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyWallet {...props} />
  </Suspense>
);

export const Profile = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyProfile {...props} />
  </Suspense>
);

export const Terms = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyTerms {...props} />
  </Suspense>
);

export const Privacy = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyPrivacy {...props} />
  </Suspense>
);

export const About = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyAbout {...props} />
  </Suspense>
);

export const Faqs = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyFaqs {...props} />
  </Suspense>
);

export const ContactUs = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyContactUs {...props} />
  </Suspense>
);
