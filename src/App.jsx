import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { WishlistProvider } from './context/WishlistContext';
import { AuthProvider } from './context/AuthContext';
import MainLayout from './layouts/MainLayout';
import Splash from './pages/Splash';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Brands from './pages/Brands';
import Resources from './pages/Resources';
import About from './pages/About';
import Blog from './pages/Blog';
import Press from './pages/Press';
import Resellers from './pages/Resellers';
import Contact from './pages/Contact';
import Wishlist from './pages/Wishlist';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import EditProfile from './pages/EditProfile';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <AuthProvider>
      <WishlistProvider>
        <BrowserRouter>
          {showSplash ? (
            <Splash onComplete={() => setShowSplash(false)} />
          ) : (
            <Routes>
              <Route path="/" element={<Navigate to="/home" replace />} />
              <Route element={<MainLayout />}>
              <Route path="/home" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:id" element={<ProductDetails />} />
              <Route path="/brands" element={<Brands />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/about" element={<About />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<Blog />} />
              <Route path="/press" element={<Press />} />
              <Route path="/resellers" element={<Resellers />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/edit-profile" element={<EditProfile />} />
            </Route>
              <Route path="*" element={<Navigate to="/home" replace />} />
            </Routes>
          )}
        </BrowserRouter>
      </WishlistProvider>
    </AuthProvider>
  );
}
