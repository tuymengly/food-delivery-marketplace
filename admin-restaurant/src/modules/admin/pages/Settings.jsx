import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Bell,
  CheckCircle2,
  KeyRound,
  Loader2,
  Save,
  Shield,
  User,
} from 'lucide-react';
import {
  getAdminProfile,
  updateAdminPassword,
  updateAdminProfile,
} from '../../../services/adminService';

const defaultNotifications = {
  emailAlerts: true,
  newOrderAlerts: true,
  newRestaurantAlerts: false,
};

const readNotifications = () => {
  try {
    const saved = localStorage.getItem('admin_notifications');
    return saved ? { ...defaultNotifications, ...JSON.parse(saved) } : defaultNotifications;
  } catch {
    return defaultNotifications;
  }
};

const profileFromResponse = (response) => response.data?.data || response.data || {};

const emptyPasswords = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
};

const inputClass = 'dashboard-input mt-1 w-full px-3 py-2.5 text-sm text-slate-900';
const labelClass = 'block text-xs font-semibold text-slate-600';

function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="flex items-start gap-3 border-b border-slate-200 pb-4">
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center bg-blue-50 text-[#2563EB]">
        <Icon size={18} aria-hidden="true" />
      </span>
      <div>
        <h2 className="text-base font-bold text-slate-900">{title}</h2>
        {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
      </div>
    </div>
  );
}

