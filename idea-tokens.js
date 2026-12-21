// Decorative concept coins. Each SVG is self-contained, including on repeated cards.
const ideaTokenArt = (() => {
  const ink = '#291934';
  const cream = '#fff9da';
  const gold = '#ffda4b';
  const path = (d, fill, stroke = ink, width = 2) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const light = (d, fill = cream) => path(d, fill, 'none');
  const line = (d, stroke, width) => path(d, 'none', stroke, width);
  const dot = (x, y, r, fill, stroke = 'none', width = 2) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const pair = shape => shape + `<g transform="translate(48) scale(-1 1)">${shape}</g>`;

  function coin(base, accent, face) {
    return `<svg xmlns="http://www.w3.org/2000/svg" class="idea-token-icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round">` +
      dot(24, 25, 22, '#9d4e14', '#351922') +
      dot(24, 23, 21.5, '#ffc540', '#6c3213', 1) +
      light('M3 23A21 21 0 0 1 36 6Q10 1 3 23', '#fff4af') +
      dot(24, 23, 17.8, base, '#622f1d', 1.6) +
      light('M7 23a17 17 0 0 1 34 0Q23 15 7 28Z', accent) +
      line('M12 35q12 11 24 0', '#ffffff40', 1.7) +
      face +
      line('M7.5 13Q10 8.5 15 6M37 38l2-2', '#fffadd', 2.4) +
      '</svg>';
  }

  function flower(base, accent, petals) {
    return coin(base, accent,
      path('M19 16a5 5 0 1 1 10 0a5 5 0 1 1 5 8a5 5 0 1 1-7 7a5 5 0 1 1-9-2a5 5 0 1 1-3-9a5 5 0 0 1 4-4Z', petals) +
      dot(24, 23, 5.4, gold, ink) + dot(22.5, 21.5, 1.8, '#fffde6'));
  }
  const chain = 'M19 24l-4 4a5 5 0 1 0 7 7l4-4a5 5 0 0 0 0-7M29 22l4-4a5 5 0 1 0-7-7l-4 4a5 5 0 0 0 0 7';
  const drop = path('M0-7Q-4.5-1-4.5 1a4.5 4.5 0 0 0 9 0Q4.5-1 0-7Z', '#8cf9ff') +
    line('M-2 0v1', '#fff', 1.8);
  const outlined = (d, color, width) => line(d, ink, width + 3.5) + line(d, color, width);
  const sparkBomb = (shell, emblem, spark) =>
    outlined('M24 18q-2-9 8-5', cream, 2) +
    path('M19 14h8v6h-8Z', '#8e88a4') + dot(22, 26, 10.5, shell, ink) +
    line('M14.5 24q1-3 3.5-4', '#fff', 2.2) + emblem +
    light('M32 6l1.5 5 6-1-4 4 3 5-6-3-4 3 1-5-3-3 5 .4Z', spark) + dot(32, 13, 2, '#fff');

  return new Map(Object.entries({
    red:   flower('#a81745', '#eb4044', '#ff8876'),
    blue:  flower('#2447aa', '#457ce1', '#79edff'),
    white: flower('#616782', '#99acc4', '#fffdf1'),
    link: coin('#136f67', '#2fc7a0',
      line(chain, ink, 7) + line(chain, cream, 3.5) +
      line('M19 28l10-10', ink, 6) + line('M19 28l10-10', gold, 3.2)),
    speed: coin('#168268', '#51ce78',
      path('M10 14h8l8 9-8 9h-8l8-9Z', cream) +
      path('M23 14h8l8 9-8 9h-8l8-9Z', gold)),
    critical: coin('#941d37', '#e14254',
      dot(24, 23, 10.5, 'none', ink, 6) + dot(24, 23, 10.5, 'none', cream, 3) +
      line('M24 9v7m0 14v7M10 23h7m14 0h7', ink, 5) +
      line('M24 9v7m0 14v7M10 23h7m14 0h7', gold, 2.8) + dot(24, 23, 3, cream)),
    sting: coin('#ba4c18', '#ff9736',
      path('M10 36l8-20 8-6 10 10-6 8Z', cream) +
      light('M13 33l17-17 4 4-5 7Z', '#abbeec') +
      path('M15 17l6-6 14 14-6 6Z', gold) + line('M20 14l12 12', ink, 3)),
    guard: coin('#25548e', '#38b3df',
      path('M24 9q6 5 12 5 0 17-12 23-12-6-12-23 6 0 12-5Z', cream) +
      path('M24 14l8 3q-1 10-8 15-7-5-8-15Z', '#29bfdd', ink, 1.5) +
      light('M24 15l7 3q-1 8-7 13Z', '#1971ac')),
    fuse: coin('#56305a', '#a35467',
      line('M24 18q-1-8 8-5', ink, 5) + line('M24 18q-1-8 8-5', cream, 2) +
      path('M19 14h8v6h-8Z', '#8991aa') + dot(22, 27, 10, '#fa3135', '#1d1327') +
      light('M30 24q-2 10-14 9a9 9 0 0 0 14-9', '#b80932') +
      line('M15.5 26q.7-4 4.5-5', '#ffd6bd', 2.7) +
      light('M32 6l1.5 5 6-1-4 4 3 5-6-3-4 3 1-5-3-3 5 .4Z', gold) + dot(32, 13, 2, '#fff')),
    pincer: coin('#1f502d', '#659e3c',
      pair(line('M22 22q0-7-6-12', ink, 2.7)) +
      path('M12 19h24l-8 13-4 4-4-4Z', '#82d640') +
      pair(path('M21 21C7 3 5 27 16 28q8 1 5-7Z', '#d8ff72') +
        dot(17, 23, 3.5, ink) + dot(16, 21.5, 1.2, cream))),
    quill: coin('#8c3d29', '#dd8751',
      pair(path('M10 16l14 9-3 9Z', '#ffbe6e')) +
      path('M24 9l6 21-6 6-6-6Z', cream) +
      light('M24 14l4.8 15.5-4.8 5Z', '#d98269')),
    static: coin('#243274', '#5065b0',
      path('M16 19h10v-6l13 10-13 10v-6H16Z', '#56ceff') +
      light('M28 17l8 6h-8Z', '#b5f6ff') +
      line('M10 23h18M10 18h9c6 0 4-10-2-6M13 28h5c5 0 6 8 0 7', '#fff', 3)),
    lantern: coin('#214639', '#389e72',
      dot(24, 13, 4, 'none', ink, 2.8) +
      path('M16 18h16l-2 14H18Z', '#ffad20') +
      path('M13 18l6-5h10l6 5ZM16 35l2-4h12l2 4Z', '#ce6d28') +
      light('M24 19l1.7 4 3.3 2-3.3 1.5L24 30l-1.7-3.5L19 25l3.3-2Z')),
    ribbon: coin('#902262', '#f570ac',
      pair(path('M24 23l-4 13-3-4-5 1 7-12Z', '#f55388') +
        path('M24 20Q9 5 10 19q-1 12 14 6Z', '#ffb2d0') +
        light('M21 22q-9-7-8 1 4 2 8-1Z', '#c63473')) +
      dot(24, 22, 4.4, gold, ink)),
    lullaby: coin('#533581', '#ae77da',
      path('M17 16l17-5v17c1 6-10 9-10 2q0-5 6-5v-6l-9 3v9c0 6-11 8-11 2q0-5 7-5Z', '#ffe8f9') +
      line('M20 18l11-3', '#f487d1', 2)),
    pact: coin('#741746', '#c42a46',
      pair(path('M14 11Q12 23 23 21l-1 9Q4 30 14 11Z', '#ffebb6') +
        light('M12 20q2 5 9 5v3q-8 0-9-8Z', '#ef7650')) +
      path('M24 16l7 9-7 12-7-12Z', '#ff5653') +
      light('M24 19l4 6-4 2-4-2Z', '#ffec68')),
    rain: coin('#155098', '#2199cc',
      `<g transform="translate(24 16)">${drop}</g>` +
      pair(`<g transform="translate(17 29) rotate(12)">${drop}</g>`)),
    siren: coin('#075584', '#159bb1',
      path('M17 35l1-4-8-7q-3-5 2-6 1-6 6-5 5-6 9 1 6-1 6 7l-9 10 1 4Z', '#ff9487') +
      line('M13 19l7 10-1-14m2 14 4-13', '#ffe4b9', 1.9) +
      path('M30 11l8 4v5l-4-2v9c0 6-10 7-10 1q0-5 6-5Z', cream)),
    caramel: coin('#b74a31', '#f8953e',
      '<g transform="rotate(-25 24 23)">' +
      pair(path('M9 16l10 5v5L9 30l2-7Z', '#fff3ae')) +
      dot(24, 23, 8.6, '#ffbe2d', ink) +
      line('M17 24q1 6 7 5c8-1 7-12 0-11q-5 1-3 5 1 2 3 1', '#b34420', 2.8) +
      dot(26, 19, 2, cream) + '</g>'),
    eclipse: coin('#352064', '#794299',
      path('M24 8l4 6 7-2-1 7 6 4-6 4 1 7-7-2-4 6-4-6-7 2 1-7-6-4 6-4-1-7 7 2Z', gold, ink, 1.5) +
      dot(24, 23, 10, cream) + dot(27, 21, 8.4, '#362051')),
    jaw: coin('#10325a', '#2a7f9c',
      path('M19 32q1-9-3-10-6-2-7-10 10-1 15 6 5-7 15-6-1 8-7 10-4 1-3 10Z', '#5696fb') +
      light('M12 14q7 0 11 6-8-2-11-6M36 14q-7 0-11 6 8-2 11-6', '#abefff') +
      path('M10 28q4-6 10 0h8q6-6 10 0-13 15-28 0Z', '#81e8ff', ink, 1.5) +
      line('M11 28q4-5 9 1h8q5-6 9-1', '#fff', 3) +
      path('M24 20q-11 13 0 15 11-2 0-15Z', gold, ink, 1.6)),
    throw: coin('#883c23', '#db8746',
      line('M10 24l9-4M11 30l14-6m-9 10 11-5', cream, 2.7) +
      path('M18 21l5-8 9-1 6 7-3 8-11 2Z', '#a8adbf') +
      light('M20 21l4-7 7-1-4 5Z', '#f5f4e8') +
      light('M24 27l6-6 1-7 5 5-2 7Z', '#65697c')),
    pepper: coin('#385e30', '#77b648',
      path('M14 13Q5 23 19 34q-3-6 2-15 2-6-7-6Z', '#fc392d') +
      line('M20 9l-3 5m-3 0 6 2', '#daff71', 2.8) +
      path('M12 33q12 1 12-12 7-7 11 1Q33 40 12 33Z', '#ed2033') +
      line('M28 23q0 5-5 8', '#ffb290', 2.2) +
      line('M31 10v11m-5.5-5.5h11', ink, 6) + line('M31 10v11m-5.5-5.5h11', cream, 3.5)),
    convert: coin('#86411b', '#d58a26',
      path('M24 14q-15 17 0 18 15-1 0-18Z', '#ffbe21') +
      line('M20.5 25l1-2', cream, 2.3) +
      '<g transform="rotate(-24 24 23)">' +
      path('M10 22a14 14 0 0 1 22-10l2-3 3 10-10-1 2-3q-10-5-15 7Z', cream, ink, 1.6) +
      path('M38 24a14 14 0 0 1-22 10l-2 3-3-10 10 1-2 3q10 5 15-7Z', gold, ink, 1.6) + '</g>'),
    comb: coin('#ac5023', '#f69336',
      path('M24 9l12 7v14l-12 7-12-7V16Z', gold) +
      path('M24 13l8 5v10l-8 5-8-5V18Z', '#e1691a', '#993e16', 1.3) +
      line('M17 23l5 5 10-11', ink, 6) + line('M17 23l5 5 10-11', cream, 3.6)),
    clover: coin('#154d3f', '#378958',
      line('M22 23q0 10 7 14', '#a0eb66', 3) +
      '<g transform="rotate(-18 24 22)">' +
      [0, 90, 180, 270].map(deg => `<g transform="rotate(${deg} 24 22)">` +
        path('M24 22C13 15 19 7 24 11c5-4 11 4 0 11Z', '#8eea53', ink, 1.6) +
        light('M24 13q6-3 0 7Z', '#ceff77') + '</g>').join('') +
      '</g>' + dot(24, 22, 2.7, gold, ink, 1)),
    drift: coin('#156b73', '#47b89d',
      line('M10 18h8m-5 5h8M32 14L21 25M32 14l-6-3m6 3-2-6m2 6 3-4m-3 4 6 1m-6-1 3 6', '#fff', 2.6) +
      line('M23 23l-4 3', ink, 3) +
      path('M25 29c-3-5 4-8 6-3 4-2 7 4 2 6 0 5-7 6-8 2-5 1-6-5 0-5Z', '#fff2bb', ink, 1.5) +
      dot(28.5, 30, 2.7, '#ff962c')),
    steam: coin('#4e3659', '#965671',
      line('M20 22C14 9 40 8 34 27', ink, 3) +
      path('M16 26l-4-8H8l8 14q6 5 16 1 4-5-2-13H20Z', '#fa9260') +
      path('M18 20l5-4h5l4 4Z', gold, ink, 1.5) +
      line('M21 25l-1 4', '#ffe4a3', 2.5) +
      line('M12 15q6 0 5-5', '#fff', 2.5)),
    mender: coin('#8d264d', '#e85e6e',
      [-45, 45].map(deg => `<g transform="rotate(${deg} 24 23)">` +
        path('M14 18h20a5 5 0 0 1 0 10H14a5 5 0 0 1 0-10Z', '#ffe3a9') +
        pair(dot(14, 23, 1.6, '#a35b36')) + light('M20 19h8v8h-8Z', '#f6a865') + '</g>').join('')),
    garland: coin('#156b58', '#58b66f',
      dot(24,24,11,'none',ink,5)+dot(24,24,11,'none','#a6e259',3)+
      [[24,13],[15,30],[33,30]].map(([x,y])=>dot(x,y,6,'#ef74bc',ink)+
        dot(x,y,2.7,gold)+dot(x-2,y-2,1.3,cream)).join('')+
      light('M24 19L25 23L29 24L25 25L24 29L23 25L19 24L23 23Z')),
    scoop: coin('#146575', '#50c1c6',
      '<g transform="rotate(12 24 23)">' +
      line('M14 23C14 6 34 6 34 23', ink, 4.5) +
      line('M14 23C14 6 34 6 34 23', cream, 1.9) +
      path('M12 20h24l-4 14q-8 4-16 0Z', '#ff4647') +
      light('M30 22h4l-3 11-5 1Z', '#bf1638') +
      line('M18 26l1 5', '#ffbe94', 2.4) +
      path('M11 20q0-3 13-3t13 3q0 3-6 3v3a3 3 0 0 1-6 0v-2q-14 0-14-4Z', gold, ink, 1.6) +
      line('M16 20h6', cream, 1.8) + '</g>' +
      path('M31 8q-8 10 0 10 8 0 0-10Z', gold, ink, 1.5)),
    mosaic: coin('#285342', '#55b77d',
      [[24, 15.5, '#fffdf1'], [17.25, 29, '#ff5757'], [30.75, 29, '#55caff']].map(([x, y, petals]) =>
        `<g transform="translate(${x} ${y})">` +
        path('M-4-6.75h8q2.75 0 2.75 2.75v8q0 2.75-2.75 2.75h-8q-2.75 0-2.75-2.75v-8q0-2.75 2.75-2.75Z', ink, '#ffdc7f', 1) +
        light('M-2.5-2.5a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 0 5 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1 0-5Z', petals) +
        dot(0, 0, 1.8, gold, ink, 0.8) + '</g>').join('')),
    bomb: coin('#8d3122', '#f37430',
      sparkBomb(gold, path('M23 19q-10 13 0 14 10-1 0-14Z', '#ff831b', '#a9441b', 1.5), gold)),
    flame: coin('#731d40', '#d03e48',
      path('M22 8c0 11-7 10-6 17l-4-4c-4 20 24 22 24 4l-3-9-3 5Q30 13 22 8Z', '#ff4926') +
      light('M23 17q1 7-5 10c-4 11 15 13 13-3l-4 4q2-6-4-11Z', '#ffbe28') +
      light('M24 26q-7 9 0 9 6-1 0-9Z')),
    water: coin('#195581', '#419cc7',
      outlined('M22 20C19 7 32 7 31 19M30 19c10-4 11 10 1 11', '#aff17b', 2) +
      path('M18 18h15v14q-7 3-15 0v-5l-7-8-3 1 4-7 2 4 4 4Z', '#6fd469') +
      line('M21 21h9', '#ecffc7', 2.2) +
      light('M12 22q-5 8 0 8 5 0 0-8Z', '#97ffff')),
    freeze: coin('#21357d', '#586ae0',
      sparkBomb('#4ecfff', line('M22 20v12m-5-9 10 6m-10 0 10-6', '#fff', 2.5), '#86ffff')),
    prism: coin('#602b81', '#ac57cb',
      path('M9 20l8-8h14l8 8-15 16Z', '#7fdfff') +
      light('M11 21h8l5 13Z', '#ff5983') + light('M19 21h10l-5 13Z', '#ffdd71') +
      light('M29 21h8L24 34Z', '#60edbb') + light('M17 13h8l-7 7h-6Z', '#edfcff') +
      line('M11 20h26m-13-7-6 7 6 14 6-14-6-7', ink, 1.4)),
    lightning: coin('#492467', '#8a50bc',
      path('M24 9h11l-9 11h10L16 38l5-13h-9Z', gold) +
      light('M25 11h6L16 23Z')),
    mark: coin('#3e5a29', '#8aba42',
      path('M10 31a14 5 0 1 0 28 0 14 5 0 1 0-28 0Z', '#f49021') +
      line('M15 31q9 4 18 0', cream, 2) +
      path('M24 31Q6 10 24 9q18 1 0 22Z', gold) +
      dot(24, 17, 4.2, '#dc6219', ink, 1.6) + dot(23, 16, 1.4, cream)),
    luck: coin('#0b654c', '#33c584',
      '<g transform="rotate(-19 24 23)">' +
      path('M13 16q0-4 4-4h14q4 0 4 4v14q0 4-4 4H17q-4 0-4-4Z', cream) +
      pair(dot(18.5, 17.5, 2.3, ink) + dot(18.5, 28.5, 2.3, ink)) +
      dot(24, 23, 2.8, '#eb3244') + '</g>'),
    petals: coin('#872354', '#eb7190',
      [0, 72, 144, 216, 288].map(deg => `<g transform="rotate(${deg} 24 23)">` +
        path('M24 18Q14 5 24 10q10-5 0 8Z', '#ff4344', ink, 1.5) + '</g>').join('') +
      light('M24 17l2 4 5 2-5 2-2 5-2-5-5-2 5-2Z', gold)),
    bubble: coin('#17347d', '#266dce',
      dot(22, 25, 11.5, '#34b5ff', ink) + line('M14 24q1-5 6-7', '#fff', 3.4) +
      line('M21 33q7 1 9-7', '#8effff', 2.8) + dot(33, 14, 4.6, '#7eeaff', ink, 1.7) +
      dot(32, 13, 1.6, '#fff')),
    rake: coin('#335b30', '#66a646',
      '<g transform="rotate(27 24 23)">' +
      outlined('M24 10v15', '#ffa145', 3.6) +
      outlined('M13 31v-8h22v8m-15-8v8m8-8v8', '#d1f6ff', 3) + '</g>'),
    cut: coin('#245043', '#4b9960',
      outlined('M27 16L15 34', '#db8445', 3.5) +
      path('M20 14Q36 9 36 32q-6-13-17-12Z', gold) +
      line('M22 16q6-1 9 3', cream, 2) + dot(23, 17, 1.6, ink)),
    zip: coin('#374073', '#6678c5',
      pair(outlined('M13 13l8 10v12', '#b9ccf9', 3)) +
      line('M22 28h4m-4 5h4', ink, 2) +
      path('M19 20l2-9h6l2 9-5 6Z', gold) +
      line('M24 15v4', ink, 2.5)),
    spill: coin('#19437c', '#398bcc',
      path('M17 14l13-3q3 1 7 11L26 32Z', '#ff6547') +
      line('M23 15l6-1', '#fff0bd', 2.2) +
      path('M16 14q-4 3 2 13t9 4q2-4-4-12t-7-5Z', '#3f527b') +
      path('M24 28q-8-13-14 3l4-1-1 5 6-5q6 4 5-2Z', '#71edff', ink, 1.5) +
      line('M14 27q2-2 4-2', '#fff', 1.8) + dot(23, 35, 2, '#71edff')),
    surf: coin('#114e77', '#2da9b6',
      line('M11 17l8 13 9-12', gold, 3.5) +
      line('M11 32l7-1 3-6 2 6 8 1', '#98faff', 2.8) +
      path('M23 17l5-5 7-1 3 5-7 6-7-1Z', '#b0b4cd') +
      light('M25 17l4-4 5-1-3 4Z')),
    skewer: coin('#804021', '#e7a235',
      outlined('M13 34l22-22', cream, 2.5) +
      '<g transform="rotate(-45 24 23)">' +
      [-6, 6].map(x => `<g transform="translate(${x})">` +
        path('M19 18c0-5 10-5 10 0q1 10-8 14 2-7-2-14Z', '#ff3b32', ink, 1.7) +
        line('M21 16l2 1', '#ffb485', 2) +
        line('M26 16l3-2', '#b8ff6d', 2.8) + '</g>').join('') + '</g>'),
    riposte: coin('#5a3054', '#b85475',
      outlined('M14 33l6-6', '#cd7340', 3.5) +
      path('M17 24l12-12 8-2-2 8-12 12Z', '#fcfeff') +
      light('M21 27l14-15-1 5-11 12Z', '#8ddbff') +
      outlined('M14 22l11 11', gold, 3) +
      light('M16 9l2 4 4 1-4 2-2 4-1-4-5-2 5-1Z', '#ffed81')),
    carry: coin('#494072', '#9085bc',
      outlined('M10 15h4l3 14h17', cream, 2.5) +
      path('M17 14h9v8h-9ZM26 11h7v11h-7Z', gold, ink, 1.6) +
      path('M14 19h23l-3 10H17Z', '#ef6640') +
      line('M19 22h13', '#ffb850', 2.3) +
      dot(20, 32, 3.7, '#c6e7ff', ink) + dot(31, 32, 3.7, '#c6e7ff', ink)),
    post: coin('#214577', '#3992c1',
      path('M11 15h26v17H11Z', cream) +
      line('M12 31l12-10 12 10', '#ae7768', 1.7) +
      path('M11 15l13 11 13-11Z', '#fff') +
      dot(24, 24, 4.2, '#fc4349', ink, 1.4) + dot(23, 23, 1.3, '#ffbe82')),
    mend: coin('#763962', '#d071a2',
      outlined('M33 19L19 33a4 4 0 1 1-6-6l4-16', '#e7f6ff', 2.4) +
      dot(16, 30, 2.3, ink) +
      path('M24 14l3-3q4-3 8 1t1 8l-3 3-4-3 2-3Z', '#a7c3de') +
      line('M29 13q3-1 5 2', '#fff', 2.3)),
    butter: coin('#793a2d', '#e17645',
      '<g transform="rotate(13 24 23)">' +
      path('M14 33V22c-6-4-2-11 10-11s16 7 10 11v11q0 2-3 2H17q-3 0-3-2Z', '#cc6a27') +
      light('M17 32V21c-6-4-1-7 7-7s13 3 7 7v11Z', '#ffdda2') +
      path('M18 22l7-4 5 6-8 4Z', gold, '#cb770c', 1.5) +
      line('M20 22l5-2', '#fff8ab', 1.8) + '</g>'),
    blanket: coin('#443077', '#9366b7',
      '<g transform="rotate(-11 24 23)">' +
      path('M13 12h22v22H13Z', '#ff8072') +
      light('M14 13h10v10H14ZM24 23h10v10H24Z', '#82e3de') +
      line('M24 13v20M14 23h20', ink, 1.5) +
      line('M17 16h4m6 0h4M17 30h4m6 0h4', cream, 1.7) +
      path('M24 17l6 6-6 6-6-6Z', gold, ink, 1.5) + '</g>'),
    tumble: coin('#843e53', '#cf7281',
      path('M16 18l12-7q3-1 6 3l3 6q1 4-2 6l-12 6Z', '#f8972a') +
      light('M22 16l7-4 7 12-7 4Z', '#ffefad') +
      light('M27 17q-1 9 4 6 4-3-4-6Z', '#c35e1e') +
      path('M13 20l5-4 8 14-6 3Z', '#ffbb42') +
      path('M16 22q-5 3 0 10-6 3 5 4 12 0 8-4l-7-1Z', gold, ink, 1.6) +
      line('M16 25l2 4', '#fff9bd', 2)),
    picnic: coin('#2b6444', '#8abc58',
      outlined('M16 22C15 7 33 7 32 22', '#ffb248', 3) +
      path('M11 20h26l-4 13H15Z', '#e88b36') +
      line('M15 28h18m-14-4 1 7m9-7-1 7', '#ffcf62', 2) +
      path('M11 19h26v5H11Z', '#ffc64a') +
      path('M14 19h18l-9 12Z', '#ff4051', ink, 1.4) +
      light('M18 20h4v4ZM26 20h4l-4 4ZM22 24h4l-3 4Z', '#fff')),
    lanternfly: coin('#102f49', '#215e65',
      dot(24, 24, 14, '#76c364') + dot(24, 24, 11, '#dcff62') +
      pair(line('M23 18l-4-6', ink, 2.2) +
        path('M23 23C6 9 5 31 16 28Z', '#abfbff', ink, 1.7)) +
      dot(24, 18, 4.7, ink) +
      path('M24 37q-11-8-4-16h8q7 8-4 16Z', '#ffff7c') +
      line('M19 25h10', ink, 2.7) + dot(23, 30, 2.2, '#fff')),
    mitt: coin('#423368', '#8165b1',
      path('M24 19l1-10 5 3 6-1 2 7q-2 8-11 5Z', '#ff8594', ink, 1.7) +
      line('M27 14l2 3m-2 0 2-3m3 1 2 3m-2 0 2-3', ink, 1.5) +
      light('M22 9l4 10 5 2-2 3 8 6-10-1-2 5-6-9Z', gold) +
      path('M12 27l-1-7q0-5 5-2l1 2q6-10 11-2 4 5-8 15Z', '#39adff') +
      line('M20 20q2-3 5-2', '#ceffff', 2.2) +
      path('M10 28l4-4 10 9-4 4Z', '#fff')),
    acorn: coin('#3d602d', '#87b54b',
      line('M13 16v6m4-11v5m19 0v6', '#fff6aa', 2.2) +
      '<g transform="rotate(18 24 24)">' +
      outlined('M24 17q-1-5 2-7', '#cf7d32', 2.3) +
      path('M15 22h18q0 11-9 15-9-4-9-15Z', '#d67b35') +
      line('M19 26l2 4', '#ffdd83', 2.5) +
      path('M14 23q0-9 10-9t10 9Z', '#80402c') +
      line('M19 20l2-2m4 2 2-2', '#eda655', 2) + '</g>'),
    brick: coin('#914328', '#dc6c3e',
      path('M10 19l17-7 11 5v11l-17 7-11-5Z', '#efa041') +
      path('M21 24l17-7v11l-17 7Z', '#c86c29') +
      path('M10 19l17-7 11 5v5l-4 2v3a2 2 0 0 1-4 0v-2l-5 2-4 2-4-2v3a2.3 2.3 0 0 1-4.6 0v-5L10 24Z', gold, ink, 1.6) +
      light('M11 19l16-6 9 4-15 6Z', '#fff39a') +
      line('M12 20l9 4 15-6', '#dd8b22', 1.6)),
    kite: coin('#1b6098', '#49c8f2',
      outlined('M24 30C27 42 13 38 11 29', cream, 1.8) +
      path('M12 33l6 1-1 6-4-4-4 1Z', '#ff5964', ink, 1.3) +
      path('M24 8l13 10-13 15-13-15Z', '#ff4161') +
      light('M24 9v9H13Z', gold) +
      light('M24 18h11L24 31Z', '#53f1bd') +
      line('M24 9v22M13 18h22', ink, 1.6)),
    thermos: coin('#254e64', '#4497ae',
      line('M20 14c-4-3 3-4 0-7m8 7c-4-3 3-4 0-7', cream, 2.4) +
      path('M30 21h5q4 0 1 7l-6 3Z', '#c9e8ef') +
      path('M17 18h13v3l2 2v11q0 3-8 3t-8-3V23l1-2Z', '#fb3840') +
      path('M16 15h15v6H16Z', '#d2f6ff') +
      line('M19 24v7', '#ffbb9c', 2) +
      line('M18 34q6 2 12 0', '#d2f6ff', 2.4)),
    burrow: coin('#325e51', '#54afa3',
      path('M24 21C16 20 12 17 13 11q10 0 11 8 1-10 12-10 0 10-12 12Z', '#a8ef4b') +
      path('M15 25h18q0 10-9 12-9-2-9-12Z', '#ffae4f') +
      path('M14 26q0-7 10-7t10 7Z', '#905030') +
      line('M19 23l1-1m5 1 1-1', '#ffda87', 1.6) +
      path('M10 31q4-6 11 1 9-6 17-1l-5 5-9 2-9-2Z', '#8e4a35', ink, 1.6) +
      line('M15 32l3 1m10 0 3-1', '#e39450', 2)),
    bobbin: coin('#633576', '#aa71bf',
      outlined('M23 27c19-10 7 11 15 3', '#ff4558', 2.7) +
      '<g transform="rotate(-18 22 23)">' +
      path('M14 13h16v20H14Z', '#ed263f') +
      line('M16 21l12-3m-12 7 12-3m-12 7 12-3', '#ff9483', 1.7) +
      path('M12 11h20v5H12ZM12 30h20v5H12Z', '#ffdb91') + '</g>'),
    bellflower: coin('#163e49', '#347e73',
      outlined('M13 32q0-22 12-22 9 0 8 12M14 24q10-2 10-9', '#b9ed59', 2) +
      dot(32, 29, 2.8, gold, ink, 1.5) +
      path('M25 26q3-1 2-5 0-8 6-7 5 1 5 7 0 4 2 5l-4 2-4-2-3 2Z', '#b482ff', ink, 1.6) +
      dot(18, 35, 3.2, gold, ink, 1.6) +
      path('M9 32q3-3 3-6 0-7 7-7t7 7q0 4 3 6l-5 2-5-3-5 3Z', '#a369ee') +
      line('M16 27q0-4 3-4m12-3 1-2', '#f9d6ff', 2.3)),
    dusk: coin('#2e245f', '#7d51a7',
      dot(24, 32, 4, '#fa9433', ink) + dot(24, 13, 3.7, gold, ink) +
      path('M12 32q5-5 4-10a8 8 0 1 1 16 0q-1 5 4 10Z', gold) +
      light('M25 17a6 6 0 1 0 5 9A6 6 0 0 1 25 17Z', '#4b276b') +
      line('M16 30h16', '#fff5a8', 2))
  }));
})();

function ideaTokenIcon(id) {
  return ideaTokenArt.get(id) || '';
}
