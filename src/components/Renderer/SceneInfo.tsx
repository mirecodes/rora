import type { JointMetadata, RobotMetadata } from './types';
import './SceneInfo.css';

interface SceneInfoProps {
  metadata: RobotMetadata | null;
}

// Top-down tree, sizes in px: links are boxes, joints are labels on the edge to their child link.
const COL = 215;
const ROW = 112;
const LINK_W = 96;
const LINK_H = 34;
const JOINT_W = 195;
const JOINT_H = 42;
const PAD = 2;

interface PlacedLink {
  link: string;
  joint?: JointMetadata;
  x: number;
  y: number;
  childXs: number[];
}

// Each leaf takes one column; a parent sits centered over its children.
function layoutTree(joints: JointMetadata[]) {
  const links: PlacedLink[] = [];
  let leaves = 0;
  const place = (link: string, y: number, joint?: JointMetadata): number => {
    const childXs = joints
      .filter((j) => j.parent === link)
      .sort((a, b) => a.child.localeCompare(b.child, undefined, { numeric: true }))
      .map((j) => place(j.child, y + ROW, j));
    const x = childXs.length ? (childXs[0] + childXs[childXs.length - 1]) / 2 : COL * (leaves++ + 0.5);
    links.push({ link, joint, x, y, childXs });
    return x;
  };
  const root = joints.find((j) => !joints.some((k) => k.child === j.parent));
  if (root) place(root.parent, PAD);
  return { links, width: COL * leaves, height: Math.max(0, ...links.map((l) => l.y)) + LINK_H + PAD };
}

const num = (v: number, digits: number) => v.toFixed(digits).replace('-', '−');
const range = ({ type, min, max }: JointMetadata) =>
  type === 'prismatic' ? `${num(min, 2)} to ${num(max, 2)} m` : `${num(min, 0)}° to ${num(max, 0)}°`;

export function SceneInfo({ metadata }: SceneInfoProps) {
  if (!metadata?.joints.length) {
    return (
      <div className="scene-info-empty">
        <p>No object data available</p>
      </div>
    );
  }

  const { links, width, height } = layoutTree(metadata.joints);
  const description = metadata.joints
    .map((j) => `${j.parent} to ${j.child} by ${j.name}, ${j.type}, ${range(j)}`)
    .join('; ');

  return (
    <div className="scene-info">
      <h3 className="info-title">Kinematic Tree</h3>
      <div className="kinematic-tree">
        <svg width={width} height={height} role="img" aria-label={`Kinematic tree: ${description}`}>
          {links.map(({ link, x, y, childXs }) =>
            childXs.map((cx) => (
              <path key={`${link}-${cx}`} className="tree-edge" d={`M${x} ${y + LINK_H}v14H${cx}V${y + ROW}`} />
            )),
          )}
          {links.map(({ link, joint, x, y }) => (
            <g key={link}>
              {joint && (
                <g className={`tree-joint ${joint.type}`} transform={`translate(${x} ${y - 14 - JOINT_H})`}>
                  <rect x={-JOINT_W / 2} width={JOINT_W} height={JOINT_H} rx={8} />
                  <text className="tree-joint-name" y={17}>{joint.name}</text>
                  <text y={33}>{joint.type} · {range(joint)}</text>
                </g>
              )}
              <g className="tree-link" transform={`translate(${x} ${y})`}>
                <rect x={-LINK_W / 2} width={LINK_W} height={LINK_H} rx={8} />
                <text y={22}>{link}</text>
              </g>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
