import { ScrollToTop } from './components/ScrollToTop';
import { Hero } from './components/Hero';
import { Abstract } from './components/Abstract';
import { IntroductionVideo } from './components/IntroductionVideo';
import { ArticulationResults } from './components/ArticulationResults';
import { RoboticApplications } from './components/RoboticApplications';
import { Introduction } from './components/Introduction';
import { Methodology } from './components/Methodology';
import { BibTeX } from './components/BibTeX';

function App() {
  return (
    <>
      <ScrollToTop />
      <main id="main-content">
        <Hero />
        <Abstract />
        <IntroductionVideo />
        <ArticulationResults />
        <RoboticApplications />
        <Introduction />
        <Methodology />
        <BibTeX />
      </main>
    </>
  );
}

export default App;
