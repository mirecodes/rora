import React, { useState } from 'react';
import InteractiveRenderer from './Renderer/InteractiveRenderer';

const TABS = [
  { label: 'Real Objects', manifest: 'scenes_real.json' },
  { label: 'PartNet-Mobility Objects', manifest: 'scenes_partnet.json' },
];

export const ArticulationResults: React.FC = () => {
  const [tab, setTab] = useState(TABS[0]);
  return (
    <section className="section" id="interactive-results">
      <div className="container is-max-desktop">
        <h2 className="title is-3 has-text-centered">Interactive Articulation Results</h2>

        <h3 className="title is-4">Articulated object rendering</h3>
        <p className="content">Select an object and move its joints.</p>
        <div className="object-viewer">
          <div className="dataset-tabs">
            {TABS.map((t) => (
              <button key={t.manifest} type="button" aria-pressed={t === tab} onClick={() => setTab(t)}>
                {t.label}
              </button>
            ))}
          </div>
          {/* key: remount per tab, so nothing of the previous object stays on screen */}
          <InteractiveRenderer key={tab.manifest} manifestFile={tab.manifest} />
        </div>

        <h3 className="title is-4 mt-6">Real-world objects</h3>
        <p className="content has-text-justified">
          12 everyday objects, each reconstructed from a video scan of the static object. The Gaussians are bound to the
          links of the articulated mesh, so the photorealistic appearance follows the joints.
        </p>

        <h3 className="title is-4 mt-6">PartNet-Mobility objects</h3>
        <p className="content has-text-justified">
          The 16 synthetic objects of our benchmark have 33 movable joints in total. Six objects have a single joint
          (Category I), six have multiple joints on one base (Category II), and four have joints in a chain (Category
          III). Each is reconstructed from rendered views of one static configuration.
        </p>
      </div>
    </section>
  );
};
