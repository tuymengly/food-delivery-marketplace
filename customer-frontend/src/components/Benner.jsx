import React from 'react'
import { useTranslation } from 'react-i18next'
import Amok from '../assets/image/Amok_kh.png'
import TypeAnimation from '../TypeAnimation'
import '@fortawesome/fontawesome-free/css/all.min.css';
import { BiTime } from 'react-icons/bi';
import { FaStar } from 'react-icons/fa';
import { MdDeliveryDining } from 'react-icons/md';

const Benner = () => {
  const { t } = useTranslation();
  
  return (
    <div className='w-full bg-[#eef3f8] px-3 sm:px-6 md:px-8 lg:px-14 relative overflow-hidden'>
      <div className='w-full flex flex-col md:flex-row md:min-h-[550px] lg:min-h-[min(90vh,820px)]'>
        {/* detail */}
<div className="w-full md:w-1/2 flex items-center pt-8 pb-6 md:py-0 md:pe-8 lg:pe-12">
  <div className="w-full min-w-0">
    <TypeAnimation/>
    <p
      className="text-slate-800 text-base sm:text-lg md:text-xl py-4 sm:py-5"
    >
      {t('home.bannerSubtitle')}
    </p>

    {/* buttons */}
    <div className="w-full flex flex-wrap gap-3 sm:gap-5 md:gap-7 lg:gap-10 pt-3">
      <button
        className="px-4 sm:px-5 lg:px-8 py-3 bg-[#0B1F3A] text-white shadow-sm font-bold text-sm sm:text-base md:text-xl rounded-md
        hover:bg-[#163A63] transition-colors duration-200 cursor-pointer
        relative overflow-hidden group"
      >
        <span className="relative z-10">{t('home.orderNow')}</span>
      </button>

      <button
        className="px-4 sm:px-5 lg:px-8 py-3 bg-white text-[#0B1F3A] shadow-sm text-sm sm:text-base md:text-xl rounded-md border border-[#0B1F3A]
        hover:bg-[#eef3f8] transition-colors duration-200 cursor-pointer
        font-semibold"
      >
        {t('home.viewMenu')}
      </button>
    </div>

    {/* rating / delivery info */}
    <div className="grid grid-cols-1 min-[480px]:grid-cols-3 mt-8 sm:mt-12 gap-3 sm:gap-6 pt-4 sm:pt-8 max-w-md w-full mx-auto md:mx-0">
      {/* Rating */}
      <div className="flex flex-col items-center md:items-start bg-white p-4 rounded-md border border-slate-200 shadow-sm">
        <div className="flex items-center space-x-1 text-[#2563EB] mb-2">
          <FaStar xmlns="http://www.w3.org/2000/svg" width="24" height="24"
            fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round"
            className="lucide lucide-star w-6 h-6 fill-current drop-shadow">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 
              18.18 21.02 12 17.77 5.82 21.02 7 14.14 
              2 9.27 8.91 8.26 12 2"></polygon>
          </FaStar>
          <span className="font-bold text-3xl text-gray-900">4.9</span>
        </div>
        <span className="text-xs text-gray-600 font-semibold uppercase tracking-wider">{t('home.rating')}</span>
      </div>

      {/* Minutes */}
      <div className="flex flex-col items-center md:items-start bg-white p-4 rounded-md border border-slate-200 shadow-sm">
        <div className="flex items-center space-x-1 text-[#2563EB] mb-2">
          <BiTime xmlns="http://www.w3.org/2000/svg" width="24" height="24"
            fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round"
            className="lucide lucide-clock w-6 h-6">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </BiTime>
          <span className="font-bold text-3xl text-gray-900">30</span>
        </div>
        <span className="text-xs text-gray-600 font-semibold uppercase tracking-wider">{t('home.minutes')}</span>
      </div>

      {/* Free Delivery */}
      <div className="flex flex-col items-center md:items-start bg-white p-4 rounded-md border border-slate-200 shadow-sm">
        <div className="flex items-center space-x-1 text-[#2563EB] mb-2">
          <MdDeliveryDining xmlns="http://www.w3.org/2000/svg" width="24" height="24"
            fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round"
            className="lucide lucide-truck w-6 h-6">
            <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"></path>
            <path d="M15 18H9"></path>
            <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"></path>
            <circle cx="17" cy="18" r="2"></circle>
            <circle cx="7" cy="18" r="2"></circle>
          </MdDeliveryDining>
          <span className="font-bold text-3xl text-gray-900">{t('home.free')}</span>
        </div>
        <span className="text-xs text-gray-600 font-semibold uppercase tracking-wider">{t('home.delivery')}</span>
      </div>
    </div>
  </div>
</div>

        {/* image */}
<div className="relative w-full md:w-1/2 min-h-[260px] sm:min-h-[340px] md:min-h-0 md:h-[550px] lg:h-[min(90vh,820px)] pe-0 py-5 md:py-10">
  {/* main image */}
  <img
    className="w-full h-[260px] sm:h-[340px] md:h-full object-cover rounded-md shadow-md border border-white"
    src={Amok}
    alt="Benner_Food"
    style={{boxShadow: '0 25px 50px -12px rgba(251, 146, 60, 0.4)'}}
  />

  {/* top-left badge with glassmorphism */}
  <div className="absolute top-3 left-3 sm:top-5 sm:left-5 max-[360px]:hidden bg-[#0B1F3A]/90 text-white px-3 sm:px-5 py-2 sm:py-3 rounded-md shadow-md flex flex-col items-start border border-white/20">
    <div className="flex text-yellow-300 mb-1 drop-shadow-lg">
      <span className="text-lg"><i className="fa-solid fa-star"></i></span>
      <span className="text-lg"><i className="fa-solid fa-star"></i></span>
      <span className="text-lg"><i className="fa-solid fa-star"></i></span>
      <span className="text-lg"><i className="fa-solid fa-star"></i></span>
      <span className="text-lg"><i className="fa-solid fa-star"></i></span>
    </div>
    <span className="font-bold text-sm drop-shadow-md">{t('home.excellentService')}</span>
  </div>

  {/* bottom-right badge with glassmorphism */}
  <div className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 max-w-[calc(100%-1.5rem)] max-[360px]:hidden bg-white shadow-md rounded-md flex items-center gap-2 sm:gap-3 px-3 sm:px-5 py-3 sm:py-4 border border-slate-200">
    <div className="bg-[#163A63] p-2 sm:p-3 rounded-md text-white text-xl sm:text-2xl">
      <i className="fa-solid fa-user-tie"></i>
    </div>
    <div className="flex flex-col leading-tight">
      <span className="font-bold text-lg sm:text-2xl text-[#0B1F3A]">2000+</span>
      <span className="text-xs sm:text-sm text-gray-600 font-medium">{t('home.happyCustomers')}</span>
    </div>
  </div>
</div>

        
      </div>
    </div>
    
  )
}

export default Benner
