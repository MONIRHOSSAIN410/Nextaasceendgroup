import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Send,
  CheckCircle2,
  ArrowRight,
  Check,
  Compass,
  Trees,
  Leaf,
  Building,
  Building2,
  FileCheck,
  Calendar,
  Clock,
  Sparkles,
  ShieldCheck,
  ChevronRight,
  MessageCircle,
  ExternalLink,
  Copy,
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

function EasternTownSpecifications({ project }: { project: ProjectData }) {
  const groups = [
    {
      id: 'plot-size',
      title: <>Plot Sizes &amp; <span className="text-emerald-300">Master Dimensions</span></>,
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
    <section aria-label="Plot sizes and road network" className="rounded-3xl border border-emerald-300/40 bg-linear-to-br from-[#255e4a] via-[#113e30] to-[#082d23] p-5 text-white shadow-lg inset-shadow-[0_1px_0_#ffffff30] sm:p-7">
      {groups.map(({ id, title, icon: Icon, options }) => (
        <fieldset key={id} className="relative min-w-0 mt-5 border-t border-emerald-100/20 pt-5 first:mt-0 first:border-0 first:pt-0">
          <legend className="sr-only">{title}</legend>
          <div className="mb-4 flex items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-emerald-100/25 bg-emerald-200/15 text-white shadow-sm">
              <Icon aria-hidden="true" className="size-6" />
            </span>
            <div>
              <h3 className="font-heading text-base font-semibold text-shadow-sm text-shadow-black sm:text-lg">{title}</h3>
            </div>
          </div>
          <div className={id === 'plot-size' ? 'flex flex-wrap gap-2' : 'grid grid-cols-1 gap-2 sm:grid-cols-2'}>
            {options.map((option) => (
              <label key={option} className="relative cursor-pointer">
                <input type="radio" name={`eastern-${id}`} value={option} className="peer sr-only" />
                <span className="flex min-h-11 items-center gap-2 rounded-xl border border-emerald-100/30 bg-white/8 inset-shadow-[0_1px_0_#ffffff12] px-3 py-2 text-sm font-semibold transition-colors hover:border-emerald-300 hover:bg-emerald-700 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-emerald-200">
                  {id === 'road-width' && <CheckCircle2 aria-hidden="true" className="size-4 shrink-0 text-emerald-200" />}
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
  const usesGlassHeroCard = project.id === 'aasceend-eastern-town' || project.id === 'aasceend-town';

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

  // Sidebar Form State
  const [katha, setKatha] = useState('5 Katha');
  const [facing, setFacing] = useState('South Facing');
  const [plotsCount, setPlotsCount] = useState('1');
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [requirementsText, setRequirementsText] = useState('');
  const enquiryWhatsAppUrl = 'https://wa.me/8801896006310';
  const enquiryFieldClass = 'min-h-11 w-full min-w-0 rounded-xl border border-neutral-300 bg-neutral-50 px-3 py-2.5 text-base text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500 dark:focus-visible:outline-neutral-400 sm:text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:placeholder:text-neutral-400';

  const handleRequirementsSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = fullName.trim();
    const mobile = mobileNumber.trim();
    if (!name || !mobile) return;

    const message = [
      `Project enquiry: ${project.name}`,
      `Plot size: ${katha}`,
      `Facing: ${facing}`,
      `Number of plots: ${plotsCount}`,
      `Name: ${name}`,
      `Mobile: ${mobile}`,
      emailAddress.trim() && `Email: ${emailAddress.trim()}`,
      jobTitle.trim() && `Profession: ${jobTitle.trim()}`,
      requirementsText.trim() && `Requirements: ${requirementsText.trim()}`,
    ].filter(Boolean).join('\n');

    window.location.assign(`${enquiryWhatsAppUrl}?text=${encodeURIComponent(message)}`);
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
              poster={project.heroImage}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <img
              src={project.heroImage}
              alt={project.name}
              className={project.id === 'purbachal-aasceend-town'
                ? 'fixed inset-0 h-svh w-full object-cover object-center motion-reduce:absolute motion-reduce:h-full'
                : 'w-full h-full object-cover scale-105'}
            />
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
              <div className={`rounded-3xl border p-4 text-neutral-900 shadow-2xl sm:p-6 dark:text-neutral-100 ${usesGlassHeroCard
                ? 'border-white/35 bg-white/15 backdrop-blur-xl inset-shadow-[0_1px_0_#ffffff40] dark:border-emerald-100/25 text-shadow-[0_1px_2px_#00000055] [&_strong]:font-medium [&_strong]:text-[#edf1ed] [&_span]:font-normal [&_span]:text-[#dce4df] [&_span.text-green-700]:text-[#b7dfc8] [&_svg]:text-[#b7dfc8]'
                : 'border-white/40 bg-white/95 backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-900/95'}`}>

                {/* Logo Header */}
                <div className="flex items-center pb-3 mb-3">
                  {project.projectLogoUrl ? (
                    <div className="h-11 sm:h-14 max-w-36 sm:max-w-48 flex items-center justify-start shrink-0">
                      {project.id === 'aasceend-town' && (
                        <svg aria-hidden="true" width="0" height="0" className="absolute">
                          <filter id="aasceend-town-logo-transparency" colorInterpolationFilters="sRGB">
                            <feColorMatrix
                              in="SourceGraphic"
                              type="matrix"
                              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -0.2126 -0.7152 -0.0722 0 1"
                            />
                            <feComponentTransfer>
                              <feFuncA type="linear" slope="3" intercept="-0.4" />
                            </feComponentTransfer>
                            <feComposite in="SourceGraphic" operator="in" />
                          </filter>
                        </svg>
                      )}
                      <img
                        src={project.projectLogoUrl}
                        alt={`${project.name} Logo`}
                        style={project.id === 'aasceend-town' ? { filter: 'url(#aasceend-town-logo-transparency)' } : undefined}
                        className="max-h-11 sm:max-h-14 max-w-full w-auto object-contain object-left shrink-0"
                      />
                    </div>
                  ) : (
                    <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-2xl bg-[#0d722b] text-white font-semibold flex items-center justify-center text-xl shadow-md shrink-0">
                      A
                    </div>
                  )}
                </div>

                {/* Specs List */}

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

                  {project.id !== 'soa-resort' && (
                    <div className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-neutral-800 dark:text-neutral-100 font-medium">Total Plots:</strong>{' '}
                        <span className="tabular-nums text-neutral-700 dark:text-neutral-300">{project.totalPlots}</span>
                      </span>
                    </div>
                  )}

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
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. MAIN SPLIT: DETAILED OVERVIEW & SIDEBAR LEAD GENERATOR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* LEFT 8 COLUMNS: ALL CONTENT SECTIONS */}
          <div className="lg:col-span-8 space-y-8 sm:space-y-12">

            {/* Overview & Description (Frosted Green Glass Door Card) */}
            <div className="group relative rounded-3xl p-5 sm:p-8 backdrop-blur-md bg-green-600/4 hover:bg-green-600/9 dark:bg-green-950/20 dark:hover:bg-green-950/40 border border-green-600/25 border-t-green-500/40 hover:border-[#044728] dark:hover:border-green-400 shadow-sm transition-all duration-300 hover:-translate-y-0.5 overflow-hidden space-y-4">
              {/* Green Glass Door Shine / Reflection Highlight */}
              <div className="absolute inset-0 bg-linear-to-br from-white/50 via-green-500/5 to-transparent pointer-events-none rounded-3xl" />

              <div className="relative items-center gap-3 pr-4">
                <h2 className="text-2xl text-gray-600 uppercase sm:text-3xl font-semibold font-heading dark:text-white group-hover:text-[#006838] dark:group-hover:text-green-400 transition-colors">
                  Project Overview
                </h2>
              </div>
              <p className="relative z-10 text-base sm:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed pr-4">
                {project.description}
              </p>
            </div>

            {/* Project Location */}
            <div className="bg-white dark:bg-neutral-900 rounded-3xl p-5 sm:p-8 border border-gray-300  shadow-sm space-y-4">
              <div className="flex items-center  gap-3">
                <h3 className="text-xl sm:text-2xl tracking-wide uppercase text-gray-600 font-semibold font-heading  dark:text-white">
                  Project Location &amp; Strategic Connectivity
                </h3>
              </div>

              {project.locationDescription && project.locationDescription.length > 0 && (
                <div className="space-y-3 text-base sm:text-lg text-neutral-700  dark:text-neutral-300 leading-relaxed">
                  {project.locationDescription.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {project.locationHighlights.map((highlight, idx) => {
                  const cardKey = `location-${idx}`;
                  return (
                    <div
                      key={idx}
                      data-active={activeCardKey === cardKey ? 'true' : undefined}
                      onClick={() => handleCardTap(cardKey)}
                      className="group/card relative p-4 rounded-xl bg-neutral-50/60 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 flex items-start gap-2.5 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 transition-all duration-300 ease-in transform-gpu hover:z-10 hover:bg-green-800 hover:scale-[1.02] sm:hover:scale-[1.03] hover:text-white hover:border-green-800 hover:shadow-md active:z-10 active:bg-green-800 active:scale-[1.02] sm:active:scale-[1.03] active:text-white active:border-green-800 data-[active=true]:z-10 data-[active=true]:bg-green-800 data-[active=true]:scale-[1.02] sm:data-[active=true]:scale-[1.03] data-[active=true]:text-white data-[active=true]:border-green-800 data-[active=true]:shadow-md cursor-pointer touch-manipulation"
                    >
                      <CheckCircle2 className="w-5 h-5 text-green-600 group-hover/card:text-white group-active/card:text-white group-data-[active=true]/card:text-white transition-colors shrink-0 mt-0.5" />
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
              <div className="bg-white dark:bg-neutral-900  rounded-3xl p-5 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-6">
                {showPlotSizesSection && (
                  <div>
                    <h3 className="text-xl sm:text-2xl uppercase text-gray-600 font-semibold font-heading dark:text-white mb-3">
                      Plot Sizes &amp; Master Dimensions
                    </h3>
                
                    <div className="flex flex-wrap gap-2.5">
                      {['3 Katha', '5 Katha', '6 Katha', '10 Katha', '12 Katha', '20 Katha'].map((size) => {
                        const cardKey = `size-${size}`;
                        return (
                          <div
                            key={size}
                            data-active={activeCardKey === cardKey ? 'true' : undefined}
                            onClick={() => handleCardTap(cardKey)}
                            className="relative px-4 py-2 rounded-xl bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800 text-sm sm:text-base font-bold font-mono text-green-800 dark:text-green-300 transition-all duration-300 ease-in transform-gpu hover:z-10 hover:bg-green-700 hover:text-white hover:border-green-700 hover:scale-105 hover:shadow-sm active:z-10 active:bg-green-700 active:text-white active:border-green-700 active:scale-105 data-[active=true]:z-10 data-[active=true]:bg-green-700 data-[active=true]:text-white data-[active=true]:border-green-700 data-[active=true]:scale-105 cursor-pointer touch-manipulation"
                          >
                            {size}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className={showPlotSizesSection ? 'pt-4 border-t border-neutral-100 dark:border-neutral-800' : ''}>
                  <h3 className="text-xl sm:text-2xl uppercase text-gray-600 font-semibold dark:text-white mb-3">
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
                          {/* <div className="w-2 h-2 rounded-full bg-green-600" /> */}

                          <span>{road}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Why Invest in [Project Name] (From Video) */}

            <div className="bg-white dark:bg-neutral-900 rounded-3xl p-5 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4">
              <h3 className="text-xl sm:text-2xl uppercase text-gray-600 font-semibold font-heading dark:text-white">
                Why Invest In {project.name}?
              </h3>
              <div className="space-y-3 pt-2">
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
                <h3 className="text-xl uppercase sm:text-2xl text-gray-600 font-semibold font-heading dark:text-white">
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

          {/* RIGHT 4 COLUMNS: ACTION BUTTONS & "SEND US YOUR REQUIREMENTS" FORM */}
          <div className="min-w-0 space-y-6 lg:col-span-4">

            {/* Quick Action Buttons */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('map-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full bg-green-800 hover:bg-green-900 text-white font-bold py-3.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
              >
                <MapPin className="w-4 h-4" />
                <span>Project Location</span>
              </button>

              <a
                href={enquiryWhatsAppUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-[#097e34] hover:bg-[#106d33] text-white font-bold py-3.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat Directly With Us</span>
              </a>
            </div>

            {/* "Send us your Requirements" Form Card (Exact copy from video) */}
            <div className="overflow-hidden rounded-2xl border border-green-900/15 bg-white shadow-lg shadow-green-950/10 dark:border-green-900 dark:bg-neutral-900">
              <div className="flex items-center gap-3 bg-green-900 px-5 py-5 sm:px-6">
                <MessageCircle aria-hidden="true" className="size-9 shrink-0 rounded-lg bg-white/10 p-2 text-green-200" />
                <h3 className="font-heading text-lg font-semibold leading-tight text-white sm:text-xl">
                  Send us your Requirements
                </h3>
              </div>

              <form onSubmit={handleRequirementsSubmit} className="space-y-4 p-5 sm:p-6">

                {/* Select Katha & Select Facing */}
                  
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="enquiry-plot-size" className="mb-1.5 block text-xs font-semibold text-neutral-700 dark:text-neutral-200">Plot size</label>
                    <select
                      id="enquiry-plot-size"
                      value={katha}
                      onChange={(e) => setKatha(e.target.value)}
                      className={enquiryFieldClass}
                    >

                      <option value="3 Katha">3 Katha</option>
                      <option value="5 Katha">5 Katha</option>
                      <option value="6 Katha">6 Katha</option>
                      <option value="10 Katha">10 Katha</option>
                      <option value="12 Katha">12 Katha</option>
                      <option value="20 Katha">20 Katha</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="enquiry-plot-facing" className="mb-1.5 block text-xs font-semibold text-neutral-700 dark:text-neutral-200">Plot facing</label>
                    <select
                      id="enquiry-plot-facing"
                      value={facing}
                      onChange={(e) => setFacing(e.target.value)}
                      className={enquiryFieldClass}
                    >
                      <option value="South Facing">South Facing</option>
                      <option value="North Facing">North Facing</option>
                      <option value="East Facing">East Facing</option>
                      <option value="West Facing">West Facing</option>
                      <option value="Corner Plot">Corner Plot</option>
                    </select>
                  </div>
                </div>

                {/* How many plots */}
                <div>
                  <label htmlFor="enquiry-plot-count" className="mb-1.5 block text-xs font-semibold text-neutral-700 dark:text-neutral-200">Number of plots</label>
                  <select
                    id="enquiry-plot-count"
                    value={plotsCount}
                    onChange={(e) => setPlotsCount(e.target.value)}
                    className={enquiryFieldClass}
                  >
                    <option value="1">1 Plot</option>
                    <option value="2">2 Plots (Adjacent)</option>
                    <option value="3">3 Plots</option>
                    <option value="4+">4+ Plots (Block)</option>
                  </select>
                </div>

                {/* Personal details */}
                <div>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    aria-label="Full Name *" placeholder="Full Name "
                    className={enquiryFieldClass}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="tel"
                    required
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    aria-label="Mobile Number " placeholder="Mobile Number *"
                    className={enquiryFieldClass}
                  />
                  <input
                    type="email"
                    value={emailAddress}
                    onChange={(e) => setEmailAddress(e.target.value)}
                    aria-label="Email" placeholder="Email"
                    className={enquiryFieldClass}
                  />
                </div>

                <div>
                  <input
                    type="text"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    aria-label="Job Title / Profession" placeholder="Job Title / Profession"
                    className={enquiryFieldClass}
                  />
                </div>

                <div>
                  <textarea
                    rows={3}
                    value={requirementsText}
                    onChange={(e) => setRequirementsText(e.target.value)}
                    aria-label="Tell us your requirements..." placeholder="Tell us your requirements..."
                    className={enquiryFieldClass + ' resize-y'}
                  />
                </div>

                <button
                  type="submit"
                  className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                  <ArrowRight aria-hidden="true" className="size-4" />
                  Continue to WhatsApp
                </button>
                <p className="text-center text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                  Review your enquiry and tap Send in WhatsApp.
                </p>
              </form>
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




