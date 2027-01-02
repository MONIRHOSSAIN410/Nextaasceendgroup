import React from 'react';
import { ArrowRight,CheckCircle2, } from 'lucide-react';
import { PageView } from '../types';
import { DIVISIONS, PROJECTS, SISTER_CONCERNS } from '../data/mockData';

interface DivisionDetailViewProps {
  divisionId: string;
  onNavigate: (view: PageView) => void;
  onRequestCall: () => void;
}

const propertyDevelopmentLogoOrder = [
  'purbachal-aasceend-town',
  'aasceend-eastern-town',
  'aasceend-river-view-town',
  'aasceend-town',
];

export const DivisionDetailView : React.FC<DivisionDetailViewProps> = ({
  divisionId,
  onNavigate,
  onRequestCall
}) => {
  const division = DIVISIONS.find((d) => d.id === divisionId) || DIVISIONS[0];
  const isRealEstate = division.id === 'real-estate';
  const isSystems = division.id === 'it-technology';
  const projectsWithoutCardExtras = [
    'purbachal-aasceend-town',
    'aasceend-eastern-town',
    'aasceend-town',
    'aasceend-river-view-town',
    'ag-dhaka-town',
  ];
  const usesWhiteVisionCard = ['town-development', 'holdings', 'it-technology'].includes(division.id);
  const matchedConcern = SISTER_CONCERNS.find((c) => c.divisionId === division.id);

  // Specific project filters if real-estate, town-development, or hospitality
  const relatedProjects = PROJECTS.filter((p) => {
    if (division.id === 'real-estate') {
      return p.category === 'township' && p.id !== 'aasceend-green-town' && p.id !== 'ag-six-point-town';
    }
    if (division.id === 'town-development') {
      return p.id === 'aasceend-green-town';
    }
    if (division.id === 'hotel-resort') return p.category !== 'township' && p.id !== 'ag-six-point-resort';
    if (division.id === 'ag-six-point') {
      return p.id === 'ag-six-point-town' || p.id === 'ag-six-point-resort';
    }
    return false;
  });

  return (
    <div className="pb-16 space-y-16">
      
      {/* 1. Hero Banner */}
      {division.id === 'holdings' ? (
        <section className="bg-neutral-900 pt-18">
          <div className="relative">
            <img
              src="/assets/sectors/holdings-building-hero.webp"
              alt=""
              width={1672}
              height={941}
              fetchPriority="high"
              className="block h-auto w-full lg:max-h-[calc(100svh-72px)] lg:object-cover lg:object-bottom"
            />
            <h1 className="sr-only">{division.name}</h1>
          </div>
        </section>
      ) : (
        <section
          className={`relative pt-28 pb-16 bg-neutral-900 text-white overflow-hidden ${
            isRealEstate || isSystems ? 'lg:flex lg:min-h-svh lg:items-center lg:justify-center lg:pb-24' : ''
          }`}
        >
          <div
            className={`absolute inset-0 z-0 ${
              isRealEstate ? 'pointer-events-none [clip-path:inset(0)]' : ''
            }`}
          >
            <img
              src={isSystems ? '/assets/sectors/holdings.jpg' : division.heroImage}
              alt={division.name}
              fetchPriority={isRealEstate || isSystems ? 'high' : undefined}
              className={
                isRealEstate
                  ? 'w-full h-full object-cover opacity-30 object-center lg:fixed lg:inset-0 lg:h-svh lg:opacity-100 lg:object-[center_65%] lg:motion-reduce:absolute lg:motion-reduce:h-full'
                  : isSystems
                  ? 'w-full h-full object-cover object-center'
                  : `w-full h-full object-cover opacity-30 ${
                      division.id === 'education' ? 'object-top' : 'object-center'
                    }`
              }
            />
            <div
              className={
                isRealEstate
                  ? 'absolute inset-0 bg-linear-to-t from-neutral-950 via-neutral-900/80 to-transparent lg:from-neutral-950/70 lg:via-neutral-950/30 lg:to-neutral-950/35'
                  : isSystems
                    ? 'absolute inset-0 bg-neutral-950/40'
                    : 'absolute inset-0 bg-linear-to-t from-neutral-950 via-neutral-900/80 to-transparent'
              }
            />
          </div>

          <div
            className={`relative z-10 mx-auto px-4 text-center space-y-3 ${
              isRealEstate ? 'max-w-5xl' : 'max-w-4xl'
            }`}
          >
         
            <h1
              className={`text-3xl sm:text-5xl font-semibold font-heading text-white ${
                isRealEstate ? 'lg:text-6xl lg:leading-tight lg:drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]' : ''
              }`}
            >
              {division.name}
            </h1>
            <p className="text-base sm:text-lg  font-light max-w-xl mx-auto">
              {division.subtitle}
            </p>
          </div>
        </section>
      )}

      {/* 2. Primary Sector Overview Image & Introductory Statement */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div
          className={`rounded-xl overflow-hidden shadow-sm relative dark:border-neutral-800 ${
            division.id === 'education'
              ? 'w-full aspect-16/10'
              : 'aspect-16/10 sm:aspect-21/9'
          }`}
        >
          <img
            src={division.heroImage}
            alt={division.name}
            className={`w-full h-full object-cover ${
              division.id === 'education'
                ? 'object-[center_22%]'
                : division.id === 'real-estate'
                ? 'object-[center_65%]'
                : 'object-center'
            }`}
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 text-white max-w-2xl">
            <h3 className="text-lg sm:text-2xl font-semibold font-heading mb-1 text-white">
              {division.concernName}
            </h3>
        
          </div>
        </div>
      </section>

      {/* 3. Approach & Capabilities (6 Cards as shown in video) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className={`text-2xl sm:text-3xl py-4 font-semibold font-heading text-green-600 dark:text-white tracking-wide ${isRealEstate ? '[word-spacing:0.15em]' : ''}`}>
            {division.approachTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {division.capabilities.map((cap, idx) => (
            <div
              key={idx}
              className={`space-y-3 rounded-xl  p-6 shadow-sm sm:p-8 ${isRealEstate ? 'group border-green-200 bg-linear-to-br from-white to-green-50 hover:border-green-500 hover:shadow-md hover:shadow-green-900/10 motion-safe:transition-[translate,border-color,box-shadow] motion-safe:duration-200 motion-safe:hover:-translate-y-1 dark:border-green-900 dark:from-neutral-900 dark:to-green-950 dark:hover:border-green-600' : 'border-neutral-200 bg-white transition-shadow hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900'}`}
            >
              <div className={`flex size-12 items-center justify-center rounded-2xl bg-green-100 text-green-700 dark:bg-green-950/60 dark:text-green-400 ${isRealEstate ? 'group-hover:bg-green-700 group-hover:text-white motion-safe:transition-colors' : ''}`}>
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold font-heading text-neutral-900 dark:text-white">
                {cap.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {cap.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Division Specific Projects (For Real Estate & Hospitality as seen in video) */}

      {relatedProjects.length > 0 && (
        <section className="bg-neutral-100/70 dark:bg-neutral-900/40 py-16 border-y border-neutral-200 dark:border-neutral-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-semibold font-heading text-green-600 dark:text-white ">
                Projects In Progress
              </h2>
          </div>

            <div className="space-y-12">
              {relatedProjects.map((proj) => (
                <div
                  key={proj.id}
                  className={`grid grid-cols-1 gap-6 rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm sm:gap-8 sm:p-8 lg:grid-cols-12 dark:border-neutral-800 dark:bg-neutral-900 ${isRealEstate ? 'items-start' : 'items-center'}`}
                >
                  <div className="lg:col-span-5 rounded-2xl overflow-hidden aspect-4/3 shadow-md">
                    <img
                      src={proj.heroImage}
                      alt={proj.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className={`min-w-0 lg:col-span-7 ${isRealEstate ? 'flex flex-col gap-4 lg:self-stretch' : 'space-y-4'}`}>
                     {division.id !== 'town-development' && (!isRealEstate || !projectsWithoutCardExtras.includes(proj.id)) && (
                      <div className="text-xs font-bold text-green-600 dark:text-green-400 uppercase tracking-wider">
                        {proj.logoBadgeText}
                      </div>
                    )} 

                    <h3 className="text-2xl font-semibold font-heading uppercase text-gray-500 pb-2.5 dark:text-white">
                      {proj.name}
                    </h3>

                    <p className={`text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed ${isRealEstate ? 'lg:grid lg:flex-1 lg:content-center' : ''}`}>
                      {proj.description}
                    </p>

                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <div className="bg-neutral-50 dark:bg-neutral-800 p-3 rounded-xl border border-neutral-200 dark:border-neutral-700">
                        <div className="text-xs font-semibold text-neutral-500">Total Land Area</div>
                        <div className="text-sm font-bold font-mono text-green-600 dark:text-green-400 mt-0.5">
                          {proj.totalLandArea}
                        </div>
                      </div>

                      <div className="bg-neutral-50 dark:bg-neutral-800 p-3 rounded-xl border border-neutral-200 dark:border-neutral-700">
                        <div className="text-xs font-semibold text-neutral-500">Total Plots / Units</div>
                        <div className="text-sm font-bold font-mono text-green-600 dark:text-green-400 mt-0.5">
                          {proj.totalPlots}
                        </div>
                      </div>

                    </div>

                    {division.id !== 'town-development' && (!isRealEstate || !projectsWithoutCardExtras.includes(proj.id)) && (
                      <div className="pt-2">
                        <button
                          onClick={() => onNavigate({ type: 'project', projectId: proj.id })}
                          className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2.5 rounded-xl text-xs shadow-md transition-colors"
                        >
                          <span>Learn more</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Vision Statement */}
      <section className={usesWhiteVisionCard ? "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" : "max-w-4xl mx-auto px-4 sm:px-6"}>
        <div className={usesWhiteVisionCard ? "space-y-4 rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-8" : "bg-green-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl border border-green-700 text-center space-y-4"}>
          <h3 className={usesWhiteVisionCard ? "font-heading text-xl font-semibold text-green-900 sm:text-2xl" : "text-xl sm:text-2xl font-semibold font-heading text-white"}>
            Vision in {division.name}
          </h3>
          <p className={usesWhiteVisionCard ? "text-sm leading-relaxed text-neutral-700 sm:text-base" : "text-sm sm:text-base text-green-100 leading-relaxed max-w-2xl mx-auto"}>
            {division.vision}
          </p>
        </div>
      </section>



    </div>
  );
};
