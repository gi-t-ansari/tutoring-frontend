import { BrowserRouter, Routes, Route } from "react-router-dom";
import {
  About,
  Cart,
  ContactUs,
  Faqs,
  Home,
  Orders,
  Privacy,
  Profile,
  SignIn,
  SignUp,
  Terms,
  Wallet,
} from "./pages";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="profile" element={<Profile />} />
        <Route path="cart" element={<Cart />} />
        <Route path="orders" element={<Orders />} />
        <Route path="wallet" element={<Wallet />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="about" element={<About />} />
        <Route path="faqs" element={<Faqs />} />
        <Route path="contact-us" element={<ContactUs />} />
        <Route path="signin" element={<SignIn />} />
        <Route path="signup" element={<SignUp />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
