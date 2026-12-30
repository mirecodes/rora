import React from 'react';
import { FaFilePdf, FaGithub, FaYoutube } from 'react-icons/fa';
import { BlobVideo } from './BlobVideo';

export const Hero: React.FC = () => (
  <>
  <section className="hero">
    <div className="hero-body">
      <div className="container is-max-desktop has-text-centered">
        <h1 className="title is-1 publication-title">RORA: Realistic Object Reconstruction with Articulation</h1>
        <div className="is-size-4 publication-authors" style={{ fontWeight: 600, color: '#2b5876', marginTop: '1rem' }}>
          <span className="author-block">Hyesung Lee<sup>1,2</sup>,</span>{' '}
          <span className="author-block">Youngseon Lee<sup>2</sup>,</span>{' '}
          <span className="author-block">Kyutae Lee<sup>3</sup>,</span>{' '}
          <span className="author-block">Dongjun Lee<sup>2</sup>,</span>{' '}
          <span className="author-block">Yongseok Lee<sup>3,*</sup></span>
        </div>
        <div className="is-size-6 publication-authors">
          <div><sup>1</sup>D-MAVT, ETH Zurich, Zurich, Switzerland</div>
          <div><sup>2</sup>Dept. of Mechanical Engineering, Seoul National University, Seoul, Korea</div>
          <div><sup>3</sup>Dept. of Robotics and Mechatronics Engineering, DGIST, Daegu, Korea</div>
          <div><sup>*</sup>Corresponding author: <a href="mailto:yslee@dgist.ac.kr">yslee@dgist.ac.kr</a></div>
        </div>
        <div className="publication-links">
          <span className="link-block">
            <a href="./static/pdfs/RORA_RA-L_2026.pdf" download
              className="external-link button is-normal is-rounded is-dark">
              <span className="icon"><FaFilePdf /></span>
              <span>Paper</span>
            </a>
          </span>{' '}
          <span className="link-block">
            <a href="https://arxiv.org/abs/2608.04842" target="_blank" rel="noreferrer"
              className="external-link button is-normal is-rounded is-dark">
              <span className="icon"><i className="ai ai-arxiv"></i></span>
              <span>arXiv</span>
            </a>
          </span>{' '}
          <span className="link-block">
            <a href="https://youtu.be/aa0VqHrKCtU" target="_blank" rel="noreferrer"
              className="external-link button is-normal is-rounded is-dark">
              <span className="icon"><FaYoutube /></span>
              <span>Video</span>
            </a>
          </span>{' '}
          <span className="link-block">
            <button type="button" disabled className="external-link button is-normal is-rounded is-dark">
              <span className="icon"><FaGithub /></span>
              <span>Code (Coming Soon)</span>
            </button>
          </span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '1.5rem 3rem', marginTop: '2.5rem' }}>
          <img src="./static/images/logos/eth.png" alt="ETH Zurich" style={{ height: 36 }} />
          <img src="./static/images/logos/snu.png" alt="Seoul National University" style={{ height: 72 }} />
          <img src="./static/images/logos/dgist.png" alt="DGIST" style={{ height: 44 }} />
        </div>
      </div>
    </div>
  </section>

  <section className="hero teaser" id="overview">
    <div className="container is-max-desktop">
      <div className="hero-body">
        <h2 className="title is-3 has-text-centered mb-5">Overview</h2>
        <BlobVideo autoPlay controls muted loop width="100%" src="./static/videos/overview.mp4" />
      </div>
    </div>
  </section>
  </>
);
