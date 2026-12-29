import { animateNet } from './weave-canvas';

self.onmessage = ({ data }: MessageEvent<OffscreenCanvas>) => {
  const update = animateNet(data, () => postMessage('ready'));
  self.onmessage = (event) => update(event.data);
};
