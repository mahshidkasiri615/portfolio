import {observeCableMotion} from './cable-motion';

export function animateDock(dock: Element, rtl: boolean) {
  const output = dock?.querySelector<SVGGElement>('[data-dock-flex]');
  const jacket = output?.querySelector('[data-dock-jacket]');
  const tips = output?.querySelector('[data-dock-tips]');
  if (!output || !jacket || !tips) return;

  const base = Number(output.dataset.base);
  const tip = Number(output.dataset.tip);
  return observeCableMotion(dock, (x, y) => {
    const travel = y * 4 + x * (rtl ? 1 : -1) * 1.5;
    const shear = travel / (tip - base);
    jacket.setAttribute('transform', `matrix(1 ${shear} 0 1 0 ${-base * shear})`);
    tips.setAttribute('transform', `translate(0 ${travel})`);
  });
}
