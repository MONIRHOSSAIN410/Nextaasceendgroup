import React from 'react';
import { Phone, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';
import { PageView } from '../types';
import { NavbarBrand } from './Header';

interface FooterProps {
  onNavigate: (view: PageView) => void;
  onRequestCall: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="relative isolate overflow-hidden bg-[#05291b] text-[#f7efd9] [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-[#efcc77]">
      <img
        src="/assets/images/ag-footer-watermark.png"
        alt=""
        width={440}
        height={220}
        loading="lazy"
        className="pointer-events-none absolute inset-0 -z-10 size-full select-none object-contain opacity-20"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-6 border-b border-[#efcc77]/35 py-9 sm:py-12 md:flex-row md:items-center md:justify-between">
          <div className="border-l-3 border-[#efcc77] pl-4 sm:pl-6">
            <h3 className="font-serif text-3xl leading-tight font-semibold sm:text-4xl lg:text-5xl">
              Ready to Build Your Dream?
            </h3>
            <p className="mt-2 text-lg italic sm:text-2xl">Let’s Start the Conversation</p>
          </div>
          <a
            href="tel:+8801896006310"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-linear-to-r from-[#f4d78f] to-[#d8ae54] px-5 py-3 font-semibold text-[#05291b] transition-colors hover:from-[#fae5ad] hover:to-[#efcc77]"
          >
            <Phone aria-hidden="true" className="size-4" />
            +8801896-006310
          </a>
        </div>
      </div>
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-9 sm:py-12 border-b border-[#efcc77]/35">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-4 lg:border-r lg:border-[#efcc77]/35 lg:pr-8">
            <button
              onClick={() => onNavigate({ type: 'home' })}
              className="inline-block text-left cursor-pointer group"
              aria-label="Aasceend Group Home"
            >
              <NavbarBrand />
            </button>

            <p className="text-sm text-[#f7efd9]/85 leading-relaxed max-w-sm">
              A forward-looking conglomerate driving sustainable urban development, technology infrastructure, academic consultancy, and high-impact industrial ventures across Bangladesh.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.facebook.com/AasceendGroup/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-[#efcc77]/45 hover:bg-[#efcc77] flex items-center justify-center text-[#f7efd9] hover:text-[#05291b] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efcc77] motion-safe:transition-[translate,background-color,color] motion-safe:hover:-translate-y-0.5"
                aria-label="Aasceend Group on Facebook"
                title="Aasceend Group on Facebook"
              >
                <Facebook className="w-4 h-4 fill-current" />
              </a>
              <a
                href="https://www.youtube.com/@AasceendGreenTown"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-[#efcc77]/45 hover:bg-[#efcc77] flex items-center justify-center text-[#f7efd9] hover:text-[#05291b] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efcc77] motion-safe:transition-[translate,background-color,color] motion-safe:hover:-translate-y-0.5"
                aria-label="Aasceend Green Town on YouTube"
                title="Aasceend Green Town on YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>

              <a
                href="https://www.instagram.com/aasceendgroup/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-[#efcc77]/45 hover:bg-[#efcc77] flex items-center justify-center text-[#f7efd9] hover:text-[#05291b] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efcc77] motion-safe:transition-[translate,background-color,color] motion-safe:hover:-translate-y-0.5"
                aria-label="Aasceend Group on Instagram"
                title="Aasceend Group on Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Get In Touch - Offices Column */}
          <div className="lg:col-span-8 space-y-6">
            <h4 className="flex items-center gap-5 font-serif text-2xl font-semibold after:h-px after:flex-1 after:bg-[#efcc77]/35">
              Get In Touch
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Corporate Office */}
              <div className="flex flex-col gap-4 rounded-xl border border-[#efcc77]/45 bg-white/[0.025] p-4 sm:p-5">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#efcc77] mt-1 shrink-0" />
                  <div>
                    <span className="font-semibold text-xs text-white uppercase tracking-wider block">
                      Corporate, Marketing & Sales Office
                    </span>
                    <p className="text-sm text-[#f7efd9]/85 mt-1 leading-relaxed">
                      House No - 531, Level - 03, Road No - 11, Baridhara DOHS, Dhaka - 1206, Bangladesh.
                    </p>
                  </div>
                </div>

                <div className="mt-auto border-t border-[#efcc77]/35 pt-3 text-sm">
                  <a
                    href="tel:+8801896006310"
                    className="flex items-center gap-2 text-[#f7efd9] hover:text-[#efcc77] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#efcc77]" />
                    <span className="whitespace-nowrap font-medium tabular-nums">+8801896-006310</span>
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border border-[#efcc77]/45 bg-white/[0.025] p-4 sm:p-5">
                <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#efcc77]" />
                <div>
                  <span className="block text-xs font-semibold tracking-wider text-white uppercase">
                    Business Development, Marketing & Sales Office
                  </span>
                  <p className="mt-1 text-sm leading-relaxed text-[#f7efd9]/85">
                    House No - 531, Level - 03, Road No - 11, Baridhara DOHS, Dhaka - 1206, Bangladesh.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Notice */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#f7efd9]/85 text-center sm:text-left">
          <div>
            © 2026 <span className="font-semibold text-white">Aasceend Group</span> | All rights reserved
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <button
              onClick={() => onNavigate({ type: 'about' })}
              className="cursor-pointer rounded-sm underline-offset-4 transition-colors hover:text-[#efcc77] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efcc77]"
            >
              About Us
            </button>
            <button
              onClick={() => onNavigate({ type: 'privacy' })}
              className="cursor-pointer rounded-sm underline-offset-4 transition-colors hover:text-[#efcc77] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efcc77]"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => onNavigate({ type: 'contact' })}
              className="cursor-pointer rounded-sm underline-offset-4 transition-colors hover:text-[#efcc77] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efcc77]"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
