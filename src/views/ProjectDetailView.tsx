import React, { useState } from 'react';
import {
  MapPin,
  CheckCircle2,
  Check,
  Trees,
  Leaf,
  Building2,
  Sparkles,
  ShieldCheck,
  Dumbbell,
  Snowflake,
  Film,
  Briefcase,
  Utensils,
  Coffee,
  Trophy,
  Stethoscope,
  HeartPulse,
  Laptop,
  GraduationCap,
  ShoppingBag,
  ShoppingCart,
  Waves,
  Anchor,
  Landmark,
  Layers,
  Route,
  Car,
  Camera,
  Plane,
  Zap,
  Flower2,
  Users
} from 'lucide-react';
import { PageView, ProjectData } from '../types';
import { PROJECTS } from '../data/mockData';

const getAmenityIcon = (rawAmenity: string): React.ReactNode => {
  const name = rawAmenity.trim().toLowerCase();
  const iconClass = 'w-4 h-4 text-green-600 group-hover/card:text-white group-active/card:text-white group-data-[active=true]/card:text-white transition-colors shrink-0';

  if (name.includes('mosque')) return <Landmark className={iconClass} />;
  if (name.includes('graveyard') || name.includes('cemetery')) return <Flower2 className={iconClass} />;
  if (name.includes('eco') || name.includes('forest')) return <Leaf className={iconClass} />;
  if (name.includes('park') || name.includes('garden') || name.includes('bird')) return <Trees className={iconClass} />;
  if (name.includes('playground') || name.includes('cricket') || name.includes('sports') || name.includes('horse')) return <Trophy className={iconClass} />;
  if (name.includes('boat') || name.includes('lake')) return <Anchor className={iconClass} />;
  if (name.includes('swimming') || name.includes('simming') || name.includes('pool') || name.includes('lagoon')) return <Waves className={iconClass} />;
  if (name.includes('health') || name.includes('gym')) return <Dumbbell className={iconClass} />;
  if (name.includes('skating')) return <Snowflake className={iconClass} />;
  if (name.includes('cineplex')) return <Film className={iconClass} />;
  if (name.includes('business') || name.includes('boardroom')) return <Briefcase className={iconClass} />;
  if (name.includes('theme') || name.includes('amusement') || name.includes('kidz') || name.includes('children') || name.includes('arena') || name.includes('spa') || name.includes('wellness') || name.includes('massage')) return <Sparkles className={iconClass} />;
  if (name.includes('cafe') || name.includes('bistro')) return <Coffee className={iconClass} />;
  if (name.includes('food') || name.includes('dining')) return <Utensils className={iconClass} />;
  if (name.includes('nursing')) return <HeartPulse className={iconClass} />;
  if (name.includes('hospital') || name.includes('medical') || name.includes('med') || name.includes('healthcare')) return <Stethoscope className={iconClass} />;
  if (name.includes('it village') || name.includes('bms')) return <Laptop className={iconClass} />;
  if (name.includes('university') || name.includes('school') || name.includes('college') || name.includes('conllege') || name.includes('library')) return <GraduationCap className={iconClass} />;
  if (name.includes('super shop')) return <ShoppingCart className={iconClass} />;
  if (name.includes('shopping') || name.includes('mall')) return <ShoppingBag className={iconClass} />;
  if (name.includes('security') || name.includes('fire')) return <ShieldCheck className={iconClass} />;
  if (name.includes('parking') || name.includes('paking') || name.includes('go-kart') || name.includes('shuttle')) return <Car className={iconClass} />;
  if (name.includes('photo')) return <Camera className={iconClass} />;
  if (name.includes('helipad')) return <Plane className={iconClass} />;
  if (name.includes('power') || name.includes('hvac')) return <Zap className={iconClass} />;
  if (name.includes('club') || name.includes('community') || name.includes('ladies') || name.includes('ballroom')) return <Users className={iconClass} />;

  return <Building2 className={iconClass} />;
};

function PurbachalRoadNetwork({ roads }: { roads: ProjectData['roadNetwork'] }) {
  return (
    <fieldset className="relative isolate min-w-0 overflow-hidden rounded-2xl border border-emerald-100 bg-[#f7faf9] p-4 text-slate-900 sm:p-5">
      <legend className="sr-only">Internal Road Network</legend>
      <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-36 -z-10 size-72 rounded-full border-[32px] border-emerald-100/60" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-16 -z-10 size-64 rounded-full border-[28px] border-emerald-200/60" />
      <div className="mb-4 flex items-center gap-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-emerald-100 text-emerald-800 sm:size-14">
          <Route aria-hidden="true" className="size-7" />
        </span>
        <div className="border-l border-emerald-500 pl-3">
          <h3 className="font-heading text-lg font-bold leading-tight sm:text-2xl">Internal <span className="text-emerald-700">Road Network</span></h3>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {roads.map((road) => (
          <div key={road} className="flex min-h-11 items-center rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold sm:text-base">
            {road}
          </div>
        ))}
      </div>
    </fieldset>
  );
}


