import React from 'react';

export const Methodology: React.FC = () => (
  <section className="section" id="methodology">
    <div className="container is-max-desktop">
      <h2 className="title is-3 has-text-centered">Methodology</h2>
      <p className="content has-text-justified">
        RORA has six stages. The user takes part in segmentation and articulation, and the other four are computed
        automatically.
      </p>
      <img
        src="./static/images/paper/pipeline.jpg"
        alt="RORA pipeline: initial reconstruction, refinement, decomposition, segmentation, articulation, and export"
        width="100%"
      />
      <div className="content has-text-justified mt-5">
        <ol className="has-text-left">
          <li>
            <strong>Initial reconstruction.</strong> GS2Mesh builds the Gaussians and a mesh of the object from the video.
          </li>
          <li>
            <strong>Refinement.</strong> The raw mesh has holes, small tears, and floating fragments. They are cleaned up
            to get a watertight mesh.
          </li>
          <li>
            <strong>Decomposition.</strong> CoACD splits the mesh into convex fragments.
          </li>
          <li>
            <strong>Segmentation.</strong> The user clicks the fragments to group them into parts. The Gaussians take the
            part of their nearest mesh vertices. (user feedback included)
          </li>
          <li>
            <strong>Articulation.</strong> RORA suggests joint axes for each pair of adjacent parts. The user selects
            one, sets it to revolute or prismatic, and fine-tunes it if needed. (user feedback included)
          </li>
          <li>
            <strong>Export.</strong> The result is a URDF with one mesh and one Gaussian file per link.
          </li>
        </ol>
      </div>

      <h3 className="title is-4 mt-6">Automatic Joint Suggestion Algorithm</h3>
      <p className="content has-text-justified">
        This rule-based algorithm recommends joints from the geometry of the part boundaries. It assumes that the shape
        of the interface between two parts constrains the joint axis, which runs along the normal of a flat interface or
        along the crease where the parts meet. RORA finds the boundary of each part and fits one and two separating
        planes to the mesh around it. The candidates are the plane normal, the line where the two planes intersect, and
        the direction perpendicular to both. Each interface is seen from both of its parts, so the two estimates are
        fused into one. If two parts meet at several interfaces, one more candidate is computed from all of them
        together.
      </p>
      <img
        src="./static/images/paper/joint_suggestion.jpg"
        alt="Joint suggestion on a spray bottle with three parts: boundary detection, axis estimation, bidirectional fusion, and the suggested joints"
        width="100%"
      />
    </div>
  </section>
);
