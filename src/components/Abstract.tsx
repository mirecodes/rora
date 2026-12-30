import React from 'react';

export const Abstract: React.FC = () => (
  <section className="section hero is-light">
    <div className="container is-max-desktop">
      <h2 className="title is-3 has-text-centered">Abstract</h2>
      <div className="content has-text-justified">
        <p>
          Replicating real-world environments into simulation by realistic visual representation such as NeRF and 3D
          Gaussian Splatting (3DGS) has been an effective strategy to reduce the sim-to-real gap in robot learning.
          However, bringing articulated objects into simulation is still a challenging task. Existing methods either
          require capturing the object in multiple joint configurations or rely on learned priors that generalize
          poorly to multi-joint or out-of-distribution objects. We propose RORA, a learning-free articulation pipeline
          that reconstructs simulation-ready assets with articulation from a video scan of a static object, through a
          suggestion-based human-in-the-loop process. RORA reconstructs an object with hybrid representation combining
          mesh and Gaussian for both interactive articulated structure and photorealistic rendering. RORA consists of
          six main stages: RORA (1) generates initial mesh and Gaussian representation from a static video, (2) refines
          mesh, (3) decomposes mesh into convex fragments, (4) segments object by grouping the fragments, (5)
          articulates the object given suggestion, (6) exports the simulatable asset. An Automatic Joint Suggestion
          Algorithm helps users articulate the object by suggesting candidate joint axes from the local geometry at
          segmented part boundaries. On 16 PartNet-Mobility objects, the suggested candidates included an axis within
          10° of the ground truth for 29 of the 33 joints, and RORA recovered 32 joints after user adjustment, with low
          angular and positional errors. In a user study, the suggestions reduced articulation time and user inputs by
          nearly half. We also use the reconstructed real-world assets for dexterous manipulation in simulation.
        </p>
      </div>
    </div>
  </section>
);
