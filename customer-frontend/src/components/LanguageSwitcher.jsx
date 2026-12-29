import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { GrLanguage } from 'react-icons/gr';

const languages = [
  { code: 'en', label: 'English', shortLabel: 'ENG' },
  { code: 'km', label: 'Khmer', shortLabel: 'KH' },
];

const LanguageSwitcher = ({ variant = 'default' }) => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const normalizedLanguage = i18n.language === 'kh' ? 'km' : i18n.language;
  const currentLang = languages.find((language) => language.code === normalizedLanguage) || languages[0];

  const handleSelect = (code) => {
    i18n.changeLanguage(code);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (variant === 'segmented') {
    return (
      <div
        className="inline-flex shrink-0 rounded-full border border-gray-200 bg-gray-100 p-1"
        role="group"
        aria-label={t('language.change')}
      >
        {languages.map((language) => (
          <button
            key={language.code}
            type="button"
            onClick={() => handleSelect(language.code)}
            aria-pressed={normalizedLanguage === language.code}
            aria-label={language.label}
            className={`min-w-10 rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] focus-visible:ring-offset-1 ${
              normalizedLanguage === language.code
                ? 'bg-[#0B1F3A] font-bold text-white shadow-sm'
                : 'text-gray-600 hover:text-[#0B1F3A]'
            }`}
          >
            {language.code.toUpperCase()}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        className="group relative flex h-9 items-center justify-center gap-1.5 overflow-hidden rounded-full border border-gray-200 bg-white px-3 shadow-sm transition-colors hover:border-[#E85D2A] active:scale-95"
        title={t('language.change')}
        aria-label={t('language.change')}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <GrLanguage
          className="relative z-10 text-gray-700 transition-colors group-hover:text-[#E85D2A]"
          aria-hidden="true"
        />
        <span className="relative z-10 text-sm font-medium text-gray-700 group-hover:text-[#C7471F]">
          {currentLang.shortLabel}
        </span>
      </button>

      {isOpen && (
        <div
          className="absolute right-0 z-50 mt-2 w-36 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg"
          role="listbox"
        >
          {languages.map((language) => (
            <button
              key={language.code}
              type="button"
              onClick={() => handleSelect(language.code)}
              role="option"
              aria-selected={normalizedLanguage === language.code}
              className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors ${
                normalizedLanguage === language.code
                  ? 'bg-[#FFF1EB] font-medium text-[#C7471F]'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span>{language.label}</span>
              {normalizedLanguage === language.code && (
                <span className="h-1.5 w-1.5 rounded-full bg-[#E85D2A]" aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
