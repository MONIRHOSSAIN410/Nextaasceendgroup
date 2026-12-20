import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { 

  ShieldCheck, 
  FileCheck, 
  Building2, 

  ArrowRight,
  
  Leaf,
  Flame,
  Trophy,
  Scale
} from 'lucide-react';
import { PageView } from '../types';

interface AccreditationsViewProps {
  onNavigate: (view: PageView) => void;
  onRequestCall: () => void;
}

export const AccreditationsView: React.FC<AccreditationsViewProps> = ({ onNavigate, onRequestCall }) => {
  // Parallax refs and scroll progress

  // Mid-page parallax banner refs
  const bannerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: bannerScroll } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start']
  });
  const bannerY = useTransform(bannerScroll, [0, 1], ['-22%', '22%']);

  const accreditations = [
    {
      title: 'BLDA Registered Member',
      body: 'Official registration under Bangladesh Land Developers Association (BLDA), guaranteeing industry-standard code of conduct and customer protection.',
      icon: ShieldCheck,
    },
    {
      title: 'RAJUK Master Plan Endorsement',
      body: 'Township layouts and road networks aligned with the Capital Development Authority (RAJUK) Detailed Area Plan (DAP) standards.',
      icon: FileCheck,
    },
    {
      title: 'National Housing Authority (NHA) Clearances',
      body: 'Verified housing sector compliance ensuring proper demographic density, utility reservations, and structural integrity.',
      icon: Building2,
    },
    {
      title: 'Department of Environment (DoE) Approvals',
      body: 'Comprehensive Environmental Impact Assessment (EIA) clearance for water preservation, green tree canopy, and eco-drainage.',
      icon: Leaf,
    },
    {
      title: 'Bangladesh Fire Service & Civil Defence',
      body: 'Fire safety approvals, standard minimum road widths of 30-100 feet for emergency access and hydrants.',
      icon: Flame,
    },
    {
      title: 'National Corporate Excellence Award',
      body: 'Recognized for pioneering sustainable suburban community living and transparent land documentation in Greater Dhaka.',
      icon: Trophy,
    }
  ];

  return (
    <div className="pb-20 space-y-16 lg:space-y-24">
      
      {/* 1. HERO BANNER */}
      <section aria-labelledby="accreditations-title" className="relative mt-[4.5rem] aspect-[1672/941] overflow-hidden bg-[#101c12]">
        <h1 id="accreditations-title" className="sr-only">Accreditations &amp; Awards</h1>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 [clip-path:inset(0)]">
          <img
            src="/assets/images/accreditations-hero-dec19.webp"
            alt=""
            width={1672}
            height={941}
            fetchPriority="high"
            className="fixed inset-x-0 top-18 block h-auto w-full motion-reduce:absolute motion-reduce:top-0"
          />
        </div>
      </section>

      {/* 2. ACCREDITATIONS CARDS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-semibold font-heading text-green-600 dark:text-white tracking-tight">
            INSTITUTIONAL CERTIFICATIONS
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Every plot and master-planned township follows strict statutory compliance standards mandated by Bangladesh laws.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {accreditations.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="bg-white dark:bg-neutral-900 p-6 sm:p-8 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-md hover:border-green-500/40 transition-all flex flex-col justify-between space-y-5 group"
              >
                <div>
                  <div className="mb-5 grid size-14 place-items-center rounded-2xl border border-green-200 bg-linear-to-br from-green-50 to-emerald-100 text-green-800 shadow-sm shadow-green-900/10 transition-colors group-hover:from-green-100 group-hover:to-green-200 dark:border-green-800 dark:from-green-950 dark:to-green-900 dark:text-green-200">
                    <Icon aria-hidden="true" className="size-7" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-lg font-semibold font-heading text-neutral-900 dark:text-white mb-2 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {item.body}
                  </p>
                </div>

              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. FULL-WIDTH PARALLAX SHOWCASE BANNER */}
      <section 
        ref={bannerRef}
        className="relative py-24 sm:py-32 overflow-hidden my-12"
      >
        {/* Parallax Image Layer */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.div
            style={{ y: bannerY, scale: 1.15 }}
            className="absolute top-[-35%] left-[-10%] w-[120%] h-[170%] origin-center"
          >
            <img
              src="/assets/images/bd_town_infra_1793789738145.jpg"
              alt="Aasceend Infrastructure Standards"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-neutral-950/75" />
            <div className="absolute inset-0 left-[-10%] from-neutral-950/90 via-transparent to-neutral-950/90" />
            <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-transparent to-neutral-950" />
          </motion.div>
        </div>

        {/* Banner Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white space-y-6">
         

          <h2 className="text-2xl sm:text-4xl font-semibold font-heading tracking-tight leading-snug drop-shadow-md">
            Zero Tolerance on Title Ambiguity. 100% Freehold Ownership Guaranteed.
          </h2>

          <p className="text-sm sm:text-base text-neutral-300 max-w-2xl mx-auto leading-relaxed drop-shadow">
            Every acre in Purbachal Aasceend Town and our satellite communities undergoes multi-tier land revenue verification and survey validation before plot allotment.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15">
              <div className="text-2xl font-bold font-mono text-green-400">BLDA</div>
              <div className="text-xs text-neutral-300 mt-1 font-medium">Certified Member</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15">
              <div className="text-2xl font-bold font-mono text-green-400">RAJUK</div>
              <div className="text-xs text-neutral-300 mt-1 font-medium">DAP Compliant</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15">
              <div className="text-2xl font-bold font-mono text-green-400">DoE</div>
              <div className="text-xs text-neutral-300 mt-1 font-medium">EIA Approved</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15">
              <div className="text-2xl font-bold font-mono text-green-400">NHA</div>
              <div className="text-xs text-neutral-300 mt-1 font-medium">Housing Clearance</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. VERIFICATION CALL TO ACTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="bg-white dark:bg-neutral-900 rounded-3xl p-8 sm:p-10 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4">
          <div className="w-12 h-12 bg-green-100 dark:bg-emerald-950/60 text-green-600 dark:text-green-400 rounded-2xl mx-auto flex items-center justify-center">
            <Scale className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-semibold font-heading text-neutral-900 dark:text-white">
            Want to Inspect Project Certifications in Person?
          </h3>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 max-w-lg mx-auto leading-relaxed">
            You are warmly welcomed to our corporate headquarters to review original land titles, CS/SA/RS/BS mutations, and approved master plans with our legal advisory panel.
          </p>
          <div className="pt-2">
            <button
              onClick={onRequestCall}
              className="bg-green-600 hover:bg-green-700 text-white font-bold px-7 py-3 rounded-xl text-xs sm:text-sm transition-all shadow-md hover:scale-105 active:scale-95 cursor-pointer inline-flex items-center gap-2"
            >
              <span>Book In-Office Document Review</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
