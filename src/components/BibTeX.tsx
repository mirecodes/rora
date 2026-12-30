import React, { useState } from 'react';
import { FaCopy } from 'react-icons/fa';

const BIBTEX = `@article{lee2026rora,
  title={RORA: Realistic Object Reconstruction with Articulation},
  author={Lee, Hyesung and Lee, Youngseon and Lee, Kyutae and Lee, Dongjun and Lee, Yongseok},
  journal={IEEE Robotics and Automation Letters},
  year={2026},
  note={Accepted},
  eprint={2608.04842},
  archivePrefix={arXiv}
}`;

export const BibTeX: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(BIBTEX).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section className="section" id="BibTeX">
      <div className="container is-max-desktop content">
        <div className="bibtex-header">
          <h2 className="title mb-0">BibTeX</h2>
          <button className="copy-bibtex-btn button is-small" onClick={handleCopy} title="Copy BibTeX to clipboard">
            <span className="icon"><FaCopy /></span>
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>
        </div>
        <pre><code>{BIBTEX}</code></pre>
      </div>
    </section>
  );
};
