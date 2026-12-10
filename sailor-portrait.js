'use strict';

let portraitSerial = 0;

function themedSailorAppearance(profile) {
  if (profile.portraitStyle !== 'Illustrated') return profile;
  const presets = {Fair:'Light',Light:'Light',Medium:'Medium',Tan:'Medium',Deep:'Deep',Dark:'Deep'};
  const tone = {Fair:'Fair',Light:'Natural',Medium:'Natural',Tan:'Tan',Deep:'Natural',Dark:'Deep'};
  const beard = String(profile.beard || '');
  return {
    ...profile,
    portraitStyle:'Cinematic',
    portraitPreset:profile.portraitPreset || presets[profile.skin] || 'Medium',
    cinematicTone:profile.cinematicTone || tone[profile.skin] || 'Natural',
    cinematicBeard:profile.cinematicBeard || (beard.startsWith('Beard') ? 'Beard' :
      beard.toLowerCase().includes('mustache') ? 'Mustache' : 'None')
  };
}

function hasTemplateServicePortrait(profile, uniformVariant, grade) {
  return (!profile.portraitStyle || profile.portraitStyle === 'Template') && uniformVariant === 'service' && grade <= 6;
}

// Atlas positions and collar edges are measured in source pixels.
const uniformFabric = {
  nwu:[0,0,144,242,58,'round'],
  'officer-khaki':[1,0,145,242,98,'open'],
  'officer-white':[2,0,145,244,24,'round'],
  'officer-blue':[3,0,146,245,37,'open'],
  'dress-blue':[0,340,144,241,37,'open'],
  'dress-white':[1,340,144,242,24,'round'],
  'service-khaki':[2,340,145,242,103,'open'],
  'working-white':[3,340,144,244,103,'open'],
  crackerjack:[0,680,140,245,68,'round'],
  'jumper-blue':[1,680,144,244,68,'round'],
  service:[2,680,145,244,110,'open'],
  ptu:[3,680,138,249,58,'round']
};

// Neck points are measured against each portrait. Shoulder slope applies outside the collar.
const portraitUniformFits = {
  template: {male:[56,138,155,.10],female:[60,133,161,.13]},
  male: [[58,137,156,.09],[56,138,157,.10],[57,139,156,.11]],
  female: [[66,132,161,.13],[61,139,163,.12],[62,130,160,.14]]
};

function fittedSailorUniform(variant, grade, fit, id, lighting) {
  const selected = grade >= 7 && variant === 'jumper-blue' ? 'dress-blue' :
    grade >= 7 && variant === 'crackerjack' ? 'dress-white' : variant;
  const [column,row,collarLeft,collarRight,depth,shape] = uniformFabric[selected] || uniformFabric.nwu;
  const [left,right,neckY,shoulderSlope] = fit;
  const center = (left+right)/2;
  const collarCenter = (collarLeft+collarRight)/2;
  const scaleX = (right-left)/(collarRight-collarLeft);
  const collarDrop = selected === 'ptu' ? 20 : shape === 'open' && depth > 80 ? 24 : 25;
  const scaleY = Math.min(.57,collarDrop/depth);
  const seatY = neckY - 2;
  const collar = shape === 'open'
    ? `Q${collarLeft+4} ${depth*.46} ${collarCenter} ${depth}Q${collarRight-4} ${depth*.46} ${collarRight} 0`
    : `C${collarLeft+3} ${depth*1.25} ${collarRight-3} ${depth*1.25} ${collarRight} 0`;
  const outline = `M0 340V105Q0 82 33 66Q95 37 ${collarLeft-23} 25L${collarLeft} 0${collar}L${collarRight+22} 25Q282 38 351 67Q384 82 384 104V340Z`;
  const seam = `M${collarLeft} 0${collar}`;
  const clip = 'uniform-cutout-' + id;
  const fabric = 'uniform-fabric-' + id;
  const tone = 'uniform-tone-' + id;
  const tint = lighting === 'Cool dusk' ? '.92 0 0 0 0  0 .97 0 0 0  0 0 1.08 0 0  0 0 0 1 0' :
    lighting === 'Studio neutral' ? '1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0' :
    '1.03 0 0 0 0  0 1 0 0 0  0 0 .95 0 0  0 0 0 1 0';
  const sections = [
    [0,collarLeft,collarLeft,-shoulderSlope],
    [collarRight,384,collarRight,shoulderSlope],
    [collarLeft,collarRight,collarCenter,0]
  ];
  // The outer panels meet the collar without changing its shape.
  const pieces = sections.map(([from,to,anchor,slope],index) => {
    const part = clip+'-'+index;
    const shear = slope*scaleX;
    return `<defs><clipPath id="${part}"><rect x="${from-2}" width="${to-from+4}" height="340"/></clipPath></defs>
      <g transform="matrix(${scaleX} ${shear} 0 ${scaleY} ${center-scaleX*collarCenter} ${seatY-shear*anchor})" clip-path="url(#${part})"><use href="#${fabric}"/></g>`;
  }).join('');
  return `<g data-garment="${variant}" data-fabric="${selected}" data-neck-fit="${left} ${right} ${neckY}">
    <defs>
      <clipPath id="${clip}"><path d="${outline}"/></clipPath>
      <filter id="${tone}" color-interpolation-filters="sRGB"><feColorMatrix values="${tint}"/></filter>
      <g id="${fabric}" clip-path="url(#${clip})">
        <image href="sailor-uniform-fabric.png" x="${-column*384}" y="${-row}" width="1536" height="1024" filter="url(#${tone})"/>
        <path d="${seam}" fill="none" stroke="#12131b" stroke-opacity=".28" stroke-width="3"/>
      </g>
    </defs>
    ${pieces}
  </g>`;

}

