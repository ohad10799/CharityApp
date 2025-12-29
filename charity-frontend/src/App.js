import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// דפים קיימים
import WelcomePage from "./pages/WelcomePage";
import Search from "./pages/Search";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CharityDetails from "./pages/CharityDetails";

// --- הוספת הייבוא לדפים החדשים של המנהל ---
import ManagerLogin from "./pages/ManagerLogin";
import ManagerRegister from "./pages/ManagerRegister";
// הערה: אם עדיין לא יצרת את דף הדשבורד, אל תוסיף את השורה הבאה עדיין כדי לא לקבל שגיאה
// import ManagerDashboard from "./pages/ManagerDashboard";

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

        {/* --- נתיבים למנהלים (החדשים) --- */}
        <Route path="/manager-login" element={<ManagerLogin />} />
        <Route path="/manager-register" element={<ManagerRegister />} />

        {/* נתיב לדשבורד מנהל - תוסיף את זה רק כשיש לך את הקובץ מוכן */}
        {/* <Route path="/manager-dashboard" element={<ManagerDashboard />} /> */}

      </Routes>
    </Router>
  );
}

export default App;