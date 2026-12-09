'use strict';

function navyCoverFor(uniform, grade) {
  if (uniform === 'nwu') return 'ace';
  if (uniform === 'officer-white' || uniform === 'officer-blue') return 'officer-combination';
  if (uniform === 'officer-khaki') return grade >= 7 ? 'chief-khaki-combination' : 'officer-garrison';
  if (uniform === 'service' || uniform === 'service-khaki') return grade >= 7 ? 'chief-garrison' : 'enlisted-garrison';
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
  const edge = embroidered ? '#797f82' : '#465159';
  const metal = embroidered ? '#c7ced1' : use('-metal');
  const shade = embroidered ? '#60686c' : '#646e76';
  const shine = embroidered ? '#d3dbdf' : '#f7fafc';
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

function renderNavyCover(uniform, grade) {
  const kind = navyCoverFor(uniform,grade);
  if (!kind) return '';
  const device = navyCoverDevice(grade);
  const officer = navyCoverDevice(grade,'officer');
  const shield = (x,y,mark,s) => `<g transform="translate(${x} ${y}) scale(${s})">${mark}</g>`;
  if (kind === 'ace') {
    return '<g class="navy-cover-art" data-cover="ace"><path d="M49 49l5-23 19-12h47l19 12 5 23-8 10H58z" fill="#626b4d" stroke="#333a2e"/><path d="M54 26l19-12 1 12 12-4 4-8h16v11l17 1-3-12 19 12-2 11-14-3-1 7-16-4v10l-17-5-1-7-13 3-7-6-13 4z" fill="#3c4936"/><path d="M57 49q39-6 79 0l13 10q-51 10-106 0z" fill="#626d52" stroke="#303930" stroke-width="1.2"/><image href="nwu-ace.svg" x="82" y="23" width="29" height="25"/></g>';
  }
  if (kind.endsWith('garrison')) {
    const officerCap = kind === 'officer-garrison';
    const black = kind === 'enlisted-garrison';
    const tone = black ? '#22282e' : '#9b8b6f';
    const seam = black ? '#51575d' : '#beae8a';
    const capMark = officerCap ? officer : device;
    return `<g class="navy-cover-art" data-cover="${kind}">
      <path d="M46 59q10-25 36-40 19-12 31-11 14 1 31 22l10 19-11 12q-21 6-53-2z" fill="${tone}" stroke="#1a2025"/>
      <path d="M49 55q22-25 35-26 21 13 34 14 13 2 25-10l10 17-11 12q-28 6-54-4z" fill="${tone}" stroke="${seam}" stroke-width="1"/>
      <path d="M75 23q20 14 42 20M51 54q34-14 71 2" fill="none" stroke="${seam}" opacity=".6"/>
      ${shield(111,30,capMark,.24)}
      ${officerCap ? '<path d="M68 40h3v12h-3zm5-1h3v12h-3z" fill="#e4edf3" stroke="#74808b" stroke-width=".4"/>' : ''}
    </g>`;
  }
  if (kind === 'white-hat') {
    return '<g class="navy-cover-art" data-cover="white-hat"><path d="M51 34q44-9 92 0l-7 23q-41 13-78 0z" fill="#f4f4ed" stroke="#919a9e"/><path d="M58 49q35 8 79-1l-1 10q-40 12-77 0z" fill="#d8dce0"/><path d="M52 36q45 10 91-2" stroke="#aeb5b9" fill="none"/></g>';
  }
  const officerCap = kind === 'officer-combination';
  const crown = kind === 'chief-khaki-combination' ? '#a69473' : '#f1f1ec';
  return `<g class="navy-cover-art" data-cover="${kind}">
    <path d="M45 38q0-18 28-29 26-9 54 0 21 6 22 24l-13 12H59z" fill="${crown}" stroke="#909798" stroke-width="1.2"/>
    <path d="M59 35q32-10 76 0l1 19H58z" fill="#18202a" stroke="#29313c"/>
    <path d="M58 51q40-4 79 0l12 8q-49 12-104 0z" fill="#10141b" stroke="#565e64"/>
    <path d="M58 50h79" stroke="${officerCap ? '#e7bf5e' : '#11171e'}" stroke-width="3"/>
    <circle cx="59" cy="50" r="2" fill="#c6a76b"/><circle cx="135" cy="50" r="2" fill="#c6a76b"/>
    ${shield(77,17,officerCap ? officer : device,.39)}
  </g>`;
}

function renderNavyUniformInsignia(uniform,grade,servicePortrait = false) {
  if (grade < 4 || uniform === 'ptu' || uniform.startsWith('officer-') || uniform === 'working-white') return '';
  const device = navyCoverDevice(grade,uniform === 'nwu' ? 'embroidered' : 'silver');
  if (uniform === 'nwu') {
    return '<g data-placement="chest-tab"><rect x="84" y="188" width="23" height="27" rx="1" fill="#161a1d"/><g transform="translate(85 192) scale(.21)">'+device+'</g></g>';
  }
  if (uniform === 'service' || uniform === 'service-khaki') {
    const inwardDevice = navyCoverDevice(grade);
    if (servicePortrait) {
      return '<g data-placement="both-collar-points" style="filter:drop-shadow(0 .32px .4px #3b291d)"><g transform="translate(55 176) rotate(-27 6 6) scale(.125)">'+device+'</g><g transform="translate(137 176) rotate(27 -6 6) scale(-.125 .125)">'+inwardDevice+'</g></g>';
    }
    return '<g data-placement="both-collar-points"><g transform="translate(65 171) rotate(-19) scale(.15)">'+device+'</g><g transform="translate(125 171) rotate(19) scale(-.15 .15)">'+inwardDevice+'</g></g>';
  }
  if (['dress-white','dress-blue','crackerjack','jumper-blue'].includes(uniform)) {
    const white = uniform === 'dress-white' || uniform === 'crackerjack';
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

