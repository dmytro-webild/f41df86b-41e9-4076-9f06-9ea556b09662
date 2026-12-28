import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { usePreloadImages } from "@/components/kit/kitMotion";
import LaunchfolioTwoTone from "@/components/kit/LaunchfolioTwoTone";
import { lfRise } from "@/components/kit/launchfolioReveal";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type StaffMember = {
  name: string;
  role: string;
  focus?: string;
  bio?: string;
  imageSrc: string;
  imageAlt?: string;
};

export type TeamGridCardProps = {
  titleQuiet?: string;
  title: string;
  description?: string;
  members: StaffMember[];
  ariaLabel?: string;
  className?: string;
};

export default function TeamGridCard({
  titleQuiet = "Our Legal Team",
  title = "Meet Our Staff",
  description = "Dedicated professionals committed to delivering exceptional legal guidance for real estate, estate planning, and business formation in Greenville.",
  members,
  ariaLabel,
  className,
}: TeamGridCardProps) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef);

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel ?? [titleQuiet, title].filter(Boolean).join(" ")}
      className={cn("relative border-b border-border py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2.5rem,5vw,4rem)]">
        <div className="flex flex-col gap-4 max-w-[36em]">
          <LaunchfolioTwoTone
            quiet={titleQuiet}
            strong={title}
            className="text-[length:var(--text-h2)] leading-[1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:break-word]"
          />
          {description && (
            <p className="text-[length:var(--text-body-lg)] leading-[1.5] tracking-[-0.01em] text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-[clamp(1.25rem,2.5vw,2rem)] md:grid-cols-3">
          {members.map((member, i) => (
            <motion.div
              key={`${i}-${member.name}`}
              {...lfRise(i * 0.1, reduce)}
              className="group kit-card flex flex-col gap-4 p-[clamp(1.25rem,1.8vw,1.5rem)] transition-transform duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:-translate-y-1"
            >
              <div className="aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-image)] bg-muted relative">
                <MotionMedia
                  src={member.imageSrc}
                  alt={member.imageAlt ?? member.name}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-col pt-1">
                <div className="flex flex-col">
                  <h3 className="text-[length:var(--text-h3)] font-serif font-medium leading-[1.2] text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-[length:var(--text-small)] font-semibold text-primary mt-0.5">
                    {member.role}
                  </p>
                </div>

                {member.focus && (
                  <p className="text-[length:var(--text-label)] font-semibold text-muted-foreground/80 tracking-wider uppercase mt-2">
                    {member.focus}
                  </p>
                )}

                {member.bio && (
                  <p className="text-[length:var(--text-small)] leading-[1.6] text-muted-foreground mt-3">
                    {member.bio}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
