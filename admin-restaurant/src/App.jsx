import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AdminRoutes from './routes/AdminRoutes';
import RestaurantRoutes from './routes/RestaurantRoutes';
import DriverRoutes from './routes/DriverRoutes';
import ProtectedRoute from './components/ui/ProtectedRoute';
import {
  bootstrapSessionFromUrlToken,
  CUSTOMER_APP_URL,
  hydrateSession,
  redirectToLogin,
  redirectToRoleHome,
  roleHomePath,
} from './services/session';

/**
 * App bootstrap.
 *
 * This app has no login page of its own: the customer portal authenticates
 * against Laravel and hands the token over (?token=), and every start/refresh
 * re-asks Laravel (GET /api/user) who that token belongs to. The role that
 * decides which dashboard is shown therefore always comes from the database -
 * a role cached in localStorage is never trusted on its own.
 */
export default function App() {
  const [sessionUser, setSessionUser] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [needsCustomerLogin, setNeedsCustomerLogin] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      // 1. A session handed over from the customer portal, verified with Laravel.
      await bootstrapSessionFromUrlToken();

      // 2. Who does the stored token actually belong to right now?
      const user = await hydrateSession();

      if (cancelled) return;

      if (!user) {
        // No token, or Laravel no longer recognises it: clear everything and
        // send the user to the customer portal's login page. Never fall back
        // to a previously cached role.
        // A standalone Vercel app has no customer login route at this origin.
        // If its customer URL is missing, show setup guidance instead of
        // repeatedly loading this same SPA at /login.
        if (import.meta.env.BASE_URL === '/' && !CUSTOMER_APP_URL) {
          setNeedsCustomerLogin(true);
          setIsReady(true);
          return;
        }

        redirectToLogin();
        return;
      }

      setSessionUser(user);
      setIsReady(true);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  if (!isReady) {
    return (
      <main className="min-h-screen grid place-items-center bg-slate-50 px-6 text-slate-600">
        <p role="status">Checking your sign-in…</p>
      </main>
    );
  }

  if (needsCustomerLogin) {
    return (
      <main className="min-h-screen grid place-items-center bg-slate-50 px-6 text-slate-700">
        <section className="max-w-lg rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="text-xl font-semibold text-slate-900">Sign in to continue</h1>
          <p className="mt-3 leading-6">
            This portal receives your sign-in from the customer site. Configure
            <code className="mx-1 rounded bg-slate-100 px-1.5 py-0.5">VITE_CUSTOMER_APP_URL</code>
            in Vercel, then sign in on that site and open your dashboard again.
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            The portal also needs <code>VITE_API_BASE_URL</code> set to your Laravel API URL.
          </p>
        </section>
      </main>
    );
  }

  const home = roleHomePath(sessionUser);

  if (!home) {
    // 'user' (or an unknown role): this portal is not theirs. A customer is
    // handed back to the customer frontend with their token so they stay
    // signed in there; anything unrecognised goes to login.
    redirectToRoleHome(sessionUser);
    return null;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to={home} replace />} />

        <Route
          path="/admin/*"
          element={(
            <ProtectedRoute allowedRoles={['admin']} user={sessionUser}>
              <AdminRoutes />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/restaurant/*"
          element={(
            <ProtectedRoute allowedRoles={['restaurant_owner']} user={sessionUser}>
              <RestaurantRoutes />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/driver/*"
          element={(
            <ProtectedRoute allowedRoles={['rider']} user={sessionUser}>
              <DriverRoutes />
            </ProtectedRoute>
          )}
        />

        <Route path="*" element={<Navigate to={home} replace />} />
      </Routes>
    </BrowserRouter>
  );
}
