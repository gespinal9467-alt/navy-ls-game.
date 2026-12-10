'use strict';

function navyCoverFor(uniform, grade) {
  if (uniform === 'nwu') return 'ace';
  if (uniform === 'officer-white' || uniform === 'officer-blue') return 'officer-combination';
  if (uniform === 'officer-khaki') return 'officer-garrison';
  if (uniform === 'service') return grade >= 7 ? 'chief-khaki-combination' : 'enlisted-garrison';
  if (uniform === 'service-khaki') return grade >= 7 ? 'chief-garrison' : 'enlisted-garrison';
  if (['dress-white','dress-blue','crackerjack','jumper-blue'].includes(uniform)) {
    return grade >= 7 ? 'chief-white-combination' : 'white-hat';
  }
  return '';
}

let pettyOfficerDeviceSerial = 0;

function renderPettyOfficerDevice(grade, finish = 'silver') {
  const id = 'po-device-' + ++pettyOfficerDeviceSerial;
  const use = suffix => 'url(#' + id + suffix + ')';
  const embroidered = finish === 'embroidered';
  const edge = embroidered ? '#54604a' : '#465159';
  const metal = embroidered ? '#172019' : use('-metal');
  const shade = embroidered ? '#1d251e' : '#646e76';
  const shine = embroidered ? '#374130' : '#f7fafc';
  const chevrons = Array.from({length:grade-3}, (_,index) => `
    <g data-chevron="${index+1}" transform="translate(0 ${57+index*13})">
      <path d="M10 0c13 2 27 7 40 15C63 7 77 2 90 0v9C75 12 63 17 50 25 37 17 25 12 10 9Z"
        fill="${metal}" stroke="${edge}" stroke-width="1.45" stroke-linejoin="round"/>
      <path d="M12 1.8c15 3 27 8 38 14.8 11-6.8 23-11.8 38-14.8" fill="none" stroke="${shine}" stroke-width="1.32" stroke-linecap="round"/>
      <path d="M13 8.1c13 3 26 8 37 15 11-7 24-12 37-15" fill="none" stroke="${shade}" stroke-width=".85"/>
    </g>`).join('');

  return `<g data-petty-officer="E-${grade}" data-device-finish="${finish}">
    <defs>
      <linearGradient id="${id}-metal" gradientUnits="userSpaceOnUse" x1="10" y1="4" x2="91" y2="52" spreadMethod="reflect">
        <stop offset="0" stop-color="#ecf0f1"/>
        <stop offset=".23" stop-color="#8b969c"/>
        <stop offset=".42" stop-color="#f4f6f7"/>
        <stop offset=".61" stop-color="#b1b9be"/>
        <stop offset=".83" stop-color="#f8fafb"/>
        <stop offset="1" stop-color="#8c979f"/>
      </linearGradient>
      <g id="${id}-wing">
        <path d="M45 45C38 50 28 49 22 43 13 37 11 28 9 20 7 13 3 9 1 5 13 3 24 7 31 15 36 22 34 28 39 32L47 36Z"
          fill="${metal}" stroke="${edge}" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M4 7c9 .9 18 5 25 12M9 13c8 1 15 5 21 12M12 20c7 1 13 4 19 10M14 27c7 .3 13 4 19 8M18 34c7 .5 12 3 17 6M23 40c6 .5 10 1 15 2"
          fill="none" stroke="${shade}" stroke-width="1.22" stroke-linecap="round"/>
        <path d="M5 6c8 1 17 4 22 9M11 14c7 3 13 6 17 11M13 22c7 2 12 6 16 9M17 30c5 2 10 4 14 8"
          fill="none" stroke="${shine}" stroke-width=".8" stroke-linecap="round"/>
        <path d="M36 34c2 5 4 6 7 8m-10-4c2 4 5 6 8 7m-11-3 5 4" fill="none" stroke="${edge}" stroke-width="1"/>
      </g>
    </defs>
    <use href="#${id}-wing"/><use href="#${id}-wing" transform="translate(100 0) scale(-1 1)"/>
    <path d="M42 58l3-7-4-8 1-11c2-5 5-8 6-12 1-5 5-8 10-8 5 0 8 2 8 5l-3 4-4-2c-3 2-4 5-2 9l6 9c1 3 0 8-4 14l3 8-8-2-4 5-4-5-7 2z"
      fill="${metal}" stroke="${edge}" stroke-width="1.35" stroke-linejoin="round"/>
    <path d="M60 15l4 1 3 3-5 1-3-2" fill="${shine}" stroke="${edge}" stroke-width=".77"/>
    <circle cx="58.5" cy="15.8" r="1.25" fill="#2b3035"/>
    <path d="M47 31l4 4 4-4m-10 6 4 5 4-5m0 0 4 5 3-4m-14 6 4 5 4-5m0 0 3 4m-9 3 2 5 3-5m-10 7h5m6 0h7"
      fill="none" stroke="${shade}" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M50 21l-2 5-3 4m6-1 4 4m-12 22 4-1m8-1 3 2" fill="none" stroke="${shine}" stroke-width="1.02" stroke-linecap="round"/>
    <path d="M35 60q15-2 30 0m-23 2 2-3m12 3 2-3" fill="none" stroke="${edge}" stroke-width="1.45" stroke-linecap="round"/>
    ${chevrons}
  </g>`;
}

