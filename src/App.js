import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from './Login';
import Register from './Register';
import UserPage from './UserPage';
import AdminFeedbackPage from './AdminFeedbackPage';
import AccountPage from './AccountPage';
import AdminUserPage from './AdminUserPage';
function App() {
  return (
     <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/user" element={<UserPage />} />
        <Route path="/admin" element={<AdminFeedbackPage />} />
        <Route path="/about" element={<AccountPage />} />
        <Route path="/adminuser" element={<AdminUserPage />} />

        
        
      </Routes>
    </Router>

  );
}

export default App;
