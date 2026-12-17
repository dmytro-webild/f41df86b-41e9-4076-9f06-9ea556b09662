import HeroCardHand from "@/components/sections/hero/HeroCardHand";
import AboutPortraitHistory from "@/components/sections/about/AboutPortraitHistory";
import FeaturesToolStackList from "@/components/sections/features/FeaturesToolStackList";
import TeamGridCard from "@/components/sections/team/TeamGridCard";
import PricingTiltedCard from "@/components/sections/pricing/PricingTiltedCard";
import TestimonialQuoteGrid from "@/components/sections/testimonial/TestimonialQuoteGrid";
import FaqStickyBooking from "@/components/sections/faq/FaqStickyBooking";
import ContactBookingCard from "@/components/sections/contact/ContactBookingCard";
import LaunchfolioLoader from "@/components/kit/LaunchfolioLoader";

export default function HomePage() {
  return (
    <>
      <LaunchfolioLoader
        name="Jack Heckman"
        role="Managing Attorney"
      />

      <div id="home" data-webild-section="HeroCardHand" data-webild-section-id="HeroCardHand-1" data-section="home" data-scene>
        <HeroCardHand
          introDelay={0.25}
          availability="Greenville Legal Services"
          titleQuiet="Integrity and"
          title="trusted legal counsel."
          descriptionLead="Greenville real estate & estate planning."
          description=" The Heckman Law Firm offers dedicated legal guidance for property closings, estate planning, wills, trusts, and business formation."
          primaryButton={{
            text: "Schedule Consultation",
            href: "#contact-booking-card",
            avatarSrc: "https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1797485090480-dduhl6y6.jpg"
          }}
          images={[
            {
              src: "https://img.b2bpic.net/free-photo/trans-person-working-office-with-colleagues_23-2149286973.jpg",
              alt: "professional team meeting in office"
            },
            {
              src: "https://img.b2bpic.net/free-photo/paper-blank-with-stamp-approved-key_23-2147764242.jpg",
              alt: "Approved real estate deed and key"
            },
            {
              src: "https://img.b2bpic.net/free-photo/successful-office-employers-comparing-analytics-data-together-focused-confident-female-managers-pointing-documents-reports-meeting-room-teamwork-business-management-concept_74855-7827.jpg",
              alt: "three professionals reviewing documents together"
            },
            {
              src: "https://img.b2bpic.net/free-photo/paper-blank-with-stamp-approved-key_23-2147764242.jpg",
              alt: "Law firm office desk setup"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutPortraitHistory" data-webild-section-id="AboutPortraitHistory-1" data-section="about">
        <AboutPortraitHistory
          titleQuiet="Trusted Legal Leadership"
          title="Meet Jack Heckman"
          imageSrc="https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1797484585558-6x59ka25.jpg?_wi=1"
          imageAlt="Jack Heckman, Managing Attorney"
          name="Jack Heckman"
          role="Managing Attorney"
          socials={[
            {
              text: "LinkedIn",
              href: "#"
            },
            {
              text: "Contact Office",
              href: "#contact-booking-card"
            }
          ]}
          paragraphs={[
            {
              lead: "Focused legal guidance for Greenville.",
              text: "Jack Heckman provides dedicated legal counsel across Greenville, SC, helping clients navigate real estate transactions, comprehensive estate planning, and business formation with clarity."
            },
            {
              lead: "A client-first approach to practice.",
              text: "We believe responsive communication and detailed preparation yield the best outcomes for home buyers, families securing their legacy, and emerging business owners."
            },
            {
              lead: "Rooted in local legal integrity.",
              text: "Whether closing on real estate or drafting wills and trusts, our practice ensures every document is executed with thorough precision and professional care."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesToolStackList" data-webild-section-id="FeaturesToolStackList-1" data-section="services">
        <FeaturesToolStackList
          titleQuiet="Our Expertise"
          title="Legal Services for Your Future"
          toolsLabel="Focus Areas"
          tools={[
            {
              name: "Real Estate",
              icon: "Home"
            },
            {
              name: "Estate Planning",
              icon: "ShieldCheck"
            },
            {
              name: "Business Law",
              icon: "Briefcase"
            },
            {
              name: "Title Search",
              icon: "FileText"
            },
            {
              name: "Contracts",
              icon: "PenLine"
            },
            {
              name: "Deed Transfer",
              icon: "Landmark"
            }
          ]}
          items={[
            {
              title: "Real Estate Closings",
              description: "Seamless handling of residential and commercial property transactions in Greenville, ensuring clear titles and smooth closings.",
              icon: "Home",
              href: "#contact-booking-card"
            },
            {
              title: "Wills and Trusts",
              description: "Comprehensive planning to safeguard your family assets and ensure your exact wishes are followed for future generations.",
              icon: "ShieldCheck",
              href: "#contact-booking-card"
            },
            {
              title: "Small Business Formation",
              description: "Legal guidance for establishing LLCs, corporations, and partnerships tailored to your business goals in South Carolina.",
              icon: "Briefcase",
              href: "#contact-booking-card"
            },
            {
              title: "Title & Closing Services",
              description: "Thorough title examination and legal representation during property acquisitions and refinancing.",
              icon: "Landmark",
              href: "#contact-booking-card"
            },
            {
              title: "Estate Administration",
              description: "Dedicated assistance for executors and families navigating probate and estate distribution efficiently.",
              icon: "FileText",
              href: "#contact-booking-card"
            },
            {
              title: "Contract Drafting & Review",
              description: "Clear and protective legal agreements designed to safeguard your personal and commercial interests.",
              icon: "PenLine",
              href: "#contact-booking-card"
            }
          ]}
        />
      </div>

      <div id="staff" data-webild-section="TeamGridCard" data-webild-section-id="TeamGridCard-1" data-section="staff">
        <TeamGridCard
          titleQuiet="Legal Professionals"
          title="Our Dedicated Team"
          description="Dedicated professionals committed to delivering exceptional legal guidance for real estate, estate planning, and business formation in Greenville."
          members={[
            {
              name: "Jack Heckman",
              role: "Managing Attorney & Founder",
              focus: "Real Estate & Estate Planning",
              bio: "Over two decades of experience providing trusted legal counsel for real estate closings, wills, trusts, and business formation in Greenville.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1797484585558-6x59ka25.jpg?_wi=2",
              imageAlt: "Jack Heckman, Managing Attorney"
            },
            {
              name: "Anna Bryant",
              role: "Senior Real Estate Paralegal",
              focus: "Title & Closing Coordination",
              bio: "Manages title searches, document preparation, and lender coordination to ensure flawless real estate transactions across Upstate South Carolina.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1797484585556-qax7jeiy.png",
              imageAlt: "Sarah Mitchell, Senior Real Estate Paralegal"
            },
            {
              name: "Willow",
              role: "Legal Administrator",
              focus: "Estate Planning & Client Relations",
              bio: "Assists clients through initial legal consultations, estate document preparation, entity filings, and responsive client communication.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1797484585559-y2xwy7ei.jpg",
              imageAlt: "Emily Vance, Legal Administrator"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingTiltedCard" data-webild-section-id="PricingTiltedCard-1" data-section="pricing">
        <PricingTiltedCard
          titleQuiet="Legal counsel."
          title="Tailored legal plans."
          noteLead="Clear counsel in Greenville."
          note="Schedule a consultation for real estate, estate planning, or business needs."
          pitch={{
            badge: "Legal Counsel",
            quiet: "Dedicated representation,",
            text: "focused on protecting your assets and business.",
            status: "Accepting new clients",
            title: "Work with Jack Heckman",
            description: "Direct guidance from an experienced attorney in Greenville for closings, wills, and business setup."
          }}
          plan={{
            name: "Full Legal Service",
            descriptionLead: "For comprehensive legal support.",
            description: "Dedicated counsel for real estate transactions, estate plans, and small business formation.",
            price: "Custom",
            period: "per engagement",
            features: [
              "Real estate closing service",
              "Wills and trust drafting",
              "Small business formation",
              "Direct attorney communication",
              "Document drafting and review"
            ],
            cta: {
              text: "Schedule Consultation",
              href: "#contact-booking-card"
            }
          }}
          altPlan={{
            name: "Single Matter",
            descriptionLead: "Need individual legal assistance?",
            description: "Focused assistance for a single closing, estate document, or business entity setup.",
            features: [
              "Single transaction closing",
              "Individual document drafting",
              "Greenville office meeting",
              "Transparent case evaluation"
            ],
            cta: {
              text: "Inquire Today",
              href: "#contact-booking-card"
            }
          }}
        />
      </div>

      <div id="testimonial-quote-grid-1" data-webild-section="TestimonialQuoteGrid" data-webild-section-id="TestimonialQuoteGrid-1" data-section="testimonial-quote-grid-1">
        <TestimonialQuoteGrid
          titleQuiet="Client stories"
          title="Trusted counsel."
          proofLabel="5-Star Legal Service"
          items={[
            {
              quote: "Jack Heckman provided exceptional guidance during our property purchase. His attention to detail made the entire closing process completely stress-free.",
              highlight: "made the entire closing process completely stress-free.",
              name: "Hannah Webb",
              role: "Homeowner, Greenville",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-office_1098-15470.jpg",
              imageAlt: "Woman at office"
            },
            {
              quote: "Forming our LLC with Heckman Law Firm was smooth and straightforward. Jack explained every contract detail clearly and answered all our questions.",
              highlight: "explained every contract detail clearly",
              name: "Owen Bennett",
              role: "Small Business Owner",
              imageSrc: "https://img.b2bpic.net/free-photo/successful-business-person-working-from-outdoors_23-2148763861.jpg",
              imageAlt: "Successful business person working from outdoors"
            },
            {
              quote: "Jack helped my family draft our comprehensive will and trust. His thoughtful advice gave us complete peace of mind for the future.",
              highlight: "gave us complete peace of mind",
              name: "Grace Hayes",
              role: "Estate Planning Client",
              imageSrc: "https://img.b2bpic.net/free-photo/expressive-senior-female-posing-indoor_344912-1812.jpg",
              imageAlt: "Expressive senior female posing indoor"
            },
            {
              quote: "We have relied on Jack for three commercial real estate closings in South Carolina. His legal expertise and speed are unmatched.",
              highlight: "His legal expertise and speed are unmatched.",
              name: "Andre Brooks",
              role: "Commercial Investor",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-engineer-young-black-worker-handshaking-while-greeting-industrial-building_637285-4767.jpg",
              imageAlt: "Happy engineer and young black worker handshaking while greeting in industrial building"
            },
            {
              quote: "Creating our family trust felt intimidating until we sat down with Jack Heckman. He broke down complex estate laws into clear choices.",
              highlight: "broke down complex estate laws",
              name: "Imogen Price",
              role: "Greenville Resident",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-modern-businesswoman_23-2147626510.jpg",
              imageAlt: "Portrait of a modern businesswoman"
            },
            {
              quote: "From operating agreements to commercial property lease reviews, Heckman Law Firm has been an essential partner for our company.",
              highlight: "an essential partner for our company.",
              name: "Tyler Sullivan",
              role: "Local Business Founder",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-man-office_23-2148480383.jpg",
              imageAlt: "High angle man at office"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="FaqStickyBooking" data-webild-section-id="FaqStickyBooking-1" data-section="contact">
        <FaqStickyBooking
          titleQuiet="Get answers"
          title="Frequently Asked Questions"
          items={[
            {
              title: "What areas in South Carolina do you serve?",
              description: "We serve Greenville, South Carolina, and the surrounding Upstate communities for real estate closings, estate planning, and business law."
            },
            {
              title: "Do I need an initial consultation?",
              description: "Yes. An initial consultation allows attorney Jack Heckman to understand your specific legal needs and provide clear, tailored counsel."
            },
            {
              title: "Are you accepting new small business clients?",
              description: "We regularly assist entrepreneurs and small business owners across Greenville with entity selection, LLC formation, and foundational contracts."
            },
            {
              title: "Is estate planning necessary for everyone?",
              description: "Anyone with real property, personal assets, or family dependents benefits significantly from clear wills, trusts, and legal directives."
            },
            {
              title: "What is involved in a real estate closing?",
              description: "We perform title examinations, draft closing documents, coordinate with lenders, and ensure a smooth closing process for buyers and sellers."
            }
          ]}
          booking={{
            titleQuiet: "Schedule a legal",
            title: "Consultation with Jack",
            description: "Speak directly with attorney Jack Heckman about your real estate, estate planning, or business needs.",
            imageSrc: "https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1797485090480-dduhl6y6.jpg",
            imageAlt: "Front view of man working on laptop",
            cta: {
              text: "Contact Us Today",
              href: "#contact-booking-card"
            }
          }}
        />
      </div>

      <div id="contact-booking-card" data-webild-section="ContactBookingCard" data-webild-section-id="ContactBookingCard-1" data-section="contact-booking-card">
        <ContactBookingCard
          title="Contact Heckman Law Firm"
          fields={{
            name: "Full Name",
            email: "Email Address",
            message: "Describe your legal matter"
          }}
          submitText="Send Message"
          successText="Thank you. Jack Heckman will contact you shortly."
          sendingText="Sending inquiry..."
          errorText="Unable to send. Please call (."
          cardTitle="Call Jack Heckman Today"
          cta={{
            text: "",
            href: ""
          }}
        />
      </div>
    </>
  );
}