const plotSizesHeadingClass = 'mb-3 font-heading text-xl font-semibold text-[#006838] sm:text-2xl dark:text-green-400';

const plotSizeOptionClass = 'flex min-h-11 items-center rounded-xl border border-green-200 px-4 py-2 font-mono text-sm font-bold text-green-800 transition-colors hover:border-green-700 hover:bg-green-700 hover:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-emerald-600 sm:text-base dark:border-green-800 dark:text-green-300 dark:hover:text-white';

function EasternTownSpecifications({ project }: { project: ProjectData }) {
  const groups = [
    {
      id: 'plot-size',
      title: 'Plot Sizes & Master Dimensions',
      icon: Layers,
      options: project.plotSizes,
    },
    {
      id: 'road-width',
      title: 'Internal Road Network',
      icon: Route,
      options: project.roadNetwork,
    },
  ];

  return (
    <section aria-label="Plot sizes and road network" className="rounded-3xl border border-emerald-700/20 p-5 text-neutral-900 sm:p-7 dark:border-emerald-300/25 dark:text-white">
      {groups.map(({ id, title, icon: Icon, options }) => (
        <fieldset key={id} className="relative min-w-0 mt-5 border-t border-emerald-700/15 pt-5 dark:border-emerald-300/20 first:mt-0 first:border-0 first:pt-0">
          <legend className="sr-only">{title}</legend>
          {id === 'plot-size' ? (
            <h3 className={plotSizesHeadingClass}>{title}</h3>
          ) : (
            <div className="mb-4 flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-emerald-700/25 text-emerald-700 dark:border-emerald-300/30 dark:text-emerald-300">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <div>
                <h3 className="font-heading text-base font-semibold sm:text-lg">{title}</h3>
              </div>
            </div>
          )}
          <div className={id === 'plot-size' ? 'flex flex-wrap gap-2.5' : 'grid grid-cols-1 gap-2 sm:grid-cols-2'}>
            {options.map((option) => (
              <label key={option} className="relative cursor-pointer">
                <input type="radio" name={`eastern-${id}`} value={option} className="peer sr-only" />
                <span className={id === 'plot-size' ? plotSizeOptionClass : 'flex min-h-11 items-center gap-2 rounded-xl border border-emerald-700/25 dark:border-emerald-300/30 px-3 py-2 text-sm font-semibold transition-colors hover:border-emerald-300 hover:text-emerald-700 dark:hover:text-emerald-300 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-emerald-600'}>
                  {id === 'road-width' && <CheckCircle2 aria-hidden="true" className="size-4 shrink-0 text-emerald-700 dark:text-emerald-300" />}
                  {option}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
    </section>
  );
}


interface ProjectDetailViewProps {
  projectId: string;
  onNavigate: (view: PageView) => void;
  onRequestCall: () => void;
}

export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({
  projectId,
  onNavigate,
  onRequestCall,
}) => {
  const project = PROJECTS.find((p) => p.id === projectId) || PROJECTS[0];
  const showPlotSizesSection = project.category !== 'resort' && project.category !== 'hotel';
  const isSoaResort = project.id === 'soa-resort';
  const isSignatureBayHotel = project.id === 'signature-bay-hotel';
  const isAasceendTown = project.id === 'aasceend-town';
  const heroImage = project.heroImage;
  const usesStrongerLogoCleanup = ['aasceend-river-view-town', 'purbachal-aasceend-town'].includes(project.id);

  // Responsive touch/tap highlight state so hover + scale effects also work on mobile/tablet
  const [activeCardKey, setActiveCardKey] = useState<string | null>(null);

  const handleCardTap = (key: string) => {
    if (typeof window === 'undefined') return;
    const isTouchOrCompact =
      window.matchMedia('(hover: none), (pointer: coarse)').matches ||
      window.innerWidth < 1024;
    if (!isTouchOrCompact) return;
    setActiveCardKey((prev) => (prev === key ? null : key));
  };

  // Map & Location Link State
  const [copiedLink, setCopiedLink] = useState(false);
  const [mapViewMode, setMapViewMode] = useState<'roadmap' | 'satellite'>('roadmap');

  const directMapsUrl = project.googleMapsUrl || `https://maps.google.com/?q=${encodeURIComponent(project.location)}`;
  const activeMapUrl = mapViewMode === 'satellite' && project.satelliteEmbedUrl
    ? project.satelliteEmbedUrl
    : (project.mapEmbedUrl || `https://maps.google.com/maps?q=${encodeURIComponent(project.location)}&t=&z=15&ie=UTF8&iwloc=&output=embed`);

  const handleCopyLink = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(directMapsUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  return (
    <div className="space-y-12">

      {/* 1. HERO WITH SPECIFICATION CARD (MATCHING VIDEO EXACTLY) */}
      <section
        className={`relative flex items-center overflow-hidden bg-neutral-900 text-white ${
          project.heroVideo
            ? 'min-h-[75vh] sm:min-h-[85vh] lg:min-h-screen pt-24 sm:pt-28 pb-16 lg:pb-20'
            : 'pt-24 sm:pt-28 pb-10 lg:pb-12'
        } ${project.id === 'purbachal-aasceend-town' ? 'lg:min-h-svh' : ''
        }`}
      >

        {/* Background Media */}
        <div className={project.id === 'purbachal-aasceend-town'
          ? 'absolute inset-0 z-0 [clip-path:inset(0)]'
          : 'absolute inset-0 z-0'}>
          {project.heroVideo ? (
            <video
              key={project.heroVideo}
              src={project.heroVideo}
              poster={heroImage}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <picture className="block h-full w-full">
              <source
                media="(max-width: 639px) and (max-resolution: 1.5dppx), (max-width: 480px)"
                srcSet={heroImage.replace(/\.[^.]+$/, '.mobile.webp')}
              />
              <img
                src={heroImage}
                fetchPriority="high"
                loading="eager"
                alt={project.name}
                className={project.id === 'purbachal-aasceend-town'
                  ? 'fixed inset-0 h-svh w-full object-cover object-center motion-reduce:absolute motion-reduce:h-full'
                  : 'w-full h-full object-cover scale-105'}
              />
            </picture>
          )}
          <div
            className={`absolute inset-0 ${
              project.heroVideo
                ? 'bg-linear-to-r from-black/55 via-black/25 to-black/35'
                : 'bg-linear-to-r from-black/90 via-black/70 to-black/80'
            }`}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">

            {/* Left Headline */}

            {!project.heroVideo && (
              <div className={project.id === 'purbachal-aasceend-town'
                ? 'sr-only lg:not-sr-only lg:col-span-6 space-y-4 text-left'
                : 'lg:col-span-6 space-y-4 text-left'}>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold font-heading text-white tracking-tight leading-tight">
                  {project.name}
                </h1>
              </div>
            )}

            {/* Right Specification Box (Exact Layout from Video) */}
            <div className={project.heroVideo ? 'lg:col-start-7 lg:col-span-6' : 'lg:col-span-6'}>
              <div className="rounded-3xl border p-4 text-neutral-900 shadow-2xl sm:p-6 dark:text-neutral-100 border-white/35 bg-white/15 backdrop-blur-xl inset-shadow-[0_1px_0_#ffffff40] dark:border-emerald-100/25 text-shadow-[0_1px_2px_#00000055] [&_strong]:font-medium [&_strong]:text-[#edf1ed] [&_span]:font-normal [&_span]:text-[#dce4df] [&_span.text-green-700]:text-[#b7dfc8] [&_svg]:text-[#b7dfc8]">

                {/* Logo Header */}
                <div className="flex items-center pb-3 mb-3">
                  {project.projectLogoUrl ? (
                    <div className={project.id === 'ag-dhaka-town' ? 'flex h-15 max-w-36 shrink-0 items-center justify-start sm:h-18 sm:max-w-48' : 'flex h-11 max-w-36 shrink-0 items-center justify-start sm:h-14 sm:max-w-48'}>
                      <svg aria-hidden="true" width="0" height="0" className="absolute">
                        {project.id === 'aasceend-eastern-town' && (
                          <clipPath id="eastern-town-logo-outline" clipPathUnits="objectBoundingBox">
                            <path d="M 0.4328 0.007 L 0.4172 0.010 L 0.3688 0.025 L 0.3234 0.050 L 0.2781 0.080 L 0.2328 0.120 L 0.1766 0.180 L 0.1250 0.250 L 0.0813 0.330 L 0.0453 0.420 L 0.0219 0.520 L 0.0078 0.630 L 0.0031 0.750 L 0.0078 0.850 L 0.0156 0.920 L 0.0234 0.970 L 0.0281 0.995 L 0.9672 0.995 L 0.9734 0.970 L 0.9812 0.920 L 0.9891 0.850 L 0.9953 0.750 L 0.9906 0.630 L 0.9734 0.520 L 0.9437 0.420 L 0.9078 0.330 L 0.8656 0.250 L 0.8187 0.180 L 0.7672 0.120 L 0.7203 0.080 L 0.6750 0.050 L 0.6250 0.025 L 0.5719 0.010 L 0.5563 0.007 Z" />
                          </clipPath>
                        )}
                        <filter id="project-hero-logo-transparency" colorInterpolationFilters="sRGB" primitiveUnits={isSignatureBayHotel ? "objectBoundingBox" : undefined}>
                          <feColorMatrix
                            in="SourceGraphic"
                            type="matrix"
                            values={isSoaResort ? "0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 -1 0 1" : "0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -0.2126 -0.7152 -0.0722 0 1"}
                          />
                          <feComponentTransfer>
                            <feFuncA type="linear" slope={isSoaResort ? 10 : isAasceendTown ? 6 : usesStrongerLogoCleanup ? 9 : 14} intercept={isSoaResort ? -3.5 : isAasceendTown ? -1.7 : usesStrongerLogoCleanup ? -3.8 : isSignatureBayHotel ? -7.8 : -4.5} />
                          </feComponentTransfer>
                          <feComposite in="SourceGraphic" operator="in" result="logo" />
                          {isSoaResort && (
                            <>
                              <feFlood floodColor="#c7a749" result="gold" />
                              <feComposite in="gold" in2="logo" operator="in" />
                            </>
                          )}
                          {isSignatureBayHotel && (
                            <>
                              <feFlood x="0" y="0.58" width="1" height="0.42" floodColor="#161616" result="wordmarkInk" />
                              <feComposite in="wordmarkInk" in2="logo" operator="in" result="wordmark" />
                              <feMerge>
                                <feMergeNode in="logo" />
                                <feMergeNode in="wordmark" />
                              </feMerge>
                            </>
                          )}
                        </filter>
                      </svg>
                      <img
                        src={project.projectLogoUrl}
                        alt={`${project.name} Logo`}
                        style={project.id === 'aasceend-eastern-town' ? { clipPath: 'url(#eastern-town-logo-outline)' } : ['ag-dhaka-town', 'aasceend-riviera-resort', 'aasceend-green-town'].includes(project.id) ? undefined : { filter: 'url(#project-hero-logo-transparency)' }}
                        className={project.id === 'ag-dhaka-town' ? 'max-h-15 w-auto max-w-full shrink-0 object-contain object-left sm:max-h-18' : 'max-h-11 w-auto max-w-full shrink-0 object-contain object-left sm:max-h-14'}
                      />
                    </div>
                  ) : (
                    <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-2xl bg-[#0d722b] text-white font-semibold flex items-center justify-center text-xl shadow-md shrink-0">
                      A
                    </div>
                  )}
                </div>

                {/* Specs List */}

                {project.heroSpecs ? (
                  <dl className="space-y-2.5 text-sm leading-relaxed sm:text-[15px]">
                    {project.heroSpecs.map(([label, value]) => (
                      <div key={label} className="flex items-start gap-2">
                        <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-green-600" />
                        <div>
                          <dt className="inline font-bold text-white">{label}:</dt>{' '}
                          <dd className="inline font-semibold text-green-100">{value}</dd>
                        </div>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <div className="space-y-2.5 text-sm sm:text-[15px] leading-relaxed">

                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-neutral-800 dark:text-neutral-100 font-medium">Project Location:</strong>{' '}
                      <span className="text-neutral-600 dark:text-neutral-300">{project.location}</span>
                    </span>
                  </div>

                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-neutral-800 dark:text-neutral-100 font-medium">Total Land Area:</strong>{' '}
                      <span className="tabular-nums font-medium text-green-700 dark:text-green-400">{project.totalLandArea}</span>
                    </span>
                  </div>


                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-neutral-800 dark:text-neutral-100 font-medium">Purchase Status:</strong>{' '}
                      <span className="text-green-700 dark:text-green-400 font-medium">{project.purchaseStatus}</span>
                    </span>
                  </div>

                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-neutral-800 dark:text-neutral-100 font-medium">Plot area / Facilities:</strong>{' '}
                      <span className="text-neutral-600 dark:text-neutral-300">{project.plotAreaPercent} (Plots) / {project.facilitiesPercent} (Civic Facilities)</span>
                    </span>
                  </div>

                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-neutral-800 dark:text-neutral-100 font-medium">Standard Plot Size:</strong>{' '}
                      <span className="text-neutral-700 dark:text-neutral-300 font-medium">{project.standardPlotSizes}</span>
                    </span>
                  </div>

                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-neutral-800 dark:text-neutral-100 font-medium">Road Width:</strong>{' '}
                      <span className="text-neutral-600 dark:text-neutral-300">{project.roadWidth}</span>
                    </span>
                  </div>

                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-neutral-800 dark:text-neutral-100 font-medium">Earth Filling:</strong>{' '}
                      <span className="text-neutral-600 dark:text-neutral-300">{project.earthFilling}</span>
                    </span>
                  </div>

                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-neutral-800 dark:text-neutral-100 font-medium">Hand Over Schedule:</strong>{' '}
                      <span className="text-green-700 dark:text-green-400 font-medium">{project.handoverSchedule}</span>
                    </span>
                  </div>

                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-neutral-800 dark:text-neutral-100 font-medium">VAT:</strong>{' '}
                      <span className="text-neutral-600 dark:text-neutral-300">{project.vat}</span>
                    </span>
                  </div>

                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-neutral-800 dark:text-neutral-100 font-medium">Approval Status:</strong>{' '}
                      <span className="text-green-700 dark:text-green-400 font-medium">{project.approvalStatus}</span>
                    </span>
                  </div>

                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-neutral-800 dark:text-neutral-100 font-medium">Development Status:</strong>{' '}
                      <span className="text-neutral-700 dark:text-neutral-300 font-medium">{project.developmentStatus}</span>
                    </span>
                  </div>

                </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. PROJECT DETAILS */}
      
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-10">

          <div className="space-y-8 sm:space-y-12">

            {/* Overview & Description (Frosted Green Glass Door Card) */}
            <div className={`group relative rounded-3xl p-5 sm:p-8 ${['purbachal-aasceend-town', 'aasceend-eastern-town'].includes(project.id) ? 'bg-white dark:bg-neutral-900' : 'backdrop-blur-md bg-green-600/4 hover:bg-green-600/9 dark:bg-green-950/20 dark:hover:bg-green-950/40 hover:border-[#044728] dark:hover:border-green-400 transition-all duration-300 hover:-translate-y-0.5'} border border-green-600/25 border-t-green-500/40 shadow-sm overflow-hidden space-y-4`}>
              {/* Green Glass Door Shine / Reflection Highlight */}
              {!['purbachal-aasceend-town', 'aasceend-eastern-town'].includes(project.id) && (
                <div className="absolute inset-0 bg-linear-to-br from-white/50 via-green-500/5 to-transparent pointer-events-none rounded-3xl" />
              )}

              {project.id === 'aasceend-eastern-town' && (
                <div aria-hidden="true" className="pointer-events-none absolute -right-5 -bottom-6 text-green-700/10 sm:right-0 dark:text-green-400/15">
                  <Leaf className="size-32 -rotate-12 sm:size-44" strokeWidth={1.25} />
                  <Leaf className="absolute right-1 top-1 size-14 rotate-45 sm:size-20" strokeWidth={1.25} />
                </div>
              )}

              <div className="relative items-center gap-3 pr-4">
                <h2 className={`text-2xl text-green-700 sm:text-3xl font-semibold font-heading ${project.id === 'purbachal-aasceend-town' ? 'text-[#006838] dark:text-green-400' : 'text-gray-600 dark:text-white group-hover:text-[#006838] dark:group-hover:text-green-400 transition-colors'}`}>
                  Project Overview
                </h2>
              </div>
              <p className="relative z-10 text-base sm:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed pr-4">
                {project.description}
              </p>
            </div>

            {/* Project Location */}
            <div className="space-y-6 rounded-3xl border border-green-800 bg-linear-to-br from-[#0c5132] to-[#062d20] p-5 shadow-lg shadow-green-950/15 sm:space-y-8 sm:p-10">
              <div className="flex items-center  gap-3">
                <h3 className="max-w-lg font-heading text-2xl font-bold leading-tight text-[#f7dfa0] sm:text-4xl">
                  Project Location &amp; Strategic Connectivity
                </h3>
              </div>

              {project.locationDescription && project.locationDescription.length > 0 && (
                <div className="space-y-3 text-base sm:text-lg text-green-50 leading-relaxed">
                  {project.locationDescription.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {project.locationHighlights.map((highlight, idx) => {
                  const cardKey = `location-${idx}`;
                  return (
                    <div
                      key={idx}
                      data-active={activeCardKey === cardKey ? 'true' : undefined}
                      onClick={() => handleCardTap(cardKey)}
                      className="relative flex items-center gap-3 rounded-xl border border-[#e7d08b] bg-linear-to-br from-[#fff0bd] to-[#f2da8d] p-3 text-sm font-semibold text-neutral-900 sm:gap-4 sm:p-4 sm:text-base transition-all duration-300 ease-in transform-gpu hover:z-10 hover:brightness-105 hover:scale-[1.02] sm:hover:scale-[1.03] hover:text-neutral-950 hover:border-[#d9c36f] hover:shadow-md active:z-10 active:brightness-95 active:scale-[1.02] sm:active:scale-[1.03] active:text-neutral-950 active:border-[#d9c36f] data-[active=true]:z-10 data-[active=true]:brightness-95 data-[active=true]:scale-[1.02] sm:data-[active=true]:scale-[1.03] data-[active=true]:text-neutral-950 data-[active=true]:border-[#d9c36f] data-[active=true]:shadow-md cursor-pointer touch-manipulation"
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#fae9ab] to-[#d8ad4a] text-green-950 sm:size-11">
                        <Route aria-hidden="true" className="size-5" />
                      </span>
                      <span>{highlight}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Plot Sizes & Road Network */}
            
            {project.id === 'aasceend-eastern-town' ? (
              <EasternTownSpecifications project={project} />
            ) : (
              <div className={`bg-white dark:bg-neutral-900 rounded-3xl p-5 sm:p-8 border border-neutral-200 dark:border-neutral-800 space-y-6 ${project.id === 'purbachal-aasceend-town' ? '' : 'shadow-sm'}`}>
                {showPlotSizesSection && (
                  <div>
                    <h3 className={plotSizesHeadingClass}>
                      Plot Sizes &amp; Master Dimensions
                    </h3>
                
                    <div className="flex flex-wrap gap-2.5">
                      {project.plotSizes.map((size) => (
                        <span key={size} className={plotSizeOptionClass}>
                          {size}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {project.id === 'purbachal-aasceend-town' ? (
                  <PurbachalRoadNetwork roads={project.roadNetwork} />
                ) : (
                  <div className={showPlotSizesSection ? 'pt-4 border-t border-neutral-100 dark:border-neutral-800' : ''}>
                    <h3 className="text-xl text-green-700 sm:text-2x font-semibold dark:text-white mb-3">
                      Internal Road Network
                    </h3>
                    <div className="space-y-2.5 text-base sm:text-xl  py-2.5 text-neutral-700 dark:text-neutral-300">
                      {project.roadNetwork.map((road, idx) => {
                        const cardKey = `road-${idx}`;
                        return (
                          <div
                            key={idx}
                            data-active={activeCardKey === cardKey ? 'true' : undefined}
                            onClick={() => handleCardTap(cardKey)}
                            className="relative flex border border-gray-200 dark:border-neutral-700 bg-neutral-50/60 dark:bg-neutral-800/80 rounded-xl px-4 sm:px-6.5 py-2.5 items-center gap-2 text-base sm:text-xl transition-all duration-300 ease-in transform-gpu hover:z-10 hover:bg-green-700 hover:text-white hover:border-green-700 hover:scale-[1.02] hover:shadow-md active:z-10 active:bg-green-700 active:text-white active:border-green-700 active:scale-[1.02] data-[active=true]:z-10 data-[active=true]:bg-green-700 data-[active=true]:text-white data-[active=true]:border-green-700 data-[active=true]:scale-[1.02] data-[active=true]:shadow-md cursor-pointer touch-manipulation"
                          >
                            <Route aria-hidden="true" className="size-5 shrink-0" />
                            <span>{road}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Why Invest in [Project Name] (From Video) */}

            <div className="bg-white dark:bg-neutral-900 rounded-3xl p-5 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4">
              <h3 className={`font-heading text-green-700 ${project.id === 'aasceend-eastern-town' ? 'py-2 text-2xl font-bold leading-tight text-balance text-green-900 sm:text-3xl dark:text-green-300' : 'py-1.5 text-xl font-semibold sm:text-2xl'} ${project.id === 'purbachal-aasceend-town' ? 'text-[#006838] dark:text-green-400' : project.id !== 'aasceend-eastern-town' ? 'text-gray-600 dark:text-white' : ''}`}>
                Why Invest In {project.name}?
              </h3>
              <div className={`pt-2 ${['aasceend-eastern-town', 'purbachal-aasceend-town'].includes(project.id) ? 'grid grid-cols-1 gap-3 sm:grid-cols-2' : 'space-y-3'}`}>
                {project.investmentReasons.map((reason, idx) => {
                  const match = reason.match(/^(\d+\.)\s*(.*)$/);
                  const cardKey = `invest-${idx}`;
                  return (
                    <div
                      key={idx}
                      data-active={activeCardKey === cardKey ? 'true' : undefined}
                      onClick={() => handleCardTap(cardKey)}
                      className="group/card relative flex items-start border border-neutral-200 dark:border-neutral-700 rounded-xl py-3.5 px-4 gap-3 text-base sm:text-lg text-neutral-700 dark:text-neutral-300 bg-neutral-50/60 dark:bg-neutral-800/80 transition-all duration-300 ease-in transform-gpu hover:z-10 hover:text-white hover:bg-green-700 hover:border-green-700 hover:scale-[1.02] sm:hover:scale-[1.03] hover:shadow-md active:z-10 active:text-white active:bg-green-700 active:border-green-700 active:scale-[1.02] sm:active:scale-[1.03] data-[active=true]:z-10 data-[active=true]:text-white data-[active=true]:bg-green-700 data-[active=true]:border-green-700 data-[active=true]:scale-[1.02] sm:data-[active=true]:scale-[1.03] data-[active=true]:shadow-md cursor-pointer touch-manipulation"
                    >
                      <CheckCircle2 className="w-5 h-5 text-green-600 group-hover/card:text-white group-active/card:text-white group-data-[active=true]/card:text-white transition-colors shrink-0 mt-1" />
                      <span className="leading-relaxed">
                        {match ? (
                          <>
                            <strong className="text-neutral-900 dark:text-white group-hover/card:text-white group-active/card:text-white group-data-[active=true]/card:text-white transition-colors font-semibold mr-1">{match[1]}</strong>
                            <span>{match[2]}</span>
                          </>
                        ) : (
                          reason
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {project.investmentBenefits && project.investmentBenefits.length > 0 && (
              <section aria-labelledby="investment-benefits" className="space-y-4 rounded-xl bg-white p-5 shadow-sm sm:p-8 dark:border-neutral-700 dark:bg-neutral-900">
                <h1 id="investment-benefits" className="font-heading text-2xl font-bold text-green-800 sm:text-3xl dark:text-green-400">
                  Investment Benefits
                </h1>
                <ul className="grid list-none gap-3 text-sm text-neutral-700 sm:grid-cols-2 sm:text-base dark:text-neutral-200">
                  {project.investmentBenefits.map((benefit) => (
                    <li key={benefit} className="rounded-xl border border-neutral-300 px-3 py-2.5 dark:border-neutral-700">{benefit}</li>
                  ))}
                </ul>
              </section>
            )}

            {isSoaResort && project.generalFacilities && project.generalFacilities.length > 0 && (
              <section aria-labelledby="general-facilities" className="space-y-5 rounded-3xl border border-neutral-300 bg-white p-5 shadow-sm sm:p-8 dark:border-neutral-700 dark:bg-neutral-900">
                <h2 id="general-facilities" className="font-heading text-2xl font-bold text-green-800 sm:text-3xl dark:text-green-400">
                  General Facilities
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {project.generalFacilities.map(({ title, details }) => (
                    <div key={title} className="space-y-2 rounded-xl border border-neutral-300 p-4 text-sm leading-relaxed text-neutral-700 dark:border-neutral-700 dark:text-neutral-200">
                      <h3 className="text-base font-semibold text-green-800 dark:text-green-400">{title}</h3>
                      {typeof details === 'string' ? (
                        <p>{details}</p>
                      ) : (
                        <ul className="list-none space-y-1">
                          {details.map((detail) => <li key={detail}>{detail}</li>)}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Project Features */}
            {project.projectFeatures && project.projectFeatures.length > 0 && (
              <div className="bg-white dark:bg-neutral-900 rounded-3xl p-5 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4">
                <h3 className="text-xl sm:text-2xl font-semibold font-heading text-neutral-900 dark:text-white">
                  Project Features
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {project.projectFeatures.map((feature, idx) => {
                    const cardKey = `feature-${idx}`;
                    return (
                      <div
                        key={idx}
                        data-active={activeCardKey === cardKey ? 'true' : undefined}
                        onClick={() => handleCardTap(cardKey)}
                        className="group/card relative p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 flex items-start gap-2.5 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 transition-all duration-300 ease-in transform-gpu hover:z-10 hover:bg-green-700 hover:text-white hover:border-green-700 hover:scale-[1.02] hover:shadow-md active:z-10 active:bg-green-700 active:text-white active:border-green-700 active:scale-[1.02] data-[active=true]:z-10 data-[active=true]:bg-green-700 data-[active=true]:text-white data-[active=true]:border-green-700 data-[active=true]:scale-[1.02] data-[active=true]:shadow-md cursor-pointer touch-manipulation"
                      >
                        <CheckCircle2 className="w-5 h-5 text-green-600 group-hover/card:text-white group-active/card:text-white group-data-[active=true]/card:text-white transition-colors shrink-0 mt-0.5" />
                        <span className="leading-relaxed font-medium">{feature}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Key Highlights */}
            {project.keyHighlights && project.keyHighlights.length > 0 && (
              <div className="bg-white dark:bg-neutral-900 rounded-3xl p-5 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl sm:text-2xl font-semibold font-heading text-neutral-900 dark:text-white">
                    Key Highlights
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {project.keyHighlights.map((highlight, idx) => {
                    const cardKey = `highlight-${idx}`;
                    return (
                      <div
                        key={idx}
                        data-active={activeCardKey === cardKey ? 'true' : undefined}
                        onClick={() => handleCardTap(cardKey)}
                        className="group/card relative p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 flex items-start gap-2.5 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 transition-all duration-300 ease-in transform-gpu hover:z-10 hover:bg-green-700 hover:text-white hover:border-green-700 hover:scale-[1.02] hover:shadow-md active:z-10 active:bg-green-700 active:text-white active:border-green-700 active:scale-[1.02] data-[active=true]:z-10 data-[active=true]:bg-green-700 data-[active=true]:text-white data-[active=true]:border-green-700 data-[active=true]:scale-[1.02] data-[active=true]:shadow-md cursor-pointer touch-manipulation"
                      >
                        <CheckCircle2 className="w-5 h-5 text-green-600 group-hover/card:text-white group-active/card:text-white group-data-[active=true]/card:text-white transition-colors shrink-0 mt-0.5" />
                        <span className="leading-relaxed font-medium">{highlight}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Developer Information */}
            
            {project.developerInfo && (
              <div className="bg-white dark:bg-neutral-900 rounded-3xl p-5 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-3">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl sm:text-2xl font-semibold font-heading text-neutral-900 dark:text-white">
                    Developer Information
                  </h3>
                </div>
                <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {project.developerInfo}
                </p>
              </div>
            )}

            {/* Civic Amenities (24+ items as in video) */}
            <div className="bg-white dark:bg-neutral-900 rounded-3xl p-5 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-6">
              <div>
                <h3 className={`text-xl sm:text-2xl text-green-700 font-semibold font-heading ${project.id === 'purbachal-aasceend-town' ? 'text-[#006838] dark:text-green-400' : 'text-gray-600 dark:text-white'}`}>
                  Project Features And Civic Amenities
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {project.amenities
                  .filter((amenity) => amenity.trim().length > 0)
                  .map((amenity, idx) => {
                    const cardKey = `amenity-${idx}`;
                    return (
                      <div
                        key={idx}
                        data-active={activeCardKey === cardKey ? 'true' : undefined}
                        onClick={() => handleCardTap(cardKey)}
                        className="group/card relative min-w-0 p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center gap-2.5 text-sm font-medium text-neutral-800 dark:text-neutral-200 transition-all duration-300 ease-in transform-gpu hover:z-10 hover:bg-green-700 hover:text-white hover:border-green-700 hover:scale-[1.02] sm:hover:scale-[1.03] hover:shadow-md active:z-10 active:bg-green-700 active:text-white active:border-green-700 active:scale-[1.02] sm:active:scale-[1.03] data-[active=true]:z-10 data-[active=true]:bg-green-700 data-[active=true]:text-white data-[active=true]:border-green-700 data-[active=true]:scale-[1.02] sm:data-[active=true]:scale-[1.03] data-[active=true]:shadow-md cursor-pointer touch-manipulation"
                      >
                        {getAmenityIcon(amenity)}
                        <span className="min-w-0 leading-snug wrap-break-word">{amenity.trim()}</span>
                      </div>
                    );
                  })}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 3. FULL-WIDTH PROJECT LOCATION MAP (ZERO LEFT/RIGHT EMPTY SPACE) */}
      <section id="map-section" className="w-full bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
       <div className="flex flex-wrap items-center gap-2 shrink-0">
           {project.satelliteEmbedUrl && (
              <div className="inline-flex p-1 bg-neutral-100 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 text-xs">
                <button
                  type="button"
                  onClick={() => setMapViewMode('roadmap')}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                    mapViewMode === 'roadmap'
                      ? 'bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white shadow-xs font-semibold'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                  }`}
                >
                  Map View
                </button>
                <button
                  type="button"
                  onClick={() => setMapViewMode('satellite')}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                    mapViewMode === 'satellite'
                      ? 'bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white shadow-xs font-semibold'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                  }`}
                >
                  Satellite
                </button>
              </div>
            )}
        </div>
        </div>

        <div className="w-full h-80 sm:h-104 md:h-128 bg-neutral-100 dark:bg-neutral-800 border-t border-neutral-200 dark:border-neutral-800">
          <iframe
            title={`${project.name} Location Map`}
            src={activeMapUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

    </div>
  );
};




