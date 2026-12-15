import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { GithubActivity } from "@/components/site/github-activity";
import { SelectedWork } from "@/components/site/selected-work";
import { ExperienceSection } from "@/components/site/experience";
import { Contact, Footer } from "@/components/site/contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="mx-auto max-w-[920px] px-5 sm:px-8">
        <main>
          <Hero />
          <GithubActivity />
          <SelectedWork />
          <ExperienceSection />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
