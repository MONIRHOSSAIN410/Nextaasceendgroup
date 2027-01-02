import React from 'react';
import { PageView } from '../types';
import { LEADERS } from '../data/mockData';

interface LeaderViewProps {
  leaderId: string;
  onNavigate: (view: PageView) => void;
  onRequestCall: () => void;
}

const LEADER_HEADINGS: Record<string, string> = {
  ceo: 'Founder, Senior Chief Advisor, Managing Director & CEO',
  'co-chairman': 'Founder, Chief Advisor, Chairman & COO',
  'vice-chairman': 'Founder, Vice Chief Advisor & Vice Chairman',
  'deputy-md': 'Founder, Senior Deputy Chief Advisor & Deputy Managing Director',
};

export const LeaderView: React.FC<LeaderViewProps> = ({
  leaderId,
  onNavigate,
}) => {
  const currentLeader = LEADERS.find((l) => l.id === leaderId) || LEADERS[0];
  const displayedPhoto = currentLeader.photoUrl;
  const headingText = LEADER_HEADINGS[currentLeader.id] || `MESSAGE FROM ${currentLeader.name}`;
  const hasSeniorLeadershipTitle = currentLeader.id === 'ceo' || currentLeader.id === 'co-chairman';
  const headingBreak = hasSeniorLeadershipTitle
    ? headingText.lastIndexOf(',') + 1
    : headingText.lastIndexOf(' & ');

  return (
    <div className="bg-white">
      {/* Top Dark Hero Banner */}
      <section className="relative pt-28 pb-16 bg-neutral-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0 ">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
            alt={currentLeader.title}
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-neutral-900/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-semibold font-heading text-white leading-tight text-balance wrap-break-word">
            {currentLeader.title}
          </h1>
        </div>
      </section>

      {/* Leadership Switcher Pill Tabs */}
      <section className="bg-white py-6 sm:py-8 border-b border-neutral-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Leadership Team"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-neutral-100 border border-neutral-200/80 shadow-xs"
          >
            {LEADERS.map((leader) => {
              const isActive = leader.id === currentLeader.id;
              return (
                <button
                  key={leader.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onNavigate({ type: 'leader', leaderId: leader.id })}
                  className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#00a63e] text-white shadow-sm'
                      : 'text-neutral-600 hover:text-neutral-900 hover:bg-white/70'
                  }`}
                >
                  {leader.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leader Portrait & Message Section */}
      <section className="py-10 sm:py-14 pb-16 sm:pb-20 bg-white lg:bg-[#f7f7f7]">
        <div className={`max-w-xl mx-auto px-4 sm:px-6 lg:px-8 ${currentLeader.id === 'deputy-md' ? 'lg:max-w-7xl' : currentLeader.id === 'vice-chairman' ? 'lg:max-w-[78rem]' : 'lg:max-w-6xl'}`}>
          <div className={`grid grid-cols-1 gap-0 items-stretch bg-[#f7f7f7] ${currentLeader.id === 'vice-chairman' ? 'lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8' : 'lg:grid-cols-12'} ${currentLeader.id === 'deputy-md' ? 'lg:gap-8' : currentLeader.id === 'vice-chairman' ? '' : 'lg:gap-14'}`}>

            {/* Left / Top Column: Clean Portrait */}
            <div className={`w-full overflow-hidden ${currentLeader.id === 'deputy-md' ? 'lg:col-span-6 self-center py-4 sm:py-6' : currentLeader.id === 'vice-chairman' ? 'mt-1 self-start lg:mt-2' : 'lg:col-span-5 aspect-[4/4.4] lg:aspect-auto lg:h-145 bg-neutral-200'}`}>
              <img
                src={displayedPhoto}
                alt={currentLeader.name}
                className={currentLeader.id === 'deputy-md' ? 'mx-auto block w-full h-auto lg:w-[95%] lg:aspect-square lg:object-cover lg:object-right' : currentLeader.id === 'vice-chairman' ? 'block h-auto w-full' : 'w-full h-full object-cover object-top'}
              />
            </div>

            {/* Right / Bottom Column: Fixed Heading, Scrollable Message Body, Fixed Signature */}
            <div className={`@container lg:h-145 flex flex-col justify-between p-6 sm:p-8 lg:p-0 lg:py-3 ${currentLeader.id === 'vice-chairman' ? '' : currentLeader.id === 'deputy-md' ? 'lg:col-span-6' : 'lg:col-span-7'}`}>
              <h2 style={{ fontWeight: 600 }} className={`mb-4 shrink-0 text-balance wrap-break-word leading-tight tracking-normal text-green-950 sm:mb-5 lg:mb-6 ${hasSeniorLeadershipTitle ? 'text-[clamp(0.875rem,6cqw,2rem)]' : currentLeader.id === 'vice-chairman' ? 'text-[clamp(0.875rem,6.5cqw,2.375rem)]' : 'text-[clamp(0.875rem,5.2cqw,2rem)]'}`}>
                {headingBreak > 0 ? (
                  <>
                    <span className="whitespace-nowrap">{headingText.slice(0, headingBreak)}</span>
                    <br />
                    {headingText.slice(headingBreak).trim()}
                  </>
                ) : headingText}
              </h2>

              <div className="h-40 sm:h-48 lg:h-auto lg:flex-1 lg:min-h-0 overflow-y-auto overscroll-contain touch-pan-y leader-message-scroll pr-3 sm:pr-5 lg:pr-6 space-y-4 text-sm sm:text-[15px] leading-[1.8] text-neutral-600">
                {currentLeader.bioParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    dangerouslySetInnerHTML={{ __html: para }}
                  />
                ))}
              </div>

              <div className="pt-5 lg:pt-6 shrink-0">
                <div className="w-8 h-px bg-neutral-400 mb-3" />
                <div className="text-sm sm:text-base font-medium tracking-wide text-neutral-800 uppercase">
                  {currentLeader.name}
                </div>
                <div className="text-xs tracking-wider text-neutral-500 uppercase mt-1">
                  {currentLeader.title}
                </div>
                <div className="text-xs tracking-wider text-neutral-500 uppercase mt-0.5">
                  {currentLeader.roleDescription}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};
