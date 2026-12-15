import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { 
  Building, 
  ShieldCheck, 
  Trees, 
  Users, 
  Layers, 
  TrendingUp, 
  ArrowLeft,
  ArrowRight,
  Building2,
  Hotel,
  LandPlot,
  Briefcase,
  PieChart,
  Star,
  Quote,
  CheckCircle2
} from 'lucide-react';
import { PageView } from '../types';
import { PROJECTS, DIVISIONS } from '../data/mockData';
import { SisterConcernsCarousel } from '../components/SisterConcernsCarousel';

interface HomeViewProps {
  onNavigate: (view: PageView) => void;
  onRequestCall: () => void;
}

const HERO_SLIDES = [
  {
    id: 'purbachal',
    image: '/assets/images/purbachal_hero.jpg',
    tag: '1,300 Bigha Master Plan · Purbachal',
    title: 'Purbachal Aasceend Town',
    subtitle: 'Where Modern Living Meets Nature’s Serenity',
    projectId: 'purbachal-aasceend-town'
  },

 {
  id: 'eastern',
  image: '/assets/images/nature2.jpg',
  tag: '700 Bigha Residential Oasis · East Dhaka',
  title: 'Signature Bay Hotel',
  subtitle: 'A Master-Planned Community of Contemporary Living',
  projectId: 'signature-bay-hotel'
},
  {
    id: 'eastern',
    image: '/assets/images/nature2.jpg',
    tag: '700 Bigha Residential Oasis · East Dhaka',
    title: 'Aasceend Eastern Town',
    subtitle: 'A Master-Planned Community of Contemporary Living',
    projectId: 'aasceend-eastern-town'
  },

  {
    id: 'green',
    image: '/assets/images/nature3.jpg',
    tag: 'Dhaka-Mawa Padma Expressway Corridor',
    title: 'Aasceend Green Town',
    subtitle: 'Eco-Living with Expansive Landscaped Parks & Road Networks',
    projectId: 'aasceend-green-town'
  },
  {
    id: 'river-view',
    image: '/assets/images/cover2.jpg',
    tag: '12 Mins from National Parliament · Waterfront',
    title: 'Aasceend River View Town',
    subtitle: 'Live Close To Nature, Stay Close To The City',
    projectId: 'aasceend-river-view-town'
  },
  {
    id: 'hospitality',
    image: '/assets/images/soa.jpg',
    tag: '5-Star Luxury Coastal Destination',
    title: 'Soa Resort',
    subtitle: 'Share-Based Ownership & Guaranteed Annual Dividend Growth',

    projectId: 'soa-resort'

   

  }
];

interface BusinessSector {
  id: string;
  divisionId: string;
  name: string;
  titleLines: string[];
  concernName: string;
  concerns?: { name: string; divisionId?: string; projectId?: string }[];
  image: string;
}

const BUSINESS_SECTORS: BusinessSector[] = [
  {
    id: 'real-estate',
    divisionId: 'real-estate',
    name: 'Real Estate',
    titleLines: ['REAL ESTATE'],
    concernName: 'AASCEEND PROPERTY DEVELOPMENT LIMITED',
    concerns: [
      { name: 'Aasceend Property Development Limited', divisionId: 'real-estate' },
      { name: 'Aasceend Town Development Limited', divisionId: 'town-development' },
      { name: 'Aasceend Holdings Limited', divisionId: 'holdings' },
    ],
    image: '/assets/sectors/property_development.jpg'
  },
  {
    id: 'hotels-resorts',
    divisionId: 'hotel-resort',
    name: 'Hotels & Resorts',
    titleLines: ['HOTELS & RESORTS'],
    concernName: 'AASCEEND HOTELS & RESORTS LIMITED',
    concerns: [
      { name: 'Aasceend Hotels & Resorts Limited', divisionId: 'hotel-resort' },
    ],
    image: '/assets/sectors/hotels_resorts.jpg'
  },
  {
    id: 'education',
    divisionId: 'education',
    name: 'Global Education',
    titleLines: ['GLOBAL EDUCATION'],
    concernName: 'AASCEEND GLOBAL EDUCATION & CONSULTANCY LIMITED',
    concerns: [
      { name: 'Aasceend Global Education & Consultancy Limited', divisionId: 'education' },
    ],
    image: '/assets/sectors/global_education_featured.jpg'
  },
  {
    id: 'agro-fisheries',
    divisionId: 'agro-fisheries',
    name: 'Agro & Fisheries',
    titleLines: ['AGRO & FISHERIES'],
    concernName: 'AASCEEND AGRO & FISHERIES LIMITED',
    concerns: [
      { name: 'Aasceend Agro & Fisheries Limited', divisionId: 'agro-fisheries' },
    ],
    image: '/assets/sectors/agro_fisheries.jpg'
  },
  {
    id: 'garments',
    divisionId: 'garments',
    name: 'Garments & Textile',
    titleLines: ['GARMENTS & TEXTILE'],
    concernName: 'AASCEEND GARMENTS LIMITED',
    concerns: [
      { name: 'Aasceend Garments Limited', divisionId: 'garments' },
    ],
    image: '/assets/sectors/garments.jpg'
  },
  {
    id: 'it-technology',
    divisionId: 'it-technology',
    name: 'Information Technology',
    titleLines: ['INFORMATION', 'TECHNOLOGY'],
    concernName: 'AASCEEND SYSTEMS LIMITED',
    concerns: [
      { name: 'Aasceend Systems Limited', divisionId: 'it-technology' },
    ],
    image: '/assets/sectors/it_solutions.jpg'
  },
  {
    id: 'foundation',
    divisionId: 'foundation',
    name: 'Foundation',
    titleLines: ['FOUNDATION'],
    concernName: 'AASCEEND FOUNDATION',
    concerns: [
      { name: 'Aasceend Foundation', divisionId: 'foundation' },
    ],
    image: '/assets/sectors/social_impact.jpg'
  },
  {
    id: 'logistics',
    divisionId: 'logistics',
    name: 'Logistics',
    titleLines: ['LOGISTICS'],
    concernName: 'AASCEEND LOGISTICS LIMITED',
    concerns: [
      { name: 'Aasceend Logistics Limited', divisionId: 'logistics' },
    ],
    image: '/assets/sectors/logistics.jpg'
  },
  {
    id: 'media',
    divisionId: 'media',
    name: 'Media',
    titleLines: ['MEDIA'],
    concernName: 'AASCEEND MEDIA LIMITED',
    concerns: [
      { name: 'Aasceend Media Limited', divisionId: 'media' },
    ],
    image: '/assets/sectors/media.jpg'
  }
];

