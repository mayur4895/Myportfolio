"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDownRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Database,
  Download,
  ExternalLink,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { DEFAULT_EDUCATION } from "@/lib/default-data";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
import { Navbar } from "@/components/navbar";
import { HeroCanvas } from "@/components/three/hero-canvas";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import type { PortfolioData, SkillItem } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

const SKILL_CATEGORIES: Array<"All" | SkillItem["category"]> = [
  "All",
  "Frontend",
  "Backend & DBs",
  "AI Engineering",
  "Security & DevOps",
];

export function PortfolioClient({ data }: { data: PortfolioData }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<
    "All" | SkillItem["category"]
  >("All");

  // Contact form state
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero staggered entrance
      gsap.from(".hero-stagger", {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".hero-portrait", {
        scale: 0.94,
        y: 20,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.to(".wavy-ring-slow", {
        rotation: 360,
        duration: 28,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".wavy-ring-reverse", {
        rotation: -360,
        scale: 1.06,
        duration: 18,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Bidirectional scroll animations (top-to-bottom & bottom-to-top)
      // Alternating left/right slide to original position
      gsap.utils.toArray<HTMLElement>(".scroll-slide-left").forEach((el) => {
        gsap.fromTo(
          el,
          { x: -56, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              end: "bottom 10%",
              toggleActions: "play reverse play reverse",
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".scroll-slide-right").forEach((el) => {
        gsap.fromTo(
          el,
          { x: 56, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              end: "bottom 10%",
              toggleActions: "play reverse play reverse",
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".reveal-section").forEach((section) => {
        gsap.fromTo(
          section,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 90%",
              end: "bottom 10%",
              toggleActions: "play reverse play reverse",
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".skill-card").forEach((el, idx) => {
        const fromX = idx % 2 === 0 ? -42 : 42;
        gsap.fromTo(
          el,
          { x: fromX, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              end: "bottom 8%",
              toggleActions: "play reverse play reverse",
            },
          }
        );
      });
    }, rootRef);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [activeCategory]);

  const filteredSkills =
    activeCategory === "All"
      ? data.skills
      : data.skills.filter((s) => s.category === activeCategory);

  async function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setSubmitState(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();

      if (!res.ok) {
        const firstIssue =
          json.issues &&
          Object.values(json.issues).flat().find((m) => typeof m === "string");
        setSubmitState({
          type: "error",
          text:
            (firstIssue as string) ||
            json.error ||
            "Please check your inputs and try again.",
        });
      } else {
        setSubmitState({
          type: "success",
          text: json.message || "Message saved successfully.",
        });
        setForm({ name: "", email: "", subject: "", message: "" });
      }
    } catch {
      setSubmitState({
        type: "error",
        text: "Network error. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      ref={rootRef}
      className="min-h-screen overflow-x-clip bg-[#FAF8F5] text-[#141413]"
    >
      <Navbar
        name={data.profile.name}
        availability={data.profile.availability}
      />

      {/* HERO SECTION */}
      <section
        id="hero"
        className="relative overflow-hidden border-b border-[#E6E1D9]"
      >
        <HeroCanvas />

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-12 md:py-28">
          <div className="space-y-7 md:col-span-7">
            <div className="hero-stagger flex flex-wrap items-center gap-2.5">
              <Badge variant="accent">
                <Sparkles className="h-3 w-3" />
                {data.profile.role}
              </Badge>
              <Badge variant="outline">
                <MapPin className="h-3 w-3" />
                {data.profile.location} • {data.profile.experienceYears}
              </Badge>
            </div>

            <h1 className="hero-stagger font-serif text-5xl leading-[1.03] tracking-tight text-[#141413] sm:text-6xl lg:text-[4.25rem]">
              {data.profile.tagline}
            </h1>

            <p className="hero-stagger max-w-xl text-base leading-relaxed text-[#57544F] sm:text-lg">
              {data.profile.bio}
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-3.5 pt-1">
              <a href="#projects">
                <Button size="lg" className="gap-2">
                  View Selected Work
                  <ArrowDownRight className="h-4 w-4" />
                </Button>
              </a>
              <a href="/api/resume" download="Mayur_Shinde_Resume.pdf">
                <Button variant="accent" size="lg" className="gap-2">
                  <Download className="h-4 w-4" />
                  Download Resume
                </Button>
              </a>
              <a href="#contact">
                <Button variant="outline" size="lg" className="gap-2">
                  Get in Touch
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </a>
            </div>

            <div className="hero-stagger flex flex-wrap items-center gap-5 pt-3 text-xs font-mono text-[#6B6863]">
              <a
                href={data.profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 transition-colors hover:text-[#141413]"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                github.com/mayur4895
              </a>
              <a
                href={data.profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 transition-colors hover:text-[#141413]"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              {data.profile.phone && (
                <a
                  href={`tel:${data.profile.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-1.5 transition-colors hover:text-[#141413]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {data.profile.phone}
                </a>
              )}
              {data.profile.email && (
                <a
                  href={`mailto:${data.profile.email}`}
                  className="flex items-center gap-1.5 transition-colors hover:text-[#141413]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {data.profile.email}
                </a>
              )}
            </div>
          </div>

          {/* Borderless Background-Merged Hero Portrait + Wired Editorial Name */}
          <div className="hero-portrait relative flex items-center justify-center md:col-span-5">
            <div className="relative flex w-full max-w-[400px] flex-col items-center">
              {/* Transparent PNG portrait so live Three.js animation shows right behind */}
              <div className="relative aspect-[3/3.7] w-full [mask-image:linear-gradient(to_bottom,black_76%,transparent_100%)]">
                <Image
                  src={
                    data.profile.avatarUrl &&
                    data.profile.avatarUrl.endsWith(".png")
                      ? data.profile.avatarUrl
                      : "/images/mayur-hero.png"
                  }
                  alt={data.profile.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 400px"
                  className="object-cover object-top"
                />
              </div>

              {/* Wired / Editorial Name merged at base */}
              <div className="relative z-10 -mt-12 flex flex-col items-center text-center">
                <div className="mb-2 flex items-center gap-3">
                  <span className="h-px w-8 bg-[#2B4C7E]/45" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#2B4C7E]">
                    2+ YOE • Pune
                  </span>
                  <span className="h-px w-8 bg-[#2B4C7E]/45" />
                </div>
                <p className="font-serif text-4xl tracking-tight text-[#141413] sm:text-5xl">
                  Mayur{" "}
                  <span className="italic text-[#2B4C7E]">Shinde</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE & PITCH */}
      <section
        id="experience"
        className="reveal-section mx-auto max-w-6xl overflow-x-clip px-6 py-20 md:py-24"
      >
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#2B4C7E]">
              01 / Experience & Background
            </p>
            <h2 className="mt-2 font-serif text-4xl tracking-tight text-[#141413] sm:text-5xl">
              Production engineering at scale.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#6B6863]">
            {data.profile.pitch}
          </p>
        </div>

        <div className="space-y-6">
          {data.experience.map((exp, idx) => (
            <Card
              key={exp.id}
              className={`overflow-hidden ${
                idx % 2 === 0 ? "scroll-slide-left" : "scroll-slide-right"
              }`}
            >
              <CardHeader className="border-b border-[#E6E1D9]/70 bg-[#F7F4EE]/60 pb-5">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs font-mono text-[#2B4C7E]">
                      <Briefcase className="h-3.5 w-3.5" />
                      {exp.period} • {exp.location}
                    </div>
                    <CardTitle className="text-3xl">{exp.company}</CardTitle>
                    <CardDescription className="text-base font-medium text-[#141413]">
                      {exp.role}
                    </CardDescription>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {exp.metrics.map((metric) => (
                      <Badge
                        key={metric}
                        variant="accent"
                        className="font-mono text-xs"
                      >
                        {metric}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="mb-4 text-sm leading-relaxed text-[#57544F]">
                  {exp.summary}
                </p>
                <ul className="space-y-2.5">
                  {exp.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#141413]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2B4C7E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Education */}
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {DEFAULT_EDUCATION.map((edu, idx) => (
            <div
              key={edu.id}
              className={`flex items-start gap-3.5 rounded-2xl border border-[#E6E1D9] bg-[#FFFFFF] p-5 ${
                idx % 2 === 0 ? "scroll-slide-left" : "scroll-slide-right"
              }`}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3EFE8] text-[#2B4C7E]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="font-serif text-xl text-[#141413]">
                  {edu.degree}
                </p>
                <p className="text-sm text-[#57544F]">
                  {edu.institution} • {edu.period}
                </p>
                {edu.details && (
                  <p className="mt-1 font-mono text-xs text-[#2B4C7E]">
                    {edu.details}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Separator className="mx-auto max-w-6xl" />

      {/* FEATURED PROJECTS (2 PROJECTS) */}
      <section
        id="projects"
        className="mx-auto max-w-6xl overflow-x-clip px-6 py-20 md:py-24"
      >
        <div className="reveal-section mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#C2593F]">
              02 / Selected Projects
            </p>
            <h2 className="mt-2 font-serif text-4xl tracking-tight text-[#141413] sm:text-5xl">
              Two flagship systems built end-to-end.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#6B6863]">
            Full-stack architectures combining isolated background workers,
            cryptographic vaults, and deterministic AI workflows.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {data.projects.map((project, index) => (
            <Card
              key={project.id}
              className={`project-card group relative flex flex-col justify-between overflow-hidden transition-shadow duration-300 hover:border-[#2B4C7E]/40 hover:shadow-lg ${
                index % 2 === 0 ? "scroll-slide-left" : "scroll-slide-right"
              }`}
            >
              <div className="relative z-10">
                <CardHeader className="border-b border-[#E6E1D9]/70 bg-[#F7F4EE]/60">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline" className="font-mono text-[11px]">
                      0{index + 1} • {project.category}
                    </Badge>
                    <div className="flex items-center gap-2">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} repository`}
                          className="rounded-full p-1.5 text-[#6B6863] transition-colors hover:bg-[#EFECE6] hover:text-[#141413]"
                        >
                          <GithubIcon className="h-4 w-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} live link`}
                          className="rounded-full p-1.5 text-[#6B6863] transition-colors hover:bg-[#EFECE6] hover:text-[#141413]"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                  <CardTitle className="pt-3 text-3xl">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-sm font-medium text-[#2B4C7E]">
                    {project.subtitle}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-5 pt-6">
                  <p className="text-sm leading-relaxed text-[#57544F]">
                    {project.description}
                  </p>

                  <div className="rounded-xl border border-[#E6E1D9] bg-[#FAF8F5] p-3.5">
                    <p className="mb-1 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#6B6863]">
                      <Layers className="h-3 w-3 text-[#2B4C7E]" />
                      System Pipeline
                    </p>
                    <p className="font-mono text-xs leading-relaxed text-[#141413]">
                      {project.architecture}
                    </p>
                  </div>

                  <ul className="space-y-2">
                    {project.highlights.map((hl, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm leading-relaxed text-[#141413]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C2593F]" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </div>

              <div className="relative z-10 border-t border-[#E6E1D9]/70 px-6 py-4">
                <p className="mb-3 font-mono text-[11px] text-[#2B4C7E]">
                  {project.metrics}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <Badge key={tech} variant="default" className="text-[11px]">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Education */}
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {DEFAULT_EDUCATION.map((edu, idx) => (
            <div
              key={edu.id}
              className={`flex items-start gap-3.5 rounded-2xl border border-[#E6E1D9] bg-[#FFFFFF] p-5 ${
                idx % 2 === 0 ? "scroll-slide-left" : "scroll-slide-right"
              }`}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3EFE8] text-[#2B4C7E]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="font-serif text-xl text-[#141413]">
                  {edu.degree}
                </p>
                <p className="text-sm text-[#57544F]">
                  {edu.institution} • {edu.period}
                </p>
                {edu.details && (
                  <p className="mt-1 font-mono text-xs text-[#2B4C7E]">
                    {edu.details}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Separator className="mx-auto max-w-6xl" />

      {/* SKILLS SECTION */}
      <section
        id="skills"
        className="reveal-section mx-auto max-w-6xl overflow-x-clip px-6 py-20 md:py-24"
      >
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#2B4C7E]">
              03 / Technical Capabilities
            </p>
            <h2 className="mt-2 font-serif text-4xl tracking-tight text-[#141413] sm:text-5xl">
              Full-stack & AI engineering stack.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {SKILL_CATEGORIES.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              className="skill-card flex flex-col justify-between rounded-2xl border border-[#E6E1D9] bg-[#FFFFFF]/80 p-5 transition-shadow duration-200 hover:border-[#2B4C7E]/40 hover:shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-medium leading-snug text-[#141413]">
                  {skill.name}
                </h3>
                <Badge
                  variant="outline"
                  className="shrink-0 font-mono text-[10px]"
                >
                  {skill.category}
                </Badge>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#6B6863]">
                {skill.context}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Separator className="mx-auto max-w-6xl" />

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="reveal-section mx-auto max-w-6xl overflow-x-clip px-6 py-20 md:py-24"
      >
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="scroll-slide-left space-y-5 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-[#C2593F]">
              04 / Contact
            </p>
            <h2 className="font-serif text-4xl tracking-tight text-[#141413] sm:text-5xl">
              Let&apos;s build something remarkable.
            </h2>
            <p className="text-sm leading-relaxed text-[#57544F]">
              Looking for an AI Engineer or Full-Stack Next.js developer? Send a
              note below or reach out directly via email.
            </p>

            <div className="space-y-3 pt-2 text-sm text-[#141413]">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#2B4C7E]" />
                <span>{data.profile.location}</span>
              </div>
              {data.profile.phone && (
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#2B4C7E]" />
                  <a
                    href={`tel:${data.profile.phone.replace(/\s+/g, "")}`}
                    className="hover:underline"
                  >
                    {data.profile.phone}
                  </a>
                </div>
              )}
              {data.profile.email && (
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#2B4C7E]" />
                  <a
                    href={`mailto:${data.profile.email}`}
                    className="hover:underline"
                  >
                    {data.profile.email}
                  </a>
                </div>
              )}
            </div>
          </div>

          <Card className="scroll-slide-right lg:col-span-7">
            <CardContent className="p-6 sm:p-8">
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="name"
                      className="text-xs font-medium text-[#57544F]"
                    >
                      Name
                    </label>
                    <Input
                      id="name"
                      required
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="text-xs font-medium text-[#57544F]"
                    >
                      Email
                    </label>
                    <Input
                      id="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="subject"
                    className="text-xs font-medium text-[#57544F]"
                  >
                    Subject
                  </label>
                  <Input
                    id="subject"
                    required
                    placeholder="Role / Project inquiry"
                    value={form.subject}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, subject: e.target.value }))
                    }
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="text-xs font-medium text-[#57544F]"
                  >
                    Message
                  </label>
                  <Textarea
                    id="message"
                    required
                    placeholder="Tell me about the team, role, or project..."
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                  />
                </div>

                {submitState && (
                  <div
                    className={`rounded-xl border px-4 py-3 text-sm ${
                      submitState.type === "success"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                        : "border-red-200 bg-red-50 text-red-800"
                    }`}
                  >
                    {submitState.text}
                  </div>
                )}

                <Button
                  type="submit"
                  size="lg"
                  disabled={submitting}
                  className="w-full sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#E6E1D9] bg-[#F5F2EC]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-8 text-xs text-[#6B6863]">
          <p>© 2026–2027 {data.profile.name}. All rights reserved.</p>
          <p className="font-mono">{data.profile.location}</p>
        </div>
      </footer>
    </div>
  );
}
