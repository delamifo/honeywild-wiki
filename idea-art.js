// Pendulum portrait proportions. The face is a reusable square plane, also used
// in the hive lineup. The two bands wrap at ±48 with half-width 20 on depth 300.
function ideaBeeArt(id, flat=false, ascended=false) {
  const p=(d,c,w=0,s=ink)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const line=(d,w=3,c=ink)=>p(d,'none',w,c);
  const c=(x,y,r,f,s='none',w=1.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const g=(z,transform)=>`<g transform="${transform}">${z}</g>`;
  const pair=z=>z+g(z,'translate(100 0) scale(-1 1)');
  const wheel=(n,z,x=26,y=43)=>Array.from({length:n},(_,i)=>g(z,'rotate('+(i*360/n)+' '+x+' '+y+')')).join('');
  const white='#fffdf1',gold='#ffd649',ink='#291b36',navy='#12335b';
  const glint=(x=22,y=37)=>c(x,y,2.4,white)+c(x+5,y+5,1.05,white);
  const shine=(x,y,r=1)=>g(p('M0 -7Q1 -1 5 0Q1 1 0 7Q-1 1 -5 0Q-1 -1 0 -7',white),'translate('+x+' '+y+') scale('+r+')');
  const smile=(color=ink)=>line('M42 63Q50 73 58 63',3.6,color);
  const laugh=(color=ink,tongue='#ff7787')=>p('M39 61Q50 65 61 61Q59 75 50 75Q41 75 39 61Z',color,2,color)+p('M43 69Q51 64 57 69Q50 78 43 69',tongue);
  const grin=(color=ink)=>line('M41 65Q51 71 60 60',3.4,color);
  const pout=(color=ink)=>line('M42 68L46 64L50 67L54 64L58 68',3.5,color);
  const drop=(base,edge)=>p('M26 23C25 31 12 39 14 49C17 63 39 59 38 46C38 38 30 33 26 23Z',base,2,edge)+p('M29 36Q43 51 26 57Q31 48 29 36',edge)+line('M19 46Q19 43 23 38',3,white)+c(20,50,1,white);
  const flower=(n,a,b,center)=>wheel(n,p('M26 44C8 32 23 18 31 30Q37 39 26 44',a,1.2,b))+c(26,43,9,a)+c(26,43,6,center)+c(24,41,1.6,white);
  const gem=(a,b,d)=>p('M14 39L22 28L33 31L40 45L33 57L20 55L13 47Z',a,2,d)+p('M14 39L22 28L33 31L24 40Z',white)+p('M24 40L33 31L40 45L33 57L30 49Z',b)+p('M24 40L30 49L20 55L13 47Z',d)+shine(19,35,.77);
  const cloud=p('M5 6L5 -4L14 -13L26 -13L33 -24L52 -24L61 -16L76 -18L88 -6L99 -5L103 6L94 13L11 13Z','#bbcce5')+
    p('M5 6L5 -4L14 -13L26 -13L33 -24L52 -24L61 -16L76 -18L88 -6L99 -5L94 5L79 4L73 10L47 10L37 5L22 10Z','#f4faff')+
    p('M33 -24L52 -24L61 -16L45 -17L26 -13Z',white);
  const spark=p('M0 -25Q-1 -17 -6 -11Q-14 3 0 7Q16 3 9 -11L5 -7Q5 -16 0 -25Z','#ff5510')+p('M-3 -9Q-14 4 0 6Q10 1 2 -12L-1 -5Z',gold)+p('M0 -4Q-4 5 1 5Q6 4 0 -4',white);
  let base, stripe, eye, mouth=smile(),extra='',back='',right;
  switch(id) {
    case 'barb':
      base='#ff8267';stripe='#a62636';
      eye=p('M10 28L38 42L30 43L36 54L18 48L22 45Z','#84152d')+p('M15 33L32 41L22 39Z','#ffcab0')+p('M24 44L30 47L27 50Z',white);
      mouth=grin('#711229');break;
    case 'poppy':
      base='#ffde71';stripe='#ee5041';eye=flower(4,'#ff3341','#b0182b','#39152b');
      mouth=smile('#81311b');break;
    case 'pebble':
      base='#c1bdb5';stripe='#737379';eye=gem('#928f8b','#53545e','#37343f')+line('M29 32L25 39L29 41L26 47',1.8);
      mouth=line('M41 68L45 64H55L59 68',3.5);break;
    case 'whistle':
      base='#fff0b0';stripe='#e39924';
      eye=p('M12 32L23 34L23 38L29 38L30 35L41 40L39 46L32 45A11 11 0 1 1 12 36Z','#ffbb1b',2,'#763909')+
        c(22,45,6,'#a45213')+c(22,46,3.8,'#ffdf67')+line('M15 36L20 37',2,white);
      mouth=c(50,65,4.7,'#79441d');break;
    case 'dew':
      base='#8ce6f6';stripe='#1f94c7';eye=drop('#44cfff','#1352a7');mouth=line('M39 62Q50 73 61 62M44 70Q50 74 56 70',2.8,'#175696');break;
    case 'buckler':
      base='#90b7de';stripe='#3b568e';
      eye=p('M12 34L26 27L40 34L37 49L26 59L15 49Z','#243973',2,navy)+
        p('M14 35L26 30L38 35L35 48L26 55L17 48Z','#b7edff')+p('M26 30L38 35L35 48L26 55Z','#5282c0')+p('M26 34L32 43L26 50L20 43Z','#e7faff');
      mouth=line('M43 65H57',3.5,navy);break;
    case 'match':
      base='#ffad54';stripe='#8f3221';
      eye=c(25,45,12,'#62302a', '#40162a',2)+p('M20 34L19 30L26 29L27 35Z','#813631')+line('M23 32Q28 21 34 31',2.6,'#582129')+
        g(spark,'translate(35 29) scale(.5)')+p('M17 39L33 44L25 47L22 51Z','#ffda52')+line('M18 37L24 36',1.7,white);
      mouth=grin('#6d241e');extra=line('M47 4L53 -12',6,'#381e20')+line('M48 2L50 -5',4,'#bf6633')+g(spark,'translate(54 -13) scale(.9)')+shine(68,-19,.72)+shine(39,-24,.54);
      break;
    case 'skipper':
      base='#75d1f6';stripe='#246baa';eye=p('M10 48Q24 16 42 39Q27 29 24 48Q33 40 40 50Q27 46 21 54Z','#145490')+line('M14 44Q21 31 28 32',3,white);
      right=line('M63 44Q74 31 86 44M83 42L88 39',5,'#135086');mouth=grin(navy);break;
    case 'pepper':
      base='#ff8971';stripe='#ba2437';
      eye=p('M8 53Q22 51 22 38C24 24 42 31 37 42Q30 59 8 53Z','#e11723',2,'#751429')+
        p('M22 35L28 30L33 31Q32 24 40 23L41 27L36 29L38 37L31 34L28 37Z','#24642e')+line('M28 38L25 43',2.7,white);
      mouth=pout('#761625');break;
    case 'courier':
      base='#bedbfa';stripe='#3f69ba';
      eye=g(p('M11 33H41V54H11Z','#85afff',2.4,navy)+p('M11 54L26 41L41 54Z','#ddf1ff',1.6,navy)+p('M11 33L26 47L41 33Z',white,2,navy)+c(26,46,3,'#e44541'),'rotate(13 26 43)');
      mouth=smile(navy);break;
    case 'thimble':
      base='#dfc4e7';stripe='#86659b';
      eye=p('M12 54L17 31Q27 25 35 31L40 54Z','#e1e5fa',2,'#45476c')+p('M30 30H35L40 54H31Z','#989fbd')+p('M12 49H39V55H12Z','#aaaacc',2,'#45476c')+
        [20,26,32].map(x=>c(x,37,1.7,'#5e6191')+c(x,43,1.7,'#5e6191')).join('')+shine(19,30,.8);mouth=smile('#664479');break;
    case 'fencer':
      base='#dddff2';stripe='#61608f';eye=p('M9 22L20 28L37 49L31 53L13 34Z',white,1.8,navy)+p('M9 22L33 49L31 53L13 34Z','#7186bc')+
        line('M32 49L39 56',5,navy)+line('M24 54L38 41',6,'#734015')+line('M24 54L38 41',3,gold)+shine(15,28,.8);mouth=grin(navy);break;
    case 'mantis':
      base='#abe16e';stripe='#398e45';eye=p('M8 27Q44 32 39 55L27 45L31 45L19 40L23 51L14 47Z','#1d522d',2,'#153e25')+
        p('M10 29Q39 34 38 49L28 40Z','#53b334')+p('M17 33L31 39L24 43Z','#edff67');mouth=pout('#164426');break;
    case 'porcupine':
      base='#d89560';stripe='#774335';eye=[-20,0,20].map(a=>g(p('M26 24L31 47L26 55L21 47Z','#ffefc0',1.6,'#5d3528')+p('M21 43H31L30 38H22Z','#58322e'),'rotate('+a+' 26 53)')).join('');mouth=line('M44 68Q50 60 56 68',4,'#54342e');break;
    case 'squall':
      base='#87bfd9';stripe='#416684';eye=line('M11 36H28C43 36 42 55 29 55C19 55 18 44 26 44H31M14 45H16',6,'#174671')+line('M11 34H27C41 34 40 52 29 52C21 52 21 43 28 43H30',3,white);
      mouth=grin(navy);extra=cloud;break;
    case 'lantern':
      base='#51335e';stripe='#dd8840';eye=c(26,30,6,'none',gold,2.4)+p('M10 36L26 27L42 36L36 39L33 56H19L16 39Z','#ff9e1d',2,'#351329')+p('M19 38H33L30 53H22Z','#ffef66')+shine(26,45,1.35);mouth=smile('#ffe594');break;
    case 'ribbon':
      base='#ffb1d5';stripe='#d04a89';eye=p('M14 30L37 39L31 54L18 60L21 48L12 47Z','#dc3173',2,'#962351')+p('M12 32Q28 24 38 43L27 52Q14 53 12 32Z','#ff639d',2,'#ab245d')+p('M17 37Q26 34 35 44L25 44Z','#a62362')+line('M16 33L22 33',2,white);
      mouth=p('M50 74C27 61 47 56 50 64C53 56 73 61 50 74','#be245d');break;
    case 'drowsy':
      base='#b4ace9';stripe='#62579f';eye=p('M37 32Q15 53 40 49C32 65 9 54 13 40Q19 24 37 32Z','#654193',2,'#402866')+p('M18 45Q14 31 30 33Q20 36 18 45','#f4e3ff')+shine(36,41,.65);
      mouth=c(50,66,5,'#4c3278');break;
    case 'demon':
      base='#de3943';stripe='#531432';eye=p('M8 28Q23 37 41 39L31 55L20 52Z','#44112c')+p('M15 35L37 42Q22 61 15 35',gold)+p('M22 38L29 40L26 48Z','#491428');
      mouth=p('M34 59Q50 68 66 59Q60 78 50 78Q40 78 34 59','#53132c')+pair(p('M38 61L46 63L43 70Z',white))+p('M44 74Q50 68 56 74Q50 79 44 74','#fa687c');
      extra=pair(p('M8 7L5 -12L12 -28L16 -11L31 4Z','#fff2c2')+p('M12 -28L16 -11L31 4L19 5L10 -11Z','#dd9c47')+p('M5 -12L12 -28L16 -11Z','#f78e33'));break;
    case 'nimbus':
      base='#93e7fb';stripe='#508ed4';eye=p('M8 48Q26 20 41 46L31 44L34 50L26 45L15 51L19 45Z',navy);mouth=laugh(navy,'#fe8397');extra=cloud+p('M82 4L73 19H80L77 31L93 15H85L92 4Z',gold,1.6,'#a9651c');break;
    case 'siren':
      base='#68dfcf';stripe='#187f94';eye=p('M12 46Q5 34 16 34Q18 23 26 29Q34 23 36 34Q47 34 40 46L30 56H22Z','#ff917e',2,'#8e3452')+line('M16 37L24 48L26 32L29 48L36 37',1.8,'#ba415c')+c(26,50,6,white,'#962d54')+c(28,52,2,'#ffb9cf');mouth=c(50,66,5,navy)+c(50,68,2,'#ff91ae');break;
    case 'taffy':
      base='#ffc579';stripe='#c85a60';eye=c(26,43,15,'#ed4d6e','#aa304e')+line('M26 42C30 38 33 46 27 48C19 50 16 38 24 34C36 29 44 46 31 54',4.2,'#fff2bb')+shine(18,34,.75);mouth=laugh('#812e2a');break;
    case 'eclipse':
      base='#463c6a';stripe='#261f43';eye=wheel(10,p('M23 30L26 22L29 30Z','#ffce50'))+c(26,43,15,'#ffe774')+c(28,42,13.4,'#20162e')+shine(17,54,.9);mouth=grin('#ffe697');break;
    case 'leviathan':
      base='#4b81ae';stripe='#173865';eye=p('M8 51Q15 20 38 34Q24 34 35 46L41 49Q32 61 8 51Z','#142e65',2,navy)+p('M9 49Q19 23 39 34Q23 31 31 44Q21 39 22 48Q16 42 9 49',white)+p('M13 51Q24 46 36 51L26 54','#5ee8ff');mouth=line('M33 62Q50 77 67 62',4,navy)+line('M40 65L41 67M47 68L47 70M53 68L53 70M60 65L59 67',2,white);
      back=p('M32 10L45 -14L26 -26L42 -25L51 -20L61 -28L78 -28L59 -11L65 13Z','#1b447b');break;
    case 'marigold':
      base='#ffb56a';stripe='#ce4a28';eye=flower(9,'#ff8b16','#c34412','#ffdd58');mouth=laugh('#9d301e');break;
    case 'mason':
      base='#e6b492';stripe='#914733';eye=p('M12 34H40V53H12Z','#a54c38',1.8,'#662e26')+line('M13 43H39M21 35V42M31 44V52',2,'#f1b08a');mouth=line('M43 63H57',4,'#643023');break;
    case 'beacon':
      base='#739eda';stripe='#284c94';eye=p('M13 53L16 36Q26 21 36 36L39 53Z',gold,2,navy)+p('M10 50H42V56H10Z',navy)+line('M18 31L14 27M26 27V22M34 31L38 27',2.4,white)+shine(26,40);mouth=smile(navy);break;
    case 'clover':
      base='#c1e992';stripe='#449954';eye=wheel(4,p('M26 44C8 36 18 22 26 31C34 22 44 36 26 44Z','#269b4b',1.3,'#17522b'))+c(26,43,3.8,'#ace852')+shine(20,33,.6);mouth=grin('#1f6129');break;
    case 'wax':
      base='#ffe7ab';stripe='#ba7530';eye=p('M11 43L18 29H34L41 43L34 57H18Z','#e89021',2,'#974b17')+p('M16 43L21 34H31L36 43L31 52H21Z','#ffca55',2,'#a35824')+glint();mouth=smile('#87441c');break;
    case 'mender':
      base='#fcd1b6';stripe='#cd7982';eye=[45,-45].map(a=>g(p('M20 28Q26 24 32 28V58Q26 62 20 58Z','#fff5dc',1.6,'#983740')+p('M21 38H31V48H21Z','#ff8793')+c(26,33,1.6,'#c28773')+c(26,53,1.6,'#c28773'),'rotate('+a+' 26 43)')).join('');mouth=smile('#a54348');break;
    case 'dandelion':
      base='#a6cea2';stripe='#337964';eye=line('M23 59L26 40',3,'#2d6c41')+wheel(10,line('M26 43V31',1.8,white)+c(26,30,3.6,white))+c(26,43,5,gold,'#a57122');mouth=smile('#194c39');break;
    case 'kettle':
      base='#f7987c';stripe='#ac4650';eye=c(26,39,9,'none',navy,3)+p('M16 41L9 39L14 49L20 55H35Q41 44 33 39H20Z','#2e8291',2,navy)+line('M19 38H33',4,navy)+line('M22 30C17 24 27 27 22 21M30 30C25 24 35 27 30 21',2,white)+shine(23,45,.8);mouth=smile(navy);break;
    case 'vesper':
      base='#aca0de';stripe='#534887';eye=c(26,52,6,gold,ink)+p('M11 52Q16 50 16 42Q16 30 26 30Q36 30 36 42Q36 50 41 52Z','#473676',2,ink)+line('M15 50H37',2,gold)+shine(23,39,.8)+c(26,28,3,gold);mouth=smile('#413363');break;
    case 'sickle':
      base='#f88e5b';stripe='#a52d2c';
      eye=p('M9 29Q27 20 38 35Q45 50 24 54L19 48Q40 44 31 35Q24 28 9 29Z','#d4e4ee',2,'#4e2431')+
        p('M14 28Q34 25 36 42Q33 28 14 28',white)+
        p('M9 51L23 45L27 52L13 59Z',gold,2,'#733223')+line('M16 50L19 55',1.8,'#b45a16')+shine(34,32,.8);
      mouth=grin('#751d20');break;
    case 'zipper':
      base='#86ecd3';stripe='#205687';
      eye=p('M15 27L37 29L34 44L28 48L19 45Z','#28547d',2,navy)+
        [0,1,2].map(n=>p('M17 '+(30+n*5)+'h7v3h-7Z M27 '+(31+n*5)+'h7v3h-7Z','#e7f8ff')).join('')+
        p('M24 39L32 40L30 57L20 55Z','#ffcb3c',2,navy)+p('M24 47L28 48L27 53L23 52Z',navy)+shine(19,30,.8);
      mouth=line('M39 65L45 68L51 62L57 66L61 62',3.3,navy);break;
    case 'orchid':
      base='#ff90ae';stripe='#882756';
      eye=wheel(5,p('M26 44C8 33 23 14 30 25Q36 33 26 44Z','#a5349f',1.5,'#641b62')+
        p('M26 44L21 29Q27 23 26 44','#f38cde'))+c(26,43,9,'#ffe4ee')+
        p('M18 42Q26 47 34 42Q34 54 26 54Q19 53 18 42Z',gold,1.2,'#802052')+c(26,42,3.8,'#ba3267')+shine(16,33,.88);
      mouth=smile('#781446');
      extra=[-43,0,43].map(a=>g(p('M50 4L40 -13L43 -23L50 -32L58 -23L60 -12Z','#942e87',1.5,'#6b225f')+
        p('M50 4L43 -17L50 -28Z','#f293ec'),'rotate('+a+' 50 5)')).join('')+c(50,2,7,gold,'#a44152')+shine(49,0,.7);break;
    case 'reed':
      base='#8bdce9';stripe='#227c91';
      eye=p('M26 56Q10 51 9 34Q21 39 26 56M26 56Q27 39 42 36Q39 51 26 56Z','#168d63',1.8,'#105850')+
        line('M26 54L23 31',3,'#126453')+p('M20 40L17 29Q17 22 22 22Q27 22 27 28L29 37Q27 44 20 40Z','#ffbf3e',2,'#85461c')+
        line('M20 28L21 33',2,white)+line('M16 42L20 48M36 42L32 48',1.4,'#a4ef84');
      mouth=line('M39 62Q50 72 61 62M44 70Q50 73 56 70',2.8,'#175280');break;
    case 'pail':
      base='#ffbd90';stripe='#c14535';
      eye=line('M15 37C15 16 37 16 37 37',5,'#743338')+line('M15 37C15 16 37 16 37 37',2.4,'#e3eff7')+
        p('M11 35H41L36 56H16Z','#d93832',2,'#742635')+p('M16 40H22L23 54H19Z','#ff7160')+
        p('M10 34Q26 29 42 34V38Q26 42 10 38Z','#ffbf22',2,'#782934')+shine(21,34,.76)+
        line('M17 53H35',2,'#8e2635');mouth=grin('#802336');break;
    case 'mosaic':
      base='#dbceff';stripe='#6352ac';
      eye=p('M10 38L26 24L42 38L36 55L18 55Z','#e7faff',2.4,ink)+
        p('M10 38L26 24L26 40L18 55Z','#308ce9',1.8,ink)+p('M26 40L42 38L36 55H18Z','#ed477a',1.8,ink)+
        p('M26 32L34 40L26 48L18 40Z',white,1.8,ink)+c(26,40,3,'#8366d1')+shine(19,31,.7);
      extra=p('M30 4L27 -14L40 -8L50 -25L60 -8L73 -14L70 4Z','#4a428a',2,ink)+
        p('M31 -10L42 -5L46 1H33Z','#67d9ff')+p('M69 -10L58 -5L54 1H67Z','#ff709d')+
        p('M50 -21L57 -8L50 2L43 -8Z',white)+shine(50,-8,.9);
      mouth=smile('#4e3780');break;
    default: return '';
  }
  const face=eye+(right??g(eye,'translate(100 0) scale(-1 1)'))+mouth;
  const tint=ascended?p('M0 0H100V100H0Z','#f3ac3a40'):'';
  const rim=ascended?p('M2 2H98V98H2Z','none',4,'#ffde5c')+p('M39 0H61L50 12Z',gold,1.3,'#b07511')+p('M44 0H56L50 7Z',white):'';
  const plate=p('M0 0H100V100H0Z',base)+tint+face+rim;
  const svg=(vb,body)=>`<svg class="idea-bee-art" viewBox="${vb}" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${body}</svg>`;
  if(flat) return svg('0 0 100 100',plate);
  // One oblique projection shared by face and attachments. Side and top share band endpoints.
  const front=x=>g(x,'matrix(.96 .085 0 .98 21 51)');
  const bands=[82/300,178/300].map(t=>p(`M${t*60} 0h8v100h-8Z`,stripe)).join('');
  const side=g(p('M0 0H60V100H0Z',base)+bands+(ascended?p('M0 0H60V100H0Z','#f3ac3a40'):'')+p('M0 0H60V100H0Z','#16163150')+p('M0 0H60V2H0Z','#ffffff20'),
    'matrix(1 -.42 0 .98 117 59.5)');
  const top=g(p('M0 0H60V100H0Z',base)+bands+(ascended?p('M0 0H60V100H0Z','#f3ac3a40'):'')+p('M0 0H60V100H0Z','#fff5d52d'),
    'matrix(1 -.42 .96 .085 21 51)');
  const wings=p('M140 82L171 61L199 70L201 78L176 87Z','#a7ddff91',1,'#e5f8ff66')+
    p('M140 82L171 61L199 70L177 79Z','#deffff8c')+line('M172 61L198 70',2,'#f1ffffb3');
  const antenna=pair(p('M14 1V-16L20 -24H31L37 -17V-10H31V-15L28 -18H23L20 -14V1Z',stripe)+
    p('M14 -16L20 -24H31L37 -17L33 -17L29 -21H21L16 -14V1H14Z','#ffffff42'));
  const frontPlane=p('M0 3L3 0H97L100 3V97L97 100H3L0 97Z',base)+tint+
    line('M1 97V3L3 1H97',1.8,'#fffada67')+line('M3 99H97L99 97V3',1.8,'#21152b33')+face+rim;
  return svg('0 0 204 168',p('M48 75L3 60L2 52L24 45L61 56Z','#caeeffad')+
    p('M2 52L24 45L61 56L50 66Z','#e7fbff91')+
    front(back)+top+side+front(frontPlane)+wings+front(antenna+extra));
}