const TRUST_PILLARS = [
  {
    icon: Layers,
    title: 'Planned Development Approach',
    description: 'Every project is carefully designed with structured planning and long-term development vision to ensure generational longevity.'
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Land & Project Process',
    description: 'We emphasize clarity, verified documentation, and responsible development practices at every stage of plot demarcation.'
  },
  {
    icon: Trees,
    title: 'Future-Focused Communities',
    description: 'Our developments are planned to support modern living, open breathing landscapes, hospitality, and sustainable lifestyle growth.'
  },
  {
    icon: Users,
    title: 'Customer-First Philosophy',
    description: 'We prioritize trust, transparent communication, and long-term relationships with our valued buyers and strategic investors.'
  },
  {
    icon: Building,
    title: 'Multi-Sector Development Group',
    description: 'Operating across real estate, resort, IT, media, textiles, and hospitality sectors under a unified corporate roadmap.'
  },
  {
    icon: TrendingUp,
    title: 'Growing Development Portfolio',
    description: 'A diversified collection of residential townships, resort retreats, and commercial hospitality shaping future destinations.'
  }
];

interface Testimonial {
  id: string;
  name: string;
  role: string;
  project: string;
  rating: number;
  avatar: string;
  initials: string;
  comment: string;
  date: string;
}

const CLIENT_TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Engr. Md. Rafiqul Islam',
    role: 'Plot Owner',
    project: 'Purbachal  Town',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80',
    initials: 'RI',
    comment: "Investing in Purbachal Aasceend Town has been one of the wisest decisions for my family's future. The legal transparency, timely land registration, and well-engineered layout set a high standard in Bangladesh's real estate sector. The corporate team at Baridhara DOHS was exceptionally supportive throughout.",
    date: 'October 2024'
  },
  {
    id: '2',
    name: 'Dr. Farhana Yasmin',
    role: 'Resident & Investor',
    project: ' Green Town',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=160&auto=format&fit=crop&q=80',
    initials: 'FY',
    comment: 'What truly impressed me about Aasceend Green Town is their dedication to sustainable urban living and ample open green spaces. Clear mutation papers and genuine developer accountability gave us complete peace of mind. Aasceend Group truly honors their commitment.',
    date: 'August 2024'
  },
  {
    id: '3',
    name: 'Tanvir Ahmed Chowdhury',
    role: 'Managing Director, Apex Logistics Ltd.',
    project: 'Corporate Logistics Partner',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&auto=format&fit=crop&q=80',
    initials: 'TC',
    comment: 'Our long-term collaboration with Aasceend Group across logistics and system solutions has been seamless. Their visionary leadership, strict adherence to deadlines, and strong corporate ethics make them an exceptional conglomerate partner in Bangladesh.',
    date: 'November 2024'
  },
  {
    id: '4',
    name: 'Kazi Shamsul Alam',
    role: 'Club Member & Guest',
    project: 'EDEN Paradise Resort',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=160&auto=format&fit=crop&q=80',
    initials: 'KA',
    comment: 'The architectural elegance and tranquil ambiance at EDEN Paradise Resort are world-class. From premier hospitality to scenic natural surroundings, Aasceend Group has built a retreat that truly redefines luxury tourism and resort living in Bangladesh.',
    date: 'December 2024'
  },
  {
    id: '5',
    name: 'Syed Nazmul Huda',
    role: 'Commercial Landowner',
    project: ' Eastern Town',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=160&auto=format&fit=crop&q=80',
    initials: 'SH',
    comment: "Aasceend Group's long-term master planning and engineering rigor are remarkable. Their head office provided seamless end-to-end guidance, answering every query with total transparency. Highly recommended for genuine, hassle-free real estate investment.",
    date: 'January 2025'
  }
];

interface StatCounterProps {
  value: number;
  suffix?: string;
  padZero?: boolean;
  duration?: number;
  trigger?: boolean;
}

