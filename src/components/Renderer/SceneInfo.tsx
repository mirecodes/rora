import type { SceneConfig } from './types';
import './SceneInfo.css';

// The trees are pre-rendered by scripts/render-trees.mjs.
export function SceneInfo({ scene }: { scene: SceneConfig }) {
  return (
    <div className="scene-info">
      <h3 className="info-title">Kinematic Tree</h3>
      <img
        className="kinematic-tree"
        src={`./static/images/kinematic_trees/${scene.id}.svg`}
        alt={`Kinematic tree of ${scene.name}: links connected by named revolute or prismatic joints`}
      />
    </div>
  );
}
