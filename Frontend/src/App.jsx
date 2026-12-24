import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import HomePage from "./pages/HomePage.jsx";
import CatalogPage from "./pages/CatalogPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import WishlistPage, { WishlistProvider } from "./pages/WishlistPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import { currentUser, logout } from "./auth.js";

export default function App() {
  const [user, setUser] = useState(currentUser());

  function handleLogout() {
    logout();
    setUser(null);
  }

  return (
    <WishlistProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout user={user} />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route
              path="/login"
              element={
                user ? (
                  <Navigate to="/profile" replace />
                ) : (
                  <LoginPage onLogin={setUser} />
                )
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute user={user}>
                  <ProfilePage
                    user={user}
                    onLogout={handleLogout}
                    onUpdate={setUser}
                  />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </WishlistProvider>
  );
}
