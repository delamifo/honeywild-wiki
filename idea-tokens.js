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
    fuse: coin('#942849', '#f34e47',
      line('M24 18q-1-8 8-5', ink, 5) + line('M24 18q-1-8 8-5', cream, 2) +
      path('M19 14h8v6h-8Z', '#8991aa') + dot(22, 27, 10, '#382943', '#1d1327') +
      line('M15.5 26q.7-4 4.5-5', '#d2c7ee', 2.7) +
      light('M32 6l1.5 5 6-1-4 4 3 5-6-3-4 3 1-5-3-3 5 .4Z', gold) + dot(32, 13, 2, '#fff')),
    pincer: coin('#35662c', '#9ec647', pair(
      path('M20 35Q4 24 21 10q-5 10 1 14l-2 2 3 2Z', '#ecffba') +
      light('M18 16q-7 9 2 16l-2-5q-4-4 0-11Z', '#6eb653') +
      dot(19, 32, 3.5, gold, ink, 1.5))),
    quill: coin('#8c3d29', '#dd8751',
      pair(path('M10 16l14 9-3 9Z', '#ffbe6e')) +
      path('M24 9l6 21-6 6-6-6Z', cream) +
      light('M24 14l4.8 15.5-4.8 5Z', '#d98269')),
    static: coin('#5334a3', '#8b66d8',
      path('M16 27a6 6 0 0 1 1-12q7-11 13 0a6 6 0 0 1 2 12Z', '#c3d8fa') +
      light('M12 22q-1-5 6-5 3-6 8-4-5 1-6 6-5-1-8 3Z', '#fff') +
      path('M24 18h7l-5 7h5L19 38l3-10h-5Z', gold, ink, 1.6)),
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
      path('M9 29q6 1 10-9c4-12 20-10 19 3-5-7-11-2-8 3q2 4 8 2-8 14-29 1Z', '#79f7f2') +
      light('M13 30q6 0 10-10-2 11 11 10-9 7-21 0Z', '#1a8fea') +
      line('M22 19q5-8 12-2', '#fff', 3)),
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
      path('M10 20q14-15 28 0-1 15-14 16Q11 35 10 20Z', '#661c36') +
      path('M10 20q14-15 28 0l-6 7-2-10-6 8-5-8-2 10Z', '#fcffe9', ink, 1.5) +
      path('M13 29l5 2 3-5 3 5 4-5 2 5 5-2q-10 14-22 0Z', '#cdf7ff', ink, 1.5))
  }));
})();

function ideaTokenIcon(id) {
  return ideaTokenArt.get(id) || '';
}