function navyCoverDevice(grade, kind) {
  if (kind === 'officer') return `<g fill="#dfbd65" stroke="#73501d" stroke-width="1.7">
    <path d="M32 23L76 70M66 23L24 70M27 61l-3 9 11-1m29-1 12 2-2-8" fill="none" stroke="#dabc72" stroke-width="6"/>
    <circle cx="32" cy="22" r="6" fill="none" stroke="#dabc72" stroke-width="4"/><circle cx="67" cy="22" r="6" fill="none" stroke="#dabc72" stroke-width="4"/>
    <path d="M38 35l12 5 12-5v19l-12 11-12-11z" fill="#cbd1d6" stroke="#525b63"/>
    <path d="M43 44v12m7-12v17m7-17v12" stroke="#707a83"/>
    <path d="M50 26l-6-7-14-1-10-9 5 12 17 11 8-4 9 4 16-11 5-12-12 9-12 1-3-6-7 1z" fill="#edf1f2" stroke="#69747b"/>
  </g>`;
  if (grade >= 7) {
    const star = x => `<path d="M${x} 2l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6z" fill="#e3e9ec"/>`;
    return `<g fill="none" stroke="#d9b366" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="50" cy="25" r="6"/><path d="M50 31v41m-13-32h26M27 57q0 17 23 22 23-5 23-22m-51 7 5-8 7 4m33 0 6-4 5 8M56 34q-26 7-10 19 25 14 2 22" />
    </g><text x="50" y="62" text-anchor="middle" fill="#f2f5f7" font-family="Arial" font-weight="900" font-size="17">USN</text>${grade === 8 ? star(50) : grade >= 9 ? star(35)+star(65) : ''}`;
  }
  if (grade <= 3) return '';
  return renderPettyOfficerDevice(grade,kind);
}

let coverArtSerial = 0;
const combinationCutout = 'M7 208C7 154 87 99 191 98C296 98 378 156 380 211C381 237 357 259 330 274L338 300Q350 311 340 327L336 336Q353 380 326 391Q283 407 192 404Q99 406 60 390Q39 380 49 341L45 328Q38 315 47 301L51 273Q7 252 7 208Z';
const coverFabric = {
  ace: [0,0, [13,106,360,295], [45,1,103,60], 'M15 156C26 137 102 107 195 107C285 104 351 134 367 154Q378 180 364 220L350 243Q356 269 350 302Q357 335 349 371Q340 404 311 399Q195 373 65 399Q36 403 26 364Q24 324 32 295L34 245Q17 229 15 192Z'],
  'enlisted-garrison':[1,0,[14,94,349,316],[46,0,99,62],'M14 355Q25 295 55 224Q82 175 142 146Q201 112 260 95Q282 88 294 112Q328 169 337 214Q354 251 361 304Q372 360 339 380Q296 410 276 409Q148 405 71 385L17 368Z'],
  'white-hat':[2,0,[7,137,372,233],[45,5,104,56],'M8 210Q15 196 68 189Q120 140 193 137Q260 134 312 187Q363 189 378 207Q386 217 372 241L354 328Q348 353 307 359Q203 376 100 363Q43 358 28 333L12 246Q3 225 8 210Z'],
  'chief-garrison':[3,0,[20,88,355,323],[46,0,99,62],'M20 357Q37 293 56 222Q88 181 143 148Q210 112 269 91Q292 82 305 115Q324 148 341 208Q356 259 368 310Q384 350 363 369Q331 401 283 411Q155 406 80 386L23 371Z'],
  'chief-white-combination':[0,512,[7,98,374,307],[42,0,110,64],combinationCutout],
  'officer-combination':[1,512,[7,98,374,307],[42,0,110,64],combinationCutout],
  'chief-khaki-combination':[2,512,[7,98,374,307],[42,0,110,64],combinationCutout]
};

function renderNavyCover(uniform, grade) {
  const kind = navyCoverFor(uniform,grade);
  if (!kind) return '';
  const [column,row,[left,top,width,height],[x,y,w,h],outline] = coverFabric[kind === 'officer-garrison' ? 'chief-garrison' : kind];
  const clip = 'cover-fabric-' + ++coverArtSerial;
  const transform = `translate(${x} ${y}) scale(${w/width} ${h/height}) translate(${-left} ${-top})`;
  const badge = (mark, x, y, size, placement = 'front-band') => mark ?
    `<g data-placement="${placement}" transform="translate(${x} ${y}) scale(${size})" style="filter:drop-shadow(0 .6px .6px #11161b)">${mark}</g>` : '';
  let device = '';
  if (kind === 'ace') {
    device = '<image href="nwu-ace.svg" x="83" y="8" width="25" height="25" opacity=".88"/>';
  } else if (kind === 'officer-garrison') {
    device = badge(navyCoverDevice(grade,'officer'),110,35,.18,'wearer-left-cover') +
      '<path d="M65 40h1.8v8H65zm4 0h1.8v8H69z" fill="#d1d8dd" stroke="#53636d" stroke-width=".45"/>';
  } else if (kind.endsWith('garrison')) {
    device = badge(navyCoverDevice(grade),108,37,.18,'wearer-left-cover');
  } else if (kind.endsWith('combination')) {
    device = badge(navyCoverDevice(grade,kind === 'officer-combination' ? 'officer' : undefined),84,18,.25);
  }
  return `<g class="navy-cover-art" data-cover="${kind}" data-cover-material="fabric">
    <g transform="${transform}">
      <defs><clipPath id="${clip}"><path d="${outline}"/></clipPath></defs>
      <image href="sailor-cover-fabric.png" x="${-column*384}" y="${-row}" width="1536" height="1024" clip-path="url(#${clip})"/>
    </g>
    ${device}
  </g>`;
}

