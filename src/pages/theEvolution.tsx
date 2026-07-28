import EvolutionAbout from "../components/evolutionAbout";
import EvolutionEcosystem from "../components/evolutionEcosystem";
import EvolutionFaq from "../components/evolutionFaq";
import EvolutionFocus from "../components/evolutionFocus";
import EvolutionFounder from "../components/evolutionFounder";
import EvolutionHero from "../components/evolutionHero";
import EvolutionPartner from "../components/evolutionPartner";
import EvolutionWaitlist from "../components/evolutionWaitlist";
import EvolutionWho from "../components/evolutionWho";
import Footer from "../components/footer";
import Navbar from "../components/navbar";

function TheEvolution() {
  return (
    <div>
      <Navbar />
      <EvolutionHero />
      <EvolutionAbout />
      <EvolutionEcosystem />
      <EvolutionWho />
      <EvolutionFocus />
      {/* Workshop dates slot in here once WORKSHOPS is populated. */}
      <EvolutionFounder />
      <EvolutionWaitlist />
      <EvolutionPartner />
      <EvolutionFaq />
      <Footer />
    </div>
  );
}

export default TheEvolution;
