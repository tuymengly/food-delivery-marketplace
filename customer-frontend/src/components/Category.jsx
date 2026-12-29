import React, { useEffect, useState } from 'react';
import api from '../api/axios'; // ហៅ axios instance ដែលអ្នកបានបង្កើត
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'animate.css';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Category = () => {
    const { t, i18n } = useTranslation();
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);   

    useEffect(() => {
        AOS.init({
            duration: 500, 
            once: true, 
        });

        const fetchCategories = async () => {
            try {
                const response = await api.get('/categories'); // ទៅកាន់ Backend Route: GET /api/categories
                const categoryData = response.data.data || response.data || [];
                const categoriesWithFood = categoryData.filter((category) => (
                    Number(category.foods_count ?? category.foods?.length ?? 0) > 0
                ));
                setCategories(categoriesWithFood);
            } catch (error) {
                console.error('Error fetching categories:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    return (
        <div className="bg-gradient-to-b from-amber-50 to-white py-16">
            <div className="container mx-auto px-4">
                {/* Top Category Section */}
            <div className="text-center mb-10 sm:mb-16 px-2 sm:px-4">
                    <span className="inline-block text-orange-600 font-bold text-sm uppercase tracking-[0.3em] mb-4 animate__animated animate__fadeInDown">
                        🍜 {t("menuSection.smallTitle")}
                    </span>

                    <h2 className="break-words text-3xl sm:text-4xl md:text-6xl font-extrabold text-transparent bg-gradient-to-r from-orange-600 via-red-500 to-orange-600 bg-clip-text mb-5 sm:mb-6 leading-tight animate__animated animate__fadeInUp">
                        {t("menuSection.mainTitle")}
                    </h2>

                    <p className="text-gray-700 text-base sm:text-lg md:text-xl max-w-3xl mx-auto mb-6 sm:mb-8 animate__animated animate__fadeIn animate__delay-1s font-medium">
                        {t("menuSection.descriptionPart1")}
                        <span className="text-orange-600 font-semibold"> {t("menuSection.descriptionPart2")}</span>
                    </p>

                    <div className="flex items-center justify-center gap-2 animate__animated animate__fadeInUp animate__delay-1s">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-full"></div>
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    </div>
                </div>

                {/* Loading State */}
                {loading ? (
                    <div className="text-center py-12">
                        <p className="text-gray-600 text-lg">Loading categories...</p>
                    </div>
                ) : (
                    /* Main Card */
                    <div className="w-full h-auto py-4 sm:py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                        {categories.map((s, index) => (
                            <div
                                data-aos="fade-up"
                                data-aos-delay={index * 100}
                                data-aos-duration="800"
                                key={s.id}
                                className='w-full h-full min-h-[390px] sm:min-h-[430px] lg:min-h-[470px] bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 ease-in-out group hover:-translate-y-1 sm:hover:-translate-y-3 border border-gray-100 flex flex-col'
                            >
                                {/* Image (ប្រសិនបើ database ទុក image_url ឬ image) */}
                                <div className='relative w-full h-52 sm:h-56 lg:h-60 shrink-0 p-3 sm:p-4 bg-gradient-to-br from-orange-400 via-red-400 to-orange-500 overflow-hidden'>
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-all duration-500"></div>
                                    <img 
                                        src={s.imageUrl || s.image || 'https://via.placeholder.com/400'} 
                                        className='w-full h-full object-cover rounded-xl shadow-xl group-hover:scale-110 transition-transform duration-700' 
                                        alt={s.name} 
                                    />

                                    <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-lg">
                                        <span className="text-orange-600 font-bold text-sm">Popular</span>
                                    </div>
                                </div>

                                {/* Detail Card */}
                                <div className='w-full flex-1 p-4 sm:p-5 bg-white flex flex-col justify-between'>
                                    <div>
                                        <h1 className='text-gray-900 text-xl sm:text-2xl font-bold mb-2 break-words line-clamp-2 group-hover:text-orange-600 transition-colors duration-300'>
                                            {s.name}
                                        </h1>
                                        <p className='text-gray-600 text-sm font-[var(--font-khmer)] leading-relaxed line-clamp-2'>
                                            {s.description}
                                        </p>
                                    </div>

                                    <Link
                                        to={s.linkUrl || `/menu?category=${s.id}`}
                                        className='inline-block text-center px-4 sm:px-6 py-2.5 rounded-xl text-white bg-gradient-to-r from-orange-500 to-red-500
                                        hover:from-orange-600 hover:to-red-600 hover:scale-105 hover:shadow-xl hover:shadow-orange-300/50
                                        transition-all duration-300 font-semibold mt-3'
                                    >
                                       {t('button.exploreMenu')} →
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Category;
