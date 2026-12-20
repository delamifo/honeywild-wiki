// Original, scalable concept drawings. All face details share a 106-unit decal plane.
function ideaBeeArt(id, flat = false) {
  const ink = '#241925', cream = '#fff4cd', pink = '#fa6376', gold = '#ffd347';
  const path = (d, fill='none', w=3.5, stroke=ink) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const oval = (x,y,rx,ry,fill,stroke='none',w=3) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const dot = (x,y,r,c,s) => oval(x,y,r,r,c,s);
  const pair = part => part + '<g transform="translate(188 0) scale(-1 1)">'+part+'</g>';
  const arc = (d,w=4,c=ink) => path(d,'none',w,c);
  const eye = (x,y,r=8,c=ink) => oval(x,y,r,r*1.3,c) + dot(x-2,y-4,r*.34,'white');
  const eyes = pair(eye(68,96));
  const cheeks = pair(oval(60,111,8,4.5,'#fa7770'));
  const happy = path('M78 113Q94 118 110 113Q107 134 94 134Q81 133 78 113Z','#511d31') +
    path('M83 124Q94 117 105 124Q94 140 83 124',pink,0);
  const grin = arc('M84 116Q94 128 105 115');
  const brow = pair(arc('M54 80L80 91',6));
  const angry = pair(eye(70,98,8))+brow;
  const sharp = color => pair(path('M54 85L84 97Q67 120 54 85Z',color)+oval(68,97,2.5,5,ink));
  const star = (x,y,r,c=gold) => `<g transform="translate(${x} ${y}) scale(${r/10})">${path('M0 -12L3 -3L11 0L3 3L0 12L-3 3L-11 0L-3 -3Z',c,2)}</g>`;
  const curl = arc('M77 119Q99 126 111 111M107 111L115 112');
  const bolt = path('M122 57L112 80H123L117 97L142 71H130L139 57Z',gold,3);
  const cloud = color => path('M52 68C18 67 29 40 47 43C46 21 75 16 86 32C100 7 136 20 134 40C163 33 172 68 146 68Q134 80 117 68Q99 84 82 70Q66 80 52 68Z',color)
    + arc('M54 40Q64 23 79 36M96 31Q107 20 119 30',4,'#fff')
    + path('M38 57Q54 65 69 54Q78 69 94 59Q109 70 121 53Q137 68 154 55Q149 70 135 65Q123 73 116 64Q98 80 81 65Q63 77 38 57','#6871c6',0);
  const petals = Array.from({length:5},(_,i)=>`<g transform="rotate(${i*72} 54 54)">${oval(54,40,13,15,'#fb2938','#6d1923',2.5)+arc('M48 33L50 30',3,'#ff9c71')}</g>`).join('');
  const drop = path('M94 10C92 26 72 32 72 48A22 22 0 0 0 116 48C116 33 102 27 94 10Z','#21adf7')+
    arc('M80 48Q81 42 88 36',5,'#f2ffff')+arc('M91 61Q102 62 107 54',5,'#96f2ff');
  const helm = path('M34 77L41 58Q45 34 94 34Q142 34 148 58L154 77Z','#7792af')+
    path('M37 64H151L154 77H34Z','#c0d3df')+arc('M94 36V61',9,'#d2ebff')+
    [52,72,94,116,136].map(x=>dot(x,70,2.3,ink)).join('');
  const heart = path('M94 116C82 102 69 119 94 132C119 119 106 102 94 116Z','#df244e',3);
  const quills = Array.from({length:7},(_,i)=>`<g transform="rotate(${i*24-72} 94 99)">${path('M81 64L94 10L107 64Z',cream)+path('M86 44L102 44L105 56H83Z','#683a3b',0)}</g>`).join('');
  const fin = path('M74 50Q74 22 118 9Q100 28 126 46Z','#3888ae')+arc('M82 41Q88 28 102 21',4,'#97ebfd');
  const band = c => path('M36 67Q94 59 152 67L150 80Q94 73 38 80Z',c);
  const sleepy = pair(arc('M55 94Q67 107 79 94M53 97L58 96',5));
  let face, accent, behind='', color, side;
  switch (id) {
    case 'barb':
      color='#ff8655'; side='#c13033';
      face=angry+curl+pair(arc('M52 110L62 115',3,'#a5252d'));
      accent=path('M38 70Q18 63 10 27Q26 42 54 44Z',cream)+path('M24 51L37 43L44 44L30 58Z',ink,0);
      break;
    case 'poppy':
      color='#ffd233'; side='#ef8d18'; face=eyes+cheeks+happy+pair(dot(70,111,1.6,'#982e2e'));
      accent=path('M44 60Q23 38 11 69Q28 76 44 60Z','#83bb38')+petals+dot(54,54,10,ink)+dot(51,50,2,cream);
      break;
    case 'pebble':
      color='#b3aaa4'; side='#716565'; face=pair(arc('M55 92H80',7))+arc('M77 124L85 118H105L112 124',5)+path('M95 57L89 72L97 74L92 84L104 70L98 67L103 57Z','#706173',0);
      accent=path('M33 73L43 48L76 34L93 48L87 71Z','#998a81')+path('M94 46L117 32L144 43L152 70L107 72Z','#c6bdb0')+arc('M110 48L119 40L137 48',4,cream);
      break;
    case 'whistle':
      color='#ffe89c'; side='#d18a23'; face=pair(eye(68,91,6))+pair(dot(62,111,10,'#ff9962'))+
        path('M86 107Q102 104 104 115L123 117V130L100 127C75 139 71 111 86 107Z','#efa721')+dot(89,118,5,ink)+arc('M107 119H119',2,cream);
      accent=band('#36b095')+star(94,69,10);
      break;
    case 'dew':
      color='#79ebeb'; side='#259ec4'; face=pair(eye(67,98,11,'#123d62')+dot(72,102,3,'#9bffff'))+grin;
      accent=drop; break;
    case 'buckler':
      color='#699bce'; side='#364a8b'; face=sharp(cream)+path('M44 109L94 123L144 109L141 136L94 150L47 136Z','#a3b8cd')+arc('M94 126V143',5,cream);
      accent=helm; break;
    case 'match':
      color='#ffab5b'; side='#dd4435'; face=eye(68,96)+arc('M107 99L120 92L131 97',5)+curl+pair(dot(60,111,3,'#ab3526'));
      accent=path('M84 62L96 23L105 26L97 64Z',cream)+path('M88 42C65 30 96 18 91 4Q114 16 111 29L120 21Q124 54 88 42Z','#ff481d')+path('M93 39Q88 34 101 20Q102 32 110 34Q108 43 93 39Z',gold,0); break;
    case 'skipper':
      color='#7ee0f6'; side='#1561b8'; face=eyes+curl+pair(arc('M51 113L61 108M56 119L66 114',3,'white'));
      accent='<g transform="rotate(-11 94 62)">'+path('M53 61C19 13 80 43 107 27C135 13 157 42 131 59Z','white')+path('M53 54H133L142 70H46Z','#29509f')+star(95,57,9)+'</g>';break;
    case 'pepper':
      color='#f64b39'; side='#aa2634'; face=sharp(gold)+pair(oval(59,112,9,6,'#b71f2a'))+arc('M81 119L88 115L94 120L100 115L107 119');
      accent=path('M51 59Q57 43 84 41Q75 17 106 12L110 23Q91 25 99 41Q129 40 140 59L115 58L108 71L93 56L71 68L75 56Z','#82ca39')+arc('M88 36Q84 24 101 18',3,'#daff77');break;
    case 'courier':
      color='#9ac5fb'; side='#3a5ca6'; face=eyes+grin+pair(arc('M52 109L65 111',4,'#faf1cc'));
      accent=path('M43 61L38 34Q94 15 150 34L145 63Z','#374986')+path('M41 58H145L126 74H46Q26 72 41 58Z','#23325c')+path('M73 35H115V59H73Z',cream)+arc('M74 37L94 51L114 37',2.5);break;
    case 'thimble':
      color='#ffe2d3'; side='#d58895';face=sleepy+grin+cheeks;
      accent=path('M56 61L63 21Q94 13 125 21L132 61Z','#bccadd')+path('M51 57H137V69H51Z','#e2f1ff')+
        [31,43].map(y=>[75,88,101,114].map(x=>dot(x,y,3,'#62708c')).join('')).join('')+arc('M58 65C17 70 29 24 45 43Q52 59 24 78',5,'#fa669f');break;
    case 'fencer':
      color='#e7e1d5'; side='#8892b0';face=path('M47 78Q94 58 141 78L136 120Q94 156 52 120Z','#454058')+pair(arc('M58 91L80 99',6,cream))+[76,88,100,112].map(x=>arc('M'+x+' 112v12',3,'#9fabbe')).join('');
      accent=path('M135 75L176 9L146 81Z',cream)+arc('M129 70L152 85',6,gold)+dot(176,10,5,gold,ink);break;
    case 'mantis':
      color='#9bdb69';side='#398f55';face=sharp('#feff90')+arc('M85 117L94 122L103 117')+pair(arc('M54 111L63 116',3,'#377658'));
      accent=pair(path('M95 68Q60 28 32 28Q33 74 95 68Z','#5dbb45')+arc('M46 41L84 64',3,'#d7f174'));break;
    case 'porcupine':
      color='#cf8849';side='#814132';face=pair(eye(67,100,6)+arc('M58 84L76 79'))+oval(94,117,11,8,ink)+arc('M86 132Q94 124 102 132');behind=quills;accent=pair(path('M42 129L22 90L47 106Z',cream));break;
    case 'squall':
      color='#7975bc';side='#46458a';face=sharp('#feea64')+arc('M84 122L91 117L98 121L104 116',5);
      accent=cloud('#a7b3d3')+'<g transform="translate(-3 16) scale(.8)">'+bolt+'</g><g transform="translate(-51 21) scale(.73)">'+bolt+'</g>';break;
    case 'lantern':
      color='#f7b542';side='#a15426';face=pair(oval(69,100,10,9,ink)+dot(68,99,5,'#fff484')+arc('M56 93H82',4))+grin;
      accent=band('#7c422b')+path('M74 43L94 22L114 43L110 70H78Z','#7e4825')+path('M81 43H107L104 65H84Z',gold)+star(94,53,8,cream)+dot(94,20,6,gold,ink);break;
    case 'ribbon':
      color='#ff91ad';side='#bd466e';face=pair(eye(69,98)+arc('M55 92L61 96'))+heart+pair(oval(58,110,7,4,cream));
      accent=pair(path('M95 53C46 10 42 21 51 59L45 77L84 66Z','#f73767')+arc('M64 46L86 56',4,'#ffb4c7'))+dot(94,57,13,'#ff7495',ink);break;
    case 'drowsy':
      color='#b6aeff';side='#7062ba';face=sleepy+oval(93,119,8,10,ink)+pair(oval(57,110,8,4,pink))+oval(110,121,13,13,'#d3faff','#6d69ae')+dot(105,117,4,'white');
      accent=path('M41 65Q71 -26 161 51Q137 39 134 66Z','#5d4fa5')+band('#fff1d2')+dot(162,51,13,cream,ink)+star(94,43,9);break;
    case 'demon':
      color='#f12532';side='#990f2f';face=sharp(gold)+brow+happy+pair(path('M79 115L89 116L85 124Z',cream,1));
      accent=pair(path('M45 73Q20 22 63 13Q45 33 82 54Z','#ff9e38')+path('M42 51Q55 52 66 44L81 55L45 72Z',cream,2)+arc('M44 38L46 31',4,'#fff6b8'));break;
    case 'nimbus':
      color='#55d5fe';side='#257ad1';face=pair(path('M51 92Q64 78 83 105Q64 96 53 102L61 94Z',ink,2))+happy;
      accent=cloud('#f2f4ff')+'<g transform="translate(24 9)">'+bolt+'</g>';break;
    case 'siren':
      color='#4fe7ce';side='#138ba5';face=pair(eye(68,98)+arc('M54 86L62 92L61 84')+dot(56,112,4,cream)+dot(65,116,2,cream))+oval(94,117,10,14,ink)+oval(94,124,6,4,pink);
      accent=pair(path('M46 73L14 56L20 80L12 87L31 105L24 114L44 123Z','#f87e7c')+arc('M42 90L25 75M42 105L30 96',3,'#ffe491'))+dot(94,64,9,cream,ink);break;
    case 'taffy':
      color='#ffc278';side='#cc5561';face=pair(dot(68,97,14,'#fff2bb',ink)+arc('M66 109C45 92 77 78 77 97C78 109 57 104 66 94L70 96',4,'#ed5568'))+happy;
      accent=pair(path('M43 81L10 62L17 84L7 92L19 104L10 126L43 107Z','#fb567c')+arc('M25 81L40 94L25 106',4,'#fff1c4'))+band('#ff6881')+arc('M66 64L57 75M96 62L84 74M123 64L113 74',7,cream);break;
    case 'eclipse':
      color='#44325c';side='#281936';face=dot(70,97,15,gold)+dot(73,95,12,'#372246')+star(120,96,12,cream)+arc('M86 119Q96 124 103 116',4,cream)+pair(dot(55,114,2,gold));
      behind=Array.from({length:12},(_,i)=>`<g transform="rotate(${i*30} 94 87)">${path('M80 34L94 3L108 34Z',gold)}</g>`).join('')+dot(94,87,68,'#ffad35',ink)+dot(94,87,62,'#40214a',cream);
      accent=dot(94,51,27,gold,ink)+dot(98,49,22,ink)+star(116,35,7,cream);break;
    case 'leviathan':
      color='#3f9bc1';side='#244986';face=sharp('#88ffff')+path('M56 113L70 117L77 112L86 120L95 114L104 120L113 112L120 117L132 113Q95 162 56 113Z',cream)+pair(arc('M49 103L57 109M51 96L58 102',3,'#1c4663'));
      accent=fin+pair(path('M44 80L14 68L29 90L21 99L44 109Z','#488dd7'));break;
    default: return '';
  }
  const front = `<rect x="41" y="54" rx="${flat?6:15}" width="106" height="96" fill="${color}" stroke="${ink}" stroke-width="4"/>`;
  const wings = path('M76 61C19 42 41 3 57 10Q91 14 111 59Z','#c7e4ff')+
    path('M102 57C104 35 164 -12 183 15C200 41 146 60 102 57Z','#d4f1ff')+
    path('M119 56Q185 23 193 48Q194 72 127 72Z','#b5ddff')+
    arc('M125 48L164 23M140 39L148 23M64 26L84 45',3,'#7eb0de')+
    arc('M145 21Q165 10 175 16M50 24Q52 16 60 18',4,'white');
  const body = path('M46 61Q72 37 89 37H156Q178 37 178 59V108Q178 137 138 148L120 86Z',side,4)+
    path('M66 48L82 39H133Q145 38 151 45L137 53Z',color,0)+
    path('M113 53L139 37H150L138 52Q166 50 165 73L164 126L153 135V76Q153 53 126 55Z',ink,0)+
    path('M145 90L178 72V95L144 113Z',ink,0)+front+
    path('M45 117Q49 140 71 140H124Q142 140 143 115V134Q143 147 130 147H58Q45 147 45 132Z','#351136',0).replace('<path','<path opacity=".16"')+
    arc('M50 80Q49 62 68 63',5,'#fff2c4')+dot(76,63,2.4,cream);
  const feelers = pair(arc('M79 55Q79 28 61 24',6)+dot(60,23,7,'#53303a',ink)+dot(58,21,2.5,cream));
  return `<svg class="idea-bee-art" aria-hidden="true" viewBox="${flat?'34 44 120 116':'0 0 202 168'}" stroke-linecap="round" stroke-linejoin="round">${flat?front+face:behind+wings+body+feelers+face+accent}</svg>`;
}
