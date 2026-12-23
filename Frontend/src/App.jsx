import { useState } from "react";
import LoginPage from "./pages/LoginPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import { currentUser, logout } from "./auth.js";

export default function App() {
  const [user, setUser] = useState(currentUser());

  if (user) {
    return (
      <ProfilePage
        user={user}
        onLogout={() => {
          logout();
          setUser(null);
        }}
      />
    );
  }

  return <LoginPage onLogin={setUser} />;
}
