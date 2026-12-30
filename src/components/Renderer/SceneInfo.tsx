import type { SceneConfig } from './types';
import './SceneInfo.css';

// The trees are pre-rendered by scripts/render-trees.mjs.
export function SceneInfo({ scene }: { scene: SceneConfig }) {
  const tree = `./static/images/kinematic_trees/${scene.id}`;
  return (
    <div className="scene-info">
      <div className="info-header">
        <h3>Kinematic tree</h3>
        <span>{scene.name}</span>
      </div>
      {/* key: replay the fade-in for each object */}
      <picture key={scene.id}>
        <source media="(max-width: 900px)" srcSet={`${tree}_narrow.svg`} />
        <img
          className="kinematic-tree"
          src={`${tree}.svg`}
          alt={`Kinematic tree of ${scene.name}: links connected by named revolute or prismatic joints`}
        />
      </picture>
    </div>
  );
}
