type Point = readonly [x: number, y: number];
type Curve = readonly [Point, Point, Point];
type Box = {x: number; y: number; width: number; height: number};
export type Switchback = {y: number; height: number; spread: number; guide?: boolean};

const sockets: Point[] = [
  [87, 451],
  [130, 571],
  [275, 581],
  [209, 637],
];
const heroPorts: Point[] = [
  [0.94, 0.32],
  [0.94, 0.41],
  [0.94, 0.5],
  [0.94, 0.59],
];
const strandDepths = [0.3, -0.7, 0.84, -0.36];
const twistStart = 0.23;
const twistEnd = 0.77;
const point = ([x, y]: Point) => `${x.toFixed(1)} ${y.toFixed(1)}`;
const cubic = ([a, b, c]: Curve) => `C${point(a)} ${point(b)} ${point(c)}`;

function makeBend(from: number, to: number, {y, height}: Switchback) {
  const delta = to - from;
  // The first and second horizontal derivatives vanish at both joins.
  // The sweep meets the stems with no sudden change in tangent or curvature.
  return (t: number) => ({
    x: from + delta * t ** 3 * (10 - 15 * t + 6 * t * t),
    y: y + height * t,
    dx: 30 * delta * t * t * (1 - t) ** 2,
    dy: height,
  });
}

function makeStrand(sample: ReturnType<typeof makeBend>, spread: number, spacing: number, index: number) {
  return (t: number) => {
    const {x, y, dx, dy} = sample(t);
    const normal = Math.hypot(dx, dy);
    const progress = Math.max(0, Math.min(1, (t - twistStart) / (twistEnd - twistStart)));
    const angle = 2 * Math.PI * progress * progress * (3 - 2 * progress);
    const scale = spacing * (1 + spread * Math.sin(Math.PI * t) ** 2);
    const across = (1.5 - index) * scale;
    const depth = strandDepths[index] * scale;
    // Project a rotating cross-section into the screen plane.
    const lateral = across * Math.cos(angle) - depth * Math.sin(angle);
    const z = across * Math.sin(angle) + depth * Math.cos(angle);
    const p: Point = [x + (lateral * dy) / normal, y - (lateral * dx) / normal];
    return {p, lateral, z};
  };
}

type Strand = ReturnType<typeof makeStrand>;

function drawStrand(sample: Strand, start = 0, end = 1, count = 91) {
  const samples = Array.from(
    {length: count},
    (_, index) => sample(start + ((end - start) * index) / (count - 1)).p,
  );
  const first = samples[0],
    last = samples[samples.length - 1];
  // Midpoint joins preserve a round jacket through the changing bend radius.
  let segment = '';
  for (let i = 1; i < samples.length - 1; i++) {
    const [x, y] = samples[i],
      [nextX, nextY] = samples[i + 1];
    const end: Point = i === samples.length - 2 ? last : [(x + nextX) / 2, (y + nextY) / 2];
    segment += `Q${point(samples[i])} ${point(end)}`;
  }
  return {first, segment, motion: `M${point(first)}${segment}`};
}

function findCrossings(strands: Strand[], profile: ReturnType<typeof makeBend>) {
  const crossings: {wire: number; path: string; depth: number; time: number}[] = [];
  for (let a = 0; a < strands.length - 1; a++) {
    for (let b = a + 1; b < strands.length; b++) {
      const difference = (t: number) => strands[a](t).lateral - strands[b](t).lateral;
      let previous = twistStart,
        sign = difference(previous) > 0;
      for (let step = 1; step <= 80; step++) {
        const next = twistStart + ((twistEnd - twistStart) * step) / 80;
        const nextSign = difference(next) > 0;
        if (sign !== nextSign) {
          let left = previous,
            right = next;
          for (let iteration = 0; iteration < 9; iteration++) {
            const middle = (left + right) / 2;
            if (difference(middle) > 0 === sign) left = middle;
            else right = middle;
          }
          const t = (left + right) / 2;
          const wire = strands[a](t).z > strands[b](t).z ? a : b;
          const {dx, dy} = profile(t);
          const span = 10 / Math.hypot(dx, dy);
          if (
            !crossings.some((crossing) => crossing.wire === wire && Math.abs(crossing.time - t) < span * 0.65)
          ) {
            crossings.push({
              wire,
              time: t,
              depth: strands[wire](t).z,
              path: drawStrand(strands[wire], t - span, t + span, 9).motion,
            });
          }
        }
        previous = next;
        sign = nextSign;
      }
    }
  }
  return crossings.sort((a, b) => a.depth - b.depth);
}

