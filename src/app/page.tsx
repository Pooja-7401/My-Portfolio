import { Navbar  } from "@/components/layout/navbar";
import { Footer  } from "@/components/layout/footer";
import { Hero       } from "@/components/sections/hero";
import { About      } from "@/components/sections/about";
import { Skills     } from "@/components/sections/skills";
import { Experience } from "@/components/sections/experience";
import { Projects   } from "@/components/sections/projects";
import { Contact    } from "@/components/sections/contact";

export default function Home() {
  return (
    <main className="min-h-screen" style={{ background: "var(--bg)", color: "var(--fg)" }}>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}
