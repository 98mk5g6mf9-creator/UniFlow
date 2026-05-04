import HomeHero from "../components/home/HomeHero";
import HomeJourneySection from "../components/home/HomeJourneySection";
import HomeFaqCta from "../components/home/HomeFaqCta";
import HomeContactSection from "../components/home/HomeContactSection";

export default function Home() {
  return (
    <div className="space-y-10 pb-14">
      <HomeHero />
      <HomeJourneySection />
      <HomeFaqCta />
      <HomeContactSection />
    </div>
  );
}