function sweepFromHero(mouth: Point, exit: Point, heroEnd: number, width: number, index: number) {
  const [x, y] = mouth;
  const available = width - x - 5;
  const fan = (index - 1.5) * Math.min(4.5, available * 0.065);
  const stemX = x + Math.min(55, available * 0.49) - fan;
  const loopSize = Math.min(70, available * 0.38);
  const loopY = heroEnd + 7 + fan;
  const acrossY = heroEnd + 66 + fan;
  const landingX = exit[0];
  const corner = Math.min(56, width * 0.09);
  const knot = ([u, v]: Point): Point => [stemX + u * loopSize, loopY + v * loopSize];
  const round = (curve: Curve) => cubic([knot(curve[0]), knot(curve[1]), knot(curve[2])]);
  // The incoming leg crosses the return before opening into the wider sweep.
  const overpass = round([
    [0.08, -0.24],
    [0.24, -0.05],
    [0.45, 0.12],
  ]);
  const rounding = [
    round([
      [0.64, 0.27],
      [0.97, 0.25],
      [0.98, -0.05],
    ]),
    round([
      [0.99, -0.35],
      [0.74, -0.55],
      [0.48, -0.48],
    ]),
    round([
      [0.22, -0.41],
      [0.19, -0.12],
      [0.07, 0.15],
    ]),
    round([
      [-0.05, 0.42],
      [-0.26, 0.52],
      [-0.54, 0.59],
    ]),
  ].join('');
  const approach = Math.min(68, available * 0.8, (loopY - y) * 0.45);
  return {
    heroPath: `M${point(mouth)}${cubic([
      [x + (stemX - x) * 0.81, y],
      [stemX, y + approach * 0.37],
      [stemX, y + approach],
    ])}${cubic([
      [stemX, loopY - loopSize * 1.52],
      knot([-0.08, -0.54]),
      knot([0, -0.39]),
    ])}${overpass}${rounding}${cubic([
      knot([-0.82, 0.66]),
      [landingX + corner, acrossY + 10],
      [landingX + corner * 0.48, acrossY + 18],
    ])}${cubic([[landingX + corner * 0.12, acrossY + 24], [landingX, acrossY + 36], exit])}`,
    heroCrossing: `M${point(knot([0, -0.39]))}${overpass}`,
  };
}

function sweepIntoDock(
  lane: number,
  socket: Point,
  firstSocket: Point,
  top: number,
  width: number,
  index: number,
) {
  const fan = (index - 1.5) * (width < 681 ? 2.4 : 4);
  const ceiling = top + fan;
  const stem = Math.min(width - 18, firstSocket[0] + Math.min(28, width * 0.064)) + fan;
  const turn = Math.min(66, width * 0.13);
  const bend = stem - turn;
  const sideLoop = Math.min(35, width - stem - 6);
  const wideApproach = lane < width / 2;
  const incoming: Curve[] = wideApproach
    ? [
        [
          [lane, ceiling - 12],
          [lane + 18, ceiling],
          [lane + turn, ceiling],
        ],
        [
          [lane + turn + width * 0.27, ceiling + 7],
          [bend - width * 0.23, ceiling - 8],
          [bend, ceiling + 13],
        ],
        [
          [stem - 13, ceiling + 15],
          [stem + sideLoop, ceiling + 46],
          [stem + sideLoop * 0.43, ceiling + 59],
        ],
        [
          [stem - 16, ceiling + 72],
          [stem - turn, ceiling + 65],
          [stem - turn, ceiling + 49],
        ],
        [
          [stem - turn, ceiling + 31],
          [stem, ceiling + 30],
          [stem, ceiling + 80],
        ],
      ]
    : [
        [
          [lane, ceiling - 14],
          [stem, ceiling + 2],
          [stem, ceiling + 80],
        ],
      ];
  const entryY = Math.max(ceiling + 80, socket[1] - Math.max(24, Math.abs(stem - socket[0]) * 0.6));
  const socketLead = (stem + socket[0]) / 2;
  return `L${point([lane, ceiling - 55])}${incoming.map(cubic).join('')}L${point([stem, entryY])}${cubic([
    [stem, (entryY + socket[1]) / 2],
    [socketLead, socket[1] + 4],
    socket,
  ])}`;
}

