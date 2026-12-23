import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import Dashboard from "./pages/Dashboard";
import MarkAttendance from "./pages/MarkAttendance";
import Profile from "./pages/Profile";
import History from "./pages/History";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AddDriverForm from "./components/driver/DriverCreateForm";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login: sidebar nahi */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        {/* Baki sagle pages: sidebar + topbar sobat */}
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/mark" element={<MarkAttendance />} />
          <Route path="/history" element={<History />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/add-driver" element={<AddDriverForm />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;