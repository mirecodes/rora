export const DATA_ROOT = './static/dataset/';
const HF_ROOT = 'https://huggingface.co/datasets/mirecodes/reconstruction-output/resolve/main/data/';

// Scene paths in the manifests are relative to HF_ROOT; a leading "./" means the files ship with this page.
export const sceneUrl = (path: string) => (path.startsWith('./') ? path : HF_ROOT + path);
