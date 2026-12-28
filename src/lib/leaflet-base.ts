// Shared Leaflet setup for the site's maps: OSM street tiles, Esri satellite imagery with a
// remembered map/satellite toggle, and scroll handling that keeps page scrolling working.
import type { Map as LeafletMap } from 'leaflet';

type L = typeof import('leaflet');

/**
 * Creates a map in `el`. The toggle labels come from `el.dataset.satellite` / `el.dataset.mapview`.
 * `scrollRoot` is the element whose wheel events are filtered (usually the map's section).
 */
export function createBaseMap(L: L, el: HTMLElement, scrollRoot: HTMLElement): LeafletMap {
  const map = L.map(el, { attributionControl: true, zoomSnap: 0.25 });
  // Trackpad pinches arrive as Ctrl+scroll and zoom the map (Leaflet's scroll zoom);
  // ordinary scrolling is kept away from the map so it scrolls the page instead.
  scrollRoot.addEventListener('wheel', (e) => { if (!e.ctrlKey) e.stopPropagation(); }, true);
  const street = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  });
  const satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 19,
    attribution: 'Imagery © <a href="https://www.esri.com/">Esri</a>, Maxar, Earthstar Geographics',
  });

  // Map / satellite toggle, remembered on the device.
  let useSatellite = localStorage.getItem('mapView') === 'satellite';
  const toggle = new L.Control({ position: 'topright' });
  toggle.onAdd = () => {
    const btn = L.DomUtil.create('button', 'view-toggle');
    btn.type = 'button';
    L.DomEvent.disableClickPropagation(btn);
    const render = () => {
      (useSatellite ? satellite : street).addTo(map);
      map.removeLayer(useSatellite ? street : satellite);
      el.classList.toggle('is-satellite', useSatellite);
      btn.textContent = useSatellite ? el.dataset.mapview! : el.dataset.satellite!;
      btn.setAttribute('aria-pressed', String(useSatellite));
    };
    btn.addEventListener('click', () => {
      useSatellite = !useSatellite;
      localStorage.setItem('mapView', useSatellite ? 'satellite' : 'map');
      render();
    });
    render();
    return btn;
  };
  toggle.addTo(map);
  return map;
}

/** Loads Leaflet (and its CSS) the first time `el` scrolls near the viewport, then calls `init`. */
export function whenVisible(el: HTMLElement, init: () => void) {
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    init();
  }, { rootMargin: '200px' });
  io.observe(el);
}