export function traceWires(
  width: number,
  hero: Box,
  dock: Box,
  switchbacks: Switchback[],
  gutter: number,
  heroEnd: number,
  contactY: number,
) {
  const spacing = width < 681 ? 4.5 : 7.3;
  const inset = Math.max(12, gutter - (width < 681 ? 9 : 16));
  const sides = [inset, width - inset];
  const size = Math.min(dock.width, dock.height);
  const origin: Point = [dock.x + (dock.width - size) / 2, dock.y + (dock.height - size) / 2];
  const ports: Point[] = sockets.map(([x, y]) => [
    origin[0] + size * (1 - x / 840),
    origin[1] + (size * y) / 840,
  ]);
  const dockTop = width <= 750 ? dock.y + 10 : contactY + Math.min(66, width * 0.13);
  const artWidth = Math.min(hero.width, (hero.height * 960) / 740);
  const artHeight = (artWidth * 740) / 960;
  const artLeft = hero.x + (hero.width - artWidth) / 2;
  const artTop = hero.y + (hero.height - artHeight) / 2;
  const leadX = artLeft + artWidth * heroPorts[0][0] - 2;
  // Match the poster's 0.076-unit diameter in its projected view.
  const heroGauge = (artWidth * 0.076) / ((7.4 * 960) / 740) - 0.45;
  const departure = heroEnd + 116;
  const bends = switchbacks.filter(({y, height}) => y > departure + 20 && y + height < dockTop - 65);
  const profiles = bends.map((bend, index) => makeBend(sides[index % 2], sides[1 - (index % 2)], bend));
  const bundles = bends.map(({spread}, i) =>
    sockets.map((_, j) => makeStrand(profiles[i], spread, spacing, j)),
  );

  const wires = ports.map((socket, index) => {
    const offset = (1.5 - index) * spacing;
    const [, portY] = heroPorts[index];
    // The SVG's round cap overlaps the poster's open end.
    const mouth: Point = [leadX, artTop + artHeight * portY];
    const start: Point = [sides[0] + offset, departure];
    const heroSweep = sweepFromHero(mouth, start, heroEnd, width, index);
    let path = `M${point(start)}`;
    for (const bundle of bundles) {
      const {first, segment} = drawStrand(bundle[index]);
      path += `L${point(first)}${segment}`;
    }

    const lane = sides[bends.length % 2] + offset;
    path += sweepIntoDock(lane, socket, ports[0], dockTop, width, index);
    return {...heroSweep, path};
  });

  const turns = bends.map((bend, index) => {
    const guideAt = 0.82;
    const guide = profiles[index](guideAt);
    return {
      crossings: findCrossings(bundles[index], profiles[index]),
      guide: bend.guide
        ? {
            x: guide.x,
            y: guide.y,
            span: spacing * (1 + bend.spread * Math.sin(Math.PI * guideAt) ** 2) * 3 + 10,
            rotation: (Math.atan2(guide.dy, guide.dx) * 180) / Math.PI,
          }
        : undefined,
    };
  });
  const gutterOpacity = 0.07;
  const stops = [
    {y: 0, opacity: 1},
    {y: heroEnd - 8, opacity: 0.88},
    {y: heroEnd + 72, opacity: 0.82},
    {y: departure - 12, opacity: 0.34},
    {y: departure + 82, opacity: gutterOpacity},
    ...bends.flatMap(({y, height}) => [
      {y: y + height * 0.12, opacity: gutterOpacity},
      {y: y + height * 0.36, opacity: 0.92},
      {y: y + height * 0.64, opacity: 0.92},
      {y: y + height * 0.88, opacity: gutterOpacity},
    ]),
    {y: dockTop - 64, opacity: gutterOpacity},
    {y: dockTop - 12, opacity: 0.9},
    {y: ports[0][1] - 28, opacity: 1},
  ].sort((a, b) => a.y - b.y);
  return {wires, turns, stops, heroGauge};
}