function renderNavyUniformInsignia(uniform,grade,servicePortrait = false) {
  if (grade < 1 || uniform === 'ptu' || uniform.startsWith('officer-') || uniform === 'working-white') return '';
  if (uniform === 'nwu' && grade < 4) return '';
  const apprentice = grade === 2 || grade === 3;
  const stripesFor = (fill, count) => Array.from({length:count},(_,i) =>
    '<path d="M4 26L52 2v12L4 38z" fill="' + fill + '" transform="translate(0 ' + i*15 + ')"/>').join('');
  const device = apprentice ? stripesFor('#e1e6e9',grade) :
    navyCoverDevice(grade,uniform === 'nwu' ? 'embroidered' : 'silver');
  if (uniform === 'nwu') {
    return '<g data-placement="chest-tab"><rect x="84" y="188" width="23" height="27" rx="1" fill="#6e7556" stroke="#4b523d" stroke-width=".6"/><path d="M86 191h6v4h-6zm13 2h5v5h-5zm-8 13h8v4h-8z" fill="#596145"/><g transform="translate(85 192) scale(.21)">'+device+'</g></g>';
  }
  if (uniform === 'service' || uniform === 'service-khaki') {
    if (!device) return '';
    const inwardDevice = apprentice ? device : navyCoverDevice(grade);
    if (servicePortrait) {
      return '<g data-placement="both-collar-points" style="filter:drop-shadow(0 .32px .4px #3b291d)"><g transform="translate(55 176) rotate(-27 6 6) scale(.125)">'+device+'</g><g transform="translate(137 176) rotate(27 -6 6) scale(-.125 .125)">'+inwardDevice+'</g></g>';
    }
    return '<g data-placement="both-collar-points"><g transform="translate(65 171) rotate(-19) scale(.15)">'+device+'</g><g transform="translate(125 171) rotate(19) scale(-.15 .15)">'+inwardDevice+'</g></g>';
  }
  if (uniform === 'dress-white' && grade >= 7) {
    return '<g data-placement="both-collar-points"><g transform="translate(76 168) scale(.12)">' + device + '</g><g transform="translate(105 168) scale(.12)">' + device + '</g></g>';
  }
  if (['dress-white','dress-blue','crackerjack','jumper-blue'].includes(uniform)) {
    const white = uniform === 'dress-white' || uniform === 'crackerjack';
    if (grade < 4) {
      return apprentice ? '<g data-placement="left-sleeve" transform="translate(157 195) scale(.36)">' +
        stripesFor(white ? '#244160' : '#e0e8ec',grade) + '</g>' : '';
    }
    const metal = white ? '#253850' : '#e0e8ec';
    const chevron = white ? '#304460' : '#b33945';
    const arc = grade >= 7 ? '<path d="M7 25q8-8 16 0l-2 3q-6-5-12 0z" fill="'+chevron+'"/>' : '';
    const star = x => '<path d="M'+x+' -5l1 2h2l-1.5 1.2.6 2-2.1-1.2-2.1 1.2.6-2-1.5-1.2h2z" fill="'+metal+'"/>';
    const stars = grade === 8 ? star(15) : grade >= 9 ? star(10)+star(20) : '';
    const stripes = Array.from({length:Math.min(3,grade-3)},(_,i) =>
      '<path d="M7 0l8 4 8-4v3l-8 4-8-4z" transform="translate(0 '+ (26+i*4) +')" fill="'+chevron+'"/>').join('');
    return '<g data-placement="left-sleeve" transform="translate(150 179) rotate(-11) scale(.82)">'+
      '<path d="M4 0l11-2 11 2v36l-11 7-11-7z" fill="'+(white ? '#ebe9e0' : '#192838')+'"/>'+
      '<path d="M13 13l-5-4-4-5 6 3 4 1 1-5 4 1 1 2-2 1 1 2 4-2 4-3-3 5-5 4-4 1z" fill="'+metal+'"/>'+
      '<image href="ls-rating-mark.svg" x="8" y="13" width="14" height="12"'+(white ? ' style="filter:brightness(.32)"' : '')+'/>'+arc+stripes+stars+'</g>';
  }
  return '';
}

