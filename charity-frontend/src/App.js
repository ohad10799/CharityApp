import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import WelcomePage from "./pages/WelcomePage";
import Search from "./pages/Search";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CharityDetails from "./pages/CharityDetails"; // ← זה המקום הנכון

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/search" element={<Search />} />

        {/* ← זה הנתיב החדש למסך פרטי עמותה */}
        <Route path="/charities/:id" element={<CharityDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
