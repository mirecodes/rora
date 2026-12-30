// Draws the kinematic tree of every object in the scene manifests, from its URDF, into
// public/static/images/kinematic_trees/<id>.svg. Re-run after adding or changing an object.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { HF_ROOT } from '../src/components/Renderer/constants.ts';

const OUT = 'public/static/images/kinematic_trees';
const MANIFESTS = ['scenes_real.json', 'scenes_partnet.json'];

// Links are boxes, joints are labels on the edge to their child link. SCALE sets the full size on the page.
const COL = 104, ROW = 90, LINK_W = 76, LINK_H = 28, JOINT_W = 92, JOINT_H = 36, PAD = 1, SCALE = 1.3;
const COLORS = { revolute: ['#e0f2fe', '#7dd3fc', '#0369a1'], prismatic: ['#f3e8ff', '#d8b4fe', '#7e22ce'] };

function parseJoints(urdf) {
  return [...urdf.matchAll(/<joint\b([^>]*)>([\s\S]*?)<\/joint>/g)]
    .map(([, attrs, body]) => ({
      name: attrs.match(/\bname="([^"]+)"/)[1],
      type: attrs.match(/\btype="([^"]+)"/)[1],
      parent: body.match(/<parent\b[^>]*\blink="([^"]+)"/)[1],
      child: body.match(/<child\b[^>]*\blink="([^"]+)"/)[1],
    }))
    .filter((j) => j.type !== 'fixed'); // only base -> link_1
}

function drawTree(joints) {
  const edges = [], boxes = [];
  let leaves = 0, bottom = 0;
  const box = (x, y, w, h, fill, stroke) =>
    `<rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="7" fill="${fill}" stroke="${stroke}"/>`;
  const text = (x, y, fill, weight, s) => `<text x="${x}" y="${y}" fill="${fill}" font-weight="${weight}">${s}</text>`;

  // Each leaf takes one column; a parent sits centered over its children.
  const place = (link, y, joint) => {
    const children = joints
      .filter((j) => j.parent === link)
      .sort((a, b) => a.child.localeCompare(b.child, undefined, { numeric: true }));
    const xs = children.map((j) => place(j.child, y + ROW, j));
    const x = xs.length ? (xs[0] + xs.at(-1)) / 2 : COL * (leaves++ + 0.5);
    bottom = Math.max(bottom, y + LINK_H);
    for (const cx of xs) edges.push(`M${x} ${y + LINK_H}v10H${cx}V${y + ROW}`);
    if (joint) {
      const [fill, stroke, ink] = COLORS[joint.type];
      const top = y - 10 - JOINT_H;
      boxes.push(box(x, top, JOINT_W, JOINT_H, fill, stroke), text(x, top + 15, ink, 700, joint.name), text(x, top + 29, ink, 400, joint.type));
    }
    boxes.push(box(x, y, LINK_W, LINK_H, '#1e293b', '#1e293b'), text(x, y + 18, '#ffffff', 600, link));
    return x;
  };
  place(joints.find((j) => !joints.some((k) => k.child === j.parent)).parent, PAD);

  const w = COL * leaves, h = bottom + PAD;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * SCALE}" height="${h * SCALE}" font-family="Inter, Helvetica, Arial, sans-serif" font-size="12" text-anchor="middle">
<path d="${edges.join('')}" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
${boxes.join('\n')}
</svg>
`;
}

mkdirSync(OUT, { recursive: true });
const scenes = MANIFESTS.flatMap((m) => JSON.parse(readFileSync(`public/static/dataset/${m}`, 'utf8')).scenes);
await Promise.all(
  scenes.map(async ({ id, path }) => {
    const res = await fetch(`${HF_ROOT}${path}/urdf/object.urdf`);
    if (!res.ok) throw new Error(`${id}: HTTP ${res.status}`);
    writeFileSync(`${OUT}/${id}.svg`, drawTree(parseJoints(await res.text())));
  }),
);
console.log(`wrote ${scenes.length} trees to ${OUT}/`);
