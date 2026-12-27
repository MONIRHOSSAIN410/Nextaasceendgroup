import React from 'react';
import {  ShieldCheck, Lock,  Clock, Mail,  Phone,  MapPin, Building2,  CheckCircle2, Shield, KeyRound, Server} from 'lucide-react';
import { PageView } from '../types';

interface PrivacyPolicyViewProps {
  onNavigate: (view: PageView) => void;
  onRequestCall: () => void;
}

export const PrivacyPolicyView: React.FC<PrivacyPolicyViewProps> = () => {
  return (
    <div className="pb-20 space-y-12 bg-neutral-50 dark:bg-neutral-950 text-neutral-800 dark:text-neutral-100 transition-colors">
      
      {/* 1. Header Hero Banner */}
      <section className="relative pt-28 pb-16 bg-neutral-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
            alt="Aasceend Group Privacy Banner"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-neutral-900/85 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl font-semibold font-heading text-white tracking-tight">
            Privacy Policy
          </h1>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start">
          
          {/* Left Main Policy Column */}
          <div className="space-y-10">
            
            {/* Preamble & Scope Card */}
            <div className="bg-white dark:bg-neutral-900 rounded-3xl p-6 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-xs space-y-4 relative overflow-hidden">
              <div className="absolute top-0 left-0 h-1.5 w-full bg-linear-to-r from-green-500 to-green-600" />
              
              <h2 className="text-xl sm:text-2xl font-semibold font-heading text-neutral-900 dark:text-white flex items-center gap-2.5">
                <Shield className="w-5 h-5 text-green-600" />
                <span>Scope &amp; Data Controller Notice</span>
              </h2>

              <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <strong>Aasceend Group</strong> operates this website. As an organization dedicated to building dreams and delivering excellence, we are committed to protecting and respecting your privacy. This Privacy Notice explains how we handle personal information provided to us or collected through your use of this website and the rights you have under applicable data protection laws in Bangladesh.
              </p>

              <div className="bg-green-50 dark:bg-green-950/40 p-4 rounded-2xl border border-green-200 dark:border-green-900/60 text-xs sm:text-sm text-neutral-800 dark:text-green-200 leading-relaxed">
                <strong className="font-semibold text-green-900 dark:text-green-300">Aasceend Group</strong> is the data controller of the personal information collected via or in connection with the Site. If you have any questions regarding this Notice or our handling of your information, please contact us using the details provided at the end of this document.
              </div>
            </div>

            {/* Section 1: Information We May Collect From You */}
            <section id="section-1" className="scroll-mt-24 space-y-4">
              <div className="bg-white dark:bg-neutral-900 rounded-3xl p-6 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-xs space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-green-100 dark:bg-green-950/60 text-green-700 dark:text-green-400 flex items-center justify-center font-bold text-sm">
                    1
                  </div>
                  <h2 className="text-xl font-semibold font-heading text-neutral-900 dark:text-white">
                    Information We May Collect From You
                  </h2>
                </div>

                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  We collect information provided directly by you and information related to your use of the Site. To ensure our <strong className="text-green-700 dark:text-green-400">“customer-first approach”</strong>, we use cookies and tracking technologies to understand how you interact with our <strong className="text-green-700 dark:text-green-400">“innovative”</strong> digital platforms.
                </p>

                <div className="pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3">
                    Categories of information we collect include:
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    
                    <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200/80 dark:border-neutral-700/60 space-y-1">
                      <span className="text-xs font-bold text-green-700 dark:text-green-400 block">
                        Identity and Contact Data
                      </span>
                      <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                        Your name, mailing address, email address, and phone number.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200/80 dark:border-neutral-700/60 space-y-1">
                      <span className="text-xs font-bold text-green-700 dark:text-green-400 block">
                        Professional Data
                      </span>
                      <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                        Your business/company name, job title, or profession.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200/80 dark:border-neutral-700/60 space-y-1">
                      <span className="text-xs font-bold text-green-700 dark:text-green-400 block">
                        Demographic Data
                      </span>
                      <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                        Preferences, interests, and postcodes related to “premium real estate” or “sustainable infrastructure”.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200/80 dark:border-neutral-700/60 space-y-1">
                      <span className="text-xs font-bold text-green-700 dark:text-green-400 block">
                        Technical Data
                      </span>
                      <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                        IP address, browser type, and information collected automatically through cookies regarding web pages visited and content accessed.
                      </p>
                    </div>

                    <div className="sm:col-span-2 p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200/80 dark:border-neutral-700/60 space-y-1">
                      <span className="text-xs font-bold text-green-700 dark:text-green-400 block">
                        Enquiry Data
                      </span>
                      <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                        Information provided when you contact us regarding our products, “master-planned communities,” or investment opportunities.
                      </p>
                    </div>

                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: How Do We Use Your Information? */}
            <section id="section-2" className="scroll-mt-24 space-y-4">
              <div className="bg-white dark:bg-neutral-900 rounded-3xl p-6 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-xs space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-green-100 dark:bg-green-950/60 text-green-700 dark:text-green-400 flex items-center justify-center font-bold text-sm">
                    2
                  </div>
                  <h2 className="text-xl font-semibold font-heading text-neutral-900 dark:text-white">
                    How Do We Use Your Information?
                  </h2>
                </div>

                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  Consistent with our <strong className="text-green-700 dark:text-green-400">“solution-based”</strong> value, we use your personal information for the following purposes:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  
                  <div className="p-4 rounded-2xl bg-white dark:bg-neutral-800/40 border border-neutral-200 dark:border-neutral-800 space-y-2">
                    <div className="flex items-center gap-2 text-green-600">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span className="text-sm font-bold text-neutral-900 dark:text-white">Service Delivery</span>
                    </div>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      Supplying services, performing contractual obligations, and managing our business relationship with you.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white dark:bg-neutral-800/40 border border-neutral-200 dark:border-neutral-800 space-y-2">
                    <div className="flex items-center gap-2 text-green-600">
                      <Building2 className="w-4 h-4 shrink-0" />
                      <span className="text-sm font-bold text-neutral-900 dark:text-white">Operational Management</span>
                    </div>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      Operating and administering our business across multiple sectors including garments, education, and media.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white dark:bg-neutral-800/40 border border-neutral-200 dark:border-neutral-800 space-y-2">
                    <div className="flex items-center gap-2 text-green-600">
                      <Mail className="w-4 h-4 shrink-0" />
                      <span className="text-sm font-bold text-neutral-900 dark:text-white">Communication</span>
                    </div>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      Replying to enquiries to help your <strong className="text-green-600">“dreams come true”</strong> and ensuring the Site is presented effectively.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white dark:bg-neutral-800/40 border border-neutral-200 dark:border-neutral-800 space-y-2">
                    <div className="flex items-center gap-2 text-green-600">
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                      <span className="text-sm font-bold text-neutral-900 dark:text-white">Compliance</span>
                    </div>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      Fraud prevention,legal and regulatory compliance, and maintaining our <strong className="text-green-600">“uncompromising integrity”</strong>.
                    </p>
                  </div>

                </div>
              </div>
            </section>

            {/* Section 3: Storing and Securing Your Personal Information */}
            <section id="section-3" className="scroll-mt-24 space-y-4">
              <div className="bg-white dark:bg-neutral-900 rounded-3xl p-6 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-xs space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-green-100 dark:bg-green-950/60 text-green-700 dark:text-green-400 flex items-center justify-center font-bold text-sm">
                    3
                  </div>
                  <h2 className="text-xl font-semibold font-heading text-neutral-900 dark:text-white">
                    Storing and Securing Your Personal Information
                  </h2>
                </div>

                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  We retain personal information only as long as necessary to meet legal, regulatory, and business requirements. The security of your data is a high priority, managed through <strong className="text-green-700 dark:text-green-400">“strong management”</strong> and <strong className="text-green-700 dark:text-green-400">“expert engineering”</strong>.
                </p>

                <div className="pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3">
                    Our security measures include:
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    
                    <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200/80 dark:border-neutral-700/60 flex items-start gap-3">
                      <Server className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <span className="text-xs font-bold text-neutral-900 dark:text-white block">Secured Networks</span>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                          Information is stored on industry-standard secured networks accessible only by authorized personnel with <strong className="text-green-600">“servant leadership”</strong> values.
                        </p>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200/80 dark:border-neutral-700/60 flex items-start gap-3">
                      <Lock className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <span className="text-xs font-bold text-neutral-900 dark:text-white block">Encryption</span>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                          Utilizing SSL and industry-standard encryption for data transfer.
                        </p>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200/80 dark:border-neutral-700/60 flex items-start gap-3">
                      <KeyRound className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <span className="text-xs font-bold text-neutral-900 dark:text-white block">Access Control</span>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                          Physical and electronic restrictions, including locked storage and password protection.
                        </p>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200/80 dark:border-neutral-700/60 flex items-start gap-3">
                      <ShieldCheck className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <span className="text-xs font-bold text-neutral-900 dark:text-white block">Vulnerability Testing</span>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                          Regular IT network testing to remediate potential unauthorized access.
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </section>

            {/* Section 4: Sharing Your Personal Information */}
            <section id="section-4" className="scroll-mt-24 space-y-4">
              <div className="bg-white dark:bg-neutral-900 rounded-3xl p-6 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-xs space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-green-100 dark:bg-green-950/60 text-green-700 dark:text-green-400 flex items-center justify-center font-bold text-sm">
                    4
                  </div>
                  <h2 className="text-xl font-semibold font-heading text-neutral-900 dark:text-white">
                    Sharing Your Personal Information
                  </h2>
                </div>

                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  We hold ourselves to the highest standards of honesty and generally do not share personal information with third parties. However, information may be shared under the following circumstances:
                </p>

                <div className="space-y-3 pt-1 text-xs sm:text-sm">
                  
                  <div className="p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200/80 dark:border-neutral-700/60 flex items-start gap-3">
                    <span className="px-2 py-0.5 rounded-md bg-green-100 dark:bg-green-950/80 text-green-700 dark:text-green-300 font-bold text-xs shrink-0">
                      Consent
                    </span>
                    <span className="text-neutral-700 dark:text-neutral-300">
                      Where you have provided explicit permission.
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200/80 dark:border-neutral-700/60 flex items-start gap-3">
                    <span className="px-2 py-0.5 rounded-md bg-green-100 dark:bg-green-950/80 text-green-700 dark:text-green-300 font-bold text-xs shrink-0">
                      Legal Obligation
                    </span>
                    <span className="text-neutral-700 dark:text-neutral-300">
                      To comply with governmental authorities or legal proceedings in Bangladesh.
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200/80 dark:border-neutral-700/60 flex items-start gap-3">
                    <span className="px-2 py-0.5 rounded-md bg-green-100 dark:bg-green-950/80 text-green-700 dark:text-green-300 font-bold text-xs shrink-0">
                      Service Providers
                    </span>
                    <span className="text-neutral-700 dark:text-neutral-300">
                      Engaging trusted third parties to process data or supply products on our behalf, subject to strict confidentiality.
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200/80 dark:border-neutral-700/60 flex items-start gap-3">
                    <span className="px-2 py-0.5 rounded-md bg-green-100 dark:bg-green-950/80 text-green-700 dark:text-green-300 font-bold text-xs shrink-0">
                      Corporate Restructuring
                    </span>
                    <span className="text-neutral-700 dark:text-neutral-300">
                      In the event of a merger or acquisition where Aasceend Group assets are transferred.
                    </span>
                  </div>

                </div>

                <div className="p-3.5 rounded-xl bg-green-50/70 dark:bg-green-950/30 border border-green-200/70 dark:border-green-900/40 text-xs text-neutral-700 dark:text-green-200">
                  Wherever we transfer personal information, we take legally required steps to ensure appropriate safeguards are in place to protect your data.
                </div>
              </div>
            </section>

            {/* Section 5: Links to Third-Party Websites */}
            <section id="section-5" className="scroll-mt-24 space-y-4">
              <div className="bg-white dark:bg-neutral-900 rounded-3xl p-6 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-xs space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-green-100 dark:bg-green-950/60 text-green-700 dark:text-green-400 flex items-center justify-center font-bold text-sm">
                    5
                  </div>
                  <h2 className="text-xl font-semibold font-heading text-neutral-900 dark:text-white">
                    Links to Third-Party Websites
                  </h2>
                </div>

                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  The Site may contain links to third-party websites or social media sharing options. Please be aware that these websites have their own privacy policies; Aasceend Group does not accept responsibility or liability for their handling of your personal information.
                </p>
              </div>
            </section>

            {/* Section 6: Your Rights */}
            <section id="section-6" className="scroll-mt-24 space-y-4">
              <div className="bg-white dark:bg-neutral-900 rounded-3xl p-6 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-xs space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-green-100 dark:bg-green-950/60 text-green-700 dark:text-green-400 flex items-center justify-center font-bold text-sm">
                    6
                  </div>
                  <h2 className="text-xl font-semibold font-heading text-neutral-900 dark:text-white">
                    Your Rights
                  </h2>
                </div>

                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  As a client-centric organization, we respect your rights to:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
                  
                  <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200/80 dark:border-neutral-700/60 space-y-1.5">
                    <span className="text-xs font-bold text-green-700 dark:text-green-400 block">
                      Access &amp; Rectification
                    </span>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      Request a copy of your data or correct any inaccurate or out-of-date information.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200/80 dark:border-neutral-700/60 space-y-1.5">
                    <span className="text-xs font-bold text-green-700 dark:text-green-400 block">
                      Erasure &amp; Restriction
                    </span>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      Request the deletion of your data or object to specific processing activities.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200/80 dark:border-neutral-700/60 space-y-1.5">
                    <span className="text-xs font-bold text-green-700 dark:text-green-400 block">
                      Withdrawal of Consent
                    </span>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      Withdraw consent at any time where processing is based on your permission.
                    </p>
                  </div>

                </div>

                <p className="text-xs text-neutral-500 dark:text-neutral-400 italic pt-1">
                  Requests will be assessed on a case-by-case basis in accordance with relevant legal exemptions.
                </p>
              </div>
            </section>

            {/* Section 7: Updates to This Privacy Notice */}
            <section id="section-7" className="scroll-mt-24 space-y-4">
              <div className="bg-white dark:bg-neutral-900 rounded-3xl p-6 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-xs space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-green-100 dark:bg-green-950/60 text-green-700 dark:text-green-400 flex items-center justify-center font-bold text-sm">
                    7
                  </div>
                  <h2 className="text-xl font-semibold font-heading text-neutral-900 dark:text-white">
                    Updates to This Privacy Notice
                  </h2>
                </div>

                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  To maintain our <strong className="text-green-700 dark:text-green-600">“innovative”</strong> edge, this Notice may be amended periodically. Please check this page regularly to stay informed of any changes.
                </p>

                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                  <Clock className="w-3.5 h-3.5 text-green-600" />
                  <span>Last Amended: <strong>February 9, 2026</strong></span>
                </div>
              </div>
            </section>

            {/* Section 8: How to Contact Us */}
            <section id="section-8" className="scroll-mt-24 space-y-4">
              <div className="bg-white text-neutral-900 rounded-3xl p-6 sm:p-10 shadow-xs border border-neutral-200 space-y-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-800 text-xs font-semibold">
                    <Mail className="w-3.5 h-3.5" />
                    <span>8. How to Contact Us</span>
                  </div>
                  <h2 className="text-2xl font-semibold font-heading text-neutral-900">
                    Get in Touch with Our Data Governance Team
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                    If you have questions or wish to exercise your rights, please reach out to our team:
                  </p>
                </div>

                {/* Direct Contact Bar */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {/* <a
                    href="mailto:info@aasceendgroup.com"
                    className="flex items-center gap-3 p-3.5 rounded-2xl bg-white hover:bg-green-50 border border-neutral-200 text-neutral-900 transition-colors min-w-0"
                  >
                    <Mail className="w-5 h-5 text-green-700 shrink-0" />
                    <div className="text-left min-w-0">
                      <span className="text-[11px] text-green-800 uppercase tracking-wider block">Official Email</span>
                      <span className="text-xs sm:text-sm font-semibold break-all">info@aasceendgroup.com</span>
                    </div>
                  </a> */}

                  <a
                    href="tel:+8801896006310"
                    className="flex items-center gap-3 p-3.5 rounded-2xl bg-white hover:bg-green-50 border border-neutral-200 text-neutral-900 transition-colors"
                  >
                    <Phone className="w-5 h-5 text-green-700 shrink-0" />
                    <div className="text-left">
                      <span className="text-[11px] text-green-800 uppercase tracking-wider block">Direct Line</span>
                      <span className="text-xs sm:text-sm font-semibold font-mono">+88-01896-006310</span>
                    </div>
                  </a>
                </div>

                {/* Offices Directory */}
                <div className="space-y-3 pt-2 border-t border-neutral-200">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-green-800">
                    Aasceend Group Offices in Baridhara DOHS, Dhaka
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-neutral-700">
                    
                    <div className="p-3.5 rounded-2xl bg-white border border-neutral-200 space-y-1">
                      <div className="flex items-center gap-1.5 text-green-700 font-bold">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>Corporate Office</span>
                      </div>
                      <p className="text-[11px] text-neutral-700 leading-snug">
                        House 531 (Level 03), Road 11, Baridhara DOHS, Dhaka-1206.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-white border border-neutral-200 space-y-1">
                      <div className="flex items-center gap-1.5 text-green-700 font-bold">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>Business Development</span>
                      </div>
                      <p className="text-[11px] text-neutral-700 leading-snug">
                        House 531 (Level 03), Road 11, Baridhara DOHS, Dhaka-1206.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-white border border-neutral-200 space-y-1">
                      <div className="flex items-center gap-1.5 text-green-700 font-bold">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>Admin &amp; Public Affairs</span>
                      </div>
                      <p className="text-[11px] text-neutral-700 leading-snug">
                        House 531 (Level 03), Road 11, Baridhara DOHS, Dhaka-1206.
                      </p>
                    </div>

                  </div>
                </div>

              </div>
            </section>

          </div>

        </div>
      </div>

    </div>
  );
};
