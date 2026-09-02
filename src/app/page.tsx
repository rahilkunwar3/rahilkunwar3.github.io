import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Section } from "@/components/Section";
import { Skills } from "@/components/Skills";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Home() {
  return (
    <div className="min-h-dvh bg-[#050b14] text-white">
      <Navbar />
      <Hero />

      <main>
        <Section id="skills" eyebrow="Technical Arsenal" title="Technical Arsenal">
          <Skills />
        </Section>

        <Section id="projects" eyebrow="Selected Works" title="Selected Works">
          <Projects />
          <p className="mt-6 text-sm text-white/55">
            Replace the “GitHub/Live” links with your real URLs when ready.
          </p>
        </Section>

        <Section id="contact" eyebrow="Let’s build something" title="extraordinary.">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <p className="text-base leading-7 text-white/70">
                I’m always open to discussing high‑impact projects, technical
                leadership opportunities, and collaborations.
              </p>
              <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_10px_40px_rgba(0,0,0,0.25)] backdrop-blur">
                <p className="text-sm font-semibold text-white mb-3">Prefer links?</p>
                <div className="flex flex-col gap-2">
                  <a 
                    href="https://github.com/rahilkunwar3" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-lg bg-white/5 px-4 py-2 text-sm text-white/70 hover:bg-white/10 hover:text-white transition-all duration-300 group"
                  >
                    <FaGithub className="w-4 h-4" />
                    <span>GitHub profile</span>
                    <span className="ml-auto text-xs opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/rahilkunwar/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-lg bg-white/5 px-4 py-2 text-sm text-white/70 hover:bg-white/10 hover:text-white transition-all duration-300 group"
                  >
                    <FaLinkedin className="w-4 h-4" />
                    <span>LinkedIn profile</span>
                    <span className="ml-auto text-xs opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
