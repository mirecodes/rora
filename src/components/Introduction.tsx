import React from 'react';

export const Introduction: React.FC = () => (
  <section className="section" id="introduction">
    <div className="container is-max-desktop">
      <h2 className="title is-3 has-text-centered">Introduction</h2>
      <div className="columns is-vcentered is-variable is-6">
        <div className="column">
          <div className="content has-text-justified">
            <p>
              Rendering a simulation with Gaussian Splatting (GS) can narrow the sim-to-real gap in robot learning. Many
              real objects have joints, though, and conventional real-to-sim tools cannot infer them. These objects end
              up as rigid bodies, or someone has to articulate them by hand, one by one.
            </p>
            <p>
              Some methods recover the joints from two or more observed joint states, which becomes hard as the number of
              joints grows. Learned models can work from a static observation, but they do not generalize well to objects
              outside their training data.
            </p>
            <p>
              RORA takes a video of a static object and exports an articulated asset that combines GS and meshes. The
              user groups the object into parts and selects a joint from the suggested candidates. Everything else is
              computed automatically.
            </p>
          </div>
        </div>
        <div className="column is-5">
          <img
            src="./static/images/paper/overview.jpg"
            alt="RORA overview: a video of a static object is reconstructed into an articulated asset of Gaussians and meshes, which a robot then uses in simulation"
          />
        </div>
      </div>
      <div className="content has-text-justified">
        <ul className="has-text-left">
          <li>
            <strong>Single static scan.</strong> The kinematic structure comes from one video of a static object. There
            is no need to move the joints or capture several configurations.
          </li>
          <li>
            <strong>Learning-free joint suggestion.</strong> Candidate joints are estimated from the local geometry at
            part boundaries, and the user accepts or refines them.
          </li>
          <li>
            <strong>Hybrid simulation-ready assets.</strong> Each link of the exported robot description file (URDF) has
            a mesh and bound Gaussians. The asset loads directly into Isaac Sim and Unreal Engine.
          </li>
        </ul>
      </div>
    </div>
  </section>
);
