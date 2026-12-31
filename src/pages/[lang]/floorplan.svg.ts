import type { APIRoute } from 'astro';
import { langs, type Lang } from '../../i18n/ui';
import { floorPlanSvg } from '../../lib/floorplan';

export const getStaticPaths = () => langs.map((lang) => ({ params: { lang } }));

export const GET: APIRoute = ({ params }) =>
  new Response(floorPlanSvg(params.lang as Lang, true), { headers: { 'Content-Type': 'image/svg+xml' } });
