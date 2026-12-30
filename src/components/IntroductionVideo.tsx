import React from 'react';

export const IntroductionVideo: React.FC = () => (
  <section className="section" id="introduction-video">
    <div className="container is-max-desktop">
      <h2 className="title is-3 has-text-centered">Introduction Video</h2>
      <div className="publication-video">
        <iframe
          src="https://www.youtube.com/embed/aa0VqHrKCtU"
          title="RORA introduction video"
          allow="autoplay; encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </div>
  </section>
);
