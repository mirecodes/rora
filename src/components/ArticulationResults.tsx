import React, { useState } from 'react';
import InteractiveRenderer from './Renderer/InteractiveRenderer';
import { EvaluationDataset } from './EvaluationDataset';

const TABS = [
  {
    label: 'Real Objects',
    manifest: 'scenes_real.json',
    description: (
      <>
        <strong>Real-world objects.</strong> 12 everyday objects, each reconstructed from a video scan of the static
        object. The Gaussians are bound to the links of the articulated mesh, so the photorealistic appearance follows
        the joints.
      </>
    ),
  },
  {
    label: 'PartNet-Mobility Objects',
    manifest: 'scenes_partnet.json',
    description: (
      <>
        <strong>PartNet-Mobility objects.</strong> The 16 synthetic objects of our benchmark with 33 movable joints:
        Category I (single joint, 6 objects), Category II (multiple joints on one base, 6 objects), and Category III
        (chain, 4 objects). Each is reconstructed from rendered views of one static configuration.
      </>
    ),
  },
];

export const ArticulationResults: React.FC = () => {
  const [tab, setTab] = useState(TABS[0]);
  return (
    <section className="section" id="interactive-results">
      <div className="container is-max-desktop">
        <h2 className="title is-3 has-text-centered">1. Interactive Articulation Results</h2>

        <h3 className="title is-4">Articulated object rendering</h3>
        <p className="content">Select an object and move its joints.</p>
        <div className="dataset-tabs">
          {TABS.map((t) => (
            <button key={t.manifest} type="button" aria-pressed={t === tab} onClick={() => setTab(t)}>
              {t.label}
            </button>
          ))}
        </div>
        {/* key: remount per tab, so nothing of the previous object stays on screen */}
        <InteractiveRenderer key={tab.manifest} manifestFile={tab.manifest} description={tab.description} />

        <EvaluationDataset />
      </div>
    </section>
  );
};
