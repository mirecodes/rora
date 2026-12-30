import React, { useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { BlobVideo } from './BlobVideo';
import './RoboticApplications.css';

interface VideoSlide {
  id: string;
  title: string;
  videoSrc: string;
}

interface PlatformCarouselProps {
  platformTitle: string;
  slides: VideoSlide[];
}

const VideoCarousel: React.FC<PlatformCarouselProps> = ({
  platformTitle,
  slides,
}) => {
  const [current, setCurrent] = useState(0);
  const n = slides.length;
  const half = Math.floor(n / 2);
  // Signed distance from the front card, going around the shorter way
  const offsetOf = (i: number) => ((i - current + n + half) % n) - half;

  return (
    <div className="mb-6 my-5" role="group" aria-label={`${platformTitle} videos`}>
      <h3 className="title is-4 mb-2">{platformTitle}</h3>

      {/* Cards stay mounted while they are near the front, so they glide to their next place */}
      <div className="deck">
        {slides.map((slide, i) => {
          const offset = offsetOf(i);
          if (Math.abs(offset) > 2) return null;
          return (
            <div key={slide.id} className="deck-card" data-offset={offset}>
              <BlobVideo autoPlay={offset === 0} controls={offset === 0} muted loop src={slide.videoSrc} />
              {offset !== 0 && (
                <button type="button" className="deck-pick" tabIndex={-1} aria-label={`Show ${slide.title}`} onClick={() => setCurrent(i)} />
              )}
            </div>
          );
        })}
      </div>

      <p className="deck-title" aria-live="polite">{slides[current].title}</p>
      <div className="deck-controls">
        <button type="button" className="deck-arrow" aria-label="Previous video" onClick={() => setCurrent((current - 1 + n) % n)}>
          <FaChevronLeft size={14} />
        </button>
        <div className="deck-dots">
          {slides.map((slide, i) => (
            <button key={slide.id} type="button" aria-label={slide.title} aria-current={i === current} onClick={() => setCurrent(i)} />
          ))}
        </div>
        <button type="button" className="deck-arrow" aria-label="Next video" onClick={() => setCurrent((current + 1) % n)}>
          <FaChevronRight size={14} />
        </button>
      </div>
    </div>
  );
};

export const RoboticApplications: React.FC = () => {
  const isaacSlides: VideoSlide[] = [
    {
      id: 'isaac-doorlock-1',
      title: 'Doorlock 1',
      videoSrc: './static/videos/isaac/doorlock_1.mp4',
    },
    {
      id: 'isaac-doorlock-2',
      title: 'Doorlock 2',
      videoSrc: './static/videos/isaac/doorlock_2.mp4',
    },
    {
      id: 'isaac-ext-1',
      title: 'Extinguisher 1',
      videoSrc: './static/videos/isaac/ext_1.mp4',
    },
    {
      id: 'isaac-ext-2',
      title: 'Extinguisher 2',
      videoSrc: './static/videos/isaac/ext_2.mp4',
    },
    {
      id: 'isaac-ext-3',
      title: 'Extinguisher 3',
      videoSrc: './static/videos/isaac/ext_3.mp4',
    },
    {
      id: 'isaac-lamp-1',
      title: 'Lamp 1',
      videoSrc: './static/videos/isaac/lamp_1.mp4',
    },
    {
      id: 'isaac-lamp-2',
      title: 'Lamp 2',
      videoSrc: './static/videos/isaac/lamp_2.mp4',
    },
    {
      id: 'isaac-lamp-3',
      title: 'Lamp 3',
      videoSrc: './static/videos/isaac/lamp_3.mp4',
    },
    {
      id: 'isaac-microwave-a',
      title: 'Microwave A',
      videoSrc: './static/videos/isaac/microwave_a.mp4',
    },
    {
      id: 'isaac-microwave-b',
      title: 'Microwave B',
      videoSrc: './static/videos/isaac/microwave_b.mp4',
    },
    {
      id: 'isaac-microwave-c',
      title: 'Microwave C',
      videoSrc: './static/videos/isaac/microwave_c.mp4',
    },
  ];

  const unrealSlides: VideoSlide[] = [
    {
      id: 'ue-1',
      title: 'Spraying a Potted Plant',
      videoSrc: './static/videos/unreal/Spray.mp4',
    },
    {
      id: 'ue-2',
      title: 'Rotating a Grinder Handle',
      videoSrc: './static/videos/unreal/Grinder.mp4',
    },
    {
      id: 'ue-3',
      title: 'Manipulating a Multi-DoF Box',
      videoSrc: './static/videos/unreal/Box.mp4',
    },
  ];

  return (
    <section className="section" id="robotic-applications">
      <div className="container is-max-desktop">
        <div className="columns is-centered">
          <div className="column is-full-width">
            <h2 className="title is-3 has-text-centered">Simulation Deployment</h2>
            
            <p className="content has-text-justified">
              RORA assets running in NVIDIA Isaac Sim and Unreal Engine.
            </p>

            <VideoCarousel platformTitle="NVIDIA Isaac Sim" slides={isaacSlides} />
            <VideoCarousel platformTitle="Unreal Engine" slides={unrealSlides} />
          </div>
        </div>
      </div>
    </section>
  );
};
