import { ScrollToTop } from './components/ScrollToTop';
import { Hero } from './components/Hero';
import { Abstract } from './components/Abstract';
import { Introduction } from './components/Introduction';
import { ArticulationResults } from './components/ArticulationResults';
import { RoboticApplications } from './components/RoboticApplications';
import { UserStudy } from './components/UserStudy';
import { BibTeX } from './components/BibTeX';

function App() {
  return (
    <>
      <ScrollToTop />
      <main id="main-content">
        <Hero />
        <Abstract />
        <Introduction />
        <ArticulationResults />
        <RoboticApplications />
        <UserStudy />
        <BibTeX />
      </main>
    </>
  );
}

export default App;
