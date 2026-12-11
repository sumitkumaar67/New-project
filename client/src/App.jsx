import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import StudentHomePage from "./pages/StudentHomePage.jsx";
import MentorPage from "./pages/MentorPage.jsx";
import AdminPage from "./pages/AdminControllPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
     <Route element={<ProtectedRoute allowedRoles={["student"]} />}>
  <Route path="/home" element={<StudentHomePage />} />
</Route>

<Route element={<ProtectedRoute allowedRoles={["mentor"]} />}>
  <Route path="/mentor" element={<MentorPage />} />
</Route>

<Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
  <Route path="/admin" element={<AdminPage />} />
</Route>
    </Routes>
  );
}

export default App;