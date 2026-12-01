import { CHARACTER_FX, $escape as esc } from './character-fx.js?v=arena4';
const phases=['idle','attack','special'];
const statTypes = [['attack','⚔️ 공격'],['defense','🛡 방어'],['dominance','👑 지배'],['empathy','💗 공감']];
const rosterArt = {
  header: [['header-idle'], ['header-peck'], ['header-berserker','header-shadow']],
  kimi: [['@kimi','camera'], ['@kimi','camera'], ['@kimi','guitar']],
  harper: [['harper-typing'], ['harper-charge','sun','keycaps'], ['harper-charge','sun','keycaps']],
  eden: [['@eden'], ['@eden','crown'], ['@eden','crown']],
  hailey: [['@hailey','apple'], ['@hailey','apple','glasses'], ['@hailey','tree']],
  andrew: [['andrew-salute','andrew-discipline','andrew-idle'], ['andrew-kick','ball'], ['andrew-kick','banner']],
  ian: [['@ian','flag'], ['@ian','calculator','flag'], ['@ian','flag']],
  kade: [['@kade'], ['@kade','bone'], ['@kade','shield']],
  olivia: [['olivia-nap'], ['@olivia'], ['@olivia']],
  jacob: [['jacob-portrait','@toy-red','@toy-green'], ['jacob-portrait'], ['jacob-terror','@ghost-clown']],
  aiden: [['aiden-idle'], ['aiden-bubbles'], ['aiden-summon']],
  sally: [['sally-idle'], ['sally-swing','hammer'], ['sally-drop','diamond']],
  z: [['z-idle'], ['z-spikes','quill'], ['header-berserker','summon-circle']],
  l: [['l-idle'], ['l-reveal','louis-venom'], ['l-reveal','louis-venom']],
  henry: [['henry-idle'], ['henry-charge','glasses'], ['henry-coat']],
  tifari: [['tifari'], ['tifari'], ['tifari']]
};
const rows = Object.keys(rosterArt);
const spritePath = name => {
  if (name.startsWith('@')) {
    const asset = name.slice(1);
    return `../assets/${['toy-red','toy-green','ghost-clown'].includes(asset) ? 'fx' : 'moles/plush'}/${asset}.png`;
  }
  if (name.endsWith('-portrait') || ['harper-portrait','harper-typing','harper-charge','sally-portrait','olivia-nap','olivia-portrait','jacob-portrait','jacob-terror'].includes(name)) {
    return `../assets/cards/${name}.webp`;
  }
  return `../assets/fx/plush/${name}.webp`;
};
function portraitSource(m) {
 if (!rosterArt[m.id]) return `../${m.image}`;
 const name = m.id === 'olivia' ? 'olivia-bust' : `${m.id}-portrait`;
 return `../assets/cards/${name}.webp`;
}
function paintedBackdrop(id, state) {
 const index = rows.indexOf(id === "tifari" ? "hailey" : id);
 if (index < 0) return '';
 const sheet = Math.floor(index / 5) + 1;
 const y = index % 5 * 25;
 const x = phases.indexOf(state) * 50;
 return `<span class="mfx-painted-background" aria-hidden="true"><span style="--mfx-atlas:url('../assets/cards/backdrops-${sheet}.webp');--mfx-atlas-x:${x}%;--mfx-atlas-y:${y}%"></span></span>`;
}

function portrait(m, alt) {
 return `${paintedBackdrop(m.id,'idle')}<img class="mfx-portrait-art" src="${esc(portraitSource(m))}" alt="${esc(alt)}">`;
}

const heading=m=>m.nickname||m.trait||'두더지 카드';
const statBadges=m=>statTypes.map(([key,label])=>`<span class="mfx-live-stat">${label} <b>${esc(m.stats?.[key]??'—')}</b></span>`).join('');
const summaries = {
 header:'머리를 쪼아 금화를 흩뿌린다.', kimi:'셔터를 눌러 섬광을 터뜨린다.',
 harper:'검은 태양 아래 키캡을 날린다.', eden:'손짓으로 상대를 밀어붙인다.',
 hailey:'안경을 쓰고 은사과를 던진다.', andrew:'경례 후 불꽃 슛을 날린다.',
 ian:'깃발을 들고 사자후를 터뜨린다.', kade:'골육봉으로 치고 방어막을 친다.',
 olivia:'키미에겐 하트, 션에겐 별빛 안광.', jacob:'광대 인형을 돌리며 따봉!',
 aiden:'대왕 해파리로 상대를 감전시킨다.', sally:'망치 연타 뒤 다이아몬드가 낙하한다.',
 z:'가시를 쏘고 헤더를 소환한다.', l:'후드 속에서 독을 뿜는다.',
 henry:'후드티를 벗고 털코트로 변신한다.', tifari:'더블이면 상대 주위를 웽웽 돈다.'
};
function tile(m) {
 const nick = heading(m);
 return `<div class="nickname-band"><div class="gold-nameplate"><span class="${nick.length > 12 ? 'long-nickname' : ''}">${esc(nick)}</span></div></div>
 <div class="mfx-cover">${portrait(m,`${m.name} 상반신`)}</div>
 <div class="mfx-mini-details"><div class="mfx-mini-name">${esc(m.name)}</div><div class="mfx-mini-stats">${statBadges(m)}</div><div class="mfx-mini-trait">${esc(summaries[m.id] || m.trait)}</div></div>`;
}

export { tile, heading, statBadges, portrait, portraitSource, rosterArt, spritePath, paintedBackdrop };
