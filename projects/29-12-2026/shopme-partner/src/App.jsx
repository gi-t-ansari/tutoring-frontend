import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Dashboard, Products, SignIn, SignUp } from "./pages";
import { AppLayout, AuthLayout } from "./layout";

const UserLoggedIn = () => !!localStorage.getItem("isLoggedIn");

const ProtectedRoute = (check, to) => {};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="signin" element={<SignIn />} />
          <Route path="signup" element={<SignUp />} />
        </Route>

        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="products" element={<Products />} />
        </Route>

        <Route path="*" element={UserLoggedIn() ? <Dashboard /> : <SignIn />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
