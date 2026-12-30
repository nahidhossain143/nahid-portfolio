import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Research } from "@/components/sections/Research";
import { Projects } from "@/components/sections/Projects";
import { Stack } from "@/components/sections/Stack";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { getPortfolioData } from "@/lib/projects";

export const revalidate = 3600;

export default async function HomePage() {
  const data = await getPortfolioData();

  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero stats={data.stats} />
        <Research />
        <Projects data={data} />
        <Stack />
        <About />
        <Contact />
      </main>
      <Footer stats={data.stats} />
    </div>
  );
}
