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

  const place = (x, y, scale, shape) =>
    `<g transform="translate(${x} ${y}) scale(${scale})">${shape}</g>`;
  const glint = (x, y, r, color = cream) =>
    place(x, y, r / 5, light('M0-6Q1-1 5 0Q1 1 0 6Q-1 1-5 0Q-1-1 0-6Z', color));
  const heart = color => path('M0 11C-6 6-13 2-12-5Q-10-14 0-8Q10-14 12-5C13 2 6 6 0 11Z', color) +
    line('M-8-4q.5-3 3-3', cream, 2.4);
  const moon = path('M2-12A12 12 0 1 0 12 3Q-4 5 2-12Z', '#fff2ad') +
    light('M-10-2Q-8 9 8 6Q-7 17-10-2Z', '#feaf4a');
  const star = path('M0-13 4-5 13-4 6 3 8 12 0 8-8 12-6 3-13-4-4-5Z', gold) +
    light('M0-10 0 0-9-3-3-3Z') + light('M0 0 6 9 0 6-6 9Z', '#fe8e39');
  const flake = color => {
    const arms = Array.from({ length: 6 }, (_, i) =>
      `<g transform="rotate(${i * 60})">${line('M0 0V-12M-3-10l3 3 3-3', color, 2.5)}</g>`);
    return arms.join('') + dot(0, 0, 3.2, '#4fc9ef', color, 1.8);
  };
  const crest = path('M-13 5Q-7 0-6-4Q-1-15 9-9Q14-6 11-2Q5-6 4 0Q3 5 11 6Q4 14-13 5Z', '#39c9f8') +
    light('M-8 3Q-1 0-1-4Q1-10 7-8Q1-8 0-2Q-1 3-8 3Z', '#fff') +
    light('M-7 6Q-1 6 1 0Q1 6 7 6Q1 10-7 6Z', '#2464d1');
  const cloud = path('M14 24a5 5 0 0 1 0-10 7 7 0 0 1 13-1 5 5 0 0 1 8 3 4 4 0 0 1 0 8Z', '#effdff') +
    light('M11 19q5 3 10 0 10 5 16 0l-2 4H14Z', '#9cb2ef');
  const note = fill => path('M-1 5V-10L8-7V-1L2-4V6C2 13-10 14-9 8Q-8 4-1 5Z', fill) +
    line('M-6 8l2-1', '#fff', 1.6);
  const charm = (base, accent, gem, pips) =>
    coin(base, accent,
      pair(path('M21 21Q19 13 9 14Q8 19 13 21Q10 26 19 28Z', cream)) +
      place(24, 21, .83, heart(gem)) +
      Array.from({ length: pips }, (_, i) =>
        dot(24 + (i - (pips - 1) / 2) * 6, 34, 2.4, gold, ink, 1.4)).join(''));

  return new Map(Object.entries({
    jackpot: coin('#133f49', '#357868',
      outlined('M24 22q1 10-4 14', '#98e854', 2.3) +
      [-45,-135,135,45].map(deg => `<g transform="rotate(${deg} 24 22)">` +
        path('M24 23C10 16 17 6 24 10C31 6 38 16 24 23Z', deg===45 ? gold : '#79df5d', ink, 1.8) +
        light('M24 12Q33 10 24 20Z', deg===45 ? cream : '#bffa78') + '</g>').join('') +
      dot(24, 22, 2.9, cream, ink, 1.5) + glint(33, 11, 4)),
    wishfan: coin('#245774', '#538db3',
      outlined('M18 22q5 5 5 15', '#afe86c', 2.1) +
      Array.from({length:10},(_,i)=>`<g transform="rotate(${36*i} 19 21)">` +
        line('M19 21v-8', cream, 1.4) + line('M17 12l2 1 2-1M19 13v-2', '#fffce7', 1.8) + '</g>').join('') +
      dot(19, 21, 2.5, '#ffcd73', '#865530', 1) +
      line('M28 17l3-5m-3-1 3 1v-3m0 3 3-1M30 28l5-5m-3-2 3 2 3-1m-3 1 1-4', cream, 1.9) +
      line('M28 17l-1 1M30 28l-1 1', '#ffbc52', 2.6)),
    teatime: coin('#205069', '#478ba0',
      line('M12 16c-3-3 4-3 3-6M17 15q2-1 2-3', cream, 2.1) +
      outlined('M30 22C42 12 41 30 31 30', '#ff8972', 2.5) +
      path('M19 19Q16 20 15 24Q13 23 13 19H7C11 22 9 29 15 30Q17 36 24 36C35 36 37 24 29 19Z', '#f63742') +
      light('M17 31Q30 36 32 24Q35 35 24 35Q19 35 17 31Z', '#ba183e') +
      dot(24, 13, 2.6, gold, ink, 1.7) +
      path('M16 19Q24 10 32 19Q24 21 16 19Z', '#ff7465', ink, 1.7) +
      line('M17 19q7 1.5 14 0', gold, 1.6) +
      line('M19 23q-2 2-1.5 4', '#ffccaf', 2) + glint(25, 27, 4, cream)),
    snowball: coin('#164080', '#407cc3',
      line('M12 16h10M9 22h12M13 28h8', '#95efff', 2.7) +
      dot(27, 24, 11.6, '#77d4ff', ink) + dot(25, 22, 9.5, '#fff') +
      line('M18 24q0 6 7 6t6-6q-1-4-6-3', '#afddff', 2.5) +
      dot(11, 29, 1.9, '#fff') + dot(16, 33, 2.8, '#b7efff') + glint(33, 15, 4)),
    moonmoth: coin('#231644', '#59418f',
      pair(line('M24 18q-1-6-5-8', cream, 1.8)) +
      pair(path('M23 22Q9 23 14 31Q18 32 17 37Q22 34 23 23Z', '#b69bff', ink, 1.6)) +
      pair(path('M24 20Q14 9 9 13Q7 24 13 27L23 24Z', '#b9a2ff', ink, 1.8)) +
      pair(light('M11 15Q16 16 22 22L14 25Q10 22 11 15Z', '#4b388c')) +
      pair(light('M15 16a3.7 3.7 0 1 0 4 5q-5 1-4-5Z')) +
      pair(dot(17.5, 29, 1.6, cream)) +
      path('M21 21Q24 16 27 21L24 33Z', '#ffdd83', ink, 1.6) + dot(24, 18, 3, cream, ink, 1.6)),
    skipcoal: coin('#721537', '#c7353f',
      line('M9 22q3 0 7 11 1-7 6-10', '#ffbf40', 2.8) +
      path('M17 16 26 10 34 14 37 22 30 30 20 27Z', '#ff4c19') +
      light('M19 17 26 12 27 18 23 22Z M29 13 33 16 35 21 29 19Z M25 24 30 21 34 22 30 28Z', '#612536') +
      line('M22 26 24 22 28 19 27 14M28 19l5 2', gold, 2.1) +
      glint(14, 15, 4) + glint(24, 34, 3.5, gold) + dot(19, 10, 1.4, cream)),
    bean: coin('#135d43', '#339c68',
      outlined('M24 33q-6-8 1-15 4-5 8-2 4 4-2 6', '#b9f346', 2.6) +
      path('M24 20Q11 22 12 10Q25 9 24 20Z', '#93ea46') +
      line('M16 13l5 4', '#e9ff9d', 1.8) +
      path('M23 35Q13 37 11 29C9 22 17 20 20 25L19 28 23 30Z', '#f7a94b') +
      path('M25 35 24 31 28 29 27 26C35 19 42 32 29 35Z', '#ffc569') +
      line('M14 28q0-2 2-2M31 27h1', cream, 2.2)),
    ferry: coin('#173776', '#2574bf',
      dot(24, 23, 13.5, '#85f7ff', ink) + dot(24, 23, 11.6, '#2da7f5') +
      line('M14 20q1-5 7-7', '#fff', 2.9) + line('M26 34q5-1 8-6', '#efbeff', 2.5) +
      path('M24 15Q17 23 17 26a7 7 0 0 0 14 0Q31 23 24 15Z', gold) +
      light('M20 29Q26 31 29 25Q29 33 20 29Z', '#ff8f20') +
      line('M21 25l2-3', cream, 2.2) + glint(33, 14, 4.5) + dot(12, 31, 1.8, '#fff')),
    verdant: coin('#155641', '#2aae80',
      path('M15 28Q10 15 34 10Q36 33 18 31Z', '#b1ed45') +
      light('M17 28Q20 21 32 13Q30 27 17 28Z', '#50bd4e') +
      line('M13 34 28 18', ink, 2) +
      outlined('M9 24h7l3-6 5 12 5-6h10', cream, 2.3)),
    nectar: flower('#aa501d', '#fb952f', '#fff0a8'),
    bubbleboost: coin('#193d99', '#167ebc',
      dot(24, 23, 12, '#5fe2ff', ink) + dot(25, 21, 9.5, '#2185e7') +
      line('M15 20q1-4 5-5', '#fff', 2.8) +
      path('M16 24l8-10 8 10h-5v7h-6v-7Z', cream, ink, 1.6) +
      dot(35, 13, 3.4, '#93ffff', ink, 1.5) + dot(12, 31, 2.5, '#93ffff', ink, 1.4)),
    peace: coin('#258279', '#67dba0',
      dot(24, 23, 12.5, gold, ink) + pair(line('M15 21q2-5 5 0', ink, 2.3)) +
      line('M18 26q6 9 12 0', ink, 2.5) + pair(dot(15, 25, 1.7, '#ff8170')) +
      glint(33, 13, 5)),
    embrace: coin('#912855', '#ee6d7f',
      place(24, 23, 1, heart('#ff6d9a')) +
      pair(path('M10 19q-4 11 10 14q4 0 2-5l-7-4q2-3-1-4Z', cream)) +
      pair(line('M15 24l2 2', '#f09454', 2))),
    dash: coin('#714093', '#ad70d2',
      line('M12 16h6M9 22h7M12 28h5', cream, 2.4) +
      path('M14 35 23 23H17L24 11H37L26 21H33Z', gold) +
      light('M21 21 25 13H32Z')),
    relay: coin('#216380', '#45a2ad',
      line('M11 18h6M10 24h4M30 28h6M29 33h4', '#b8fff9', 2.3) +
      path('M12 32 29 10Q32 8 36 15L19 37Q14 37 12 32Z', '#ff8846') +
      path('M18 24l7-9 7 5-7 9Z', gold, ink, 1.6) +
      line('M16 31 30 13', cream, 1.8) + glint(35, 22, 3.5)),
    downpour: coin('#183873', '#4365c4',
      pair(outlined('M17 22l-5 8M23 23l-4 12', '#68edff', 2.5)) + cloud),
    citrus: coin('#2b7049', '#77bf5d',
      dot(23, 19, 10, cream, ink) + dot(23, 19, 7.5, '#ff9c2a') +
      line('M23 11v16M16 15l14 8M16 23l14-8', cream, 1.6) +
      path('M11 22Q20 27 31 19Q43 17 34 27L23 32Q28 35 32 31Q31 39 20 36Q10 32 23 27Q11 31 11 22Z', gold)),
    purple: flower('#53278f', '#8053d1', '#d9a4ff'),
    zest: coin('#a54316', '#ff8337',
      path('M10 29Q15 13 30 16Q37 19 38 27Q28 40 14 33Z', '#ffe955') +
      line('M15 28q2-6 7-7', '#fff', 2.8) +
      path('M24 16Q23 8 12 10Q16 19 24 16Z', '#87dc52') +
      glint(32, 14, 6) + glint(28, 27, 4)),
    honey: coin('#954414', '#d87021',
      path('M24 9Q14 20 14 26a10 10 0 1 0 20 0Q34 20 24 9Z', gold) +
      light('M31 24Q31 34 17 29Q26 41 31 29Z', '#f59127') +
      line('M18 25q0-2 3-6', cream, 3) + glint(29, 29, 3.8)),
    boulder: coin('#713649', '#bf705e',
      line('M11 17h8M9 23h6M12 29h6', '#ffd29f', 2.4) +
      path('M15 24 19 15 28 12 36 17 39 25 34 34 23 36 16 31Z', '#bea599') +
      light('M18 24 21 16 28 14 34 17 25 19Z', cream) +
      light('M17 26 24 30 33 26 36 21 37 25 33 32 24 34 18 30Z', '#76556c') +
      line('M33 18l-5 5 1 3-5-1', '#715265', 2)),
    oyster: coin('#253776', '#3785c3',
      path('M15 29Q4 17 13 15Q15 9 20 12Q24 6 28 12Q33 9 35 15Q44 17 33 29Z', '#f6bcfa') +
      pair(line('M14 16l8 10M20 13l3 10', '#ad5ead', 2)) +
      path('M10 27Q24 21 38 27Q25 47 10 27Z', '#ffacdb') +
      line('M13 28q11 6 22 0', '#fff6b8', 2.4) +
      dot(24, 24, 7.2, '#c2d5ff', ink) + dot(22, 22, 4.7, '#fff') + glint(31, 17, 4)),
    crescent: coin('#322162', '#7444b1',
      place(23, 22, 1, moon) + glint(30, 15, 5, gold) +
      outlined('M11 30Q29 36 38 18', '#e9bfff', 2.5) + glint(36, 22, 3)),
    moonbeam: coin('#27236c', '#5340a2',
      light('M25 14 10 29 18 37 34 21Z', '#a087ff') +
      line('M24 18 12 30M29 22 17 34', '#fff1ac', 2.5) +
      place(30, 16, .68, moon) + glint(17, 30, 6)),
    snowflake: coin('#194397', '#3685d4',
      place(24, 23, 1.1, flake('#efffff'))),
    rays: coin('#17567d', '#3e86b9',
      outlined('M24 10v26M12 16l24 14M12 30l24-14', cream, 2.5) +
      path('M17 19 24 15 31 19 31 27 24 31 17 27Z', '#78f6ff') +
      light('M24 17v12l5-3v-6Z', '#7b7ef4') + glint(23, 22, 4)),
    shard: coin('#55349a', '#b750d0',
      path('M15 27 26 9 34 17 29 34 18 37Z', '#96f6ff') +
      light('M18 27 26 12 23 25Z') +
      light('M18 29 24 26 32 18 28 33 19 35Z', '#4988ed') +
      light('M24 26 28 33 19 35Z', '#bf9dfc') +
      glint(14, 17, 4) + glint(34, 30, 3)),
    night: coin('#171739', '#462e83',
      dot(24, 23, 12, '#251649', '#c693ff', 2.3) +
      line('M24 8v5M9 23h5m20 0h5M24 33v5', '#ffd6ff', 2.4) +
      place(23, 23, .72, moon) + glint(28, 19, 3.6)),
    evil: coin('#2e0d38', '#721c62',
      dot(24, 23, 12, '#270f30', '#ff527b', 2.3) +
      path('M12 23Q24 9 36 23Q24 37 12 23Z', '#ff8791') +
      path('M24 16Q17 23 24 30Q31 23 24 16Z', '#291137', ink, 1.3) +
      line('M24 8v5M9 23h5m20 0h5M24 33v5', '#ffdf95', 2.4) + dot(22, 21, 1.5, '#fff')),
    circuit: coin('#6c3419', '#b3651f',
      line('M24 11 35 17V29L24 35 13 29V17ZM13 17 24 23 35 17M24 23v12', '#ffe582', 2.5) +
      pair(dot(13, 17, 3.5, '#fe962c', ink, 1.7)) + dot(24, 35, 3.5, '#fe962c', ink, 1.7) +
      path('M18 20 24 16 30 20V26L24 30 18 26Z', gold) + glint(23, 22, 3)),
    hex: coin('#b25320', '#fb993d',
      path('M20 9h8v6h7v5H13v-5h7Z', cream) +
      path('M12 27h24v5H12Z', '#c6b7e9') +
      path('M18 19 24 16 30 19V26L24 29 18 26Z', gold) +
      line('M22 20l2-1', '#fff', 2) +
      pair(line('M15 32v3', gold, 3.4)) + dot(24, 35, 2.7, gold, ink, 1.4)),
    chain: coin('#58378c', '#8e53c3',
      outlined(chain, gold, 3.5) + outlined('M19 28l10-10', cream, 2.8) +
      glint(14, 16, 5) + glint(34, 29, 4)),
    crimson: coin('#810d3e', '#e73c56',
      path('M24 8 28 16 36 12 33 21 39 25 31 27 32 36 24 31 16 36 17 27 9 25 15 21 12 12 20 16Z', '#ff5635') +
      light('M24 12 27 21 34 23 27 25 24 33 21 25 14 23 21 21Z', gold) + glint(24, 23, 5)),
    symphony: coin('#165359', '#289b96',
      path('M17 27V14L35 10V28C35 34 24 35 24 29Q24 24 31 25V18L21 20V30C21 36 10 37 10 31Q10 26 17 27Z', '#c4aeff') +
      line('M20 16l12-3M13 31l2-1M27 29l2-1', '#fff', 1.9) +
      glint(12, 19, 3.4, gold) + glint(32, 34, 3, gold)),
    breaker: coin('#103769', '#2663bb',
      place(23, 24, 1.14, crest) +
      path('M19 16Q21 9 29 12Q37 11 37 19Q36 23 32 19Q30 24 27 18Q23 15 19 16Z', '#fff') +
      dot(13, 16, 2.3, '#90fcff') + dot(15, 11, 1.3, '#fff')),
    foam: coin('#16577e', '#30aaba',
      path('M10 25Q9 21 15 21Q12 15 20 15Q22 9 28 15Q35 13 33 21Q41 21 38 27Q35 36 16 33Z', '#fff') +
      light('M11 25q6 4 11 0 7 4 15 0-5 11-20 7Z', '#52dafe') +
      line('M16 28q5 4 14 1', '#2981d3', 2.2) +
      dot(13, 13, 2.5, '#e1ffff', ink, 1.5) + dot(35, 12, 1.7, '#c6ffff')),
    ebb: coin('#112e60', '#3270ac',
      line('M12 29q4 4 8 0t8 0 8 0M16 34q3 2 7 0t8 0', '#75ecff', 2.8) +
      path('M35 25Q26 19 20 22L20 27 10 19 20 10V15Q35 12 35 25Z', cream) +
      light('M19 18Q26 15 31 20Q25 18 19 20Z', '#6ee6ff')),
    wishstar: coin('#4e3782', '#a047ae',
      line('M10 28l10-6M13 34l11-8M20 36l8-6', '#ffb2d8', 2.4) +
      place(27, 20, .92, star) + glint(13, 16, 3.5) + glint(32, 33, 3)),
    orbit: coin('#232057', '#4343a1',
      line('M10 31C0 21 33 4 38 14', '#f798e6', 3) +
      dot(24, 23, 10.3, '#7268ed', ink) + line('M17 21q1-4 5-5', '#d2caff', 2.8) +
      outlined('M10 30C15 39 44 20 38 14', cream, 2.6) +
      place(33, 23, .48, star)),
    twinkle: coin('#752f73', '#d45f9e',
      path('M19 11Q21 20 29 23Q21 26 19 36Q16 26 9 23Q16 20 19 11Z', gold) +
      glint(19, 23, 5) + glint(31, 15, 5) + glint(33, 29, 5, '#a3ffff')),
    snowstorm: coin('#15366f', '#3b69a2',
      place(2.4, .5, .9, cloud) + place(24, 29, .68, flake('#efffff')) +
      line('M15 25l-3 5M36 25l-3 5', '#92f5ff', 2.2)),
    comet: coin('#24195c', '#5748ac',
      path('M11 25 28 10 26 17 38 12 33 22 38 21 26 34Z', '#6499fd') +
      light('M16 26 25 17 24 22 34 15 26 29Z', '#82ffff') +
      dot(20, 28, 8.6, '#2da7d9', ink) + place(20, 28, .53, flake('#fff'))),
    cold: coin('#204485', '#4b85c4',
      path('M12 17 24 11 36 17V30L24 36 12 30Z', '#85efff') +
      light('M24 23 35 18V29L24 35Z', '#4571df') +
      line('M12 17 24 23 36 17M24 23V35', ink, 2) +
      path('M18 22Q12 30 18 31Q24 31 18 22Z', gold, ink, 1.4) +
      glint(24, 15, 4) + glint(32, 26, 3)),
    wind: coin('#185878', '#3698be',
      outlined('M12 18h11a4 4 0 1 0-4-4M9 24h24a4 4 0 1 0-4-4M14 30h11a3 3 0 1 1-3 3', '#affbff', 2.6) +
      glint(33, 31, 3.6)),
    charm1: charm('#a44258', '#de777e', '#ff9db7', 1),
    charm2: charm('#7d335f', '#c74985', '#ff5080', 2),
    charm3: charm('#562669', '#8e3d99', '#ed2966', 3),
    heartlink: coin('#8e2665', '#c74f99',
      place(17, 26, .71, heart('#fe5e94')) +
      place(31, 20, .71, heart('#ffaabc')) + outlined('M20 25l8-4', cream, 2.3)),
    bell: coin('#18503e', '#319965',
      dot(24, 33, 4, '#ec852c', ink) +
      path('M11 31q4-3 4-9a9 9 0 0 1 18 0q0 6 4 9Z', gold) +
      line('M16 28h16M19 23q0-4 2-5', cream, 2.5) +
      pair(path('M24 12Q12 4 15 16Q17 19 24 14Z', '#ee364c', ink, 1.6)) +
      dot(24, 13, 3, '#ff6062', ink, 1.6)),
    carol: coin('#872443', '#db4d54',
      place(22, 23, 1.1, note('#ffde56')) +
      path('M12 15Q14 5 24 11Q31 12 34 19L28 21Q26 13 12 15Z', '#f94148', ink, 1.6) +
      outlined('M12 16q5-4 13-1', '#fff', 3.3) + dot(34, 20, 3, cream, ink, 1.6) +
      glint(31, 29, 5)),
    resonance: coin('#6c311b', '#c76829',
      pair(line('M14 13Q5 23 14 33M17 17Q12 23 17 29', '#ffe9a7', 2.3)) +
      dot(24, 30, 2.7, '#ffd35c', ink, 1.5) +
      path('M17 28q2-3 2-7a5 5 0 0 1 10 0q0 4 2 7Z', gold) +
      glint(24, 14, 4.5)),
    wish: coin('#0c5555', '#3d9983',
      path('M13 21H35V34H13Z', '#cf3147') +
      path('M11 18H37V24H11Z', '#ff5660') +
      light('M22 19H26V33H22Z', gold) + place(24, 15, .55, star) +
      glint(13, 15, 3) + glint(34, 13, 3)),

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
