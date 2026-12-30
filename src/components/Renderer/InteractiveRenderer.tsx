import { useState, useEffect, useCallback } from 'react';
import type { SceneConfig, ScenesManifest } from './types';
import { GaussianViewer } from './GaussianViewer';
import { SceneSidebar } from './SceneSidebar';
import { SceneInfo } from './SceneInfo';
import { DATA_ROOT } from './constants';
import './InteractiveRenderer.css';

interface InteractiveRendererProps {
  manifestFile: string;
}

export default function InteractiveRenderer({ manifestFile }: InteractiveRendererProps) {
  const [scenes, setScenes] = useState<SceneConfig[]>([]);
  const [activeScene, setActiveScene] = useState<SceneConfig | null>(null);
  const [manifestError, setManifestError] = useState<string | null>(null);

  // Load scene manifest on mount
  useEffect(() => {
    const cleanManifest = manifestFile.replace(/^data\//, '');
    fetch(`${DATA_ROOT}${cleanManifest}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        return res.json() as Promise<ScenesManifest>;
      })
      .then((manifest) => {
        // The tab already says "Real Objects", so "Real Lamp" is shown as "Lamp".
        const list = manifest.scenes.map((s) => ({ ...s, name: s.name.replace(/^Real /, '') }));
        setScenes(list);
        if (list.length > 0) {
          setActiveScene(list[0]);
        }
      })
      .catch((err) => {
        console.error(`Failed to load scenes manifest (${manifestFile}):`, err);
        setManifestError(String(err));
      });
  }, [manifestFile]);

  const handleSelectScene = useCallback((scene: SceneConfig) => {
    setActiveScene(scene);
  }, []);

  return (
    <>
      <SceneSidebar
        scenes={scenes}
        activeSceneId={activeScene?.id ?? null}
        onSelectScene={handleSelectScene}
      />

      <main className="renderer-viewer-section">
        {manifestError ? (
          <div className="renderer-error">
            <div className="renderer-error-icon">⚠️</div>
            <h2>Failed to load scene manifest</h2>
            <p>{manifestError}</p>
          </div>
        ) : activeScene ? (
          <GaussianViewer scene={activeScene} />
        ) : (
          <div className="renderer-placeholder">
            <div className="placeholder-icon">◎</div>
            <p>Loading scenes…</p>
          </div>
        )}
      </main>

      {activeScene && <SceneInfo scene={activeScene} />}
    </>
  );
}
