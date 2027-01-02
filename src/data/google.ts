// The house's Google Business Profile (shared by the owner: https://maps.app.goo.gl/Fz5KMJHcb7fvsoEp9).
// Maps feature id 0x464ce3eff0a95189:0xf8909901663ad097; the CID is its second half in decimal.
const CID = '17910983949341610135';

export const google = {
  /** Stable link to the profile on Google Maps. */
  mapsUrl: `https://maps.google.com/?cid=${CID}`,
  /** Where the profile's pin is. */
  geo: { lat: 55.5640473, lng: 10.4513125 },
};
