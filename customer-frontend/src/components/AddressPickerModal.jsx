import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaLocationArrow, FaMapMarkerAlt, FaTimes } from 'react-icons/fa';
import { createAddress, fetchAddresses } from '../api/addressApi';
import { detectCurrentLocation, reverseGeocode, saveStoredLocation, searchLocation } from '../utils/location';
import LocationMapPicker from './LocationMapPicker';

const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem('currentUser') || localStorage.getItem('user') || 'null');
  } catch {
    return null;
  }
};

// Only rendered by the parent while open, so a fresh mount already gives a
// clean slate — no separate "reset on open" effect needed.
const AddressPickerModal = ({ onClose, onSelect }) => {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState('');
  const [savedAddresses, setSavedAddresses] = useState([]);
  // A location the map/search/GPS has picked but not yet saved - lets the
  // user fine-tune the exact pin (drag/click) before it's written to
  // Laravel, instead of every GPS/search result being final immediately.
  const [draftLocation, setDraftLocation] = useState(null);

  useEffect(() => {
    if (!localStorage.getItem('token')) return;
    fetchAddresses().then(setSavedAddresses).catch(() => setSavedAddresses([]));
  }, []);

  const persistAndSelect = async (location, addressId = null) => {
    const normalized = { ...location, addressId };
    const user = getUser();

    if (user && localStorage.getItem('token') && !addressId) {
      try {
        const saved = await createAddress({
          label: t('location.deliveryLocation'),
          recipient_name: user.name || t('location.customer'),
          phone: user.phone || t('location.notAvailable'),
          address: location.address || t('location.selectedLocation'),
          latitude: location.latitude,
          longitude: location.longitude,
          is_default: true,
        });
        normalized.addressId = saved?.id || null;
      } catch {
        setStatus(t('location.saveFailed'));
        return;
      }
    }

    saveStoredLocation(normalized);
    onSelect(normalized);
    onClose();
  };

  const handleCurrentLocation = async () => {
    setIsLoading(true);
    setStatus(t('location.detecting'));
    try {
      setDraftLocation(await detectCurrentLocation());
      setStatus('');
    } catch (error) {
      setStatus(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async (event) => {
    event.preventDefault();
    if (!query.trim()) return;
    setIsLoading(true);
    setStatus(t('location.searching'));
    try {
      setDraftLocation(await searchLocation(query));
      setStatus('');
    } catch (error) {
      setStatus(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Click/drag on the map: keep the pin exactly where the user put it and
  // look up a readable address for it in the background - never block the
  // marker from moving on the reverse-geocode call.
  const handleMapPick = (latitude, longitude) => {
    setDraftLocation((current) => ({ ...current, latitude, longitude }));

    reverseGeocode(latitude, longitude)
      .then((place) => setDraftLocation((current) => (
        current?.latitude === latitude && current?.longitude === longitude
          ? { ...current, ...place }
          : current
      )))
      .catch(() => {
        // Keep the pin and its coordinates even if reverse-geocoding fails -
        // only the display address text is missing, not the location itself.
      });
  };

  const confirmDraftLocation = () => {
    if (!draftLocation) return;
    persistAndSelect(draftLocation);
  };

  const chooseSavedAddress = (address) => persistAndSelect({
    latitude: address.latitude ? Number(address.latitude) : null,
    longitude: address.longitude ? Number(address.longitude) : null,
    address: address.address,
    city: '',
    country: '',
  }, address.id);

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 px-0 sm:px-4">
      <div className="w-full sm:max-w-md bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl p-3 min-[400px]:p-4 sm:p-6 max-h-[85dvh] overflow-y-auto overscroll-contain">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold" style={{ color: 'var(--brand-navy)' }}>{t('location.chooseAddress')}</h3>
          <button type="button" onClick={onClose} className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500">
            <FaTimes />
          </button>
        </div>

        <button
          type="button"
          onClick={handleCurrentLocation}
          disabled={isLoading}
          className="w-full flex items-center gap-2 text-sm font-semibold px-4 py-3 rounded-lg border border-slate-200 hover:border-[var(--brand-accent)] transition disabled:opacity-50"
          style={{ color: 'var(--brand-accent)' }}
        >
          <FaLocationArrow className="text-xs" />
          {isLoading ? t('location.detecting') : t('location.useCurrent')}
        </button>

        <form onSubmit={handleSearch} className="mt-3 flex flex-col min-[360px]:flex-row gap-2">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('location.searchPlaceholder')}
            className="app-input w-full min-w-0 flex-1 h-11 px-3 sm:px-4 text-sm"
          />
          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="app-button-primary w-full min-[360px]:w-auto px-4 py-2 text-sm font-semibold disabled:opacity-50"
          >
            {t('location.search')}
          </button>
        </form>

        <div className="mt-4">
          <p className="text-xs font-semibold text-slate-500 mb-2">
            {t('location.tapMapToAdjust')}
          </p>
          <LocationMapPicker
            latitude={draftLocation?.latitude}
            longitude={draftLocation?.longitude}
            onChange={handleMapPick}
          />
          {draftLocation && Number.isFinite(draftLocation.latitude) && (
            <div className="mt-3 flex items-start gap-2">
              <FaMapMarkerAlt className="mt-0.5 shrink-0" style={{ color: 'var(--brand-accent)' }} />
              <p className="text-xs text-slate-600 flex-1">
                {draftLocation.address || t('location.selectedLocation')}
              </p>
            </div>
          )}
          <button
            type="button"
            onClick={confirmDraftLocation}
            disabled={!draftLocation || !Number.isFinite(draftLocation.latitude)}
            className="app-button-primary w-full mt-3 py-2.5 text-sm font-semibold disabled:opacity-50"
          >
            {t('location.confirmLocation')}
          </button>
        </div>

        {savedAddresses.length > 0 && (
          <div className="mt-4 border-t border-slate-100 pt-4">
            <p className="text-xs font-semibold text-slate-500 mb-2">{t('location.savedAddresses')}</p>
            <div className="space-y-1">
              {savedAddresses.map((address) => (
                <button
                  key={address.id}
                  type="button"
                  onClick={() => chooseSavedAddress(address)}
                  className="w-full flex items-start gap-2 text-left text-sm text-slate-700 hover:bg-slate-50 rounded-lg px-3 py-2 transition"
                >
                  <FaMapMarkerAlt className="mt-0.5 shrink-0" style={{ color: 'var(--brand-accent)' }} />
                  <span>
                    <span className="font-semibold">{address.label}</span>: {address.address}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {status && (
          <p className="mt-4 text-xs rounded-lg p-3 bg-amber-50 text-amber-700">{status}</p>
        )}
      </div>
    </div>
  );
};

export default AddressPickerModal;
