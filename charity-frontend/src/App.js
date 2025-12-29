import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// דפים קיימים
import WelcomePage from "./pages/WelcomePage";
import Search from "./pages/Search";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CharityDetails from "./pages/CharityDetails";

// דפים של המנהל
import ManagerLogin from "./pages/ManagerLogin";
import ManagerRegister from "./pages/ManagerRegister";
import ManagerSearch from "./pages/ManagerSearch"; // <-- הוספנו את זה (1)

function App() {
  return (
    <Router>
      <Routes>
        {/* נתיבים ללקוחות */}
        <Route path="/" element={<WelcomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/search" element={<Search />} />
        <Route path="/charities/:id" element={<CharityDetails />} />

        {/* נתיבים למנהלים */}
        <Route path="/manager-login" element={<ManagerLogin />} />
        <Route path="/manager-register" element={<ManagerRegister />} />

        {/* הדף החדש של המנהל אחרי התחברות */}
        <Route path="/manager-search" element={<ManagerSearch />} /> {/* <-- הוספנו את זה (2) */}

      </Routes>
    </Router>
  );
}

export default App;