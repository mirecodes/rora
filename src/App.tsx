import { ScrollToTop } from './components/ScrollToTop';
import { Hero } from './components/Hero';
import { Abstract } from './components/Abstract';
import { Introduction } from './components/Introduction';
import { RealObjectReconstruction } from './components/RealObjectReconstruction';
import { RoboticApplications } from './components/RoboticApplications';
import { EvaluationDataset } from './components/EvaluationDataset';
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
        <RealObjectReconstruction />
        <RoboticApplications />
        <EvaluationDataset />
        <UserStudy />
        <BibTeX />
      </main>
    </>
  );
}

export default App;
