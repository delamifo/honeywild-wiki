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
  // Returning faces use the sampled BeePortraits body colors and the V8 wrap palette.
  let sampled = false;
  function palette(normal,band,upgraded) {
    base = ascended ? upgraded : normal;
    stripe = band;
    sampled = true;
  }
  const oldSmile=(fill,edge)=>p('M39 64Q50 70 61 64C61 74 39 74 39 64Z',fill,2.1,edge);
  const repeatEye=art=>g(art,'translate(40 0)');
  switch(id) {
    case 'ember':
      palette('#ff912a','#db4c14','#ff6d18');
      eye=p('M21 25C27 36 11 39 16 55C20 69 44 66 36 43Q31 29 21 25Z','#532800')+
        p('M26 43C27 48 36 58 26 62Q16 59 26 43Z','#ffba17');
      mouth=line('M42 65Q50 74 58 65',4.4,'#532800');break;
    case 'sprout':
      palette('#9fcc3f','#488023','#9fb026');
      eye=p('M16 27C8 55 27 66 33 55Q43 40 16 27Z','#244511')+
        line('M21 37L29 55M22 48L27 50L29 46M21 43L24 44L25 40',1.8,'#a4cf42');
      mouth=p('M39 59H61Q59 75 50 75T39 59','#25490c')+p('M43 72Q50 62 57 72Q50 78 43 72','#89bd37');break;
    case 'bubble':
      palette('#58d2e0','#18899f','#3ab5e0');
      eye=g(c(27,45,13,'#184f61'),'translate(27 45) scale(1 1.18) translate(-27 -45)')+
        c(24,39,4.6,white)+c(31,50,2.5,white);
      right=g(eye,'translate(46 0)');mouth=c(50,64,5.7,'#184f61');break;
    case 'happy':
      palette('#ffd964','#bf772f','#ffbb3d');
      eye=line('M17 44C21 29 31 29 36 44',7,'#682b12');
      mouth=p('M37 53Q50 58 63 53Q61 71 50 71T37 53Z','#512310',1.5,'#512310')+
        p('M42 63Q50 55 58 63Q50 76 42 63Z','#ff7a91');break;
    case 'quick':
      palette('#d0f0f9','#4178a3','#8af0dc');
      eye=p('M14 29L33 38C40 41 45 63 34 58Q23 54 22 40Z','#0b2d62')+
        g(c(34,48,2.5,white),'rotate(-18 34 48) translate(34 48) scale(1 2.2) translate(-34 -48)');
      mouth=grin('#0b2d62');break;
    case 'rain':
      palette('#7fc8f3','#3e89c9','#54c8d6');
      eye=p('M31 24C30 35 45 38 41 53C35 73 9 67 16 45Q20 33 31 24Z','#664cfa',2.2,'#191650')+
        p('M19 48L31 34L40 52L31 64Z','#3abdfa')+p('M19 48L31 64Q16 63 16 50Z','#174bc8')+
        p('M19 48L27 40L38 53L32 62Z','#83eaff')+line('M22 39L25 34',3.3,white);
      mouth=oldSmile('#5acbfc','#181547');break;
    case 'sour':
      palette('#e5f484','#94b238','#e5d350');
      eye=line('M19 33L36 43L19 52',7.4,'#18320e');mouth=line('M37 67L43 62L50 67L57 62L63 67',5.5,'#18320e');break;
    case 'candy':
      palette('#ff8ccf','#d94aae','#ff61b8');
      eye=c(30,44,16,'#fc3665','#6e153e',2.2)+
        wheel(5,p('M30 44C29 32 19 34 17 37Q21 30 28 30Q33 35 30 44','#fff2c6'),30,44)+
        c(30,44,3,'#ff7381')+shine(22,36,.82);
      mouth=oldSmile('#ff5881','#731438');break;
    case 'terra':
    case 'crystal': {
      const rock=id==='terra';
      if(rock) palette('#a6845b','#5f6b43','#a67237');
      else palette('#a8e5f4','#6c67c8','#6fe5d7');
      const [dark,mid,top,faceColor,rim]=rock?['#483423','#8c6732','#698b3a','#bbcc52','#e7d069']:
        ['#26165c','#4443bb','#875fe6','#77e4ff','#b5ffff'];
      eye=p('M16 42L22 30L29 26L39 29L44 43L41 53L30 63L20 55Z',mid,2.5,dark)+
        p('M17 42L23 31L29 27L39 30L30 37L23 42Z',top)+
        p('M23 42L30 32L39 46L30 61Z',faceColor)+p('M39 46L43 43L39 30L30 32Z',top)+
        p('M17 42L24 44L30 61L20 54Z',rim)+line('M24 37L28 32',3,white);
      mouth=oldSmile(top,dark);break;
    }
    case 'pearl':
      palette('#ecebe3','#9dcbc4','#eccb8a');
      eye=p('M30 24C23 24 11 48 17 57C25 72 44 64 44 49C44 40 36 24 30 24Z','#e7dbfa',2,'#8e739f')+
        p('M30 26C32 26 39 36 40 43L20 56Q16 46 30 26Z','#fff2e4')+
        p('M19 51L39 36L41 44L22 59Z','#fbdceb')+p('M22 59L41 44Q43 58 31 62Z','#ceeffa')+
        line('M23 42Q25 36 29 33',4,white)+shine(33,54,.85);
      mouth=oldSmile(white,'#8e739f');break;
    case 'lunar':
      palette('#b597eb','#6848a4','#9468eb');
      eye=p('M29 33C16 30 8 55 24 59Q34 61 38 50C26 53 22 43 29 33Z','#342052');
      right=g(eye,'translate(49 0)');mouth=line('M44 62Q50 70 56 62',3.5,'#342052');break;
    case 'frost':
    case 'blizzard':
      if(id==='frost') palette('#b0deff','#4d8fdc','#75dee1');
      else palette('#e3f8ff','#76a9d8','#85c6ff');
      eye=[8.5,3.8].map(w=>g(wheel(3,line('M26 34V51',w,w>4?'#155fa9':'#eeffff'),26,42.5),'translate(1 3)')).join('');
      mouth=line('M44 62Q50 70 56 62',3,'#155fa9');break;
    case 'storm':
      palette('#564e7e','#30275b','#39437e');
      eye=p('M34 26L16 47H26L22 61L38 40H29Z','#ffca28',2.3,'#1c1536');
      right=g(eye,'translate(46 0)');mouth=smile('#1c1536');extra=cloud;break;
    case 'shadow':
      palette('#3f385d','#241c3f','#34275d');
      eye=p('M35 32C25 21 6 46 20 59C26 64 38 63 40 52Q20 49 35 32Z','#351283',2.5,'#110728')+
        p('M31 32C21 27 10 54 30 60L38 54Q19 50 31 32Z','#5732d5')+
        p('M18 45Q21 54 34 56L30 60Q18 59 18 45','#4657c7')+line('M25 37L29 33',3.2,'#e1c2ff');
      mouth=oldSmile('#8152e5','#110728');break;
    case 'honeycomb':
      palette('#f0b83e','#9a671c','#f09f26');
      eye=p('M16 43L23 29H37L45 43L37 57H23Z','#e86600',2.3,'#682500')+
        p('M18 43L24 30H36L43 43L36 55H24Z','#ffab10')+
        p('M18 43L24 30H36L39 35H25Z','#ffe260')+p('M25 54L39 38L42 43L36 54Z','#f98400')+
        shine(25,36,.85);
      mouth=oldSmile('#ffc543','#682500');break;
    case 'sparkle':
      palette('#a280de','#653996','#eca688');
      eye=p('M26 29Q27 45 39 47Q28 49 26 65Q24 49 13 47Q24 45 26 29Z','#ffef91',2,'#ffca50')+
        shine(26,47,1.3)+shine(17,36,.56)+shine(16,58,.65);
      mouth=line('M34 67Q50 79 66 67',1.9,'#522467');break;
    case 'bellkeeper':
      palette('#64bb97','#246650','#f3c05e');
      eye=p('M25 29L42 21V32L32 36L34 56C34 65 15 68 17 56Q19 49 26 49Z','#6237dc',2.4,'#160d44')+
        p('M27 30L40 24V30L29 34L32 56Q29 64 20 61L27 51Z','#9982ff')+
        p('M19 60Q20 52 31 52Q32 61 19 60Z','#68cfee')+line('M21 56L24 54M27 34V37',2.8,white);
      right=repeatEye(eye);mouth=oldSmile('#9350df','#160d44');break;
    case 'tsunami':
      palette('#1e81db','#043982','#7ac2f7');
      eye=p('M9 49Q17 49 21 38C27 26 44 31 43 46Q39 39 34 44C28 49 38 55 42 51Q38 62 25 59Q14 57 9 49Z','#083272',2,'#062759')+
        p('M11 49Q18 49 22 39Q32 24 42 42Q37 35 31 42Q22 52 38 55Q19 59 11 49Z','#31d4fc')+
        p('M18 45Q28 22 41 39Q36 36 34 38L30 37L26 40L23 40Z',white)+c(17,35,2.4,white);
      mouth=grin('#062759')+p('M0 84Q10 73 21 82Q29 88 37 84Q48 76 60 82Q74 91 85 81Q92 77 100 82V100H0Z','#1bc6ec')+
        line('M2 84Q10 73 21 82Q29 88 37 84Q48 76 60 82Q74 91 85 81Q92 77 98 82',4,white);
      extra=p('M0 5C25 6 46 -21 61 -28C81 -40 102 -28 101 -3Q95 -17 84 -12Q72 -6 92 8Q69 23 0 5Z','#0758b3',2,'#123b7d')+
        p('M2 5Q28 6 62 -26Q94 -40 99 -9Q81 -28 69 -8Q65 1 77 9Q47 15 2 5Z','#2ad7fc')+
        p('M24 0Q41 -9 57 -25Q68 -39 77 -32Q92 -39 99 -18Q101 -14 100 -5Q92 -19 83 -14Q77 -13 74 -8Q65 -19 55 -12Q54 -6 49 -6L40 -6Z',white)+
        line('M28 5Q50 2 62 -7',3.3,'#b4ffff')+c(38,-19,4,white)+c(47,-29,2.4,'#a8f5ff');break;
    case 'charm': {
      palette('#ffdeb3','#482658','#ff9494');
      const brass='#edb448',wine='#512045',night='#21182e';
      const heart=p('M0 4Q-7 -1 -4 -4Q-2 -6 0 -3Q6 -8 5 -2Z','#db5562',.9,brass);
      const jewel=p('M0 -6L4 0L0 6L-4 0Z','#bc5bcb',1,brass)+shine(-.6,-1,.42);
      eye=p('M0 0H50V100H0Z',night)+
        p('M50 46Q34 34 12 33Q17 56 13 68Q30 80 50 84Z','#d59234')+
        p('M50 51Q37 39 13 36Q20 51 18 67Q36 81 50 82Z','#f3be5b')+
        line('M49 46Q39 32 11 31Q21 60 13 68Q28 82 48 84',1.8,brass)+
        line('M10 28C3 23 7 11 15 15C24 20 13 26 12 19M23 27C15 9 30 1 36 13Q39 20 31 19Q28 16 32 14M25 25Q31 22 39 28',1.5,'#996692')+
        g(heart,'translate(14 22) scale(.8)')+g(heart,'translate(16 42) scale(.73)')+
        g(heart,'translate(29 86)')+g(jewel,'translate(12 83) scale(.86)')+
        g(jewel,'translate(42 29) scale(.6)')+g(jewel,'translate(38 89) scale(.62)')+
        p('M14 47Q35 41 43 67Q23 77 14 47Z',night,2,'#99522d')+
        c(30,60,8.5,'#a8336d',night,2)+c(30,60,6,'#fa7681')+c(31,58,4.2,night)+
        shine(27,57,.76)+c(35,62,1.3,white)+line('M16 49L12 48M17 53L13 52M19 57L15 56',2,night)+
        line('M17 34Q30 35 39 39M9 9L10 6H14M8 91L8 94H15',1.3,brass)+
        [ [6,17],[8,60],[31,8],[40,18],[21,72],[19,92] ].map(([x,y])=>c(x,y,1.15,brass)).join('');
      mouth=g(jewel,'translate(50 29) scale(1.6)')+g(jewel,'translate(50 41)')+g(jewel,'translate(50 89) scale(.76)')+
        shine(50,13,.65)+line('M45 73Q50 77 55 73',2.4,night);break;
    }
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
    case 'mitt':
      base='#94dcfa';stripe='#3657a9';
      eye=g(p('M16 51C11 45 8 30 20 27Q35 23 35 39C43 32 46 45 35 53Z','#3c6dd3',2.2,navy)+
        p('M13 40Q12 28 24 28Q31 28 33 36L30 34Q20 32 13 40Z','#7199ef')+
        line('M16 40Q23 46 30 40',3.2,navy)+line('M17 33L21 31',2,white)+
        p('M15 49H36V57Q26 60 15 57Z',white,2,navy)+line('M20 52V56M25 52V56M30 52V56',1.8,'#82aad8'),'rotate(-10 26 43)');
      mouth=c(50,65,5.1,navy)+c(50,67,2.4,'#ffacc1')+pair(line('M14 63L12 66M20 64L18 67',2.6,'#598ecd'));
      mouth+=p('M0 81L19 83L33 81L50 84L67 81L81 83L100 81V97L97 100H3L0 97Z','#a4c6e8')+
        p('M0 80L19 82L33 80L50 83L67 80L81 82L100 80V93L81 95L67 93L50 96L33 93L19 95L0 93Z',white)+
        pair(line('M9 85V91M20 86V92M31 84V90M42 86V92',3,'#c2dff3'));break;
    case 'acorn':
      base='#f2bb79';stripe='#85462b';
      eye=p('M14 34L37 40L34 51L26 56L18 52Z','#542c23')+p('M18 39L33 43L30 50L26 53L21 50Z','#884526')+
        line('M11 30L38 40',5.4,'#542c23')+c(23,43,2.7,white)+
        p('M7 50L19 57L29 58L20 65L8 61Z','#fff0ba')+line('M10 57L17 60',2.5,'#ae6430');
      mouth=p('M44 66H56V76L50 77L44 76Z',white,2,'#542c23')+line('M50 68V76',1.6,'#542c23')+
        line('M37 67Q44 70 50 63Q56 70 63 67',3,'#542c23')+p('M43 58Q50 55 57 58Q53 65 50 65Q47 65 43 58','#542c23');
      extra=p('M44 -14L47 -29L58 -36L64 -30L55 -25L53 -13Z','#794025',2,'#51291c')+
        p('M2 10L8 -4L27 -15L49 -20L74 -16L92 -5L98 10L77 17L48 19L22 16Z','#92502b',2,'#51291c')+
        p('M8 -4L27 -15L49 -20L37 -7L17 1Z','#c47c3d')+p('M37 -7L49 -20L74 -16L63 -5Z','#ab612b')+
        p('M2 7L19 1L35 4L50 0L65 4L81 1L98 7V12L78 18L50 20L22 18L2 12Z','#6c3826')+
        pair(line('M11 9L19 6L26 10M33 10L40 7L45 10',3.3,'#b7743c'));break;
    case 'toast':
      base='#f56a58';stripe='#8f2033';
      eye=g(p('M13 40C3 23 47 23 39 40L38 41V55Q38 58 35 58H16Q13 58 13 55Z','#c45c25',2.4,'#732328')+
        p('M16 39C9 28 42 28 36 39L34 41V54H17V41Z','#ffe6a3')+
        p('M20 39L31 37L33 47L22 49Z',gold,1.4,'#dc8921')+line('M22 41L28 40',2,white)+
        c(20,36,1.1,'#d38739')+c(30,51,1,'#d38739'),'rotate(11 26 43)');
      mouth=grin('#681d28')+pair(line('M15 63L21 64M24 65L26 65',2.5,'#ffb675'));
      extra=p('M20 0L37 -9L69 -6L82 2L74 7H68V14C68 22 58 22 58 14V9L31 7Z','#ffbb24',1.6,'#b1521e')+
        p('M32 1V-11L45 -18L72 -15V-3L60 4Z','#ffdb3b',1.8,'#a84e20')+
        p('M32 -11L45 -18L72 -15L60 -8Z','#fff5a9')+p('M60 -8L72 -15V-3L60 4Z','#efa01c')+
        line('M36 -8L46 -7M62 12V15',2.4,white)+shine(56,-12,.85);break;
    case 'button': {
      base='#fff1d6';stripe='#9984b5';
      const button=(fill,edge,tilt)=>g(c(26,43,15,fill,edge,2.2)+c(26,43,11,'none',edge,1.5)+
        wheel(4,c(22,39,2.45,'#514065'))+line('M22 39L30 47M30 39L22 47',2.1,white)+
        line('M15 36Q18 31 24 30',2.2,white),'rotate('+tilt+' 26 43)');
      eye=button('#ffabcd','#a84270',16);
      right=g(button('#85d6ee','#356899',-24),'translate(48 0)');
      mouth=line('M37 63Q50 77 63 63Q66 59 68 63Q70 67 64 67L66 72',2.8,'#654270')+
        line('M40 61L35 66M43 65L40 69',2.6,'#654270');break;
    }
    case 'quilt': {
      base='#fbc7dc';stripe='#6766ac';
      const seam='#55437f';
      eye=p('M26 34C16 21 3 37 14 48L26 59L39 47C50 35 35 21 26 34Z','#e85b91',2.4,seam)+
        p('M26 34C35 21 50 35 39 47L26 59Z','#7cbce9',1.6,seam)+p('M12 44H26V59L14 48Z','#a28ad6',1.6,seam)+
        p('M26 44H41L39 47L26 59Z','#ffd96a',1.6,seam)+line('M15 38L17 35M21 35L23 37M30 37L33 34M36 35L38 38M19 48L22 51M30 51L33 48',1.7,white);
      mouth=line('M39 64Q45 72 50 64Q55 72 61 64',3.4,seam)+pair(line('M16 62L14 65M22 63L20 66',2.7,'#e4789f'));
      extra=p('M1 21V-6L16 -11L29 -8L44 -18L63 -16L74 -8L92 -11L100 -5V20L83 10L62 11L50 6L31 11L13 9Z','#8fc8ec',2,seam)+
        p('M1 -6L16 -11L29 -8L31 11L13 9L1 21Z','#f588ab',1.6,seam)+p('M29 -8L44 -18L50 6L31 11Z','#ffda80',1.6,seam)+
        p('M62 11L74 -8L92 -11L100 -5V20L83 10Z','#c39ae7',1.6,seam)+
        line('M6 10L10 6M15 5L21 6M26 6L32 7M37 5L43 4M50 2L56 4M62 6L68 6M73 6H79M85 5L90 7M94 10L96 12',2.1,white);break;
    }
    case 'noob0':
    case 'noob1':
    case 'noob2':
    case 'noob3':
    case 'noob4':
    case 'noob6': // Mythic was added later. Keep the existing Special portrait on noob5.
    case 'noob5': {
      const stage=Number(id.slice(-1)), black='#110e14', edge='#803a20';
      const star=p('M0 -10L3 -4L10 -3L5 2L6 9L0 6L-6 9L-5 2L-10 -3L-3 -4Z',gold,1.8,edge)+
        p('M0 -8L0 0L-7 -2L-2 -3Z',white);
      base=['#ffe880','#ffdf58','#ffdb44','#ffdb51','#ffd346','#ffcd36','#ffda57'][stage];
      stripe=['#8e7246','#926038','#2961bb','#2854b2','#264e9e','#213c83','#6551a9'][stage];
      // Keep the Rare portrait's close-set oval eyes and wide smile in every later form.
      eye=p('M40 18C44.6 18 44.6 34 40 34C35.4 34 35.4 18 40 18Z',black);
      mouth=line('M32 62Q50 96 68 62',5.3,black);
      if(stage===0) {
        eye=c(40,34,4.4,black);
        mouth=line('M40 60Q48 71 58 62',4.5,black);
      } else if(stage===1) {
        eye=g(eye,'translate(-2 7)');
        mouth=line('M35 62Q48 88 65 57',5,black)+
          p('M9 13L28 7V24C28 30 20 30 20 24V21H17V36C17 43 9 43 9 36Z','#f19213',1.6,'#b95713')+
          line('M12 30V35',2,white);
      }
      if(stage===1||stage===2) {
        const pot=p('M31 1L26 -8L28 -21L36 -27H64L72 -21L74 -8L69 1Z','#c7612e',2,edge)+
          p('M36 -25H47L42 -18L41 -1H32L28 -9L30 -19Z','#ef8941')+p('M63 -25L70 -20L72 -8L66 1H57L62 -10Z','#9d3f25')+
          p('M30 -1H70L73 5L68 8H32L27 5Z','#ffae37',2,edge)+
          p('M42 -13L46 -20H54L58 -13L54 -6H46Z',gold,1.6,edge)+line('M33 -15L36 -20M33 3H40',2.3,white);
        extra=stage===1?g(pot,'translate(-7 0) rotate(-23 50 0) scale(.68)'):pot;
      } else if(stage===3) {
        mouth+=g(p('M9 47H29V56H9Z','#fff2b8',1.6,'#bf7739')+line('M16 48V55M22 48V55',1.6,'#e59f54'),'rotate(-24 19 52)');
        extra=g(p('M26 5L22 -18L37 -10L50 -27L61 -10L77 -18L73 5Z','#fff7dc',2,'#95642e')+
          p('M24 -15L38 -7L50 -24L44 -1H28Z','#f0c67f')+p('M50 -24L61 -9L55 -1Z','#dd9d54')+
          p('M26 -3H73V6H26Z','#ffe29a',2,'#95642e')+line('M57 1H66',2,white),'rotate(10 50 0)');
      } else if(stage===6) {
        const hem='#43286f';
        const cap=p('M12 2Q25 -35 58 -36Q89 -37 90 18L67 -3L69 6Z',stripe,2.2,hem)+
          p('M17 -1Q30 -31 58 -34Q48 -25 44 0Z','#9674df')+
          p('M67 0Q67 -14 59 -21Q75 -16 83 11Z',hem)+
          p('M12 -5Q42 -11 73 -4L74 10Q41 5 10 11Z','#cdc2ff',2,hem)+
          line('M17 5L21 4M28 4L32 3M39 3H43M50 3L54 4M61 4L65 5',2,stripe)+
          shine(37,-17,.95)+shine(55,-25,.64)+shine(76,-12,.62)+
          g(star,'translate(86 18) rotate(13) scale(1.13)');
        // The small portrait keeps the folded hem and dangling star in frame.
        if(flat) mouth+=g(cap,'translate(0 5)');
        else extra=cap;
        mouth+=pair(line('M16 48L24 46',5,'#ff9755'))+
          p('M13 18C2 36 23 43 29 28Q14 34 13 18Z','#6746a2');
      } else if(stage>=4) {
        const master=stage===5;
        mouth+=g(star,'translate(79 46) rotate(11)')+line('M15 51L25 49',5,'#fa9246');
        if(master) {
          mouth+=line('M31 15Q36 11 42 14M59 16L69 13',3.2,black)+
            p('M0 79L10 75L19 82L27 81L35 88L50 90L65 88L73 81L81 82L90 75L100 79V100H0Z','#c9def5')+
            pair(p('M0 78L10 74L19 81L27 80L35 87L50 90V97L34 94L26 89L18 90L10 84L0 87Z',white))+
            p('M0 89L12 86L19 93L27 92L40 100H0ZM100 89L88 86L81 93L73 92L60 100H100Z',stripe)+
            g(star,'translate(50 90) scale(.68)');
        }
        const crown=p('M25 5L20 -23L36 -12L50 -31L64 -12L80 -23L75 5Z',gold,2,edge)+
          p('M23 -19L36 -10L42 0H27ZM50 -28L64 -10L58 -1H50Z','#eda02b')+
          p('M50 -27L39 -10L49 -4Z','#fff4a7')+
          p('M24 -6L76 -6L75 6H25Z',stripe,2,edge)+line('M29 -2H33M38 -2H41M59 -2H62M67 -2H71',1.9,white)+
          (master?g(star,'translate(50 -5) scale(1.32)')+pair(c(20,-23,4.7,'#fa7971',edge,1.6)+c(19,-24,1.5,white))+
            c(50,-31,5.2,'#ff8971',edge,1.6)+shine(49,-32,.55)+shine(36,-21,.75)+shine(67,-29,.8):
            p('M42 -1L50 -10L58 -1L50 7Z','#64ddb2',2,edge)+shine(49,-3,.6));
        extra=master?crown:g(crown,'rotate(-5 50 0)');
      }
      break;
    }
    default: return '';
  }
  const face=eye+(right??g(eye,'translate(100 0) scale(-1 1)'))+mouth;
  const tint=ascended&&!sampled?p('M0 0H100V100H0Z','#f3ac3a40'):'';
  const rim=ascended?p('M2 2H98V98H2Z','none',4,'#ffde5c')+p('M39 0H61L50 12Z',gold,1.3,'#b07511')+p('M44 0H56L50 7Z',white):'';
  const plate=p('M0 0H100V100H0Z',base)+tint+face+rim;
  const svg=(vb,body)=>`<svg class="idea-bee-art" viewBox="${vb}" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${body}</svg>`;
  if(flat) return svg('0 0 100 100',plate);
  // One oblique projection shared by face and attachments. Side and top share band endpoints.
  const front=x=>g(x,'matrix(.96 .085 0 .98 21 51)');
  const bands=[82/300,178/300].map(t=>p(`M${t*60} 0h8v100h-8Z`,stripe)).join('');
  const side=g(p('M0 0H60V100H0Z',base)+bands+(ascended&&!sampled?p('M0 0H60V100H0Z','#f3ac3a40'):'')+p('M0 0H60V100H0Z','#16163150')+p('M0 0H60V2H0Z','#ffffff20'),
    'matrix(1 -.42 0 .98 117 59.5)');
  const top=g(p('M0 0H60V100H0Z',base)+bands+(ascended&&!sampled?p('M0 0H60V100H0Z','#f3ac3a40'):'')+p('M0 0H60V100H0Z','#fff5d52d'),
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

// The player's moonlit form. Inline layers keep repeated previews independent.
function ideaMoonMothArt() {
  const pair=left=>left+'<g transform="translate(256 0) scale(-1 1)">'+left+'</g>';
  return `<svg xmlns="http://www.w3.org/2000/svg" class="id-moth-art" viewBox="0 0 256 256" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round">
    <g fill="#c59bff" opacity=".1">
      <circle cx="128" cy="112" r="95"/><circle cx="128" cy="112" r="78"/>
    </g>
    <g fill="#ffe991">
      <path d="M37 9Q38 21 47 22Q38 23 37 35Q35 23 27 22Q35 21 37 9M229 156Q231 170 241 172Q231 174 229 187Q227 174 217 172Q227 170 229 156M34 185Q35 194 43 195Q35 196 34 206Q33 196 25 195Q33 194 34 185M120 210Q121 224 133 225Q121 227 120 242Q118 227 107 225Q118 223 120 210"/>
      <circle cx="205" cy="19" r="3"/><circle cx="17" cy="142" r="3"/><circle cx="94" cy="211" r="2"/><circle cx="149" cy="237" r="2"/>
    </g>
    <g fill="#e1ddff">
      <path d="M224 16Q225 25 232 26Q225 27 224 36Q223 27 216 26Q223 25 224 16M141 195Q142 205 149 206Q142 207 141 217Q140 207 133 206Q140 205 141 195M17 158Q18 164 24 165Q18 166 17 173Q16 166 10 165Q16 164 17 158"/>
      <circle cx="157" cy="220" r="3"/><circle cx="243" cy="146" r="2.5"/><circle cx="55" cy="31" r="2"/>
    </g>
    ${pair(`
      <path d="M119 130C98 164 89 180 72 188C75 207 100 216 83 234C74 243 54 239 54 217Q59 225 66 222C68 210 37 194 43 169C17 163 17 132 51 115Z" fill="#624fac" stroke="#dac6ff" stroke-width="4"/>
      <path d="M109 138C91 148 53 130 34 139Q26 156 50 163Q44 183 62 195C40 173 81 181 109 138" fill="#b9a2ff"/>
      <path d="M101 146Q74 166 59 159C43 175 66 180 72 201Q61 182 74 174Z" fill="#8969d5"/>
      <path d="M69 180Q64 188 77 207Q91 231 69 234Q79 229 75 216Q51 176 69 180" fill="#ffc7b8"/>
      <path d="M46 135Q52 147 61 149Q48 151 45 159Q43 150 35 148Q44 145 46 135" fill="#fff3b7"/>
      <circle cx="60" cy="158" r="3" fill="#fff7cf"/>
      <path d="M114 116C94 71 60 41 16 42C4 42 3 62 11 80Q6 96 24 108Q24 124 44 131Q52 146 77 143Q97 147 116 135Z" fill="#56439a" stroke="#dfcaff" stroke-width="4.5"/>
      <path d="M16 45C55 43 90 76 107 112Q92 116 85 127Q68 130 59 121Q39 118 36 105Q15 96 19 80Q11 63 16 45Z" fill="#8a72e0"/>
      <path d="M11 64Q8 38 31 47C65 51 82 75 96 96Q64 68 45 74Q16 66 11 64" fill="#c4b1ff"/>
      <path d="M18 49Q41 52 50 60Q32 56 23 59Z" fill="#fff2dc"/>
      <path d="M110 128Q83 128 72 115Q66 123 46 110Q50 122 67 126Q81 136 110 128" fill="#d5b6fe"/>
      <path d="M31 82C38 57 70 69 87 101Q76 123 51 114C36 109 28 99 31 82Z" fill="#5847a6"/>
      <path d="M60 75C37 73 32 102 53 108Q71 114 78 96C59 107 46 86 60 75Z" fill="#ffca65" stroke="#fff1ae" stroke-width="2.5"/>
      <path d="M57 76C38 78 35 102 56 106Q68 108 74 100C54 107 44 87 57 76" fill="#fff5c3"/>
      <path d="M68 76Q69 85 76 86Q69 87 68 96Q67 87 60 86Q67 85 68 76" fill="#fff6c1"/>
      <path d="M18 89l4 4m9 20 4 4m20 14 6 2" stroke="#ffdda0" stroke-width="4"/>
      <circle cx="81" cy="137" r="2.8" fill="#f3dcff"/>
      <path d="M115 73Q102 29 78 21" fill="none" stroke="#ffdb7d" stroke-width="5"/>
      <path d="M106 47Q78 48 67 18Q82 16 90 23L88 15Q106 22 107 36L111 31L112 47Z" fill="#ffea8d" stroke="#fffac9" stroke-width="3"/>
      <path d="M76 24Q96 33 104 44" fill="none" stroke="#e9a14f" stroke-width="3"/>
    `)}
    <path d="M106 141Q104 176 128 190Q152 176 150 141" fill="#8460bb" stroke="#ffe292" stroke-width="4"/>
    <path d="M110 160Q128 168 146 160L142 170Q128 176 114 170Z" fill="#ffcf70"/>
    <path d="M128 110L88 111L95 123L85 131L96 136L91 148L108 145L111 154L121 151L128 159L135 151L145 154L148 145L165 148L160 136L171 131L161 123L168 111Z" fill="#ffd47a" stroke="#fff6c4" stroke-width="3.5"/>
    <path d="M128 136Q109 137 95 129L101 142L111 139L115 148L122 145L128 152L134 145L141 148L145 139L155 142L161 129Q147 137 128 136Z" fill="#fff8d5"/>
    <path d="M86 89Q88 66 106 64L102 57Q112 55 121 60L128 51L135 60L148 55L147 63Q166 66 170 89L177 96L171 101L177 111L166 113Q158 133 128 133Q98 133 90 113L79 111L85 101L79 96Z" fill="#ffc360" stroke="#fff4b8" stroke-width="4"/>
    <path d="M86 96Q91 64 109 66L106 59L122 64L128 54L135 64L146 59L143 67Q165 67 170 96L166 103Q160 125 128 125Q96 125 90 103Z" fill="#fff1a1"/>
    <path d="M96 80Q104 65 116 70Q128 59 141 70Q155 66 161 80Q153 74 146 78L141 74Q130 84 121 75L113 79Q107 74 96 80Z" fill="#fffbd6"/>
    ${pair(`
      <ellipse cx="110" cy="94" rx="5.6" ry="8.1" fill="#34204c"/>
      <circle cx="109" cy="91" r="1.8" fill="#fff"/>
      <path d="M96 106L104 105" stroke-width="5" stroke="#fb976a"/>
      <path d="M99 142C86 151 100 168 112 154L115 147" fill="#fff3ae" stroke="#d79758" stroke-width="3"/>
    `)}
    <path d="M119 106Q128 118 137 106" stroke="#41264e" stroke-width="4.4" fill="none"/>
    <path d="M128 130L133 140L144 143L133 148L128 159L123 148L112 143L123 140Z" fill="#ffc455" stroke="#8f55a2" stroke-width="2.7"/>
    <path d="M128 135L130 142L137 143L130 146L128 153L126 146L119 143L126 142Z" fill="#fffdf2"/>
  </svg>`;
}