function ToggleRow({ title, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-5 py-3">
      <div>
        <p className="text-sm font-medium text-slate-800">{title}</p>
        {description && <p className="mt-1 text-xs text-slate-500">{description}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={title}
        onClick={onChange}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
          checked ? 'border-[#163A63] bg-[#163A63]' : 'border-slate-300 bg-slate-200'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 bg-white shadow-sm transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}

export default function Settings() {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [pwdSubmitting, setPwdSubmitting] = useState(false);
  const [notice, setNotice] = useState('');
  const [profileError, setProfileError] = useState('');
  const [pwdError, setPwdError] = useState('');
  const [profile, setProfile] = useState({ name: '', email: '', role: 'Admin' });
  const [notifications, setNotifications] = useState(readNotifications);
  const [passwords, setPasswords] = useState(emptyPasswords);

  useEffect(() => {
    let mounted = true;

    getAdminProfile()
      .then((response) => {
        if (!mounted) return;
        const user = profileFromResponse(response);
        setProfile({
          name: user.name || '',
          email: user.email || '',
          role: user.role || 'Admin',
        });
      })
      .catch((error) => {
        if (mounted) {
          setProfileError(error.response?.data?.message || 'Could not load your profile.');
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const handleSaveSettings = async (event) => {
    event.preventDefault();
    setProfileError('');
    setNotice('');

    try {
      setSubmitting(true);
      localStorage.setItem('admin_notifications', JSON.stringify(notifications));
      await updateAdminProfile({ name: profile.name, email: profile.email });
      setNotice('Settings saved successfully.');
    } catch (error) {
      setProfileError(
        error.response?.data?.message ||
          error.response?.data?.error ||
          'Could not save your settings. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleChangePassword = async (event) => {
    event.preventDefault();
    setPwdError('');
    setNotice('');

    if (passwords.newPassword !== passwords.confirmPassword) {
      setPwdError('New password and confirmation do not match.');
      return;
    }

    try {
      setPwdSubmitting(true);
      await updateAdminPassword({
        current_password: passwords.currentPassword,
        new_password: passwords.newPassword,
        new_password_confirmation: passwords.confirmPassword,
      });
      setPasswords(emptyPasswords);
      setNotice('Password changed successfully.');
    } catch (error) {
      setPwdError(
        error.response?.data?.message ||
          error.response?.data?.error ||
          'Could not change your password. Please try again.',
      );
    } finally {
      setPwdSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center gap-2 py-20 text-sm text-slate-500">
        <Loader2 size={18} className="animate-spin text-[#2563EB]" aria-hidden="true" />
        Loading settings...
      </div>
    );
  }

  const displayRole = profile.role
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

  return (
    <div className="max-w-4xl space-y-8 p-1 sm:p-2">
      <header className="border-b border-slate-300 pb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">System</p>
        <h1 className="mt-1 text-2xl font-bold text-[#0B1F3A]">Settings</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your admin profile, notifications, and account security.
        </p>
      </header>

      {notice && (
        <div
          role="status"
          className="flex items-center gap-2 border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-sm text-emerald-800"
        >
          <CheckCircle2 size={16} className="shrink-0" aria-hidden="true" />
          {notice}
        </div>
      )}

      <form onSubmit={handleSaveSettings} className="space-y-8">
        <section className="border-b border-slate-300 pb-8">
          <SectionHeading
            icon={User}
            title="Admin profile"
            description="Update the account details used for your admin access."
          />

          {profileError && (
            <div
              role="alert"
              className="mt-5 flex items-center gap-2 border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700"
            >
              <AlertCircle size={16} className="shrink-0" aria-hidden="true" />
              {profileError}
            </div>
          )}

          <div className="grid gap-5 py-5 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="admin-settings-name">Full name</label>
              <input
                id="admin-settings-name"
                type="text"
                required
                autoComplete="name"
                value={profile.name}
                onChange={(event) => setProfile({ ...profile, name: event.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="admin-settings-email">Email address</label>
              <input
                id="admin-settings-email"
                type="email"
                required
                autoComplete="email"
                value={profile.email}
                onChange={(event) => setProfile({ ...profile, email: event.target.value })}
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <span className={labelClass}>Account role</span>
              <div className="mt-1 inline-flex border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-[#163A63]">
                {displayRole}
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-300 pb-8">
          <SectionHeading
            icon={Bell}
            title="Notifications"
            description="Choose which platform updates you want to receive."
          />

          <div className="divide-y divide-slate-200 py-1">
            <ToggleRow
              title="System email alerts"
              description="Receive important notices about your admin account."
              checked={notifications.emailAlerts}
              onChange={() => setNotifications({ ...notifications, emailAlerts: !notifications.emailAlerts })}
            />
            <ToggleRow
              title="New order alerts"
              description="Get notified when customers place new orders."
              checked={notifications.newOrderAlerts}
              onChange={() => setNotifications({ ...notifications, newOrderAlerts: !notifications.newOrderAlerts })}
            />
            <ToggleRow
              title="Restaurant registration alerts"
              description="Get notified when a restaurant applies to join."
              checked={notifications.newRestaurantAlerts}
              onChange={() => setNotifications({ ...notifications, newRestaurantAlerts: !notifications.newRestaurantAlerts })}
            />
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#163A63] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <Loader2 size={16} className="animate-spin" aria-hidden="true" />
              ) : (
                <Save size={16} aria-hidden="true" />
              )}
              Save settings
            </button>
          </div>
        </section>
      </form>

      <form onSubmit={handleChangePassword} className="pb-2">
        <SectionHeading
          icon={Shield}
          title="Password and security"
          description="Change the password for your administrator account."
        />

        {pwdError && (
          <div
            role="alert"
            className="mt-5 flex items-center gap-2 border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700"
          >
            <AlertCircle size={16} className="shrink-0" aria-hidden="true" />
            {pwdError}
          </div>
        )}

        <div className="grid gap-5 py-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="admin-current-password">Current password</label>
            <input
              id="admin-current-password"
              type="password"
              required
              autoComplete="current-password"
              value={passwords.currentPassword}
              onChange={(event) => setPasswords({ ...passwords, currentPassword: event.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="admin-new-password">New password</label>
            <input
              id="admin-new-password"
              type="password"
              required
              autoComplete="new-password"
              value={passwords.newPassword}
              onChange={(event) => setPasswords({ ...passwords, newPassword: event.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="admin-confirm-password">Confirm new password</label>
            <input
              id="admin-confirm-password"
              type="password"
              required
              autoComplete="new-password"
              value={passwords.confirmPassword}
              onChange={(event) => setPasswords({ ...passwords, confirmPassword: event.target.value })}
              className={inputClass}
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={pwdSubmitting}
            className="inline-flex items-center gap-2 border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pwdSubmitting ? (
              <Loader2 size={16} className="animate-spin" aria-hidden="true" />
            ) : (
              <KeyRound size={16} aria-hidden="true" />
            )}
            Update password
          </button>
        </div>
      </form>
    </div>
  );
}