function renderSailorPortrait(profile, uniformVariant, grade) {
  profile = themedSailorAppearance(profile);
  const id = 'portrait-' + ++portraitSerial + '-';
  const paint = name => 'url(#' + id + name + ')';
  const female = profile.gender === 'Female';
  const template = !profile.portraitStyle || profile.portraitStyle === 'Template';
  if (hasTemplateServicePortrait(profile,uniformVariant,grade)) {
    const device = navyCoverDevice(grade);
    return `<svg viewBox="-5 -9 202 229" role="img" aria-label="Sailor in Navy Service Uniform" data-portrait="template" data-uniform-art="nsu" xmlns="http://www.w3.org/2000/svg">
      <rect x="-5" y="-9" width="202" height="229" fill="#091a28"/>
      <g class="navy-cover-art" data-cover="enlisted-garrison">
        <image href="nsu-template-portraits.png" width="1774" height="887" x="${female ? -887 : 0}" transform="scale(.21646 .24803)"/>
        ${device ? '<g data-placement="wearer-left-cover" transform="translate(108 28) rotate(4 8 7) scale(.165)" style="filter:drop-shadow(0 1px 1.25px #101116)">' + device + '</g>' : ''}
      </g>
    </svg>`;
  }
  if (template && uniformVariant === 'nwu') {
    const crop = female ? [5,188,310,355] : [290,135,295,338];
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
  const variant = uniformVariant;
  // Match the neckline to the visible neck in each portrait atlas.
  const form = female ? 'female' : 'male';
  const fit = template ? portraitUniformFits.template[form] : portraitUniformFits[form][atlasColumn];
  const garment = fittedSailorUniform(variant,grade,fit,id,profile.portraitLight);
  const cover = navyCoverFor(variant,grade);
  const coverWidth = template ? 1.03 : female ? 1.09 : 1.13;
  const coverLift = template ? -7 : female ? 5 : 1;
  const coverFit = `translate(96 ${coverLift}) scale(${coverWidth} 1) translate(-96 0)`;
  // Keep the forehead and hair below the seated brim, including long hair at the sides.
  const visibleBelowCover = !cover ? '' : cover.endsWith('garrison')
    ? 'M47 96L46 77Q49 65 52 54Q95 58 120 57L140 53Q145 62 149 77L145 96Z'
    : cover.endsWith('combination')
      ? 'M47 96L45 77Q48 65 52 57Q97 62 141 57L148 67L151 77L145 96Z'
      : 'M47 96L45 76L52 53Q96 60 141 53L148 76L145 96Z';
  const underCover = cover ? ' mask="' + paint('belowCover') + '"' : '';

  const [neckLeft, neckRight, neckY] = fit;
  const photoMask = `M${neckLeft-4} ${neckY-37}H${neckRight+4}L${neckRight} ${neckY-5}L${neckRight+1} ${neckY+7}Q${neckRight-5} ${neckY+25} ${(neckLeft+neckRight)/2} ${neckY+32}Q${neckLeft+4} ${neckY+25} ${neckLeft-1} ${neckY+7}L${neckLeft} ${neckY-5}Z`;
  const hairTint = {Brown:'#663d23',Auburn:'#a65332',Blonde:'#d1975f',Gray:'#97a5b0'}[profile.color];
  const eyes = template ? (female ? 69.8 : 63.6) : female ? 76.4 : 72.3;
  const irisTint = {Hazel:'#817346',Green:'#678d54',Blue:'#538cb5',Gray:'#81949a'}[profile.eye];
  const facialHair = !female && !template && {
    Mustache:'M77 106Q82 100 95 103Q106 100 114 106L112 110Q105 105 96 108Q88 105 79 110Z',
    Goatee:'M77 106Q83 100 95 103Q107 100 114 106L112 109Q103 106 96 108Q87 106 79 109ZM86 121Q96 130 105 121Q105 137 95 140Q86 137 86 121Z',
    Beard:'M51 96Q57 114 74 120Q75 109 81 104Q86 100 95 104Q107 100 113 106Q122 109 121 119Q132 112 142 96L137 120Q128 140 111 147Q96 153 81 144Q63 136 55 121ZM80 113Q90 123 97 122Q108 122 113 113Q104 109 96 111Q86 109 80 113Z'
  }[profile.cinematicBeard];
  const eyewearY = eyes;
  const glasses = !template && profile.glasses ? '<g stroke="#222734" fill="#a2bcc9" fill-opacity=".15" stroke-width="1.45"><rect x="62" y="'+(eyewearY-7)+'" width="26" height="14" rx="4"/><rect x="104" y="'+(eyewearY-7)+'" width="26" height="14" rx="4"/><path d="M88 '+eyewearY+'q8-4 16 0M62 '+eyewearY+'l-10-3m78 3l10-3" fill="none"/></g>' : '';
  return `<svg viewBox="-6 -10 204 244" role="img" aria-label="Live sailor portrait" data-portrait="${template ? 'template' : 'cinematic'}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      ${cover ? `<linearGradient id="${id}templeFade" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${coverLift+72}" y2="${coverLift+96}"><stop stop-color="black"/><stop offset="1" stop-color="white"/></linearGradient>
      <mask id="${id}belowCover" maskUnits="userSpaceOnUse" x="0" y="0" width="192" height="220">
        <rect width="192" height="220" fill="${paint('templeFade')}"/>
        <path d="${visibleBelowCover}" transform="${coverFit}" fill="white" filter="${paint('soft')}"/>
      </mask>` : ''}
      <linearGradient id="${id}photoFade" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${neckY-40}" y2="${neckY-5}"><stop stop-color="white"/><stop offset="1" stop-color="black"/></linearGradient>
      <mask id="${id}cinematicMask" maskUnits="userSpaceOnUse" x="0" y="0" width="192" height="220">
        <rect width="192" height="${neckY}" fill="${paint('photoFade')}"/>
        <path d="${photoMask}" fill="white"/>
      </mask>
      <filter id="${id}tone" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feColorMatrix values="${exposure || '1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0'}"/></filter>
      <filter id="${id}soft"><feGaussianBlur stdDeviation="1.2"/></filter>
    </defs>
    <rect x="-6" y="-10" width="204" height="244" fill="#10242c"/>
    <ellipse cx="94" cy="219" rx="89" ry="21" fill="#11191e" opacity=".48"/>
    ${template ? `<g${underCover}><g class="template-head" mask="${paint('cinematicMask')}"><image href="template-sailor-faces.png" x="${female ? -887 : 0}" y="0" width="1774" height="887" transform="scale(.21646 .23913)"/></g></g>` : `<g${underCover}><g class="cinematic-head" mask="${paint('cinematicMask')}" data-frame="${atlasX} ${atlasY}"><image href="cinematic-sailors.png" x="${-atlasX}" y="${-atlasY}" width="1536" height="1024" transform="scale(.375 .376068)" filter="${paint('tone')}"/></g></g>`}
    ${garment}
    ${variant === 'ptu' ? '<text x="140" y="202" transform="rotate(-5 140 202)" fill="#d7b852" font-size="8" font-weight="bold" text-anchor="middle">NAVY</text>' : ''}
    ${!cover && !template && hairTint ? '<ellipse cx="95" cy="24" rx="46" ry="16" fill="'+hairTint+'" opacity=".22" style="mix-blend-mode:soft-light" filter="'+paint('soft')+'"/>' : ''}
    ${!template && irisTint ? '<g fill="'+irisTint+'" opacity=".53"><circle cx="77" cy="'+eyes+'" r="1.15"/><circle cx="114" cy="'+eyes+'" r="1.15"/></g>' : ''}
    ${facialHair ? '<path d="'+facialHair+'" fill="#261c1b" opacity=".67" fill-rule="evenodd" filter="'+paint('soft')+'"/>' : ''}
    ${glasses}
    ${cover ? `<g transform="${coverFit}"><path d="M49 58Q96 68 143 58" fill="none" stroke="#0b1016" opacity=".5" stroke-width="5" filter="${paint('soft')}"/>${renderNavyCover(variant,grade)}</g>` : ''}
  </svg>`;
}




