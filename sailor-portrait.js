'use strict';

let portraitSerial = 0;

function hasTemplateServicePortrait(profile, uniformVariant, grade) {
  return (!profile.portraitStyle || profile.portraitStyle === 'Template') && uniformVariant === 'service' && grade <= 6;
}

function renderSailorPortrait(profile, uniformVariant, grade) {
  const id = 'portrait-' + ++portraitSerial + '-';
  const paint = name => 'url(#' + id + name + ')';
  const female = profile.gender === 'Female';
  const template = !profile.portraitStyle || profile.portraitStyle === 'Template';
  const cinematic = profile.portraitStyle !== 'Illustrated';
  if (hasTemplateServicePortrait(profile,uniformVariant,grade)) {
    const device = navyCoverDevice(grade);
    return `<svg viewBox="0 0 192 220" role="img" aria-label="Sailor in Navy Service Uniform" data-portrait="template" data-uniform-art="nsu" xmlns="http://www.w3.org/2000/svg">
      <g class="navy-cover-art" data-cover="enlisted-garrison">
        <image href="nsu-template-portraits.png" width="1774" height="887" x="${female ? -887 : 0}" transform="scale(.21646 .24803)"/>
        ${device ? '<g data-placement="wearer-left-cover" transform="translate(108 28) rotate(4 8 7) scale(.165)" style="filter:drop-shadow(0 1px 1.25px #101116)">' + device + '</g>' : ''}
      </g>
    </svg>`;
  }
  if (template && uniformVariant === 'nwu') {
    const crop = female ? [42,211,263.5,302] : [322,142,263.5,302];
    const scale = 192 / crop[2];
    const [centerX,centerY,width,height,angle] = female ? [148,239,50,38,-19] : [456,173,72,46,8];
    return `<svg viewBox="0 0 192 220" role="img" aria-label="Template sailor in NWU Type III" data-portrait="template" xmlns="http://www.w3.org/2000/svg">
      <g transform="scale(${scale}) translate(${-crop[0]} ${-crop[1]})">
        <image href="sailor-creator-template.png" width="1672" height="941"/>
        <g class="navy-cover-emblem" transform="translate(${centerX} ${centerY}) rotate(${angle})">
          <path d="M${-width/2} ${-height/2}h${width}v${height}h${-width}z" fill="#62674d" opacity=".98"/>
          <path d="M${-width/2} -5h17v-8h9v12h-10v13h-16zM12 -14h21v16H18v11h-11V1h5z" fill="#444c37"/>
          <image href="nwu-ace.svg" x="${-height*.43}" y="${-height*.45}" width="${height*.86}" height="${height*.9}"/>
        </g>
      </g>
    </svg>`;
  }
  const atlasColumn = {Fair:0,Light:0,Medium:1,Tan:1,Deep:2,Dark:2}[profile.portraitPreset || profile.skin] ?? 1;
  const atlasX = atlasColumn * 512;
  const atlasY = female ? 512 : 0;
  const toneOffset = {Natural:0,Fair:.065,Light:.03,Warm:.014,Tan:-.027,Deep:-.065}[profile.cinematicTone] || 0;
  const tone = {
    'Golden hour':'1.05 0 0 0 .015   0 1 0 0 0   0 0 .93 0 0   0 0 0 1 0',
    'Cool dusk':'.88 0 0 0 0   0 .97 0 0 0   0 0 1.18 0 .035   0 0 0 1 0',
    'Studio neutral':'1 0 0 0 0   0 1 0 0 0   0 0 1 0 0   0 0 0 1 0'
  }[profile.portraitLight || 'Golden hour'];
  const exposure = tone?.trim().split(/\s+/).map((value,index) => [4,9,14].includes(index) ? Number(value) + toneOffset : value).join(' ');
  const palettes = {
    Fair:['#ffdfcb','#eeb49d','#b87868','#724d49'],
    Light:['#ffe1bd','#dfaa86','#ab7058','#65423a'],
    Medium:['#edbe97','#bf8967','#925d49','#56392f'],
    Tan:['#dba878','#a77153','#784b37','#483026'],
    Deep:['#ba845e','#8b593d','#613c2d','#36231e'],
    Dark:['#a76f51','#754733','#4e2e25','#291b19']
  };
  const [light, mid, shadow, dark] = palettes[profile.skin] || palettes.Medium;
  const hairColors = {
    Black:['#393132','#161315'], Brown:['#5c4033','#261b19'], Blonde:['#b99a62','#5a412e'],
    Auburn:['#955e48','#412723'], Gray:['#a5a3a1','#4e4a4b']
  };
  const [hairLight, hairDark] = hairColors[profile.color] || hairColors.Black;
  const iris = {Brown:'#704b33', Hazel:'#827047', Green:'#586852', Blue:'#54788c', Gray:'#738087'}[profile.eye] || '#704b33';
  const styles = {
    'Buzz cut':'M58 72C53 48 68 28 94 28C121 28 137 47 134 72L128 59C108 51 82 51 63 61Z',
    'Crew cut':'M56 77C48 55 53 31 75 25C101 18 130 26 135 48L134 76L126 59C105 49 83 50 64 61Z',
    'High and tight':'M56 79L55 57C54 34 66 20 91 22C115 19 135 32 137 56L134 79L128 57C108 48 84 46 62 58Z',
    'Short fade':'M55 78C48 53 54 31 78 23C103 17 130 24 137 51L134 78L128 59C105 47 82 47 63 63Z',
    'Short side part':'M54 81C47 59 51 35 68 28C91 12 120 20 134 39C140 48 140 62 134 79L128 58C111 55 94 45 87 39C76 53 67 59 63 68Z',
    'Short curls':'M55 80C45 73 49 56 52 52C44 38 58 30 67 29C71 17 88 19 96 23C112 13 126 24 126 32C143 37 144 51 136 59L133 81L127 62C116 57 106 58 96 52C87 58 72 54 63 65Z',
    'Low bun':'M56 87C47 66 50 38 66 29C88 13 111 19 127 36C138 48 143 67 135 86L127 65C111 54 101 45 97 39C86 56 75 59 64 70Z',
    'Ponytail':'M53 86C45 65 51 37 68 27C94 11 120 21 132 39C142 53 142 69 135 85L127 65C114 57 103 45 97 38C89 51 74 61 62 69Z',
    'Single braid':'M54 86C46 66 48 43 65 30C83 17 110 17 127 33C140 46 143 64 135 84L128 65C116 59 104 48 95 39C82 55 74 62 63 68Z',
    'Cornrows':'M54 84C50 54 54 39 68 29C85 18 109 17 126 32C138 44 141 67 134 84L127 65C110 51 82 50 64 66Z',
    'Locs':'M51 92C43 72 47 46 57 34C72 16 104 16 122 23C143 33 146 58 139 91L131 86L127 63C111 61 97 51 88 45C81 58 69 65 63 70L58 90Z',
    'Pixie cut':'M55 83C46 62 50 38 65 29C86 17 122 20 135 40C144 54 137 69 133 79L126 62C109 60 93 54 88 44C80 60 70 58 63 70Z',
    'Short bob':'M49 103C42 76 44 47 62 30C79 15 109 15 127 29C146 43 151 75 143 106L134 112L133 77C130 63 106 58 96 41C89 58 74 64 62 72L59 110Z',
    'Natural curls':'M50 94C41 89 42 77 46 70C39 64 45 53 49 49C44 38 55 33 64 29C68 19 81 18 89 21C99 14 112 19 117 24C130 20 139 32 139 40C151 46 149 59 144 64C150 73 146 89 138 95L132 77C129 62 111 65 97 50C87 62 72 62 61 75L57 94Z',
    'Twisted updo':'M53 85C47 60 51 38 66 30C67 14 83 10 95 16C107 9 123 17 124 31C138 42 144 65 134 85L127 66C109 55 95 49 89 43C80 58 73 63 62 70Z'
  };
  const style = profile.hair || 'Crew cut';
  const hair = style === 'Shaved' ? '' : styles[style] || styles['Crew cut'];
  const backHair = {
    'Low bun':'M124 63C155 52 161 89 144 105C136 113 126 102 124 94Z',
    Ponytail:'M126 57C151 52 164 75 151 109Q142 129 147 147Q125 140 131 115Q138 91 127 82Z',
    'Single braid':'M129 66Q157 69 146 103Q136 119 142 150L135 154Q122 139 130 118Q139 91 125 82Z',
    Locs:'M130 73Q150 64 148 91L145 135L138 144Q134 137 136 124L133 100Z'
  }[style];
  const jaw = (female ? 20 : 25) + ({Angular:4, Soft:-3, Long:-2, Round:2}[profile.face] || 0);
  const chin = (female ? 147 : 152) + (profile.face === 'Long' ? 5 : profile.face === 'Round' ? -3 : 0);
  const face = 'M58 69C55 47 67 32 94 32C118 31 139 49 134 73L132 104C130 121 ' +
    (95+jaw) + ' 139 108 ' + (chin-3) + 'Q95 ' + (chin+4) + ' 82 ' + (chin-3) +
    'C' + (95-jaw) + ' 139 59 120 57 103Z';
  const eyeHeight = {Hooded:3.3, Round:5.5, Almond:4.4}[profile.eyeShape] || 4.4;
  const browRise = {Natural:4, Straight:1, Arched:7}[profile.brow] || 4;
  const noseWidth = {Balanced:6, Narrow:4, Broad:8}[profile.nose] || 6;
  const noseTip = profile.nose === 'Broad' ? 107 : 105;
  const mouthDepth = {Subtle:2.4, Balanced:3.4, Full:4.6}[profile.lips] || 3.4;
  const variant = uniformVariant;
  const working = variant === 'nwu';
  const white = ['officer-white','dress-white','working-white','crackerjack'].includes(variant);
  const dress = ['dress-blue','officer-blue','jumper-blue'].includes(variant);
  const jumper = grade < 7 && ['crackerjack','jumper-blue'].includes(variant);
  const ptu = variant === 'ptu';
  const cloth = working ? ['#65705a','#405747','#26362f'] :
    white ? ['#fffdf4','#e1e0d9','#9fa9ab'] :
    dress || ptu ? ['#405268','#202c3b','#101923'] : ['#c0ae8b','#9c8767','#594c42'];
  const shirt = cinematic ? 'M0 221L4 200Q11 180 43 171L63 157Q77 170 95 178Q113 171 129 157L150 171Q181 181 188 200L192 221Z' : 'M0 221L5 196Q11 177 37 171L72 158L94 177L118 157L152 170Q180 177 186 196L192 221Z';
  const beard = !female && String(profile.beard).startsWith('Beard');
  const mustache = !female && profile.beard && profile.beard !== 'Clean-shaven';

  function eye(x, mirrored) {
    const shape = 'M-10 0Q-1 ' + (-eyeHeight*1.65) + ' 10 -1Q2 ' + eyeHeight*1.2 + ' -10 0Z';
    return `<g transform="translate(${x} 86) scale(${mirrored ? '-1' : '1'} 1)">
      <path d="M-13-2Q-1-11 13-3M-10 4Q0 10 11 4" stroke="${shadow}" opacity=".64" stroke-width="2" fill="none"/>
      <path d="${shape}" fill="${paint('sclera')}" stroke="${dark}" stroke-width=".7"/>
      <g clip-path="${paint('eyeMask')}">
        <circle cx="0" cy="0" r="4.4" fill="${iris}" stroke="${dark}" stroke-width=".7"/>
        <circle cx=".25" cy="-.15" r="2.05" fill="#171517"/>
        <circle cx="-1.1" cy="-1.6" r=".95" fill="#fff6e6"/>
        <path d="M-3 1L-2 2.6M2 2.3L3 1" stroke="#fff2ce" stroke-width=".44" opacity=".65"/>
      </g>
      <path d="M-10 0Q-1 ${-eyeHeight*1.65} 10 -1" fill="none" stroke="${dark}" stroke-width="${female ? '1.2' : '1'}"/>
      <path d="M-11-10Q-2 ${-10-browRise} 11-10Q1 ${-12-browRise} -9-13Z" fill="${hairDark}" opacity=".85"/>
      <path d="M-8-12L-6-13M-3-13L-1-14M3-13L6-13" stroke="${hairLight}" stroke-width=".65"/>
    </g>`;
  }

  const freckles = Array.from({length:23}, (_, i) => {
    const x = 66 + (i * 13 % 60);
    const y = 94 + (i * 7 % 9) + Math.abs(96-x) / 12;
    return '<circle cx="' + x + '" cy="' + y.toFixed(1) + '" r="' + (.35+i%3*.17) + '"/>';
  }).join('');

  const hairTint = {Brown:'#663d23',Auburn:'#a65332',Blonde:'#d1975f',Gray:'#97a5b0'}[profile.color];
  const eyes = template ? (female ? 69.8 : 63.6) : female ? 76.4 : 72.3;
  const irisTint = {Hazel:'#817346',Green:'#678d54',Blue:'#538cb5',Gray:'#81949a'}[profile.eye];
  const facialHair = !female && cinematic && !template && {
    Mustache:'M77 106Q82 100 95 103Q106 100 114 106L112 110Q105 105 96 108Q88 105 79 110Z',
    Goatee:'M77 106Q83 100 95 103Q107 100 114 106L112 109Q103 106 96 108Q87 106 79 109ZM86 121Q96 130 105 121Q105 137 95 140Q86 137 86 121Z',
    Beard:'M51 96Q57 114 74 120Q75 109 81 104Q86 100 95 104Q107 100 113 106Q122 109 121 119Q132 112 142 96L137 120Q128 140 111 147Q96 153 81 144Q63 136 55 121ZM80 113Q90 123 97 122Q108 122 113 113Q104 109 96 111Q86 109 80 113Z'
  }[profile.cinematicBeard];
  const eyewearY = cinematic ? eyes : 86;
  const glasses = !template && profile.glasses ? '<g stroke="#222734" fill="#a2bcc9" fill-opacity=".15" stroke-width="1.45"><rect x="62" y="'+(eyewearY-7)+'" width="26" height="14" rx="4"/><rect x="104" y="'+(eyewearY-7)+'" width="26" height="14" rx="4"/><path d="M88 '+eyewearY+'q8-4 16 0M62 '+eyewearY+'l-10-3m78 3l10-3" fill="none"/></g>' : '';
  return `<svg viewBox="0 0 192 220" role="img" aria-label="Live sailor portrait" data-portrait="${template ? 'template' : cinematic ? 'cinematic' : 'illustrated'}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="${id}back" cx=".38" cy=".25" r=".83"><stop stop-color="#74838c"/><stop offset=".57" stop-color="#394b59"/><stop offset="1" stop-color="#13212d"/></radialGradient>
      <linearGradient id="${id}skin" x1="0" y1=".3" x2="1" y2=".6"><stop stop-color="${shadow}"/><stop offset=".25" stop-color="${mid}"/><stop offset=".45" stop-color="${light}"/><stop offset=".65" stop-color="${mid}"/><stop offset=".83" stop-color="${shadow}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
      <radialGradient id="${id}light"><stop stop-color="${light}"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient>
      <radialGradient id="${id}warm"><stop stop-color="#a74946" stop-opacity=".52"/><stop offset="1" stop-color="#a74946" stop-opacity="0"/></radialGradient>
      <linearGradient id="${id}neck" x1=".2" x2=".75" y2="1"><stop stop-color="${dark}"/><stop offset=".5" stop-color="${shadow}"/><stop offset=".8" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
      <linearGradient id="${id}hair" x1=".15" x2=".75" y2="1"><stop stop-color="${hairLight}"/><stop offset=".44" stop-color="${hairDark}"/><stop offset=".68" stop-color="${hairLight}"/><stop offset="1" stop-color="${hairDark}"/></linearGradient>
      <linearGradient id="${id}uniform" x1=".2" x2=".7" y2="1"><stop stop-color="${cloth[0]}"/><stop offset=".45" stop-color="${cloth[1]}"/><stop offset="1" stop-color="${cloth[2]}"/></linearGradient>
      <linearGradient id="${id}sclera" x2="0" y2="1"><stop stop-color="#9e8682"/><stop offset=".58" stop-color="#e3d7c9"/><stop offset="1" stop-color="#cbbab0"/></linearGradient>
      <clipPath id="${id}cinematicMask"><rect width="192" height="176"/></clipPath>
      <clipPath id="${id}eyeMask"><path d="M-10 0Q-1 ${-eyeHeight*1.65} 10 -1Q2 ${eyeHeight*1.2} -10 0Z"/></clipPath>
      <clipPath id="${id}faceMask"><path d="${face}"/></clipPath>
      <clipPath id="${id}hairMask"><path d="${hair}"/></clipPath>
      <clipPath id="${id}shirtMask"><path d="${shirt}"/></clipPath>
      <pattern id="${id}camo" width="42" height="29" patternUnits="userSpaceOnUse">
        <path d="M0 5h8v4h9v7H9v5H0ZM28 0h14v11h-7V7h-7ZM22 18h12v5h8v6H24v-5h-8v-4h6Z" fill="#26362e"/>
        <path d="M13 0h10v6H13ZM31 12h11v5h-5v4H26v-5h5ZM2 23h10v6H2Z" fill="#849070"/>
        <path d="M4 12h9v5H4ZM22 6h7v6h-7ZM15 19h7v5h-7Z" fill="#60574b"/>
      </pattern>
      <filter id="${id}tone" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feColorMatrix values="${exposure || '1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0'}"/></filter>
      <filter id="${id}soft"><feGaussianBlur stdDeviation="1.2"/></filter>
      <filter id="${id}grain"><feTurbulence type="fractalNoise" baseFrequency=".94" numOctaves="3" seed="7" stitchTiles="stitch"/></filter>
    </defs>
    <rect width="192" height="220" fill="${cinematic ? '#10242c' : paint('back')}"/>
    <ellipse cx="94" cy="219" rx="89" ry="21" fill="#11191e" opacity=".48"/>
    ${template ? `<g class="template-head" clip-path="${paint('cinematicMask')}"><image href="template-sailor-faces.png" x="${female ? -887 : 0}" y="0" width="1774" height="887" transform="scale(.21646 .23913)"/></g>` : cinematic ? `<g class="cinematic-head" clip-path="${paint('cinematicMask')}" data-frame="${atlasX} ${atlasY}"><image href="cinematic-sailors.png" x="${-atlasX}" y="${-atlasY}" width="1536" height="1024" transform="scale(.375 .376068)" filter="${paint('tone')}"/></g>` : `
    ${backHair ? '<path d="'+backHair+'" fill="'+paint('hair')+'"/>' : ''}
    <path d="M73 124L71 157Q69 164 60 168L94 189L129 167Q119 164 118 156L116 124Z" fill="${paint('neck')}"/>
` }
    <path d="${shirt}" fill="${paint('uniform')}"/>
    ${working ? '<path d="'+shirt+'" fill="'+paint('camo')+'" opacity=".36"/>' : ''}
    <g fill="none" stroke="${cloth[0]}" stroke-opacity=".52">
      <path d="M6 204Q25 182 54 174M184 204Q163 182 139 175M12 211L42 205M180 213L151 208"/>
      <path d="M23 216L28 195L61 190M169 216L164 195L133 190"/>
    </g>
    <path d="M67 157L94 177L78 193L55 169ZM119 157L94 177L110 193L132 170Z" opacity="${ptu || jumper ? 0 : 1}" fill="${paint('uniform')}" stroke="${cloth[0]}" stroke-width=".6"/>
    ${ptu
      ? '<path d="M67 160Q94 196 120 159" fill="none" stroke="#182635" stroke-width="8"/><text x="138" y="190" fill="#e7c460" font-size="9" font-weight="bold" text-anchor="middle">NAVY</text>'
      : jumper
        ? '<path d="M66 160L94 189L122 160L134 173L94 205L54 173Z" fill="'+cloth[2]+'"/><path d="M90 179h9l8 30l-7 4l-6-21l-5 21l-7-4Z" fill="#192030"/>'
        : '<path d="M94 177V220" stroke="'+cloth[2]+'" stroke-width="2"/>'}
    <circle cx="94" cy="212" r="1.45" fill="${dress ? '#c8b38c' : cloth[0]}" opacity="${ptu || jumper ? 0 : 1}"/>
    ${cinematic ? '' : `
    <path d="M59 82Q49 76 49 87Q47 107 58 112L62 102ZM132 82Q142 75 142 89Q142 105 133 111L129 102Z" fill="${paint('skin')}"/>
    <path d="M55 86Q50 88 54 101M137 85Q141 91 136 102" stroke="${shadow}" fill="none" stroke-width="1.2"/>
    <path d="${face}" fill="${paint('skin')}"/>
    <g clip-path="${paint('faceMask')}">
      <ellipse cx="86" cy="64" rx="24" ry="19" fill="${paint('light')}" opacity=".55"/>
      <ellipse cx="74" cy="101" rx="21" ry="15" fill="${paint('warm')}"/>
      <ellipse cx="117" cy="100" rx="20" ry="17" fill="${paint('warm')}"/>
      <ellipse cx="77" cy="95" rx="14" ry="6" transform="rotate(12 77 95)" fill="${paint('light')}" opacity=".48"/>
      <path d="M56 104Q66 115 77 119Q71 129 84 143L62 138ZM134 99Q125 113 113 119Q118 130 106 146L134 135Z" fill="${shadow}" opacity=".38"/>
      <ellipse cx="92" cy="${chin-9}" rx="15" ry="8" fill="${paint('light')}" opacity=".44"/>
      <rect x="48" y="29" width="98" height="131" filter="${paint('grain')}" opacity=".09" style="mix-blend-mode:multiply"/>
    </g>
    ${hair ? '<path d="'+hair+'" fill="'+paint('hair')+'"/>' : ''}
    <g clip-path="${paint('hairMask')}" fill="none" stroke="${hairLight}" stroke-width=".75" opacity=".53">
      ${Array.from({length:16}, (_, i) => '<path d="M'+(48+i*4)+' 74Q'+(42+i*4)+' '+(32+i%4*2)+' '+(89+i*3)+' 23"/>').join('')}
      <rect x="43" y="13" width="112" height="99" filter="${paint('grain')}" opacity=".28"/>
    </g>
    ${eye(75,false)}${eye(115,true)}
    <path d="M94 86Q91 95 ${95-noseWidth} 102Q86 106 92 108Q95 110 99 108Q${99+noseWidth} 108 ${95+noseWidth} ${noseTip}L99 91" fill="${shadow}" filter="${paint('soft')}" opacity=".59"/>
    <path d="M94 87Q95 95 ${94-noseWidth*.38} 103Q94 106 98 103Z" fill="${light}" filter="${paint('soft')}" opacity=".69"/>
    <path d="M${95-noseWidth} 105q2 -2 4 .5m4 .3q2 -2 4 -.4" stroke="${dark}" stroke-width="1.1" stroke-linecap="round" fill="none" opacity=".59"/>
    ${profile.complexion === 'Freckles' ? '<g fill="'+dark+'" opacity=".47">'+freckles+'</g>' : ''}
    ${profile.complexion === 'Beauty mark' ? '<circle cx="114" cy="111" r="1.25" fill="'+dark+'" opacity=".9"/>' : ''}
    ${beard ? '<path d="M58 102Q66 118 83 116L94 122L109 116Q124 118 132 101L127 124Q120 137 106 '+chin+'Q96 '+(chin+5)+' 84 '+chin+'Q69 138 63 125Z" fill="'+paint('hair')+'" opacity=".91"/>' : ''}
    ${mustache ? '<path d="M80 116Q87 108 95 113Q105 108 112 116L107 119Q96 117 85 119Z" fill="'+paint('hair')+'"/>' : ''}
    <path d="M81 121Q88 ${121-mouthDepth} 94 ${121-mouthDepth*.45}Q100 ${121-mouthDepth} 109 121Q96 ${124+mouthDepth} 81 121Z" fill="${female ? '#a65b58' : '#925e53'}" opacity=".79"/>
    <path d="M81 121Q92 123 96 122Q102 123 109 121" stroke="${dark}" stroke-width=".82" fill="none" opacity=".75"/>
    <path d="M90 125Q97 127 102 124" stroke="${light}" stroke-width=".75" fill="none" opacity=".61"/>
` }
    ${cinematic && !template && hairTint ? '<ellipse cx="95" cy="24" rx="46" ry="16" fill="'+hairTint+'" opacity=".22" style="mix-blend-mode:soft-light" filter="'+paint('soft')+'"/>' : ''}
    ${cinematic && !template && irisTint ? '<g fill="'+irisTint+'" opacity=".53"><circle cx="77" cy="'+eyes+'" r="1.15"/><circle cx="114" cy="'+eyes+'" r="1.15"/></g>' : ''}
    ${facialHair ? '<path d="'+facialHair+'" fill="#261c1b" opacity=".67" fill-rule="evenodd" filter="'+paint('soft')+'"/>' : ''}
    ${glasses}
    ${renderNavyCover(uniformVariant,grade)}
    <rect x="0" y="154" width="192" height="66" clip-path="${paint('shirtMask')}" filter="${paint('grain')}" opacity=".065"/>
  </svg>`;
}




