import type React from 'react';
import { Leaf, Sun, HeartHandshake, CheckCircle2,   GraduationCap, Stethoscope, HandCoins, Users, BriefcaseBusiness } from 'lucide-react';

const csrContributions = [
  {
    Icon: GraduationCap,
    title: 'Advancing Education',
    description: 'Help children stay in school through learning materials, scholarships and tutoring.',
  },
  {
    Icon: Stethoscope,
    title: 'Expanding Access to Healthcare',
    description: 'Bring basic health services closer to communities through medical outreach and health camps.',
  },
  {
    Icon: HandCoins,
    title: 'Creating Sustainable Livelihoods',
    description: 'Support practical skills and opportunities for people to earn a more stable income.',
  },
  {
    Icon: Users,
    title: 'Enriching Communities',
    description: 'Support local initiatives that respond to the needs of children, families and vulnerable residents.',
  },
  {
    Icon: BriefcaseBusiness,
    title: 'Empowering the Workforce',
    description: 'Encourage hands-on training that helps young people prepare for work.',
  },
  {
    Icon: Leaf,
    title: 'Protecting the Environment',
    description: 'Encourage tree planting and care for shared green spaces in local communities.',
  },
];


interface SustainabilityViewProps {
  tab: 'environment' | 'csr';
}

