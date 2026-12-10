// Builds the Auckland map used by the contact section (and, later, the Areas menu): the coastline
// from Orewa to Pukekohe as simplified SVG paths, a point for each service zone, and a point for
// each suburb with a featured case study.
//
// Coastline: OpenStreetMap contributors (ODbL), fetched from the Overpass API.
// Writes src/data/auckland-map.json. Run with: npm run map:build

import fs from 'node:fs/promises';

const OUTPUT = 'src/data/auckland-map.json';
// south, west, north, east
const BOUNDS = [-37.3, 174.42, -36.52, 175.1];
const WIDTH = 1000;
// Douglas–Peucker tolerance and the shortest coastline kept, in map units.
const TOLERANCE = 1.2;
const SHORTEST = 14;

// Where each zone sits, at the heart of the suburbs it covers (src/data/areas.ts).
const zones = {
  silverdale: [-36.6, 174.68],
  'north-shore': [-36.76, 174.735],
  'west-auckland': [-36.88, 174.63],
  'central-auckland': [-36.88, 174.785],
  'east-auckland': [-36.915, 174.915],
  'south-auckland': [-36.99, 174.875],
  drury: [-37.1, 174.95],
  pukekohe: [-37.2, 174.9]
};

// Suburbs where a featured case study stands (src/data/projects.ts), shown as points in the Areas menu.
const places = {
  Kohimarama: [-36.857, 174.838],
  Epsom: [-36.888, 174.772],
  Manurewa: [-37.02, 174.895],
  Bombay: [-37.18, 174.99],
  Māngere: [-36.968, 174.8]
};

const [south, west, north, east] = BOUNDS;
const squash = Math.cos(((south + north) / 2) * (Math.PI / 180));
const scale = WIDTH / ((east - west) * squash);
const height = Math.round((north - south) * scale);
const project = ([lat, lon]) => [(lon - west) * squash * scale, (north - lat) * scale];

const query = `[out:json][timeout:90];way["natural"="coastline"](${BOUNDS.join(',')});out geom;`;
const response = await fetch('https://overpass-api.de/api/interpreter', {
  method: 'POST',
  headers: { 'User-Agent': 'innertech-site map build', 'Content-Type': 'application/x-www-form-urlencoded' },
  body: `data=${encodeURIComponent(query)}`
});

if (!response.ok) {
  throw new Error(`Overpass answered ${response.status}`);
}

const { elements } = await response.json();

// Join the coastline's ways end to end wherever they meet, so each stretch of coast is one line.
const chains = elements.map((way) => way.geometry.map((node) => project([node.lat, node.lon])));
const same = (a, b) => Math.abs(a[0] - b[0]) < 1e-6 && Math.abs(a[1] - b[1]) < 1e-6;
let joined = true;

while (joined) {
  joined = false;

  for (let i = 0; i < chains.length && !joined; i++) {
    for (let j = 0; j < chains.length && !joined; j++) {
      if (i !== j && same(chains[i].at(-1), chains[j][0])) {
        chains[i] = [...chains[i], ...chains[j].slice(1)];
        chains.splice(j, 1);
        joined = true;
      }
    }
  }
}

const distanceToSegment = ([px, py], [ax, ay], [bx, by]) => {
  const dx = bx - ax;
  const dy = by - ay;
  const t = dx || dy ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy))) : 0;
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
};

const simplify = (points) => {
  if (points.length < 3) {
    return points;
  }

  let furthest = 0;
  let index = 0;

  for (let i = 1; i < points.length - 1; i++) {
    const distance = distanceToSegment(points[i], points[0], points.at(-1));
    if (distance > furthest) {
      furthest = distance;
      index = i;
    }
  }

  if (furthest <= TOLERANCE) {
    return [points[0], points.at(-1)];
  }

  return [...simplify(points.slice(0, index + 1)).slice(0, -1), ...simplify(points.slice(index))];
};

const length = (points) =>
  points.slice(1).reduce((sum, point, i) => sum + Math.hypot(point[0] - points[i][0], point[1] - points[i][1]), 0);
const round = (value) => Math.round(value * 10) / 10;

const coast = chains
  .map(simplify)
  .filter((points) => length(points) >= SHORTEST)
  .sort((a, b) => length(b) - length(a))
  .map((points) => points.map(([x, y], i) => `${i ? 'L' : 'M'}${round(x)} ${round(y)}`).join(''));

const map = {
  width: WIDTH,
  height,
  credit: 'Coastline © OpenStreetMap contributors (ODbL)',
  coast,
  zones: Object.entries(zones).map(([slug, point]) => {
    const [x, y] = project(point);
    return { slug, x: round(x), y: round(y) };
  }),
  places: Object.entries(places).map(([name, point]) => {
    const [x, y] = project(point);
    return { name, x: round(x), y: round(y) };
  })
};

await fs.writeFile(OUTPUT, `${JSON.stringify(map, null, 2)}\n`);
console.log(`Wrote ${coast.length} coastlines to ${OUTPUT} (${WIDTH} × ${height})`);
