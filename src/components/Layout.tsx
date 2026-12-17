import { Outlet } from "react-router-dom";
import NavbarPillCollapse from "@/components/navbars/NavbarPillCollapse";
import FooterCycleWordmark from "@/components/sections/footer/FooterCycleWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="square" data-card="outline" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarPillCollapse
          brand="Heckman Law Firm"
          avatarSrc="https://storage.googleapis.com/webild/users/user_3NaNC9Mc4f1KBxiBy5Cp4ciyuWG/uploaded-1797484585558-6x59ka25.jpg"
          navItems={[
            {
              name: "Home",
              href: "#home"
            },
            {
              name: "About Jack",
              href: "#about"
            },
            {
              name: "Practice Areas",
              href: "#services"
            },
            {
              name: "Our Staff",
              href: "#staff"
            },
            {
              name: "FAQ",
              href: "#contact"
            }
          ]}
          cta={{
            text: "Contact Us",
            href: "#contact-booking-card"
          }}
        />
      </header>
      <main className="flex-grow" data-button="square" data-card="outline" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterCycleWordmark
          brand="Heckman Law Firm"
          titleLead="Securing your"
          cycleWords={[
            "real estate",
            "family estate",
            "small business"
          ]}
          titleQuiet="with personal legal counsel in Greenville."
          contacts={[
            {
              label: "Email",
              text: "info@heckmanlaw.com",
              href: "mailto:info@heckmanlaw.com"
            }
          ]}
          socials={[
            {
              text: "LinkedIn",
              href: "#"
            },
            {
              text: "Greenville Office",
              href: "#contact-booking-card"
            }
          ]}
          links={[
            {
              text: "Home",
              href: "#home"
            },
            {
              text: "About Jack",
              href: "#about"
            },
            {
              text: "Services",
              href: "#services"
            },
            {
              text: "Our Staff",
              href: "#staff"
            },
            {
              text: "FAQ",
              href: "#contact"
            },
            {
              text: "Contact",
              href: "#contact-booking-card"
            }
          ]}
          copyright="© 2026 Heckman Law Firm. All rights reserved."
          socialsLabel="Connect"
          menuTitle="Navigation"
        />
      </footer>
    </div>
  );
}
