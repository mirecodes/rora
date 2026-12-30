// Draws the kinematic tree of every object in the scene manifests, from its URDF, into
// public/static/images/kinematic_trees/<id>.svg and <id>_narrow.svg. Re-run after adding or changing an object.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { HF_ROOT } from '../src/components/Renderer/constants.ts';

const OUT = 'public/static/images/kinematic_trees';
const MANIFESTS = ['scenes_real.json', 'scenes_partnet.json'];

// Links and joints are blocks of one size. FORK is the gap from a link to its joints, STEM from a joint to its link,
// GAP between neighbors. SCALE sets the full size on the page.
const W = 96, H = 40, FORK = 36, STEM = 14, GAP = 14, PAD = 6, SCALE = 1.15;
const JOINTS = {
  revolute: { fill: '#f0f9ff', stroke: '#bae6fd', ink: '#0369a1', icon: 'M21 12a9 9 0 1 1-2.6-6.4L21 8M21 3v5h-5' },
  prismatic: { fill: '#f5f3ff', stroke: '#ddd6fe', ink: '#6d28d9', icon: 'M2 12h20M18 8l4 4-4 4M6 8l-4 4 4 4' },
};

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

// across: the tree grows left to right; otherwise top to bottom.
function drawTree(joints, across) {
  const edges = [], blocks = [];
  let leaves = 0, end = 0;
  // m runs along the tree from the root, c across it.
  const [size, breadth] = across ? [W, H] : [H, W];
  const at = (m, c) => (across ? [m, c] : [c, m]);
  const block = (m, c, fill, stroke, body) => {
    const [x, y] = at(m + size / 2, c);
    blocks.push(`<g transform="translate(${x} ${y})"><rect x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}" rx="10" fill="${fill}" stroke="${stroke}" filter="url(#s)"/>${body}</g>`);
  };

  // Each leaf takes one lane; a parent sits centered on its children.
  const place = (link, m, joint) => {
    const children = joints
      .filter((j) => j.parent === link)
      .sort((a, b) => a.child.localeCompare(b.child, undefined, { numeric: true }));
    const fork = m + size, turn = fork + FORK / 2, next = fork + FORK;
    const cs = children.map((j) => place(j.child, next + size + STEM, j));
    const c = cs.length ? (cs[0] + cs.at(-1)) / 2 : PAD + breadth / 2 + (breadth + GAP) * leaves++;
    end = Math.max(end, m + size);
    for (const cc of cs) {
      edges.push(`M${at(fork, c)}C${at(turn, c)} ${at(turn, cc)} ${at(next, cc)}M${at(next + size, cc)}L${at(next + size + STEM, cc)}`);
    }
    if (joint) {
      const { fill, stroke, ink, icon } = JOINTS[joint.type];
      block(m - STEM - size, c, fill, stroke,
        `<path transform="translate(-40 -8) scale(.667)" d="${icon}" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<text x="-17" y="-2" fill="${ink}" font-weight="600">${joint.name}</text><text x="-17" y="12" fill="${ink}" font-size="11">${joint.type}</text>`);
    }
    block(m, c, '#fff', '#cbd5e1', `<text y="4" fill="#0f172a" font-weight="600" text-anchor="middle">${link}</text>`);
    return c;
  };
  place(joints.find((j) => !joints.some((k) => k.child === j.parent)).parent, PAD);

  const [w, h] = at(end + PAD, 2 * PAD + (breadth + GAP) * leaves - GAP);
  // An SVG shown as an image cannot use the page's web font, so it takes the visitor's system font.
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${Math.round(w * SCALE)}" height="${Math.round(h * SCALE)}" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="12">
<filter id="s" x="-10%" y="-20%" width="120%" height="150%"><feDropShadow dx="0" dy="1" stdDeviation="1.5" flood-color="#0f172a" flood-opacity=".1"/></filter>
<path d="${edges.join('')}" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
${blocks.join('\n')}
</svg>
`;
}

mkdirSync(OUT, { recursive: true });
const scenes = MANIFESTS.flatMap((m) => JSON.parse(readFileSync(`public/static/dataset/${m}`, 'utf8')).scenes);
await Promise.all(
  scenes.map(async ({ id, path }) => {
    const res = await fetch(`${HF_ROOT}${path}/urdf/object.urdf`);
    if (!res.ok) throw new Error(`${id}: HTTP ${res.status}`);
    const joints = parseJoints(await res.text());
    const chained = joints.some((j) => joints.some((k) => k.child === j.parent));
    writeFileSync(`${OUT}/${id}.svg`, drawTree(joints, true));
    // For phones: a chain of joints is too long to read left to right, so it goes top to bottom.
    writeFileSync(`${OUT}/${id}_narrow.svg`, drawTree(joints, !chained));
  }),
);
console.log(`wrote ${scenes.length} trees to ${OUT}/`);
