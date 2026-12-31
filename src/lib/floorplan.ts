import plan from '../data/floorplan.json';
import { useTranslations, type Lang } from '../i18n/ui';

// Geometry is in millimetres at true scale (origin at the north-west corner of the
// bedroom wing). Only the "No access" labels are added per language.
// Scope the drawing's class names so they cannot clash with the site's styles.
/** The plan's viewBox as [x, y, width, height] in millimetres. */
export const planBox = plan.viewBox.split(' ').map(Number) as [number, number, number, number];
const css = plan.css.replace(/(^|\})\s*\./g, '$1.fp .');
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// `extra` is markup drawn on top of the plan (e.g. the photo viewpoints).
export function floorPlanSvg(lang: Lang, standalone = false, extra = '') {
  const t = useTranslations(lang);
  const labels = plan.labels.map(({ x, y }) => `<text class="rl" x="${x}" y="${y}">${esc(t('plan.noaccess'))}</text>`).join('');
  const title = esc(t('plan.title'));
  const ns = standalone ? ' xmlns="http://www.w3.org/2000/svg"' : '';
  return `<svg${ns} class="fp" viewBox="${plan.viewBox}" role="${extra ? 'group' : 'img'}" aria-label="${title}"><title>${title}</title><style>${css}</style>${plan.geo}${labels}${extra}</svg>`;
}
