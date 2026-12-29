import AcfinBlock from "@/components/AcfinBlock";
import CaseStudy from "@/components/CaseStudy";
import EarlierRolesAndTools from "@/components/EarlierRolesAndTools";
import EvalsBridge from "@/components/EvalsBridge";
import Hero from "@/components/Hero";
import Hockey from "@/components/Hockey";
import HomeContact from "@/components/HomeContact";

const Home = () => {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <CaseStudy />
      <EvalsBridge />
      <AcfinBlock />
      <Hockey />
      <EarlierRolesAndTools />
      <HomeContact />
    </main>
  );
};

export default Home;
