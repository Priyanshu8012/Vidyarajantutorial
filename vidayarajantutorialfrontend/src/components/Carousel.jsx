import React, { useEffect, useState, useCallback, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import { Autoplay, Pagination, EffectFade, Navigation } from 'swiper/modules';
import axios from 'axios';
import {
    FaPlay, FaPause, FaExpand, FaCompress, FaChevronLeft, FaChevronRight,
    FaGraduationCap, FaChartLine, FaUsers, FaAward, FaVolumeUp, FaVolumeMute,
    FaRegClock, FaRegImage, FaRocket, FaBolt, FaMicroscope, FaCircle,
    FaFlask, FaBookOpen, FaAtom, FaInfinity, FaChevronDown, FaShare
} from 'react-icons/fa';
import { MdScience, MdAutoAwesome, MdFullscreen, MdFullscreenExit } from 'react-icons/md';
import { HiOutlineSparkles } from 'react-icons/hi';
import { IoIosArrowDroprightCircle, IoIosArrowDropleftCircle } from 'react-icons/io';

const ImageSlider = () => {
    const [banners, setBanners] = useState([]);
    const [isPlaying, setIsPlaying] = useState(true);
    const [swiperInstance, setSwiperInstance] = useState(null);
    const [isMobile, setIsMobile] = useState(false);
    const [isTablet, setIsTablet] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const [hoveredThumbnail, setHoveredThumbnail] = useState(null);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [showControls, setShowControls] = useState(true);
    const [isMuted, setIsMuted] = useState(true);
    const [progress, setProgress] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const sliderRef = useRef(null);
    const baseUrl = import.meta.env.VITE_BASE_URL;
    const controlsTimeout = useRef(null);

    // Device detection
    useEffect(() => {
        const checkDevice = () => {
            const width = window.innerWidth;
            setIsMobile(width < 768);
            setIsTablet(width >= 768 && width < 1024);
        };

        checkDevice();
        window.addEventListener('resize', checkDevice);
        return () => window.removeEventListener('resize', checkDevice);
    }, []);

    // Fetch banners
    useEffect(() => {
        const fetchBanners = async () => {
            try {
                setIsLoading(true);
                const response = await axios.get(`${baseUrl}/banners`);
                setBanners(response.data);
                setTimeout(() => setIsLoading(false), 1000);
            } catch (error) {
                console.error('Error fetching banners:', error);
                setIsLoading(false);
            }
        };
        fetchBanners();
    }, []);

    // Fullscreen change listener
    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };

        document.addEventListener('fullscreenchange', handleFullscreenChange);
        document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
        document.addEventListener('mozfullscreenchange', handleFullscreenChange);
        document.addEventListener('MSFullscreenChange', handleFullscreenChange);

        return () => {
            document.removeEventListener('fullscreenchange', handleFullscreenChange);
            document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
            document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
            document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
        };
    }, []);

    // Auto hide controls
    useEffect(() => {
        if (showControls && !isMobile) {
            controlsTimeout.current = setTimeout(() => setShowControls(false), 3000);
        }
        return () => clearTimeout(controlsTimeout.current);
    }, [showControls, isMobile]);

    // Progress bar
    useEffect(() => {
        let interval;
        if (isPlaying && swiperInstance) {
            interval = setInterval(() => {
                const delay = swiperInstance.params.autoplay.delay;
                const elapsed = (Date.now() - swiperInstance.autoplay.running) % delay;
                setProgress((elapsed / delay) * 100);
            }, 50);
        }
        return () => clearInterval(interval);
    }, [isPlaying, swiperInstance]);

    const toggleAutoplay = () => {
        if (swiperInstance) {
            if (isPlaying) {
                swiperInstance.autoplay.stop();
            } else {
                swiperInstance.autoplay.start();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const toggleFullscreen = async () => {
        const elem = sliderRef.current;
        if (!isFullscreen) {
            if (elem.requestFullscreen) await elem.requestFullscreen();
            else if (elem.webkitRequestFullscreen) await elem.webkitRequestFullscreen();
            else if (elem.msRequestFullscreen) await elem.msRequestFullscreen();
        } else {
            if (document.exitFullscreen) await document.exitFullscreen();
            else if (document.webkitExitFullscreen) await document.webkitExitFullscreen();
            else if (document.msExitFullscreen) await document.msExitFullscreen();
        }
    };

    const toggleMute = () => setIsMuted(!isMuted);

    const handleMouseMove = () => {
        if (!isMobile) {
            setShowControls(true);
            clearTimeout(controlsTimeout.current);
            controlsTimeout.current = setTimeout(() => setShowControls(false), 3000);
        }
    };

    // Get image fit based on device
    const getImageFit = () => {
        if (isMobile) return 'contain'; // Show full image on mobile
        return 'cover'; // Cover on desktop for cinematic effect
    };

    // Get slider height based on device
    const getSliderHeight = () => {
        if (isMobile) return '100vh'; // Full viewport height on mobile
        return '100vh'; // Full viewport height on all devices
    };

    // Get content position based on device
    const getContentPosition = () => {
        if (isMobile) return 'items-end pb-20'; // Bottom aligned on mobile
        return 'items-center'; // Center aligned on desktop
    };

    // Get text size based on device
    const getTitleSize = () => {
        if (isMobile) return 'text-2xl';
        if (isTablet) return 'text-4xl';
        return 'text-6xl lg:text-7xl';
    };

    // Professional stats
    const stats = [
        { icon: <FaGraduationCap />, value: '5000+', label: 'Students' },
        { icon: <FaAward />, value: '25+', label: 'Years' },
        { icon: <FaUsers />, value: '120+', label: 'Faculty' },
        { icon: <FaChartLine />, value: '98.5%', label: 'Success' }
    ];

    // Loading Screen
    if (isLoading) {
        return (
            <div className="fixed inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 flex items-center justify-center z-[9999]">
                {/* Ambient background glows */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-teal-600/10 to-amber-600/10 rounded-full blur-[120px] animate-pulse"></div>
                    <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-gradient-to-r from-cyan-600/8 to-transparent rounded-full blur-[100px]"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-gradient-to-r from-amber-600/8 to-transparent rounded-full blur-[100px]"></div>
                    {/* Dot pattern */}
                    <div className="absolute inset-0 opacity-[0.03]" style={{
                        backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`,
                        backgroundSize: '40px 40px',
                    }}></div>
                </div>

                <div className="relative z-10 flex flex-col items-center px-6">
                    {/* Animated icon with orbital rings */}
                    <div className="relative w-28 h-28 md:w-32 md:h-32 mb-10">
                        {/* Outer ring */}
                        <div className="absolute inset-0 rounded-full border border-teal-500/20 loader-ring-outer"></div>
                        {/* Middle ring */}
                        <div className="absolute inset-2 rounded-full border border-amber-500/15 loader-ring-middle"></div>
                        {/* Inner ring */}
                        <div className="absolute inset-4 rounded-full border border-yellow-500/10 loader-ring-inner"></div>
                        {/* Glowing arc */}
                        <div className="absolute inset-0 rounded-full loader-ring-outer" style={{
                            background: 'conic-gradient(from 0deg, transparent 0%, transparent 70%, rgba(26,167,154,0.4) 85%, transparent 100%)',
                        }}></div>
                        {/* Center icon */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-teal-500/30 loader-icon-pulse">
                                <MdScience className="text-white text-3xl md:text-4xl" />
                            </div>
                        </div>
                    </div>

                    {/* Academy name */}
                    <div className="mb-2">
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight">
                            <span className="bg-gradient-to-r from-teal-400 via-amber-400 to-yellow-400 bg-clip-text text-transparent loader-text-reveal">
                                Vidyarjan
                            </span>
                        </h1>
                    </div>
                    <div className="mb-1">
                        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold tracking-wide">
                            <span className="bg-gradient-to-r from-white/90 to-white/70 bg-clip-text text-transparent loader-text-reveal-delay">
                                Tutorial
                            </span>
                        </h2>
                    </div>

                    {/* Tagline */}
                    <p className="text-gray-500 text-xs md:text-sm font-medium tracking-[0.3em] uppercase mb-10 loader-fade-in">
                        Excellence in Education
                    </p>

                    {/* Progress bar */}
                    <div className="w-56 md:w-72">
                        <div className="h-1 bg-white/5 rounded-full overflow-hidden backdrop-blur-sm">
                            <div className="h-full bg-gradient-to-r from-teal-500 via-amber-500 to-yellow-500 rounded-full loader-progress shadow-sm shadow-teal-500/50"></div>
                        </div>
                        <p className="text-gray-600 text-[10px] font-medium mt-3 text-center tracking-widest uppercase">
                            Loading Experience...
                        </p>
                    </div>
                </div>

                {/* Loader animations */}
                <style>{`
                    @keyframes ring-spin {
                        from { transform: rotate(0deg); }
                        to { transform: rotate(360deg); }
                    }
                    @keyframes ring-spin-reverse {
                        from { transform: rotate(360deg); }
                        to { transform: rotate(0deg); }
                    }
                    @keyframes icon-pulse {
                        0%, 100% { transform: scale(1); }
                        50% { transform: scale(1.08); }
                    }
                    @keyframes text-reveal {
                        0% { opacity: 0; transform: translateY(15px); filter: blur(8px); }
                        100% { opacity: 1; transform: translateY(0); filter: blur(0); }
                    }
                    @keyframes fade-in {
                        0% { opacity: 0; }
                        100% { opacity: 1; }
                    }
                    @keyframes progress-fill {
                        0% { width: 0%; }
                        30% { width: 40%; }
                        60% { width: 70%; }
                        90% { width: 90%; }
                        100% { width: 100%; }
                    }
                    .loader-ring-outer { animation: ring-spin 4s linear infinite; }
                    .loader-ring-middle { animation: ring-spin-reverse 3s linear infinite; }
                    .loader-ring-inner { animation: ring-spin 2.5s linear infinite; }
                    .loader-icon-pulse { animation: icon-pulse 2s ease-in-out infinite; }
                    .loader-text-reveal { 
                        animation: text-reveal 0.8s ease-out forwards;
                        opacity: 0;
                    }
                    .loader-text-reveal-delay { 
                        animation: text-reveal 0.8s ease-out 0.2s forwards;
                        opacity: 0;
                    }
                    .loader-fade-in {
                        animation: fade-in 0.8s ease-out 0.5s forwards;
                        opacity: 0;
                    }
                    .loader-progress {
                        animation: progress-fill 1s ease-in-out forwards;
                    }
                `}</style>
            </div>
        );
    }

    return (
        <div
            ref={sliderRef}
            className="relative w-screen h-screen overflow-hidden bg-black"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => !isMobile && setShowControls(false)}
        >
            {/* Dynamic Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950/90 to-slate-950"></div>

            {/* Top Navigation Bar - Simplified for Mobile */}
            <div className={`absolute top-0 left-0 right-0 z-50 transition-all duration-300 ${showControls || isMobile ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
                }`}>
                <div className="bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm">
                    <div className="px-4 md:px-10 py-3 md:py-4">
                        <div className="flex items-center justify-between">
                            {/* Brand - Simplified for Mobile */}
                            <div className="flex items-center gap-2 md:gap-4">
                                <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-teal-500 to-yellow-500 flex items-center justify-center">
                                    <MdScience className="text-white text-base md:text-2xl" />
                                </div>
                                <div>
                                    <h2 className="text-white font-bold text-sm md:text-xl truncate max-w-[150px] md:max-w-none">
                                        Vidyarjan Tutorial
                                    </h2>
                                    {!isMobile && (
                                        <p className="text-teal-400/80 text-xs uppercase tracking-wider">Academy of Excellence</p>
                                    )}
                                </div>
                            </div>

                            {/* Slide Counter - Mobile Optimized */}
                            <div className="flex items-center gap-2 md:gap-6">
                                <div className="px-2 md:px-4 py-1 md:py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                                    <span className="text-white text-xs md:text-sm font-medium">
                                        {isMobile ?
                                            `${activeIndex + 1}/${banners.length}` :
                                            `${String(activeIndex + 1).padStart(2, '0')} / ${String(banners.length).padStart(2, '0')}`
                                        }
                                    </span>
                                </div>

                                {!isMobile && (
                                    <button
                                        onClick={toggleFullscreen}
                                        className="p-2 hover:bg-white/10 rounded-full transition-all duration-300 text-white/80 hover:text-teal-400"
                                    >
                                        {isFullscreen ?
                                            <MdFullscreenExit className="text-2xl" /> :
                                            <MdFullscreen className="text-2xl" />
                                        }
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Slider - Full Screen with Proper Image Display */}
            <div className="absolute inset-0">
                {banners.length > 0 ? (
                    <Swiper
                        modules={[Autoplay, Pagination, EffectFade, Navigation]}
                        autoplay={{
                            delay: isMobile ? 4000 : 6000,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true
                        }}
                        pagination={{
                            clickable: true,
                            dynamicBullets: isMobile ? false : true,
                            dynamicMainBullets: isMobile ? 0 : 7,
                        }}
                        navigation={!isMobile}
                        effect="fade"
                        fadeEffect={{ crossFade: true }}
                        loop={banners.length >= 2}
                        speed={isMobile ? 800 : 1500}
                        onSwiper={setSwiperInstance}
                        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                        className="w-full h-full"
                    >
                        {banners.map((banner, index) => (
                            <SwiperSlide key={index}>
                                <div className="relative w-full h-full flex items-center justify-center bg-black">
                                    {/* Image Container - Optimized for Mobile */}
                                    <div className="absolute inset-0 flex items-center justify-center bg-black">
                                        <img
                                            src={`${baseUrl}${banner.image_url}`}
                                            alt={`Slide ${index + 1}`}
                                            className={`
                                            w-full h-full
                                            ${isMobile
                                                    ? 'object-contain' // Show full image on mobile
                                                    : 'object-cover'   // Cover on desktop
                                                }
                                            transition-all duration-[8000ms]
                                            ${activeIndex === index && !isMobile ? 'scale-110' : 'scale-100'}
                                        `}
                                            style={{
                                                maxHeight: '100vh',
                                                maxWidth: '100vw'
                                            }}
                                            onError={(e) => {
                                                e.target.src = `https://picsum.photos/1080/1920?random=${index}`;
                                            }}
                                        />
                                    </div>

                                    {/* Gradient Overlays - Adjusted for Mobile */}
                                    <div className={`absolute inset-0 ${isMobile
                                        ? 'bg-gradient-to-t from-black/90 via-black/40 to-transparent'
                                        : 'bg-gradient-to-r from-black/90 via-black/50 to-transparent'
                                        }`}></div>

                                    {/* Additional overlay for better text readability on mobile */}
                                    {isMobile && (
                                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80"></div>
                                    )}

                                    {/* Content - Optimized for Mobile */}
                                    <div className={`absolute inset-0 flex ${getContentPosition()}`}>
                                        <div className={`w-full ${isMobile ? 'px-6 pb-16' : 'container mx-auto px-8 md:px-16 lg:px-24'}`}>
                                            <div className={`${!isMobile && 'max-w-4xl'}`}>
                                                <div className={`transform transition-all duration-1000 delay-300 ${activeIndex === index ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                                                    }`}>

                                                    {/* Category Tag - Hidden on Mobile or Simplified */}
                                                    {!isMobile && (
                                                        <div className="flex items-center gap-3 mb-6">
                                                            <div className="w-16 h-0.5 bg-gradient-to-r from-teal-500 to-yellow-500"></div>
                                                            <span className="text-teal-400 text-sm uppercase tracking-[0.4em] font-semibold">
                                                                Premium Feature
                                                            </span>
                                                        </div>
                                                    )}

                                                    {/* Mobile Category Badge */}
                                                    {isMobile && (
                                                        <div className="inline-block px-3 py-1 mb-3 bg-teal-500/20 backdrop-blur-md rounded-full border border-teal-500/30">
                                                            <span className="text-teal-400 text-xs uppercase tracking-wider">Featured</span>
                                                        </div>
                                                    )}

                                                    {/* Main Headline - Responsive Text Sizes */}
                                                    <h1 className={`
                                                    ${getTitleSize()} 
                                                    font-bold text-white mb-2 md:mb-6 leading-tight
                                                    ${isMobile ? 'text-left' : ''}
                                                `}>
                                                        {isMobile
                                                            ? (banner.text?.substring(0, 50) || 'Vidyarjan Tutorial')
                                                            : (banner.text || `Shape Your Future at`)
                                                        }
                                                        {!isMobile && (
                                                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-yellow-400 mt-2">
                                                                Vidyarjan Tutorial
                                                            </span>
                                                        )}
                                                    </h1>

                                                    {/* Description - Hidden on Mobile or Shortened */}
                                                    {!isMobile && (
                                                        <p className="text-gray-300 text-lg md:text-xl lg:text-2xl mb-8 max-w-2xl leading-relaxed">
                                                            Empowering the next generation of innovators with cutting-edge research facilities,
                                                            expert mentorship, and a legacy of academic excellence.
                                                        </p>
                                                    )}

                                                    {isMobile && (
                                                        <p className="text-gray-300 text-sm mb-4 text-left max-w-xs">
                                                            Excellence in science education since 1998
                                                        </p>
                                                    )}

                                                    {/* CTA Buttons - Mobile Optimized */}
                                                    <div className={`flex ${isMobile ? 'flex-row gap-3' : 'flex-wrap gap-4'}`}>
                                                        <button className={`
                                                        bg-gradient-to-r from-teal-500 to-yellow-500 
                                                        ${isMobile ? 'px-5 py-2.5 text-sm' : 'px-8 py-4 text-lg'}
                                                        rounded-full text-white font-semibold 
                                                        shadow-lg hover:shadow-teal-500/30 
                                                        transition-all duration-300
                                                        flex items-center gap-2
                                                    `}>
                                                            <span>{isMobile ? 'Explore' : 'Begin Your Journey'}</span>
                                                            <FaRocket className={isMobile ? 'text-xs' : 'group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform'} />
                                                        </button>

                                                        {!isMobile && (
                                                            <button className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/20 rounded-full text-white font-semibold text-lg hover:bg-white/10 transition-all duration-300 flex items-center gap-3">
                                                                <FaPlay className="text-sm" />
                                                                Watch Overview
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Mobile Stats Bar */}
                                    {isMobile && (
                                        <div className="absolute bottom-32 left-0 right-0 flex justify-center px-6">
                                            <div className="bg-black/40 backdrop-blur-md rounded-full px-4 py-2 border border-white/10">
                                                <div className="flex items-center gap-4">
                                                    <div className="flex items-center gap-1">
                                                        <FaGraduationCap className="text-teal-400 text-xs" />
                                                        <span className="text-white text-xs">5000+</span>
                                                    </div>
                                                    <div className="w-px h-3 bg-white/20"></div>
                                                    <div className="flex items-center gap-1">
                                                        <FaAward className="text-teal-400 text-xs" />
                                                        <span className="text-white text-xs">25+</span>
                                                    </div>
                                                    <div className="w-px h-3 bg-white/20"></div>
                                                    <div className="flex items-center gap-1">
                                                        <FaUsers className="text-teal-400 text-xs" />
                                                        <span className="text-white text-xs">120+</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
                        <div className="text-center text-white/50">
                            <MdScience className="text-6xl mx-auto mb-4 text-teal-500/50" />
                            <p className="text-lg font-medium">Loading banners...</p>
                        </div>
                    </div>
                )}

                {/* Mobile Navigation Dots - Custom Styled */}
                {isMobile && (
                    <style>{`
                        .swiper-pagination {
                            bottom: 90px !important;
                        }
                        .swiper-pagination-bullet {
                            width: 6px;
                            height: 6px;
                            background: rgba(255,255,255,0.5);
                            opacity: 1;
                            margin: 0 4px !important;
                        }
                        .swiper-pagination-bullet-active {
                            width: 20px;
                            border-radius: 3px;
                            background: linear-gradient(to right, #1AA79A, #26C9B8);
                        }
                    `}</style>
                )}

                {/* Desktop Navigation Arrows */}
                {!isMobile && (
                    <>
                        <button className="custom-swiper-prev absolute left-6 md:left-10 top-1/2 -translate-y-1/2 z-40 group">
                            <IoIosArrowDropleftCircle className="text-white/80 hover:text-white text-5xl md:text-6xl transition-all duration-300 hover:scale-110" />
                        </button>
                        <button className="custom-swiper-next absolute right-6 md:right-10 top-1/2 -translate-y-1/2 z-40 group">
                            <IoIosArrowDroprightCircle className="text-white/80 hover:text-white text-5xl md:text-6xl transition-all duration-300 hover:scale-110" />
                        </button>
                    </>
                )}
            </div>

            {/* Bottom Control Panel - Mobile Optimized */}
            <div className={`absolute bottom-0 left-0 right-0 z-50 transition-all duration-300 ${showControls || isMobile ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                }`}>
                <div className="bg-gradient-to-t from-black/95 to-transparent backdrop-blur-sm">
                    <div className="px-4 md:px-10 py-4 md:py-6">

                        {/* Mobile Controls */}
                        {isMobile ? (
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <button
                                        onClick={toggleAutoplay}
                                        className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-white"
                                    >
                                        {isPlaying ?
                                            <FaPause className="text-xs" /> :
                                            <FaPlay className="text-xs" />
                                        }
                                        <span className="text-xs">{isPlaying ? 'Pause' : 'Play'}</span>
                                    </button>

                                    <button
                                        onClick={toggleFullscreen}
                                        className="p-2 bg-white/10 rounded-full text-white"
                                    >
                                        {isFullscreen ?
                                            <FaCompress className="text-sm" /> :
                                            <FaExpand className="text-sm" />
                                        }
                                    </button>
                                </div>

                                <div className="text-white/60 text-xs">
                                    Swipe to navigate
                                </div>
                            </div>
                        ) : (
                            /* Desktop Controls */
                            <>
                                {/* Progress Bar */}
                                <div className="absolute top-0 left-0 right-0 h-0.5 bg-white/10">
                                    <div
                                        className="h-full bg-gradient-to-r from-teal-500 to-yellow-500 transition-all duration-100"
                                        style={{ width: `${progress}%` }}
                                    ></div>
                                </div>

                                <div className="flex items-center justify-between">
                                    {/* Left Controls */}
                                    <div className="flex items-center gap-4">
                                        <button
                                            onClick={toggleAutoplay}
                                            className="flex items-center gap-3 px-5 py-2.5 bg-white/5 hover:bg-white/10 rounded-full text-white transition-all duration-300"
                                        >
                                            {isPlaying ? <FaPause className="text-sm" /> : <FaPlay className="text-sm" />}
                                            <span className="text-sm font-medium">{isPlaying ? 'Pause' : 'Play'}</span>
                                        </button>

                                        <button
                                            onClick={toggleMute}
                                            className="p-2.5 hover:bg-white/10 rounded-full text-white/80 hover:text-white"
                                        >
                                            {isMuted ? <FaVolumeMute className="text-lg" /> : <FaVolumeUp className="text-lg" />}
                                        </button>
                                    </div>

                                    {/* Right Controls */}
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={toggleFullscreen}
                                            className="p-2.5 hover:bg-white/10 rounded-full text-white/80 hover:text-white"
                                        >
                                            {isFullscreen ? <FaCompress className="text-lg" /> : <FaExpand className="text-lg" />}
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile Swipe Instruction */}
            {isMobile && (
                <div className="absolute bottom-24 left-0 right-0 flex justify-center">
                    <div className="bg-black/30 backdrop-blur-sm px-4 py-1.5 rounded-full border border-white/10">
                        <span className="text-white/60 text-xs flex items-center gap-2">
                            <FaChevronLeft className="text-[10px]" />
                            Swipe to navigate
                            <FaChevronRight className="text-[10px]" />
                        </span>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes loading-bar {
                    0% { width: 0%; }
                    50% { width: 100%; }
                    100% { width: 0%; }
                }
                .animate-loading-bar {
                    animation: loading-bar 2s ease-in-out infinite;
                }
                
                /* Mobile specific styles */
                @media (max-width: 767px) {
                    .swiper-slide {
                        background-color: black;
                    }
                    .swiper-slide img {
                        object-fit: contain !important;
                        background-color: black;
                    }
                }
            `}</style>
        </div>
    );
};

export default ImageSlider;