import { gnd, mast, feed, lbl, box, resbox, arrow } from '@/lib/schematic';

// Each entry is the *inner* markup of a 280x160 viewBox SVG.
// The <Diagram> component supplies the <svg> wrapper.
export const DIAGRAMS: Record<string, string> = {
  // --- Dipoles ---
  halfwave:
    mast(20, 40) + mast(260, 40) +
    `<line class="a-wire" x1="22" y1="40" x2="258" y2="40"/>` +
    feed(140, 40) + `<line class="a-feedline" x1="140" y1="40" x2="140" y2="122"/>` +
    box(126, 122, 28, 15, 'TX') + lbl(140, 32, '½λ', 'a-txt2', 'middle') + gnd(6, 274),

  folded:
    mast(20, 38) + mast(260, 38) +
    `<line class="a-wire" x1="22" y1="38" x2="258" y2="38"/><line class="a-wire" x1="22" y1="50" x2="258" y2="50"/><path class="a-wire" d="M22 38 a6 6 0 0 0 0 12"/><path class="a-wire" d="M258 38 a6 6 0 0 1 0 12"/>` +
    feed(140, 50) + `<line class="a-feedline" x1="140" y1="50" x2="140" y2="120"/>` +
    box(120, 120, 40, 15, '4:1') + lbl(140, 30, '½λ folded', 'a-txt2', 'middle') + gnd(6, 274),

  fan:
    mast(140, 32) + feed(140, 38) + `<line class="a-feedline" x1="140" y1="38" x2="140" y2="118"/>` +
    box(124, 118, 32, 15, 'TX') +
    `<line class="a-wire" x1="140" y1="38" x2="44" y2="74"/><line class="a-wire" x1="140" y1="38" x2="236" y2="74"/><line class="a-wire" x1="140" y1="38" x2="64" y2="60"/><line class="a-wire" x1="140" y1="38" x2="216" y2="60"/><line class="a-wire" x1="140" y1="38" x2="84" y2="48"/><line class="a-wire" x1="140" y1="38" x2="196" y2="48"/>` +
    lbl(40, 86, '3 bands', 'a-txt') + gnd(6, 274),

  linked:
    mast(20, 40) + mast(260, 40) +
    `<line class="a-wire" x1="22" y1="40" x2="86" y2="40"/><line class="a-wire" x1="98" y1="40" x2="182" y2="40"/><line class="a-wire" x1="194" y1="40" x2="258" y2="40"/><rect class="a-box" x="86" y="36" width="12" height="8" rx="1"/><rect class="a-box" x="182" y="36" width="12" height="8" rx="1"/>` +
    feed(140, 40) + `<line class="a-feedline" x1="140" y1="40" x2="140" y2="120"/>` +
    box(126, 120, 28, 15, 'TX') + lbl(92, 30, 'link', 'a-txt2', 'middle') + lbl(188, 30, 'link', 'a-txt2', 'middle') + gnd(6, 274),

  trapped:
    mast(20, 40) + mast(260, 40) +
    `<line class="a-wire" x1="22" y1="40" x2="92" y2="40"/><line class="a-wire" x1="110" y1="40" x2="170" y2="40"/><line class="a-wire" x1="188" y1="40" x2="258" y2="40"/><rect class="a-box" x="92" y="34" width="18" height="12" rx="2"/><rect class="a-box" x="170" y="34" width="18" height="12" rx="2"/>` +
    lbl(101, 43, '⊏', 'a-txt2', 'middle') + lbl(179, 43, '⊏', 'a-txt2', 'middle') +
    feed(140, 40) + `<line class="a-feedline" x1="140" y1="40" x2="140" y2="120"/>` +
    box(126, 120, 28, 15, 'TX') + lbl(101, 30, 'trap', 'a-txt2', 'middle') + lbl(179, 30, 'trap', 'a-txt2', 'middle') + gnd(6, 274),

  // --- Doublets ---
  doublet:
    mast(20, 40) + mast(260, 40) + `<line class="a-wire" x1="22" y1="40" x2="258" y2="40"/>` +
    feed(140, 40) + `<line class="a-feedline" x1="135" y1="40" x2="135" y2="116"/><line class="a-feedline" x1="145" y1="40" x2="145" y2="116"/>` +
    box(118, 116, 44, 16, 'bal. ATU') + lbl(140, 32, 'any length', 'a-txt', 'middle') + gnd(6, 274),

  edz:
    mast(10, 46) + mast(270, 46) + `<line class="a-wire" x1="12" y1="46" x2="268" y2="46"/>` +
    feed(140, 46) + `<line class="a-feedline" x1="135" y1="46" x2="135" y2="118"/><line class="a-feedline" x1="145" y1="46" x2="145" y2="118"/>` +
    box(120, 118, 40, 15, 'ATU') +
    `<path class="a-lobe" d="M140 46 L70 12 L120 40 Z"/><path class="a-lobe" d="M140 46 L210 12 L160 40 Z"/>` +
    lbl(140, 36, '1.28λ · +3dB bcast', 'a-txt2', 'middle') + gnd(6, 274),

  g5rv:
    mast(20, 40) + mast(260, 40) + `<line class="a-wire" x1="22" y1="40" x2="258" y2="40"/>` +
    feed(140, 40) + `<line class="a-feedline" x1="136" y1="40" x2="136" y2="92"/><line class="a-feedline" x1="144" y1="40" x2="144" y2="92"/>` +
    box(120, 92, 40, 14, '≈10.4m') + `<line class="a-feedline" x1="140" y1="106" x2="140" y2="122"/>` +
    box(126, 122, 28, 15, 'coax') + lbl(140, 32, 'matched doublet', 'a-txt', 'middle') + gnd(6, 274),

  // --- End-fed resonant ---
  efhw:
    mast(34, 40) + box(18, 108, 30, 16, '49:1') +
    `<path class="a-wire" d="M33 108 L33 46 L262 40"/>` + mast(262, 40) +
    `<line class="a-dash" x1="48" y1="116" x2="120" y2="128"/>` + feed(33, 108) +
    `<line class="a-feedline" x1="33" y1="124" x2="33" y2="138"/>` +
    lbl(150, 36, '½λ end-fed · harmonic multiband', 'a-txt2', 'middle') + lbl(84, 138, 'short c-poise', 'a-txt') + gnd(6, 274),

  zepp:
    mast(60, 40) + mast(270, 40) + `<line class="a-wire" x1="62" y1="40" x2="268" y2="40"/>` +
    `<line class="a-feedline" x1="57" y1="40" x2="57" y2="112"/><line class="a-feedline" x1="64" y1="40" x2="64" y2="112"/>` +
    box(40, 112, 42, 15, 'ATU') + lbl(165, 32, '½λ wire', 'a-txt', 'middle') + lbl(60, 80, '¼λ stub', 'a-txt2') + gnd(6, 274),

  refd:
    mast(40, 40) + mast(262, 40) + `<line class="a-wire" x1="42" y1="40" x2="260" y2="40"/>` +
    box(24, 33, 20, 14, 'L/C') + `<line class="a-feedline" x1="34" y1="47" x2="34" y2="120"/>` +
    box(20, 120, 28, 15, 'coax') + lbl(160, 32, '½λ · single band', 'a-txt', 'middle') + gnd(6, 274),

  // --- Verticals ---
  vert14:
    `<line class="a-wire" x1="140" y1="138" x2="140" y2="34"/>` + feed(140, 138) +
    `<line class="a-dash" x1="140" y1="140" x2="86" y2="142"/><line class="a-dash" x1="140" y1="140" x2="194" y2="142"/><line class="a-dash" x1="140" y1="140" x2="106" y2="146"/><line class="a-dash" x1="140" y1="140" x2="174" y2="146"/>` +
    `<line class="a-feedline" x1="146" y1="138" x2="170" y2="138"/>` +
    arrow(140, 120, 210, 96) + lbl(140, 28, '¼λ', 'a-txt2', 'middle') + lbl(178, 90, '≈20°', 'a-txt2') + lbl(96, 156, 'radials', 'a-txt') + gnd(60, 220),

  vert12:
    `<line class="a-wire" x1="140" y1="136" x2="140" y2="20"/>` + box(122, 128, 36, 14, 'match') +
    `<line class="a-dash" x1="140" y1="142" x2="100" y2="144"/><line class="a-dash" x1="140" y1="142" x2="180" y2="144"/>` +
    arrow(140, 116, 212, 94) + lbl(140, 14, '½λ', 'a-txt2', 'middle') + lbl(180, 88, '≈15-20°', 'a-txt2') + lbl(98, 156, 'few radials', 'a-txt') + gnd(70, 210),

  invl:
    `<path class="a-wire" d="M40 138 L40 44 L240 44"/>` + mast(40, 40) + mast(240, 42) + feed(40, 138) +
    `<line class="a-dash" x1="40" y1="140" x2="92" y2="142"/><line class="a-dash" x1="40" y1="140" x2="6" y2="142"/>` +
    `<line class="a-feedline" x1="46" y1="138" x2="70" y2="138"/>` +
    arrow(48, 118, 120, 96) + lbl(28, 90, '¼λ↑', 'a-txt2', 'end') + lbl(140, 36, 'top wire', 'a-txt', 'middle') + gnd(0, 160),

  invu:
    mast(60, 38) + mast(220, 38) + `<path class="a-wire" d="M60 110 L60 40 L220 40 L220 110"/>` +
    feed(140, 40) + `<line class="a-feedline" x1="140" y1="40" x2="140" y2="120"/>` +
    box(126, 120, 28, 15, 'TX') + lbl(140, 32, 'top-loaded', 'a-txt', 'middle') + lbl(60, 124, 'drop', 'a-txt', 'middle') + lbl(220, 124, 'drop', 'a-txt', 'middle') + gnd(6, 274),

  // --- Loops ---
  hloop:
    mast(46, 52) + mast(238, 40) + mast(252, 92) + mast(60, 108) +
    `<path class="a-wire" d="M46 52 L238 40 L252 92 L60 108 Z"/>` +
    feed(60, 108) + `<line class="a-feedline" x1="60" y1="108" x2="60" y2="138"/>` +
    lbl(150, 30, '1λ horizontal · quiet', 'a-txt2', 'middle') + arrow(150, 72, 150, 30) + lbl(160, 50, 'NVIS↑', 'a-txt') + gnd(6, 274),

  delta:
    mast(140, 28) + `<path class="a-wire" d="M140 30 L222 122 L58 122 Z"/>` +
    feed(58, 122) + `<line class="a-feedline" x1="58" y1="122" x2="58" y2="138"/>` +
    arrow(70, 108, 140, 84) + lbl(140, 22, '1λ', 'a-txt2', 'middle') + lbl(118, 80, 'low-angle V', 'a-txt2') + gnd(6, 274),

  quad:
    `<line class="a-mast" x1="65" y1="80" x2="215" y2="80" stroke-dasharray="3 3"/><line class="a-mast" x1="140" y1="30" x2="140" y2="130" stroke-dasharray="3 3"/><path class="a-wire" d="M140 30 L215 80 L140 130 L65 80 Z"/>` +
    feed(140, 130) + `<line class="a-feedline" x1="140" y1="130" x2="170" y2="130"/>` +
    lbl(140, 22, '1λ loop', 'a-txt2', 'middle') + arrow(176, 80, 236, 80) + lbl(186, 72, 'gain', 'a-txt'),

  skyloop:
    mast(40, 58) + mast(244, 36) + mast(258, 96) + mast(54, 116) +
    `<path class="a-wire" d="M40 58 L244 36 L258 96 L54 116 Z"/>` +
    feed(54, 116) + `<line class="a-feedline" x1="54" y1="116" x2="54" y2="138"/>` +
    lbl(150, 28, 'lowest-band 1λ · all-band w/ tuner', 'a-txt2', 'middle') + gnd(6, 274),

  bisquare:
    `<path class="a-wire" d="M140 130 L218 80 L146 28 M134 28 L62 80 L140 130"/>` +
    feed(140, 130) + `<line class="a-feedline" x1="140" y1="130" x2="140" y2="148"/>` +
    `<line class="a-wire" x1="134" y1="28" x2="146" y2="28" stroke-dasharray="2 2"/>` +
    arrow(218, 80, 248, 80) + arrow(62, 80, 32, 80) + lbl(140, 22, '2λ · +4dB', 'a-txt2', 'middle') + lbl(150, 40, 'open', 'a-txt'),

  // --- Directional wire arrays ---
  moxon:
    `<path class="a-wire" d="M68 102 L122 102 M158 102 L212 102 M68 102 L68 78 M212 102 L212 78"/><path class="a-wire" d="M60 54 L220 54 M60 54 L60 74 M220 54 L220 74"/>` +
    feed(140, 102) + `<line class="a-feedline" x1="140" y1="102" x2="140" y2="134"/>` +
    box(126, 134, 28, 14, 'TX') + lbl(140, 46, 'reflector', 'a-txt', 'middle') + lbl(140, 118, 'driven', 'a-txt', 'middle') + arrow(245, 78, 245, 118) + lbl(252, 100, 'fwd', 'a-txt'),

  wyagi:
    `<line class="a-mast" x1="140" y1="44" x2="140" y2="128" stroke-dasharray="3 3"/><line class="a-wire" x1="68" y1="50" x2="212" y2="50"/><line class="a-wire" x1="78" y1="86" x2="138" y2="86"/><line class="a-wire" x1="142" y1="86" x2="202" y2="86"/><line class="a-wire" x1="88" y1="118" x2="192" y2="118"/>` +
    feed(140, 86) + `<line class="a-feedline" x1="140" y1="86" x2="170" y2="86"/>` +
    lbl(218, 53, 'refl', 'a-txt') + lbl(208, 121, 'dir', 'a-txt') + arrow(140, 40, 140, 16) + lbl(150, 30, 'beam', 'a-txt'),

  lazyh:
    mast(56, 50) + mast(224, 50) + mast(56, 90) + mast(224, 90) +
    `<line class="a-wire" x1="58" y1="50" x2="222" y2="50"/><line class="a-wire" x1="58" y1="90" x2="222" y2="90"/><line class="a-feedline" x1="140" y1="50" x2="140" y2="90"/>` +
    feed(140, 90) + `<line class="a-feedline" x1="140" y1="90" x2="140" y2="126"/>` +
    box(126, 126, 28, 14, 'TX') + arrow(222, 70, 254, 70) + arrow(58, 70, 26, 70) + lbl(140, 42, 'stacked ½λ', 'a-txt2', 'middle'),

  bobtail:
    `<line class="a-wire" x1="40" y1="44" x2="240" y2="44"/><line class="a-wire" x1="40" y1="44" x2="40" y2="124"/><line class="a-wire" x1="140" y1="44" x2="140" y2="124"/><line class="a-wire" x1="240" y1="44" x2="240" y2="124"/>` +
    feed(140, 124) + `<line class="a-feedline" x1="140" y1="124" x2="140" y2="138"/>` +
    arrow(140, 124, 206, 104) + arrow(140, 124, 74, 104) + lbl(140, 38, 'phasing wire', 'a-txt2', 'middle') + lbl(178, 98, 'low-angle V', 'a-txt') + gnd(6, 274),

  sterba:
    `<line class="a-wire" x1="44" y1="46" x2="248" y2="46"/><line class="a-wire" x1="44" y1="110" x2="248" y2="110"/><line class="a-wire" x1="44" y1="46" x2="44" y2="110"/><line class="a-wire" x1="112" y1="46" x2="112" y2="110"/><line class="a-wire" x1="180" y1="46" x2="180" y2="110"/><line class="a-wire" x1="248" y1="46" x2="248" y2="110"/>` +
    feed(146, 110) + `<line class="a-feedline" x1="146" y1="110" x2="146" y2="138"/>` +
    arrow(146, 78, 254, 78) + arrow(146, 78, 38, 78) + lbl(146, 38, 'phased curtain', 'a-txt2', 'middle') + gnd(6, 274),

  // --- Traveling-wave ---
  rhombic:
    `<path class="a-wire" d="M28 80 L140 30 L252 80 L140 130 Z"/>` +
    feed(28, 80) + `<line class="a-feedline" x1="28" y1="80" x2="10" y2="80"/>` +
    resbox(238, 75, 'R') + `<line class="a-res" x1="262" y1="79" x2="270" y2="79"/><line class="a-tick" x1="270" y1="76" x2="270" y2="83"/>` +
    arrow(150, 80, 232, 80) + lbl(140, 22, 'terminated · 12-18dBi', 'a-txt2', 'middle') + lbl(30, 96, 'feed', 'a-txt', 'middle'),

  vbeam:
    feed(34, 80) + `<line class="a-feedline" x1="34" y1="80" x2="16" y2="80"/><line class="a-wire" x1="34" y1="80" x2="252" y2="44"/><line class="a-wire" x1="34" y1="80" x2="252" y2="116"/>` +
    arrow(120, 80, 210, 80) + lbl(40, 72, 'apex', 'a-txt') + lbl(140, 22, 'long-wire V', 'a-txt2', 'middle') + lbl(230, 134, '(opt. term)', 'a-txt', 'middle'),

  beverage:
    `<line class="a-wire" x1="30" y1="52" x2="252" y2="52"/>` + mast(30, 52, 86) + mast(252, 52, 86) +
    box(8, 46, 22, 14, 'RX') + resbox(246, 90, 'R') + `<line class="a-res" x1="254" y1="90" x2="254" y2="110"/>` +
    arrow(110, 52, 200, 52) + lbl(150, 42, 'long, low, terminated', 'a-txt2', 'middle') + lbl(160, 66, 'favoured dir →', 'a-txt') + gnd(6, 274, 118),

  t2fd:
    mast(40, 40) + mast(240, 80) +
    `<path class="a-wire" d="M52 50 L222 96 M52 62 L222 108 M52 50 a6 6 0 0 0 0 12 M222 96 a6 6 0 0 1 0 12"/>` +
    resbox(214, 96, 'R') + feed(120, 80) + `<line class="a-feedline" x1="120" y1="80" x2="120" y2="124"/>` +
    box(102, 124, 36, 14, 'balun') + lbl(120, 34, 'tilted · broadband', 'a-txt2', 'middle') + gnd(6, 274),
};