const StatCounter: React.FC<StatCounterProps> = ({ 
  value, 
  suffix = '', 
  padZero = false, 
  duration = 2,
  trigger = true 
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;

    let startTimestamp: number | null = null;
    let animId: number;

    const animateCount = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = (timestamp - startTimestamp) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      
      // Smooth deceleration: easeOutExpo
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.round(ease * value);
      setCount(current);

      if (progress < 1) {
        animId = requestAnimationFrame(animateCount);
      } else {
        setCount(value);
      }
    };

    animId = requestAnimationFrame(animateCount);
    return () => cancelAnimationFrame(animId);
  }, [trigger, value, duration]);

  const formatted = padZero && count < 10 ? `0${count}` : `${count}`;

  return (
    <span className="inline-block tabular-nums">
      {formatted}{suffix}
    </span>
  );
};

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onRequestCall }) => {
  const [touchSector, setTouchSector] = useState<string | null>(null);
  const sectorPointerType = React.useRef('');
  const atAGlanceRef = React.useRef<HTMLDivElement>(null);
  const isAtAGlanceInView = useInView(atAGlanceRef, { once: true, margin: '-50px' });

  // Real Estate Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);

  // Testimonial Carousel State (5 client reviews)
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isTestimonialHovered, setIsTestimonialHovered] = useState(false);
  const [testimonialVisibleCount, setTestimonialVisibleCount] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setTestimonialVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setTestimonialVisibleCount(2);
      } else {
        setTestimonialVisibleCount(3);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxTestimonialIndex = Math.max(0, CLIENT_TESTIMONIALS.length - testimonialVisibleCount);

  useEffect(() => {
    if (isTestimonialHovered) return;
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev >= maxTestimonialIndex ? 0 : prev + 1));
    }, 5500);
    return () => clearInterval(timer);
  }, [isTestimonialHovered, maxTestimonialIndex]);

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev >= maxTestimonialIndex ? 0 : prev + 1));
  };

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev <= 0 ? maxTestimonialIndex : prev - 1));
  };

  // Auto-play carousel timer (advances every 5 seconds)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Preload the next hero slide image so carousel transitions are instant
  useEffect(() => {
    const nextIdx = (currentSlide + 1) % HERO_SLIDES.length;
    const img = new Image();
    img.src = HERO_SLIDES[nextIdx].image;
  }, [currentSlide]);

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  // Project Category Filter

  const [projectFilter, setProjectFilter] = useState<'all' | 'township' | 'hospitality'>('all');


  const EXCLUDED_FEATURED_PROJECT_IDS = new Set([
    'ag-six-point-town',
    'ag-six-point-resort',
  ]);


  const FEATURED_PROJECT_ORDER = [
    'purbachal-aasceend-town',
    'aasceend-eastern-town',
    'aasceend-green-town',
    'aasceend-river-view-town',
    'aasceend-town',
    'ag-dhaka-town',

    'eden-paradise-resort',
    'aasceend-riviera-resort',
    'signature-bay-hotel',
    'soa-resort',

  
    'eden-paradise-resort',
    'aasceend-riviera-resort',
    'signature-bay-hotel',
    'soa-resort',
    'ag-six-point-resort'

  ];

  const featuredProjects = PROJECTS.filter(
    (p) => !EXCLUDED_FEATURED_PROJECT_IDS.has(p.id)
  );

  const filteredProjects = featuredProjects
    .filter((p) => {
      if (projectFilter === 'all') return true;
      if (projectFilter === 'township') return p.category === 'township';
      if (projectFilter === 'hospitality') return p.category === 'resort' || p.category === 'hotel';
      return true;
    })
    .sort((a, b) => {
      const idxA = FEATURED_PROJECT_ORDER.indexOf(a.id);
      const idxB = FEATURED_PROJECT_ORDER.indexOf(b.id);
      return (idxA !== -1 ? idxA : 99) - (idxB !== -1 ? idxB : 99);
    });

  // Stagger animation variants

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const }
    }
  };

  return (
    <div className="space-y-16 lg:space-y-24">
      
      {/* 1. HERO SECTION WITH RUNNING REAL ESTATE CAROUSEL */}
    
<section id="hero-section" className="relative bg-green-950 min-h-svh lg:min-h-screen flex items-center pt-24 pb-8 lg:pb-24 overflow-hidden">
        
  {/* Carousel Background Images with Smooth Crossfade */}
  <div className="absolute inset-0 z-0">
    <AnimatePresence initial={false} mode="sync">
      <motion.div
        key={HERO_SLIDES[currentSlide].id}
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
        className="absolute inset-0"
      >
        <img
          src={HERO_SLIDES[currentSlide].image}
          alt={HERO_SLIDES[currentSlide].title}
          fetchPriority={currentSlide === 0 ? 'high' : 'auto'}
          decoding="async"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>
    </AnimatePresence>
  </div>

  <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/45 via-black/25 to-black/45 lg:hidden" />

  <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="relative max-w-3xl text-center text-white lg:text-left">
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="space-y-6"
      >
        <h1
          style={{ fontWeight: 800, textShadow: '0 2px 12px rgba(0, 0, 0, 0.85), 0 4px 24px rgba(0, 0, 0, 0.5)' }}
          className="text-[2.65rem] sm:text-6xl lg:text-7xl font-heading tracking-tight text-white leading-[1.08]"
        >
          Aasceend Group
        </h1>

        <div
          style={{ textShadow: '0 2px 10px rgba(0, 0, 0, 0.85), 0 4px 18px rgba(0, 0, 0, 0.45)' }}
          className="text-2xl sm:text-3xl lg:text-4xl font-semibold font-heading text-white leading-snug"
        >
          Your Dreams,<br className="lg:hidden" />{' '}Our Commitment.
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-1 lg:justify-start">
          <button
            onClick={() => onNavigate({ type: 'project', projectId: HERO_SLIDES[currentSlide].projectId })}
            className="bg-[#006838] hover:bg-[#00552e] text-white font-sans text-sm sm:text-base font-medium leading-snug px-7 py-4 rounded-xl shadow-lg shadow-black/40 flex items-center gap-3 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <span>{HERO_SLIDES[currentSlide].title}</span>
            <ArrowRight className="size-4 shrink-0" />
          </button>
        </div>



        {/* Circular Arrow Navigation Controls (White Opacity) */}
        <div className="flex justify-end pt-10 sm:pt-14 lg:justify-start">
          <div className="inline-flex items-center gap-1 rounded-xl bg-[#073c28]/85 p-1 lg:gap-3.5 lg:rounded-none lg:bg-transparent lg:p-0">
            {[
              {
                label: 'Previous Slide',
                onClick: handlePrevSlide,
                Icon: ArrowLeft,
                bgClass: '',
              },
              {
                label: 'Next Slide',
                onClick: handleNextSlide,
                Icon: ArrowRight,
                bgClass: '',
              },
            ].map(({ label, onClick, Icon, bgClass }) => (
              <button
                key={label}
                type="button"
                onClick={onClick}
                aria-label={label}
                className={`w-11 h-11 sm:w-12 sm:h-12 rounded-lg lg:rounded-full ${bgClass} text-white border border-white/35 backdrop-blur-md shadow-lg shadow-black/25 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer`}
              >
                <Icon className="w-5 h-5 drop-shadow" strokeWidth={2.2} />
              </button>
            ))}
          </div>
        </div>

      </motion.div>
    </div>
  </div>
</section>


      {/* 2. FEATURED PROJECTS SECTION */}
      


<section className="bg-neutral-100/80 dark:bg-neutral-900/50 py-16 lg:py-20 border-y border-neutral-200 dark:border-neutral-800">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    {/* Section Header */}
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
      <div>
        <h2 className="text-3xl sm:text-4xl font-semibold text-green-800 dark:text-green-400 leading-tight tracking-wide">
          FEATURED PROJECTS
        </h2>

        <p className="text-sm sm:text-base text-green-950/80 dark:text-green-100/80 mt-3 max-w-2xl leading-[1.75]">
          Modern master-planned residential townships, scenic riverfront
          communities, and luxury 5-star hotel & resort destinations
          across prime corridors in Bangladesh.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center p-1 bg-white dark:bg-neutral-800 rounded-xl border border-green-200 dark:border-green-800 shadow-sm text-sm shrink-0 self-start md:self-auto gap-1">

        <button
          onClick={() => setProjectFilter("all")}
          className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg font-medium leading-snug transition-colors cursor-pointer flex items-center gap-2 ${
            projectFilter === "all"
              ? "bg-[#006838] text-white shadow-sm"
              : "text-green-900 dark:text-green-200 hover:text-[#006838] hover:bg-green-50 dark:hover:bg-neutral-700"
          }`}
        >
          <span>All Projects</span>
          <span className={`text-[11px] px-1.5 py-0.5 rounded-full tabular-nums font-medium ${
            projectFilter === "all"
              ? "bg-white/20 text-white"
              : "bg-green-100 dark:bg-neutral-700 text-green-800 dark:text-green-300"
          }`}>
            {featuredProjects.length}
          </span>
        </button>

        <button
          onClick={() => setProjectFilter("township")}
          className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg font-medium leading-snug transition-colors cursor-pointer flex items-center gap-2 ${
            projectFilter === "township"
              ? "bg-[#006838] text-white shadow-sm"
              : "text-green-900 dark:text-green-200 hover:text-[#006838] hover:bg-emerald-50 dark:hover:bg-neutral-700"
          }`}
        >
          <span>Townships</span>
          <span className={`text-[11px] px-1.5 py-0.5 rounded-full tabular-nums font-medium ${
            projectFilter === "township"
              ? "bg-white/20 text-white"
              : "bg-green-100 dark:bg-neutral-700 text-green-800 dark:text-green-300"
          }`}>
            {featuredProjects.filter((p) => p.category === "township").length}
          </span>
        </button>

        <button
          onClick={() => setProjectFilter("hospitality")}
          className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg font-medium leading-snug transition-colors cursor-pointer flex items-center gap-2 ${
            projectFilter === "hospitality"
              ? "bg-[#006838] text-white shadow-sm"
              : "text-green-900 dark:text-green-200 hover:text-[#006838] hover:bg-emerald-50 dark:hover:bg-neutral-700"
          }`}
        >
          <span>Resorts & Hotels</span>
          <span className={`text-[11px] px-1.5 py-0.5 rounded-full tabular-nums font-medium ${
            projectFilter === "hospitality"
              ? "bg-white/20 text-white"
              : "bg-emerald-100 dark:bg-neutral-700 text-green-800 dark:text-green-300"
          }`}>
            {
              featuredProjects.filter(
                (p) => p.category === "resort" || p.category === "hotel"
              ).length
            }
          </span>
        </button>
      </div>
    </div>

    {/* Project Cards */}
    <AnimatePresence mode="wait">
      <motion.div
        key={projectFilter}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredProjects.map((proj, idx) => {

          return (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              whileHover={{
                y: -8,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              transition={{
                duration: 0.9,
                delay: (idx % 3) * 0.18,
                ease: [0.16, 1, 0.3, 1]
              }}
              onClick={() =>
                onNavigate({ type: "project", projectId: proj.id })
              }
              className="
                relative
                bg-white dark:bg-neutral-900
                rounded-2xl overflow-hidden
                shadow-sm hover:shadow-2xl
                hover:shadow-emerald-950/15
                transition-shadow duration-500
                cursor-pointer group
                flex flex-col
              "
            >

              {/* Hero Image */}
              <div className="relative h-44 sm:h-48 overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                <img
                  src={proj.heroImage}
                  alt={proj.name}
                  loading="lazy"
                  decoding="async"
                  className="
                    w-full h-full object-cover
                    group-hover:scale-110
                    transition-transform duration-700 ease-out
                  "
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/25 via-transparent to-transparent opacity-70 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none" />
              </div>

              {/* Subtle Bottom Green Accent Line on Hover */}
              <div className="h-0.75 w-full bg-linear-to-r from-green-500 via-[#006838] to-green-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out" />

              {/* Logo & Project Name */}
              <div className="
                px-4 pt-3.5 pb-4
                flex flex-col
                items-center
                justify-center
                text-center
                bg-white dark:bg-neutral-900
              ">

                {/* Project Logo */}
                {proj.projectLogoUrl && (
                  <div className="
                    w-full
                    h-20
                    flex items-center justify-center
                    px-2
                  ">
                    <img
                      src={proj.projectLogoUrl}
                      alt={`${proj.name} Logo`}
                      loading="lazy"
                      className="
                        max-h-16
                        max-w-50
                        w-auto
                        h-auto
                        object-contain
                        transition-transform duration-300
                        group-hover:scale-105
                      "
                    />
                  </div>
                )}

                {/* English Project Name */}
                <div className="w-full flex items-center justify-center mt-2.5 px-1">

                  <h3
                    className="
                      w-full
                      font-semibold
                      font-heading
                      text-[#074b31]
                      dark:text-green-400
                      tracking-normal
                      text-center
                      leading-snug
                      wrap-break-word
                      transition-colors
                      group-hover:text-green-600
                      dark:group-hover:text-green-300
                      text-base sm:text-lg
                    "
                  >
                    {proj.name}
                  </h3>

                </div>

              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </AnimatePresence>

  </div>
</section>
{/* 3. BUILDING TRUST THROUGH PLANNING, TRANSPARENCY, AND VISION */}
      <section className="relative py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
            <h2 className="text-[1.65rem] sm:text-4xl lg:text-[2.625rem] font-semibold text-[#0a6139] dark:text-green-400 leading-[1.28] text-balance">
              Building Trust Through Planning, Transparency, and Vision
            </h2>
            <div className="w-20 h-1 mx-auto mt-4 rounded-full text-white" />
          </div> 

          {/* Frosted Green Glass Door Cards Grid */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          > 
            {TRUST_PILLARS.map((pillar) => {
              const IconComponent = pillar.icon;
              return (
                <motion.div 
                  key={pillar.title}
                  variants={itemVariants} 
                  className="group relative p-7 rounded-2xl backdrop-blur-md bg-green-600/4 hover:bg-green-600/9 dark:bg-green-950/20 dark:hover:bg-green-950/40 border border-green-600/25 border-t-green-500/40 hover:border-[#044728] dark:hover:border-green-400 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                >
                  {/* Green Glass Door Shine / Reflection Highlight */}
                  <div className="absolute inset-0 bg-linear-to-br from-white/40 via-green-500/4 to-transparent pointer-events-none rounded-2xl" />

                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-green-600/10 border border-green-600/25 backdrop-blur-sm text-[#0a7c30] dark:text-green-400 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-[#035e33] group-hover:text-white group-hover:border-[#074629dc] transition-all duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold leading-snug text-balance text-neutral-900 dark:text-white group-hover:text-[#1e8809] dark:group-hover:text-green-400 transition-colors mb-2.5">
                      {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-neutral-700 dark:text-neutral-300 leading-[1.8] text-pretty">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div> 
        </div>
      </section>

      {/* 4. AT A GLANCE BANNER SECTION */}
      <section aria-labelledby="at-a-glance-heading">
        <motion.div 
          ref={atAGlanceRef}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative isolate overflow-hidden bg-slate-950 lg:min-h-138 flex items-center"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 [clip-path:inset(0)]"
          >
            <img
              src="/assets/images/at_a_glance_bg.jpg"
              alt=""
              decoding="async"
              className="fixed inset-0 size-full object-cover object-left brightness-125 md:object-center motion-reduce:absolute"
            />
          </div>

          {/* Banner Content Container */}
          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28 [text-shadow:0_1px_3px_#000,0_2px_8px_#000a]">
            <div className="grid items-start gap-8 md:grid-cols-[2fr_3fr] md:gap-10 lg:gap-50">
              
              {/* Section title */}
              <div className="">
                <h2 id="at-a-glance-heading" className="font-heading text-[32px] font-semibold uppercase leading-tight text-[#FFE500] lg:text-[42px]">
                  AT A GLANCE
                </h2>
              </div>

              {/* Right Column: 6 Stats Grid (2 Columns x 3 Rows) */}
              <div className="min-w-0">
                <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 lg:gap-y-18">
                  
                  {/* 1. Active Concerns */}
                  <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] grid-rows-[auto_1fr] gap-x-2.5 sm:gap-x-4 lg:gap-x-8 -translate-x-1 sm:-translate-x-2 lg:-translate-x-3">
                    <div className="col-start-1 row-start-1 size-6 self-center text-[#FFE500] sm:size-7 lg:size-8">
                      <Briefcase 
                        className="size-full" 
                        strokeWidth={1.5} 
                      />
                    </div>
                    <div className="contents">
                      <div className="col-start-2 row-start-1 self-center text-[28px] font-normal leading-tight text-white tabular-nums sm:text-[32px] lg:text-[38px]">

                        <StatCounter value={12} trigger={isAtAGlanceInView} duration={1.8} />

                       

                      </div>
                      <div className="col-start-2 row-start-2 mt-2 text-sm font-medium leading-snug text-slate-200 lg:mt-3 lg:text-base">
                        ACTIVE CONCERNS
                      </div>
                    </div>
                  </div>

                  {/* 2. Employees */}
                  <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] grid-rows-[auto_1fr] gap-x-2.5 sm:gap-x-4 lg:gap-x-8 pl-2 sm:pl-3 lg:pl-4">
                    <div className="col-start-1 row-start-1 size-6 self-center text-[#FFE500] sm:size-7 lg:size-8">
                      <Users 
                        className="size-full" 
                        strokeWidth={1.5} 
                      />
                    </div>
                    <div className="contents">
                      <div className="col-start-2 row-start-1 self-center text-[28px] font-normal leading-tight text-white tabular-nums sm:text-[32px] lg:text-[38px]">
                        <StatCounter value={1000} suffix="+" trigger={isAtAGlanceInView} duration={2.2} />
                      </div>
                      <div className="col-start-2 row-start-2 mt-2 text-sm font-medium leading-snug text-slate-200 lg:mt-3 lg:text-base">
                        EMPLOYEES
                      </div>
                    </div>
                  </div>

                  {/* 3. Sectors */}
                  <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] grid-rows-[auto_1fr] gap-x-2.5 sm:gap-x-4 lg:gap-x-8 -translate-x-1 sm:-translate-x-2 lg:-translate-x-3">
                    <div className="col-start-1 row-start-1 size-6 self-center text-[#FFE500] sm:size-7 lg:size-8">
                      <PieChart 
                        className="size-full" 
                        strokeWidth={1.5} 
                      />
                    </div>
                    <div className="contents">
                      <div className="col-start-2 row-start-1 self-center text-[28px] font-normal leading-tight text-white tabular-nums sm:text-[32px] lg:text-[38px]">
                        <StatCounter value={9} padZero={true} trigger={isAtAGlanceInView} duration={1.8} />
                      </div>
                      <div className="col-start-2 row-start-2 mt-2 text-sm font-medium leading-snug text-slate-200 lg:mt-3 lg:text-base">
                        SECTORS
                      </div>
                    </div>
                  </div>

                  {/* 4. Land Projects */}
                  <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] grid-rows-[auto_1fr] gap-x-2.5 sm:gap-x-4 lg:gap-x-8 pl-2 sm:pl-3 lg:pl-4">
                    <div className="col-start-1 row-start-1 size-6 self-center text-[#FFE500] sm:size-7 lg:size-8">
                      <LandPlot 
                        className="size-full" 
                        strokeWidth={1.5} 
                      />
                    </div>
                    <div className="contents">
                      <div className="col-start-2 row-start-1 self-center text-[28px] font-normal leading-tight text-white tabular-nums sm:text-[32px] lg:text-[38px]">
                        <StatCounter value={7} padZero={true} trigger={isAtAGlanceInView} duration={1.8} />
                      </div>
                      <div className="col-start-2 row-start-2 mt-2 text-sm font-medium leading-snug text-slate-200 lg:mt-3 lg:text-base">
                        LAND PROJECTS
                      </div>
                    </div>
                  </div>

                  {/* 5. Resort & Hotel Projects */}
                  <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] grid-rows-[auto_1fr] gap-x-2.5 sm:gap-x-4 lg:gap-x-8 -translate-x-1 sm:-translate-x-2 lg:-translate-x-3">
                    <div className="col-start-1 row-start-1 size-6 self-center text-[#FFE500] sm:size-7 lg:size-8">
                      <Hotel 
                        className="size-full" 
                        strokeWidth={1.5} 
                      />
                    </div>
                    <div className="contents">
                      <div className="col-start-2 row-start-1 self-center text-[28px] font-normal leading-tight text-white tabular-nums sm:text-[32px] lg:text-[38px]">
                        <StatCounter value={5} padZero={true} trigger={isAtAGlanceInView} duration={1.8} />
                      </div>
                      <div className="col-start-2 row-start-2 mt-2 text-sm font-medium leading-snug text-slate-200 lg:mt-3 lg:text-base">
                        RESORT & HOTEL PROJECTS
                      </div>
                    </div>
                  </div>

                  {/* 6. Apartment Projects */}
                  <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] grid-rows-[auto_1fr] gap-x-2.5 sm:gap-x-4 lg:gap-x-8 pl-2 sm:pl-3 lg:pl-4">
                    <div className="col-start-1 row-start-1 size-6 self-center text-[#FFE500] sm:size-7 lg:size-8">
                      <Building2 
                        className="size-full" 
                        strokeWidth={1.5} 
                      />
                    </div>
                    <div className="contents">
                      <div className="col-start-2 row-start-1 self-center text-[28px] font-normal leading-tight text-white tabular-nums sm:text-[32px] lg:text-[38px]">
                        <StatCounter value={34} suffix="+" trigger={isAtAGlanceInView} duration={2.0} />
                      </div>
                      <div className="col-start-2 row-start-2 mt-2 text-sm font-medium leading-snug text-slate-200 lg:mt-3 lg:text-base">
                        APARTMENT PROJECTS
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </section>

      <section aria-labelledby="business-sectors-heading" className="mx-auto max-w-340 px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-14 lg:pb-18">
        <h2 id="business-sectors-heading" className="mb-8 text-center text-2xl uppercase tracking-wide text-[#07681c] sm:mb-10 sm:text-3xl lg:text-4xl">
          Our Business Sectors
        </h2>

        <div className="grid grid-cols-1 gap-2 rounded-xl bg-[#112720] p-2 sm:gap-3 sm:p-3 md:grid-cols-3 lg:h-[clamp(23rem,82vw,56rem)] lg:grid-cols-4">
          {['grid-rows-[minmax(0,0.93fr)_minmax(0,1fr)]', 'grid-rows-[minmax(0,1.16fr)_minmax(0,1fr)]', 'grid-rows-[minmax(0,1.04fr)_minmax(0,1fr)]', 'grid-rows-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,0.94fr)]'].map((rows, column) => (
            <div key={rows} className={`contents lg:grid lg:min-h-0 lg:min-w-0 lg:gap-3 ${rows}`}>
              {BUSINESS_SECTORS.filter((_, index) => (index === BUSINESS_SECTORS.length - 1 ? 3 : index % 4) === column).map((sector) => {
                const isPreviewing = touchSector === sector.id;
                const page: PageView =
                  sector.id === 'real-estate' || sector.id === 'hotels-resorts'
                    ? { type: 'sector', sectorId: sector.id }
                    : { type: 'division', divisionId: sector.divisionId };

                return (
                  <article
                    key={sector.id}
                    style={{ order: BUSINESS_SECTORS.indexOf(sector) }}
                    data-touch-preview={isPreviewing ? "" : undefined}
                    className="group relative isolate aspect-[4/5] min-h-52 min-w-0 overflow-hidden rounded-md border-b border-emerald-200/25 bg-[#173b2d] sm:min-h-60 sm:rounded-lg lg:aspect-auto lg:min-h-0"
                  >
                    <img
                      src={sector.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 size-full object-cover motion-safe:transition-transform motion-safe:duration-700 ease-out motion-safe:group-hover:scale-105 motion-safe:group-focus-within:scale-105 motion-safe:group-data-[touch-preview]:scale-105"
                    />
                    <button
                      type="button"
                      aria-labelledby={`business-sector-${sector.id}`}
                      onPointerDown={(event) => {
                        sectorPointerType.current = event.pointerType;
                      }}
                      onTouchStart={() => {
                        sectorPointerType.current = 'touch';
                      }}
                      onKeyDown={() => {
                        sectorPointerType.current = '';
                      }}
                      onClick={() => {
                        const pointerType = sectorPointerType.current;
                        sectorPointerType.current = '';
                        const previewOnTap =
                          pointerType === 'touch' ||
                          pointerType === 'pen' ||
                          (pointerType === 'mouse' && window.matchMedia('(max-width: 1023px)').matches);
                        if (previewOnTap && !isPreviewing) {
                          setTouchSector(sector.id);
                          return;
                        }
                        setTouchSector(null);
                        onNavigate(page);
                      }}
                      className="absolute inset-0 z-10 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-200"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#061b14] via-[#061b14]/55 to-transparent transition-opacity [@media(hover:none)]:opacity-0 lg:[@media(hover:hover)]:bg-none lg:[@media(hover:hover)]:bg-[#006838]/85 duration-300 lg:[@media(hover:hover)]:opacity-0 lg:[@media(hover:hover)]:group-hover:opacity-100 lg:[@media(hover:hover)]:group-focus-within:opacity-100 motion-reduce:transition-none" />

                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/90 via-[#071d16]/70 to-transparent opacity-0 transition-opacity duration-300 group-data-[touch-preview]:opacity-100 [@media(hover:none)]:group-has-[:focus-visible]:opacity-100 motion-reduce:transition-none" />

                    <div
                      className={`pointer-events-none relative z-20 max-h-full overflow-y-auto p-3 text-white [text-shadow:0_1px_3px_#000b] transition-[opacity,translate,visibility] duration-500 sm:p-2.5 lg:p-4 motion-reduce:transition-none ${
                        isPreviewing
                          ? 'visible translate-y-0 opacity-100'
                          : '[@media(hover:none)]:invisible [@media(hover:none)]:opacity-0 motion-safe:[@media(hover:none)]:-translate-y-2 group-has-[:focus-visible]:visible group-has-[:focus-visible]:translate-y-0 group-has-[:focus-visible]:opacity-100 motion-safe:lg:[@media(hover:hover)]:-translate-y-2 lg:[@media(hover:hover)]:opacity-0 lg:[@media(hover:hover)]:group-hover:opacity-100 lg:[@media(hover:hover)]:group-focus-within:opacity-100 lg:group-hover:translate-y-0 lg:group-focus-within:translate-y-0'
                      }`}
                    >
                      <h3 id={`business-sector-${sector.id}`} className="text-balance wrap-break-word text-sm uppercase leading-snug lg:text-base">
                        {sector.titleLines.join(' ')}
                      </h3>

                      {sector.concerns ? (
                        <ul className="mt-1.5 space-y-1 wrap-break-word text-xs leading-relaxed text-white/95">
                          {sector.concerns.map((concern) => {
                            const concernPage: PageView | undefined = concern.projectId
                              ? { type: 'project', projectId: concern.projectId }
                              : concern.divisionId
                                ? { type: 'division', divisionId: concern.divisionId }
                                : undefined;

                            return (
                              <li key={concern.name}>
                                {concernPage ? (
                                  <button
                                    type="button"
                                    onClick={() => onNavigate(concernPage)}
                                    className="pointer-events-auto cursor-pointer rounded-sm text-left hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-green-200"
                                  >
                                    {concern.name}
                                  </button>
                                ) : concern.name}
                              </li>
                            );
                          })}
                        </ul>
                      ) : (
                        <div className="mt-1.5 text-[11px] leading-snug text-green-100">{sector.concernName}</div>
                      )}
                    </div>
                    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-0.75 origin-left scale-x-0 bg-green-100 transition-transform duration-300 group-hover:scale-x-100 group-focus-within:scale-x-100 group-data-[touch-preview]:scale-x-100 motion-reduce:transition-none" />
                  </article>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      {/* 7. CLIENT TESTIMONIALS (5 Verified Client Reviews) */}
      <section 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 select-text"
        onMouseEnter={() => setIsTestimonialHovered(true)}
        onMouseLeave={() => setIsTestimonialHovered(false)}
      >

        <div className="mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#154b32] uppercase leading-tight tracking-wide text-balance">
            WHAT OUR CLIENTS SAY
          </h2>
        </div>

        {/* Testimonials Carousel Wrapper with Side Circular Green Arrows */}
        <div className="relative">
          {[
            {
              label: 'Previous review',
              onClick: handlePrevTestimonial,
              Icon: ArrowLeft,
              positionClass: '-left-2 sm:-left-5 lg:-left-6',
            },
            {
              label: 'Next review',
              onClick: handleNextTestimonial,
              Icon: ArrowRight,
              positionClass: '-right-2 sm:-right-5 lg:-right-6',
            },
          ].map(({ label, onClick, Icon, positionClass }) => (
            <button
              key={label}
              type="button"
              onClick={onClick}
              aria-label={label}
              className={`absolute ${positionClass} top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-full bg-[#006838] hover:bg-[#00552e] text-white border border-white/25 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer`}
            >
              <Icon className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.2} />
            </button>
          ))}

          {/* Testimonials Carousel Track */}
          <div className="overflow-hidden py-2 px-1">
          <div
            className="flex transition-transform duration-200 ease-out will-change-transform"
            style={{
              transform: `translateX(-${activeTestimonial * (100 / testimonialVisibleCount)}%)`
            }}
          >
            {CLIENT_TESTIMONIALS.map((testimonial) => (
              <div
                key={testimonial.id}
                className="shrink-0 px-2 sm:px-3"
                style={{
                  width: `${100 / testimonialVisibleCount}%`
                }}
              >
                <div className="h-full bg-white rounded-2xl p-6 sm:p-7 border border-neutral-200/90 shadow-sm hover:shadow-xl  transition-all duration-300 flex flex-col justify-between group relative overflow-hidden select-text">
                  {/* Top green accent line on hover */}
                  <div className="absolute top-0 inset-x-0 h-1 bg-linear-to-r from-green-600 via-green-500 to-green-700 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                  
                  <div>
                    {/* Stars and Quote */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <Quote className="w-8 h-8 text-green-700/20 group-hover:text-green-700/50 transition-colors" />
                    </div>

                    {/* Review text */}
                    <p className="text-sm text-neutral-700 leading-[1.75] mb-6 select-text">
                      "{testimonial.comment}"
                    </p>
                  </div>

                  {/* Client Info Footer */}
                  <div className="flex items-center gap-3.5 pt-4 border-t border-neutral-100 mt-auto">
                    <div className="relative shrink-0">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-green-600/30 group-hover:border-green-600 transition-colors"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                          if (fallback) fallback.style.display = 'flex';
                        }}
                      />
                      <div 
                        style={{ display: 'none' }}
                        className="w-12 h-12 rounded-full bg-linear-to-br from-green-700 to-green-900 text-white font-bold text-sm items-center justify-center border-2 border-green-600/30"
                      >
                        {testimonial.initials}
                      </div>
                  
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold leading-snug text-neutral-900 wrap-break-word">
                        {testimonial.name}
                      </h4>
                     
                      <p className="mt-1 text-xs leading-relaxed text-neutral-600 wrap-break-word">
                        {testimonial.project}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>


</section>

      {/* 8. SISTER CONCERNS INTERACTIVE CAROUSEL SLIDER */}
      <SisterConcernsCarousel onNavigate={onNavigate} />

    </div>
  );
};
