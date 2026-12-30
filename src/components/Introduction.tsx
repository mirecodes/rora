import React from 'react';

export const Introduction: React.FC = () => (
  <section className="section" id="introduction">
    <div className="container is-max-desktop">
      <h2 className="title is-3 has-text-centered">Introduction</h2>
      <div className="content has-text-justified">
        <p>
          Rendering a simulation with Gaussian Splatting (GS) can narrow the sim-to-real gap in robot learning. Many
          real objects have joints, though, and <strong>conventional real-to-sim tools cannot infer them</strong>. These
          objects end up as rigid bodies, or someone has to articulate them by hand, one by one. Some methods recover
          the joints from two or more observed joint states, which becomes hard as the number of joints grows. Learned
          models can work from a static observation, but they do not generalize well to the many real-world objects
          outside their training data. Most of them are also mesh-based, so their assets cannot match the rendering
          quality of GS.
        </p>
        <p>
          RORA builds an articulated asset from <strong>a single video of a static object</strong>, so there is no need
          to move the joints or capture several configurations. The user groups the object into parts, and a{' '}
          <strong>learning-free joint suggestion</strong> algorithm estimates candidate joints from the local geometry
          at the part boundaries. The user accepts a candidate or refines it. The result is a{' '}
          <strong>hybrid, simulation-ready asset</strong>: each link of the exported robot description file (URDF) has a
          mesh and bound Gaussians, and the asset loads directly into Isaac Sim and Unreal Engine.
        </p>
      </div>
    </div>
  </section>
);