export const SustainabilityView: React.FC<SustainabilityViewProps> = ({ tab }) => {
  const isCsr = tab === 'csr';

  return (
    <div className={isCsr ? 'space-y-16' : 'space-y-16 pb-16'}>
      
      {/* 1. Header Banner */}
      <section className={isCsr
        ? 'relative grid overflow-hidden bg-green-950 text-white max-lg:mt-18 lg:min-h-svh lg:items-center lg:py-24'
        : 'relative grid min-h-[60svh] place-items-center overflow-hidden bg-neutral-900 py-24 text-white lg:min-h-svh'}>
        <div aria-hidden="true" className={isCsr
          ? 'pointer-events-none relative order-last [clip-path:inset(0)] lg:absolute lg:inset-0'
          : 'pointer-events-none absolute inset-0 z-0 [clip-path:inset(0)]'}>
          <img
            src={isCsr ? '/assets/images/csr-hero.webp' : '/assets/images/sustainability-environment-hero.webp'}
            alt=""
            fetchPriority="high"
            className={isCsr
              ? 'block aspect-1672/941 h-auto w-full lg:fixed lg:inset-0 lg:h-svh lg:object-cover lg:object-[right_25%] lg:motion-reduce:absolute lg:motion-reduce:h-full'
              : 'absolute inset-0 h-full w-full object-cover object-[67%_60%] sm:object-[60%_60%] lg:fixed lg:h-svh lg:object-center lg:motion-reduce:absolute lg:motion-reduce:h-full'}
          />
          <div className={isCsr
            ? 'absolute inset-0 hidden lg:block lg:bg-linear-to-r lg:from-neutral-950/45 lg:via-transparent lg:via-50%'
            : 'absolute inset-0 bg-neutral-950/30 lg:bg-neutral-950/45'} />
        </div>

        <div className={isCsr
          ? 'absolute inset-0 z-10 flex items-center px-4 text-left sm:px-7 lg:relative lg:-translate-y-8 lg:px-[5vw] [&>h1]:max-w-[9em]'
          : 'relative z-10 mx-auto max-w-4xl space-y-3 px-4 text-center'}>
          <h1 className={`
            font-heading text-balance text-white [text-shadow:0_2px_6px_rgba(0,0,0,0.95),0_5px_18px_rgba(0,0,0,0.75)]
            ${isCsr ? 'text-[clamp(1.25rem,4.8vw,2.25rem)] font-bold leading-[1.12] tracking-tight lg:text-[4.25rem] lg:leading-[1.08]' : 'text-[2.125rem] font-semibold sm:text-[3.25rem] lg:text-6xl'}
          `}>
            {isCsr ? 'Corporate Social Responsibility' : 'Sustainability & Environment'}
          </h1>
        </div>
      </section>

      {!isCsr ? (
        <div className="space-y-16">
          
          {/* Philosophy Section from Video */}
          <section className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="bg-white dark:bg-neutral-900 rounded-3xl p-5 sm:p-8 lg:p-12 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-6 text-neutral-700 dark:text-neutral-300 text-sm sm:text-base leading-relaxed">
              <div className="text-center pb-2">
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-wider font-heading text-green-600 dark:text-white">
                  THE BALANCE OF PROGRESS
                </h2>
              </div>

              <p>
               At Aascend Group, we believe progress means balancing growth with responsibility. In real estate, that means designing around the needs of the people who will live and work in our developments, respecting the communities around them, and considering how each project will serve those needs over time. We bring that perspective to every decision, from planning and design to construction and delivery.
              </p>
            </div>
          </section>

          {/* Environmental Graphic Banner (As shown in video) */}
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl overflow-hidden aspect-video sm:aspect-16/8 shadow-2xl relative border border-neutral-200 dark:border-neutral-800">
              <img
                src="/assets/images/infrastructure.jpg"
                alt="Eco-friendly Master-planned Community"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent flex items-end p-5 sm:p-8">
                <div className="text-white max-w-xl">
                  <span className="text-xs font-mono font-bold text-white uppercase tracking-widest">
                    Green Infrastructure
                  </span>
             
                </div>
              </div>
            </div>
          </section>

          {/* Strategic Objectives (From Video) */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl uppercase font-bold tracking-widest font-heading text-green-600 dark:text-white">
                Strategic Objectives
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {[
                { title: 'Regulatory Excellence', text: 'Comply with and exceed all relevant environmental regulatory requirements.' },
                { title: 'Constant Monitoring', text: 'Continually improve and monitor our environmental performance metrics.' },
                { title: 'Impact Reduction', text: 'Proactively reduce environmental impacts across all project lifecycles.' },
                { title: 'Inclusive Decision Making', text: 'Incorporate environmental factors into every core business decision.' },
                { title: 'Culture of Awareness', text: 'Increase employee awareness and personal responsibility toward the planet.' },
                { title: 'Renewable Power', text: 'Incorporate rooftop solar grids and rainwater recharge swales across all campuses.' }
              ].map((obj, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-2"
                >
                  <div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-bold text-sm">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{obj.title}</span>
                  </div>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed pl-6">
                    {obj.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Track Record of Innovation */}
       </div>
      ) : (
        /* CSR TAB */

        <div className="space-y-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
            <section aria-labelledby="csr-foundation-heading" className="bg-white dark:bg-neutral-900 rounded-3xl p-5 sm:p-8 lg:p-12 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-6 text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <h2 id="csr-foundation-heading" className="text-2xl font-semibold font-heading text-green-600 dark:text-white">
                Aasceend Foundation: Impacting Lives Across Bangladesh
              </h2>
              <p className="mt-4 max-w-3xl text-xs text-neutral-500 dark:text-neutral-400 sm:text-base">
                Corporate Social Responsibility is at the heart of Aasceend Group’s identity. Through the Aasceend Foundation, we reinvest profits directly into community empowerment, orphan welfare, education stipends, and medical outreach clinics in rural communities.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 space-y-2">
                  <HeartHandshake aria-hidden="true" className="w-8 h-8 text-green-600 mb-2" />
                  <h3 className="font-bold text-base text-neutral-900 dark:text-white">Education For Every Child</h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    Providing full scholarships,backpacks, and STEM tutoring to children from understands families in Narayanganj and Munshiganj.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 space-y-2">
                  <Sun aria-hidden="true" className="w-8 h-8 text-green-600 mb-2" />
                  <h3 className="font-bold text-base text-neutral-900 dark:text-white">Healthcare & Emergency Relief</h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    Annual free medical health camps offering basic diagnostic tests, eye surgeries, and essential medicines to over 10,000 residents.
                  </p>
                </div>
              </div>
            </section>

            <section aria-labelledby="csr-contribution-heading" className="pb-4">
              <h2 id="csr-contribution-heading" className=" py-14 text-center  text-3xl font-bold text-green-900 sm:text-4xl">
                Our Contribution
              </h2>

              <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {csrContributions.map(({ Icon, title, description }) => (
                  <article key={title} className="flex flex-col items-center gap-5 text-center">
                    <div className="grid size-24 place-items-center rounded-xl border border-green-900/10 bg-white text-yellow-500 shadow-sm">
                      <Icon aria-hidden="true" className="size-9" strokeWidth={1.5} />
                    </div>
                    <div className="max-w-xs space-y-2">
                      <h3 className="font-heading text-base font-semibold text-neutral-900">{title}</h3>
                      <p className="text-sm leading-relaxed text-neutral-600">{description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <figure className="relative isolate w-full overflow-hidden bg-green-950">
            <img
              src="/assets/images/csr-hero.webp"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover object-right opacity-60"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-black/45" />
            <img
              src="/assets/images/csr-contribution-map.webp?v=4"
              alt="Map of Bangladesh with numbered markers"
              width={1000}
              height={1000}
              loading="lazy"
              decoding="async"
              className="relative z-10 mx-auto block h-auto w-full max-w-182.25 brightness-115 saturate-125 drop-shadow-[0_0_12px_rgba(167,243,208,0.65)]"
            />
          </figure>
        </div>
      )}

    </div>
  );
};
