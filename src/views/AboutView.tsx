import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {  Building2, Users, ShieldCheck, Award,  Globe2, Sparkles, Heart,TrendingUp,} from 'lucide-react';
import { PageView } from '../types';


interface AboutViewProps {
  onNavigate: (view: PageView) => void;
  onRequestCall: () => void;
}

function PurposeCardFacets() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full opacity-80 motion-safe:transition-opacity motion-safe:duration-300 group-hover:opacity-100"
      viewBox="0 0 400 500"
      fill="none"
      preserveAspectRatio="none"
    >
      <path d="M0 0H112L0 70ZM112 0 190 26 75 96ZM190 26 251 0 294 72ZM294 72 400 30V101ZM0 70 75 96 0 155ZM75 96 168 153 26 164ZM190 26 294 72 168 153ZM294 72 334 148 290 234ZM26 164 49 234 0 262ZM168 153 190 219 49 234ZM190 219 290 234 161 312ZM334 148 400 167 290 234ZM49 234 161 312 31 384ZM161 312 219 310 290 414ZM290 234 400 270 290 414ZM0 350 31 384 0 431ZM31 384 91 378 147 481ZM161 312 290 414 147 481ZM290 414 400 382V457ZM147 481 239 500H101Z" fill="#b8efcc" fillOpacity=".12" />
      <path d="M0 70 112 0 75 96ZM112 0H175L190 26ZM251 0H298L294 72ZM75 96 190 26 168 153ZM168 153 294 72 243 136ZM294 72 400 101 334 148ZM0 155 26 164 0 207ZM26 164 168 153 49 234ZM243 136 290 234 190 219ZM290 234 400 167V270ZM0 262 49 234 31 384ZM49 234 190 219 161 312ZM161 312 290 234 219 310ZM219 310 290 234 290 414ZM31 384 161 312 91 378ZM91 378 161 312 147 481ZM290 414 147 481 239 500ZM290 414 400 457V500H322Z" fill="#257447" fillOpacity=".32" />
      <path
        d="M0 70 75 96 168 153 190 26 294 72 400 30 M0 155 26 164 49 234 168 153 243 136 294 72 334 148 290 234 400 270 M0 262 49 234 161 312 190 219 290 234 290 414 400 382 M0 350 31 384 91 378 161 312 219 310 290 414 147 481 101 500 M31 384 147 481 239 500 M290 414 322 500"
        stroke="#94cca8"
        strokeOpacity=".22"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate, onRequestCall }) => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroY = useTransform(heroScroll, [0, 1], ['0%', '35%']);

  const whyChooseRef = useRef<HTMLElement>(null);
  const { scrollYProgress: whyChooseScroll } = useScroll({
    target: whyChooseRef,
    offset: ['start end', 'end start'],
  });

  const whyChooseY = useTransform(whyChooseScroll, [0, 1], ['-20%', '20%']);

  return (
    <div className="space-y-16">
      
      {/* 1. Header Banner with Parallax */}
      <section
        ref={heroRef}
        className="relative min-h-105 overflow-hidden pt-24 sm:min-h-120 lg:flex lg:min-h-195 lg:items-center lg:bg-neutral-900 lg:pt-16"
      >
        <div className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden lg:block">
          <motion.div
            style={{ y: heroY }}
            className="absolute inset-0"
          >
            <img
              src="/assets/images/aboutus.jpeg"
              alt="About Aasceend Group"
              className="w-full h-full object-cover object-right"
            />
          </motion.div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-5 text-center sm:px-6 lg:px-8 lg:pb-0 lg:text-left">
          <h1 className="text-3xl  sm:text-5xl lg:text-6xl font-semibold font-heading text-white leading-tight drop-shadow-md">
            <span className="block font-extralight">About</span>
            <span className="block">Aasceend Group</span>
          </h1>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-green-950 lg:hidden">
          <img
            src="/assets/images/aboutus.jpeg"
            alt=""
            width={1600}
            height={900}
            className="absolute right-0 top-[calc(50%+2.5rem)] h-auto min-h-full w-[213%] max-w-none -translate-y-1/2 object-cover object-right sm:top-[calc(50%+1.5rem)]"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/45 to-transparent to-60%" />
        </div>
      </section>

      <section aria-label="About Us" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <figure className="relative isolate overflow-hidden rounded-2xl @container">
          <img
            src="/assets/images/about-us-aasceend.png"
            alt="Aasceend team reviewing an architectural scale model"
            width={1672}
            height={941}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full"
          />
          <span aria-hidden="true" className="pointer-events-none absolute top-[10.7%] left-[3.5%] h-[7.2%] w-[18.5%] bg-linear-to-r from-[#073628] to-[#083427]" />
          <h2 className="absolute top-[10.7%] left-0 m-0 w-[54.3%] text-center font-serif text-[4.3cqw] font-normal leading-none text-[#fffdf4]">
            About Us
          </h2>
          <span aria-hidden="true" className="pointer-events-none absolute top-[7.8%] left-[3.9%] h-[0.8%] w-[9.8%] bg-linear-to-r from-[#073628] to-[#073527]" />
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-[54.3%] bg-[#0d4a35] mix-blend-lighten" />
          <figcaption className="sr-only">
              <p>
                <strong className="text-neutral-900 dark:text-white font-semibold">Aasceend Group</strong> is a diversified Bangladeshi business group headquartered in Baridhara DOHS, Dhaka. Real estate and urban development are at the centre of our business. Our portfolio also spans hospitality, education, information technology, garments and textiles, agriculture and fisheries, logistics, media, and international trade. Across these sectors, we aim to serve the everyday needs of people and businesses in Bangladesh.
              </p>
              <p>
                Through developments such as Purbachal Aasceend Town, Aasceend Eastern Town, Aasceend Green Town, and Aasceend River View Town, we focus on turning land into thoughtfully planned places for people to live and communities to grow. Our approach combines long-term planning, engineering expertise, and attention to what customers need when choosing a place to build a home.
              </p>
          </figcaption>
        </figure>
      </section>

      {/* 3. Why Choose Aasceend? (4 Cards from video) */}
      <section
        ref={whyChooseRef}
        className="relative py-16 sm:py-20 lg:py-24 overflow-hidden bg-green-950 text-white border-y border-green-800/60"
      >
        {/* Green Parallax Background Layer */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.div
            style={{ y: whyChooseY, scale: 1.15 }}
            className="absolute top-[-25%] left-[-10%] w-[120%] h-[150%] origin-center"
          >
            <img
              src="/assets/images/nature3.jpg"
              alt="Why Choose Aasceend"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
          <div className="absolute inset-0 bg-[#006838]/40 mix-blend-multiply" />
          <div className="absolute inset-0 bg-linear-to-br from-green-950/55 via-[#006838]/45 to-green-900/50" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl pb-3.5 sm:text-3xl lg:text-4xl font-semibold font-heading text-white tracking-tight drop-shadow-sm">
              Why Choose Aasceend?
            </h2>
            {/* <div className="w-16 h-1 bg-green-400 mx-auto mt-3 rounded-full" /> */}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                Icon: Users,
                title: 'Customer-First Approach',
                description:
                  'Your needs drive our designs. Whether it’s a home or a commercial space, we focus on delivering real value for your money and long-term peace of mind.',
              },
              {
                Icon: Building2,
                title: 'Expert Engineering',
                description:
                  'Our team of qualified engineers uses cutting-edge technology and innovative methods to ensure every project is built to last for generations.',
              },
              {
                Icon: ShieldCheck,
                title: 'Strong Management',
                description:
                  'With a solid reputation and professional leadership, we handle every detail so you don’t have to worry about execution risks.',
              },
              {
                Icon: Award,
                title: 'Uncompromising Integrity',
                description:
                  'We believe in absolute transparency and timely delivery. If we promise it, we deliver it with complete documentation.',
              },
            ].map(({ Icon, title, description }) => (
              <div
                key={title}
                className="group relative p-5 sm:p-8  rounded-2xl backdrop-blur-md  hover:bg-white/60 border border-white/50 border-t-white/80 hover:border-green-300 shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden flex items-start gap-4"
              >
                {/* Glass Door Shine / Reflection Highlight */}
                <div className="absolute inset-0 bg-linear-to-br from-white/30 via-transparent to-transparent pointer-events-none rounded-2xl" />

                <div className="relative z-10 w-12 h-12 rounded-xl bg-white/80 border border-green-600/25 backdrop-blur-sm text-[#006838] group-hover:scale-110 group-hover:bg-[#006838] group-hover:text-white group-hover:border-[#006838] flex items-center justify-center shrink-0 transition-all duration-300 shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>

                <div className="relative  z-10">
                  <h3 className="text-lg text-white  font-semibold font-heading  group-hover:text-[#006838] transition-colors mb-2">
                    {title}
                  </h3>
                  <p className="text-sm text-white group-hover:text-black font-medium  leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



            {/* Mission, Vision and Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">

{/* Card 1: OUR VISION */}
          <div className="relative overflow-hidden rounded-tl-3xl p-8 sm:p-10 border border-green-800 bg-green-900 text-white transform transition-transform duration-300 hover:scale-105 hover:-translate-y-1.5 cursor-pointer flex flex-col justify-start group">
            <PurposeCardFacets />
            
            <div className="relative z-10">
              <h3 className="text-xl lg:text-2xl font-semibold leading-snug text-[#FFE500] tracking-wide uppercase transition-colors">
                OUR VISION
              </h3>
              <div className="w-full h-px bg-white my-5" />
              <p className="text-sm lg:text-[15px] text-green-50 leading-[1.8] font-normal">
                Build on a legacy of trust to reach new heights of excellence through responsible business and unwavering commitment
              </p>
            </div>
          </div>

            <div className="relative overflow-hidden rounded-tl-3xl p-8 sm:p-10 border border-green-800 bg-green-900 text-white transform transition-transform duration-300 hover:scale-105 hover:-translate-y-1.5 cursor-pointer flex flex-col justify-start group">
            <PurposeCardFacets />
            
            <div className="relative z-10">
              <h3 className="text-xl lg:text-2xl font-semibold leading-snug text-[#FFE500] tracking-wide uppercase transition-colors">
                OUR MISSION
              </h3>
              <div className="w-full h-px bg-white my-5" />
              <p className="text-sm lg:text-[15px] text-green-50 leading-[1.8] font-normal">
                To weave excellence with every strand of our work . We shall continue fostering harmony and trust with our partners, customers and communities, creating positive footprints in the fields we operate. The goal is to ensure that we are the best in class in all our endeavors.
              </p>
            </div>
 </div>
  {/* Card 3: OUR VALUES */}
          <div className="relative overflow-hidden rounded-tl-3xl p-8 sm:p-10 border border-green-800 bg-green-900 text-white transform transition-transform duration-300 hover:scale-105 hover:-translate-y-1.5 cursor-pointer flex flex-col justify-start group">
            <PurposeCardFacets />
            
            <div className="relative z-10">
              <h3 className="text-xl lg:text-2xl font-semibold leading-snug text-[#FFE500] tracking-wide uppercase transition-colors">
                OUR VALUES
              </h3>
              <div className="w-full h-px bg-white my-5" />
              <div className="space-y-3.5 text-sm lg:text-[15px] leading-[1.75] text-green-50 font-medium">
                <div>Trust</div>
                <div>Integrity</div>
                <div>Responsibility</div>
                <div>Creativity</div>
              </div>
            </div>
          </div>

        </div>
      </section>


     {/* 6. Our Footprint & Quote */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-green-900 text-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-xl border border-green-700/50 text-center space-y-6">
          <Globe2 className="w-12 h-12 text-green-300 mx-auto" />
          <h3 className="text-2xl sm:text-3xl font-semibold font-heading text-white">
            Our Footprint
          </h3>
          <p className="text-sm sm:text-base text-emerald-100 max-w-2xl mx-auto leading-relaxed">
           Rooted in Bangladesh’s growing economic landscape, Aasceend is expanding its horizons beyond borders. With a vision for sustainable growth and global opportunities, we are committed to creating meaningful developments that connect local potential with international aspirations. While our ambitions reach across the globe, our values and commitment remain firmly grounded in Bangladesh.
          </p>
          <div className="pt-4 border-t border-green-800/80">
            <blockquote className="font-serif italic text-lg sm:text-xl text-green-200 max-w-xl mx-auto">
              "At Aasceend, we don’t just develop land; we create opportunities, build lasting value, and turn your dreams into reality."
            </blockquote>
          </div>
        </div>
      </section>

{/* 4. Our Core Values (5 Promises from video) */}
     
<section className="bg-green-950 bg-[linear-gradient(110deg,rgba(2,44,34,0.94),rgba(20,83,45,0.8)),url(/assets/images/nature3.jpg)] bg-cover bg-center py-16 border-y border-green-700">
  <div className="max-w-7xl mx-auto  px-4 sm:px-6 lg:px-8">

    {/* Heading */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="text-center mb-12"
    >
      <h2 className="text-2xl sm:text-3xl font-semibold font-heading text-white dark:text-white">
        Our Core Values
      </h2>
    </motion.div>

    {/* Cards */}
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.25,
          },
        },
      }}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-5"
    >

      {/* Card 1 */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 50 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8 },
          },
        }}
        whileHover={{
          y: -10,
          scale: 1.01,
        }}
        className="flex flex-col items-center gap-3 rounded-2xl border border-white/50 border-t-white/80 bg-linear-to-br from-white/25 via-white/5 to-green-950/25 p-5 shadow-xl shadow-black/10 backdrop-blur-md sm:min-h-[220px] text-center sm:p-6"
      >
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-green-600 shadow-sm">
          <Heart className="w-6 h-6" />
        </div>
        <div className="min-w-0">
          <h3 className="mb-2 font-heading text-base font-semibold text-white">Humble</h3>
          <p className="text-xs font-normal leading-relaxed text-emerald-50">
            We are dedicated to our clients and never forget that our success is built on your trust.
          </p>
        </div>
      </motion.div>

      {/* Card 2 */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 50 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8 },
          },
        }}
        whileHover={{
          y: -10,
          scale: 1.01,
        }}
        className="flex flex-col items-center gap-3 rounded-2xl border border-white/50 border-t-white/80 bg-linear-to-br from-white/25 via-white/5 to-green-950/25 p-5 shadow-xl shadow-black/10 backdrop-blur-md sm:min-h-[220px] text-center sm:p-6"
      >
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-green-600 shadow-sm">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div className="min-w-0">
          <h3 className="mb-2 font-heading text-base font-semibold text-white">Integrity</h3>
          <p className="text-xs font-normal leading-relaxed text-emerald-50">
            We hold ourselves to the highest standards of honesty and professionalism at all times.
          </p>
        </div>
      </motion.div>

      {/* Card 3 */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 50 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8 },
          },
        }}
        whileHover={{
          y: -10,
          scale: 1.01,
        }}
        className="flex flex-col items-center gap-3 rounded-2xl border border-white/50 border-t-white/80 bg-linear-to-br from-white/25 via-white/5 to-green-950/25 p-5 shadow-xl shadow-black/10 backdrop-blur-md sm:min-h-[220px] text-center sm:p-6"
      >
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-green-600 shadow-sm">
          <Sparkles className="w-6 h-6" />
        </div>
        <div className="min-w-0">
          <h3 className="mb-2 font-heading text-base font-semibold text-white">Innovative</h3>
          <p className="text-xs font-normal leading-relaxed text-emerald-50">
            We don’t just follow trends; we set them by constantly improving our methods.
          </p>
        </div>
      </motion.div>

      {/* Card 4 */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 50 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8 },
          },
        }}
        whileHover={{
          y: -10,
          scale: 1.01,
        }}
        className="flex flex-col items-center gap-3 rounded-2xl border border-white/50 border-t-white/80 bg-linear-to-br from-white/25 via-white/5 to-green-950/25 p-5 shadow-xl shadow-black/10 backdrop-blur-md sm:min-h-[220px] text-center sm:p-6"
      >
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-green-600 shadow-sm">
          <TrendingUp className="w-6 h-6" />
        </div>
        <div className="min-w-0">
          <h3 className="mb-2 font-heading text-base font-semibold text-white">Solution-Based</h3>
          <p className="text-xs font-normal leading-relaxed text-emerald-50">
            We focus on delivering your "dream project" exactly as promised, on time and on budget.
          </p>
        </div>
      </motion.div>

      {/* Card 5 */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 50 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8 },
          },
        }}
        whileHover={{
          y: -10,
          scale: 1.01,
        }}
        className="flex flex-col items-center gap-3 rounded-2xl border border-white/50 border-t-white/80 bg-linear-to-br from-white/25 via-white/5 to-green-950/25 p-5 shadow-xl shadow-black/10 backdrop-blur-md sm:min-h-55 text-center sm:p-6"
      >
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-green-600 shadow-sm">
          <Users className="w-6 h-6" />
        </div>
        <div className="min-w-0">
          <h3 className="mb-2 font-heading text-base font-semibold text-white">Servant Leadership</h3>
          <p className="text-xs font-normal leading-relaxed text-emerald-50">
            We care about our team. When our employees grow, they provide better service to you.
          </p>
        </div>
      </motion.div>

    </motion.div>
  </div>
</section>

 </div>
  );
};
