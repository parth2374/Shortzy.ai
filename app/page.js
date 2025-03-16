import Header from "./_components/Header";
import Cta from "./_components/LandingPage/Cta";
import Footer from "./_components/LandingPage/Footer";
import LandingHero from "./_components/LandingPage/LandingHero";
import LandingValues from "./_components/LandingPage/LandingValues";
import MoreInfoModal from "./_components/LandingPage/MoreInfoModal";
import Student from "./_components/LandingPage/Student";
import Teacher from "./_components/LandingPage/Teacher";

export default function Home() {
  return (
    <div className="scroll-smooth">
      <LandingHero />
      <LandingValues />
      <Teacher />
      <Student />
      <MoreInfoModal />
      <Cta />
      <Footer />
    </div>
  );
}
