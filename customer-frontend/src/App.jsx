import { useEffect } from 'react';
import 'aos/dist/aos.css';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom';
import Navbar from './components/Navbar';
import FoodDetail from './pages/FoodDetail';
import Favorites from './pages/Favorites';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import KhqrPayment from './pages/KhqrPayment';
import OrderSuccess from './pages/OrderSuccess';
import OrderTracking from './pages/OrderTracking';
import OrderHistory from './pages/OrderHistory';
import AllMenu from './pages/AllMenu';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import SearchResults from './pages/SearchResults';
import Reservation from './pages/Reservation';
import Service from './pages/Service';
import Contact from './pages/Contact';
import Pickup from './pages/Pickup';
import Shops from './pages/Shops';
import ShopDetail from './pages/ShopDetail';
import Profile from './pages/Profile';
import VerifyOtp from './pages/VerifyOtp';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import { bootstrapSessionFromHandoff, hydrateAuthSession, redirectAwayIfNotCustomer } from './api/app';

import AOS from 'aos';

const ShopRedirect = () => {
  const { id } = useParams();
  const location = useLocation();
  const target = `/shops${id ? `/${id}` : ''}`;

  return <Navigate to={`${target}${location.search}`} replace />;
};

const AppRoutes = () => {
  const { pathname } = useLocation();
  const hideNavbar = [
    '/login',
    '/register',
    '/verify-otp',
    '/forgot-password',
    '/reset-password',
  ].includes(pathname);

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<AllMenu />} />
        <Route path="/menu" element={<Navigate to="/" replace />} />
        <Route path="/food/:id" element={<FoodDetail />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/payment/khqr/:paymentId" element={<KhqrPayment />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/order-tracking" element={<OrderTracking />} />
        <Route path="/order-history" element={<OrderHistory />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/pickup" element={<Pickup />} />
        <Route path="/shops" element={<Shops />} />
        <Route path="/shops/:id" element={<ShopDetail />} />
        <Route path="/shop" element={<ShopRedirect />} />
        <Route path="/shop/:id" element={<ShopRedirect />} />
        <Route path="/restaurants" element={<ShopRedirect />} />
        <Route path="/restaurants/:id" element={<ShopRedirect />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/reservation" element={<Reservation />} />
        <Route path="/service" element={<Service />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
};

const App = () => {
  useEffect(() => {
    AOS.init({ duration: 900, offset: 80, once: true });
  }, []);

  useEffect(() => {
    (async () => {
      const didBootstrap = await bootstrapSessionFromHandoff();
      const user = await hydrateAuthSession();
      if (user && await redirectAwayIfNotCustomer(user)) return;
      if (didBootstrap) window.dispatchEvent(new Event('authChanged'));
    })();
  }, []);

  return (
    <Router>
      <AppRoutes />
    </Router>
  );
};

export default App;
