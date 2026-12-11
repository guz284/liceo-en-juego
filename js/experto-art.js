/* Ilustraciones del nivel experto. Mismo trazo de birome y colores planos. */
window.RUMBO_XART = (function () {
  var INK = "#1E2A78";
  var S = 'stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  var GOLD = "#E3B341", GOLD_D = "#B8862B", GOLD_L = "#F6DE8D";
  var FONT = 'font-family="Bricolage Grotesque, sans-serif" font-weight="800"';

  function svg(vb, body, cls) {
    return '<svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"' + (cls ? ' class="' + cls + '"' : "") + ">" + body + "</svg>";
  }

  // Fichas de los acertijos
  var mateBody =
    '<path d="M11 15 C6 19 5 27 9 32 C12 36 20 37 25 34 C30 31 31 23 28 18 C26 14 22 12 19 12 C16 12 13 13 11 15Z" fill="#9C6B43" ' + S + '/>' +
    '<path d="M10.5 16.5 C15 13.5 24 13.5 27.5 17" stroke="' + INK + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
    '<path d="M12 16 C14 17.5 22 17.5 25 16" stroke="#6E8B3D" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<path d="M21 17 L29 4" stroke="#B7C0D1" stroke-width="3.2" stroke-linecap="round"/>' +
    '<path d="M21 17 L29 4" stroke="' + INK + '" stroke-width="1.2" stroke-linecap="round" opacity=".55"/>' +
    '<path d="M12 27 q5 3 11 0" stroke="#7A5230" stroke-width="2" fill="none" stroke-linecap="round"/>';
  var mate = svg("0 0 36 40", mateBody, "tok tok-mate");

  var termoBody =
    '<rect x="10" y="9" width="16" height="28" rx="4" fill="#2A6FAA" ' + S + '/>' +
    '<path d="M12.5 5 H23.5 V9 H12.5 Z" fill="#B7C0D1" ' + S + '/>' +
    '<path d="M23.5 6 H28 V9" stroke="' + INK + '" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<rect x="13" y="15" width="10" height="11" rx="2" fill="#fff" opacity=".9"/>' +
    '<path d="M15 20.5 h6" stroke="#2A6FAA" stroke-width="2" stroke-linecap="round"/>';
  var termo = svg("0 0 36 40", termoBody, "tok tok-termo");

  var leaf = svg("0 0 40 40",
    '<path d="M8 30 C8 16 18 8 32 8 C32 22 24 32 10 32 Z" fill="#59A27A" ' + S + '/>' +
    '<path d="M10 30 C16 24 22 18 28 12" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>', "leaf");

  var xmark = svg("0 0 24 24", '<path d="M6 6 L18 18 M18 6 L6 18" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round"/>', "xmark");

  var fblock = svg("0 0 24 24", '<text x="12" y="17.5" text-anchor="middle" ' + FONT + ' font-size="17" fill="currentColor">F</text>', "fglyph");

  var streak = svg("0 0 24 24",
    '<path d="M12 2.5 C13 6.5 17.5 8.5 17.5 14 C17.5 18 15 21.5 12 21.5 C9 21.5 6.5 18.5 6.5 15 C6.5 12.5 7.8 10.8 9.2 9.6 C9.2 12 10.2 13.3 11.2 13.6 C10.8 9.5 11.2 5.5 12 2.5Z" fill="#E9B23B" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>', "streak");

  var check = svg("0 0 24 24", '<path d="M5 12.5 L10 17 L19 7" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>', "chk");

  // Íconos de los acertijos para las tarjetas del día
  var pz = {
    carpinchos: svg("0 0 96 96",
      '<rect x="6" y="6" width="84" height="84" rx="8" fill="#fff" ' + S + '/>' +
      '<path d="M6 6 H48 V34 H27 V48 H6 Z" fill="#CFE3F7"/>' +
      '<path d="M48 6 H90 V48 H69 V27 H48 Z" fill="#F9D6CF"/>' +
      '<path d="M6 48 H27 V69 H48 V90 H6 Z" fill="#D7EDCF"/>' +
      '<path d="M27 34 H48 V27 H69 V48 H90 V90 H48 V69 H27 Z" fill="#FBE7A8"/>' +
      '<path d="M48 6 V34 H27 V48 H6 M48 27 H69 V48 H90 M27 48 V69 H48 V90" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linejoin="round"/>' +
      '<path d="M27 6 V90 M48 6 V90 M69 6 V90 M6 27 H90 M6 48 H90 M6 69 H90" stroke="' + INK + '" stroke-width=".8" opacity=".25"/>' +
      '<g transform="translate(7 52) scale(.2)">' + carpiHeadBody() + '</g>' +
      '<g transform="translate(70 31) scale(.2)">' + carpiHeadBody() + '</g>' +
      '<path d="M54 12 l9 9 M63 12 l-9 9 M33 75 l9 9 M42 75 l-9 9" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>'),
    mate: svg("0 0 96 96",
      '<rect x="6" y="6" width="84" height="84" rx="8" fill="#fff" ' + S + '/>' +
      '<path d="M48 6 V90 M6 48 H90" stroke="' + INK + '" stroke-width="1.2" opacity=".3"/>' +
      '<g transform="translate(9 7) scale(.95)">' + mateBody + '</g>' +
      '<g transform="translate(52 49) scale(.95)">' + mateBody + '</g>' +
      '<g transform="translate(51 7) scale(.95)">' + termoBody + '</g>' +
      '<g transform="translate(8 49) scale(.95)">' + termoBody + '</g>' +
      '<circle cx="48" cy="27" r="7" fill="#FFE45C" stroke="' + INK + '" stroke-width="2"/><path d="M44.5 25 h7 M44.5 29 h7" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="27" cy="48" r="7" fill="#FFE45C" stroke="' + INK + '" stroke-width="2"/><path d="M24.5 45.5 l5 5 M29.5 45.5 l-5 5" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>'),
    trazo: svg("0 0 96 96",
      '<rect x="6" y="6" width="84" height="84" rx="8" fill="#fff" ' + S + '/>' +
      '<path d="M27 6 V90 M48 6 V90 M69 6 V90 M6 27 H90 M6 48 H90 M6 69 H90" stroke="' + INK + '" stroke-width=".8" opacity=".25"/>' +
      '<path d="M16.5 16.5 H79.5 V37.5 H16.5 V58.5 H79.5 V79.5 H37.5" stroke="#FFE45C" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M16.5 16.5 H79.5 V37.5 H16.5 V58.5 H79.5 V79.5 H37.5" stroke="' + INK + '" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M48 27 H69" stroke="' + INK + '" stroke-width="4.5" stroke-linecap="round"/>' +
      '<circle cx="16.5" cy="16.5" r="8" fill="' + INK + '"/><text x="16.5" y="20.5" text-anchor="middle" ' + FONT + ' font-size="11" fill="#fff">1</text>' +
      '<circle cx="16.5" cy="58.5" r="8" fill="' + INK + '"/><text x="16.5" y="62.5" text-anchor="middle" ' + FONT + ' font-size="11" fill="#fff">2</text>' +
      '<circle cx="37.5" cy="79.5" r="8" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/><text x="37.5" y="83.5" text-anchor="middle" ' + FONT + ' font-size="11" fill="' + INK + '">3</text>')
  };

  function carpiHeadBody() {
    return '<path d="M132 56 C129 31 151 17 176 19 C198 21 208 38 207 57 C206 77 192 88 172 88 C151 88 134 77 132 56Z" fill="#9C6B43" transform="translate(-120 -6)"/>' +
      '<g transform="translate(-120 -6)"><path d="M187 24 C201 30 208 42 207 57 C206 71 199 81 188 85 C195 67 195 42 187 24Z" fill="#7A5230" opacity=".5"/>' +
      '<ellipse cx="151" cy="24" rx="9.5" ry="7.5" fill="#7A5230"/>' +
      '<circle cx="172" cy="43" r="5.5" fill="#24170D"/><circle cx="174" cy="41" r="1.8" fill="#fff"/>' +
      '<ellipse cx="201" cy="46" rx="3" ry="2.1" fill="#24170D"/>' +
      '<path d="M190 72 q5 4 11 -1" stroke="#24170D" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<circle cx="178" cy="63" r="6.5" fill="#E27D6A" opacity=".35"/></g>';
  }
  var carpiToken = svg("0 0 96 90", carpiHeadBody(), "tok tok-carpi");

  // Ilustraciones de los retos expertos
  var game = {
    xcarpi: svg("0 0 160 100",
      '<g stroke="#C9D7EA" stroke-width="1.5">' +
      '<path d="M14 8 V92 M38 8 V92 M62 8 V92 M86 8 V92 M14 8 H86 M14 32 H86 M14 56 H86 M14 80 H86"/></g>' +
      '<g transform="translate(16 58) scale(.1)"><path d="M22 104 C20 64 60 46 106 48 C148 50 170 68 172 96 C175 126 150 142 106 142 C60 142 24 135 22 104Z" fill="#9C6B43"/><path d="M132 56 C129 31 151 17 176 19 C198 21 208 38 207 57 C206 77 192 88 172 88 C151 88 134 77 132 56Z" fill="#9C6B43"/><circle cx="172" cy="43" r="6" fill="#24170D"/></g>' +
      '<g transform="translate(41 35) scale(.45)">' + leafBody() + '</g>' +
      '<g transform="translate(65 11) scale(.45)">' + leafBody() + '</g>' +
      '<path d="M26 68 V44 H50 V20 H74" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-dasharray="5 5" stroke-linecap="round" opacity=".6"/>' +
      '<rect x="98" y="16" width="50" height="68" rx="9" fill="#fff" ' + S + '/>' +
      '<text x="123" y="44" text-anchor="middle" ' + FONT + ' font-size="26" fill="' + INK + '">F</text>' +
      '<rect x="106" y="54" width="15" height="15" rx="3.5" fill="' + INK + '"/><path d="M113.5 65 V58 M110.5 61 L113.5 58 L116.5 61" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="125" y="54" width="15" height="15" rx="3.5" fill="' + INK + '"/><path d="M129 61.5 H136 M133 58.5 L136 61.5 L133 64.5" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="134" y="8" width="22" height="16" rx="8" fill="#FFE45C" ' + S + '/><text x="145" y="20" text-anchor="middle" ' + FONT + ' font-size="10" fill="' + INK + '">×6</text>'),
    plata: svg("0 0 160 100",
      '<path d="M18 86 H146" ' + S + '/>' +
      [0, 1, 2, 3, 4].map(function (i) {
        var h = [14, 18, 24, 32, 44][i], x = 24 + i * 24;
        return '<rect x="' + x + '" y="' + (86 - h) + '" width="16" height="' + h + '" rx="3" fill="' + (i === 4 ? "#FFE45C" : "#7DBBEA") + '" ' + S + '/>';
      }).join("") +
      '<path d="M22 64 C52 60 84 50 104 36 C116 28 126 20 136 12" stroke="#2E7D4F" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<path d="M128 10 L137 11 L134 20" stroke="#2E7D4F" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="40" cy="26" r="14" fill="#E9C46A" ' + S + '/><text x="40" y="31.5" text-anchor="middle" ' + FONT + ' font-size="15" fill="' + INK + '">%</text>'),
    detective: svg("0 0 160 100",
      '<rect x="12" y="18" width="128" height="66" rx="8" fill="#fff" ' + S + '/>' +
      '<path d="M12 34 H140" ' + S + '/>' +
      '<circle cx="22" cy="26" r="2.6" fill="#D0343A"/><circle cx="30" cy="26" r="2.6" fill="#E9B23B"/><circle cx="38" cy="26" r="2.6" fill="#2E7D4F"/>' +
      '<rect x="48" y="21.5" width="84" height="9" rx="4.5" fill="#EEF3FA"/>' +
      '<path d="M54 26 H82" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/><path d="M86 26 H124" stroke="#D0343A" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="4 3"/>' +
      '<path d="M24 48 H76 M24 58 H70 M24 68 H60" stroke="#B7C0D1" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="110" cy="60" r="18" fill="#fff" fill-opacity=".85" stroke="' + INK + '" stroke-width="4"/>' +
      '<path d="M123 73 L140 90" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M103 56 C103 50 117 50 117 56 C117 61 110 61 110 66" stroke="#7A4FA0" stroke-width="3.2" fill="none" stroke-linecap="round"/><circle cx="110" cy="71" r="2" fill="#7A4FA0"/>')
  };

  function leafBody() {
    return '<path d="M8 30 C8 16 18 8 32 8 C32 22 24 32 10 32 Z" fill="#59A27A" ' + S + '/>' +
      '<path d="M10 30 C16 24 22 18 28 12" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
  }

  // Sobre dorado
  var packGold = svg("0 0 220 300",
    '<defs><linearGradient id="foil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + GOLD_L + '"/><stop offset=".45" stop-color="' + GOLD + '"/><stop offset=".7" stop-color="' + GOLD_D + '"/><stop offset="1" stop-color="' + GOLD_L + '"/></linearGradient></defs>' +
    '<path d="M14 40 L24 28 L34 40 L44 28 L54 40 L64 28 L74 40 L84 28 L94 40 L104 28 L114 40 L124 28 L134 40 L144 28 L154 40 L164 28 L174 40 L184 28 L194 40 L204 28 L206 40 V286 C206 291 202 294 197 294 H23 C18 294 14 291 14 286 Z" fill="url(#foil)" stroke="' + INK + '" stroke-width="3"/>' +
    '<g class="pack-top"><path d="M14 40 L24 28 L34 40 L44 28 L54 40 L64 28 L74 40 L84 28 L94 40 L104 28 L114 40 L124 28 L134 40 L144 28 L154 40 L164 28 L174 40 L184 28 L194 40 L204 28 L206 40 V10 C206 7 204 6 201 6 H19 C16 6 14 7 14 10 Z" fill="' + GOLD_D + '" stroke="' + INK + '" stroke-width="3"/>' +
    '<path d="M30 20 H190" stroke="' + INK + '" stroke-width="2" stroke-dasharray="6 6"/></g>' +
    '<rect x="30" y="62" width="160" height="150" rx="14" fill="' + INK + '"/>' +
    '<path d="M110 82 l13 26 29 4 -21 20 5 29 -26 -14 -26 14 5 -29 -21 -20 29 -4z" fill="#FFE45C" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<text x="110" y="246" text-anchor="middle" ' + FONT + ' font-size="26" fill="' + INK + '">Liceo en juego</text>' +
    '<text x="110" y="272" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-weight="700" font-size="14" fill="' + INK + '" letter-spacing=".5">doradas</text>');

  // Gráfico tramposo para Detective digital
  var fig = {
    axis: svg("0 0 260 150",
      '<rect x="1" y="1" width="258" height="148" rx="10" fill="#fff" stroke="#C9D3E6" stroke-width="2"/>' +
      '<path d="M46 20 V120 H236" stroke="' + INK + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
      [95, 96, 97, 98].map(function (v, i) {
        var y = 120 - i * 30;
        return '<text x="38" y="' + (y + 4) + '" text-anchor="end" font-family="Atkinson Hyperlegible, sans-serif" font-size="12" fill="#59608A">' + v + '</text>' +
          (i ? '<path d="M46 ' + y + ' H236" stroke="#DCE6F2" stroke-width="1.2"/>' : "");
      }).join("") +
      '<rect x="78" y="90" width="48" height="30" rx="3" fill="#7DBBEA" ' + S + '/>' +
      '<rect x="156" y="30" width="48" height="90" rx="3" fill="#FFE45C" ' + S + '/>' +
      '<text x="102" y="137" text-anchor="middle" ' + FONT + ' font-size="14" fill="' + INK + '">A</text>' +
      '<text x="180" y="137" text-anchor="middle" ' + FONT + ' font-size="14" fill="' + INK + '">B</text>' +
      '<text x="102" y="84" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-weight="700" font-size="12" fill="' + INK + '">96 h</text>' +
      '<text x="180" y="24" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-weight="700" font-size="12" fill="' + INK + '">98 h</text>', "qfig")
  };

  // Figuritas doradas
  var G = {};
  G["g-ciudad"] = svg("0 0 120 100",
    '<path d="M10 84 H110" ' + S + '/>' +
    '<rect x="16" y="46" width="24" height="38" fill="#7DBBEA" ' + S + '/>' +
    '<path d="M22 54 h4 M30 54 h4 M22 64 h4 M30 64 h4 M22 74 h4 M30 74 h4" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>' +
    '<path d="M44 84 V40 L62 28 L80 40 V84 Z" fill="#FFE45C" ' + S + '/>' +
    '<path d="M48 44 H76" ' + S + '/><path d="M51 48 V78 M58 48 V78 M66 48 V78 M73 48 V78" stroke="' + INK + '" stroke-width="2.2"/>' +
    '<text x="62" y="41" text-anchor="middle" ' + FONT + ' font-size="10" fill="' + INK + '">$</text>' +
    '<rect x="84" y="58" width="22" height="26" fill="#F9D6CF" ' + S + '/><path d="M84 58 L95 48 L106 58" fill="#D0343A" ' + S + '/>' +
    '<rect x="91" y="70" width="8" height="14" fill="#fff" ' + S + '/>' +
    '<path d="M28 46 V30" ' + S + '/><path d="M28 30 h12 l-4 4 4 4 h-12" fill="#2F5FA7" ' + S + '/>');
  G["g-noticias"] = svg("0 0 120 100",
    '<rect x="14" y="14" width="62" height="74" rx="4" fill="#fff" ' + S + '/>' +
    '<rect x="21" y="21" width="48" height="10" rx="2" fill="' + INK + '"/>' +
    '<path d="M21 40 H69 M21 48 H62 M21 56 H66 M21 64 H50 M21 72 H60" stroke="#B7C0D1" stroke-width="3.2" stroke-linecap="round"/>' +
    '<circle cx="76" cy="58" r="20" fill="#fff" fill-opacity=".8" stroke="' + INK + '" stroke-width="4"/>' +
    '<path d="M90 72 L106 88" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>' +
    '<text x="76" y="66" text-anchor="middle" ' + FONT + ' font-size="22" fill="#2F5FA7">?</text>');
  G["g-codigo"] = svg("0 0 120 100",
    '<g stroke="#C9D7EA" stroke-width="1.4"><path d="M14 14 V86 M32 14 V86 M50 14 V86 M68 14 V86 M86 14 V86 M104 14 V86 M14 14 H104 M14 32 H104 M14 50 H104 M14 68 H104 M14 86 H104"/></g>' +
    '<path d="M32 68 H86 L59 26 Z" fill="#FFE45C" fill-opacity=".55" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M86 68 L72.5 47" stroke="#D0343A" stroke-width="3" stroke-linecap="round"/><path d="M70 53.5 L72 46 L78.5 49.5" stroke="#D0343A" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<rect x="62" y="74" width="44" height="18" rx="4" fill="' + INK + '"/><text x="84" y="87.5" text-anchor="middle" ' + FONT + ' font-size="12" fill="#fff">{ 3× }</text>');
  G["g-ville"] = svg("0 0 120 100",
    '<rect x="20" y="10" width="80" height="80" rx="10" fill="#fff" ' + S + '/>' +
    '<rect x="28" y="18" width="64" height="60" rx="3" fill="#EEF3FA"/>' +
    '<circle cx="40" cy="32" r="7" fill="#2E7D4F"/><path d="M36.5 32 L39 34.5 L43.5 29.5" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M52 32 H84" stroke="#B7C0D1" stroke-width="3.2" stroke-linecap="round"/>' +
    '<circle cx="40" cy="48" r="7" fill="#2E7D4F"/><path d="M36.5 48 L39 50.5 L43.5 45.5" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M52 48 H78" stroke="#B7C0D1" stroke-width="3.2" stroke-linecap="round"/>' +
    '<circle cx="40" cy="64" r="7" fill="#D0343A"/><path d="M37 61 L43 67 M43 61 L37 67" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>' +
    '<path d="M52 64 H82" stroke="#B7C0D1" stroke-width="3.2" stroke-linecap="round"/>' +
    '<circle cx="60" cy="84" r="2.5" fill="' + INK + '"/>');
  G["g-biber"] = svg("0 0 120 100",
    '<path d="M74 70 C92 66 104 74 106 86 C94 90 80 86 74 78Z" fill="#7A5230" ' + S + '/>' +
    '<path d="M82 74 l16 8 M86 70 l14 12" stroke="#5E3E22" stroke-width="1.6"/>' +
    '<circle cx="34" cy="26" r="8" fill="#7A5230" ' + S + '/><circle cx="76" cy="26" r="8" fill="#7A5230" ' + S + '/>' +
    '<path d="M24 52 C24 32 38 20 55 20 C72 20 86 32 86 52 C86 72 72 84 55 84 C38 84 24 72 24 52Z" fill="#9C6B43" ' + S + '/>' +
    '<ellipse cx="55" cy="60" rx="20" ry="16" fill="#C9A27A"/>' +
    '<circle cx="44" cy="44" r="4.5" fill="#24170D"/><circle cx="45.5" cy="42.5" r="1.4" fill="#fff"/>' +
    '<circle cx="66" cy="44" r="4.5" fill="#24170D"/><circle cx="67.5" cy="42.5" r="1.4" fill="#fff"/>' +
    '<ellipse cx="55" cy="54" rx="6" ry="4.5" fill="#24170D"/>' +
    '<rect x="49" y="62" width="6" height="10" rx="1.5" fill="#fff" ' + S + '/><rect x="55" y="62" width="6" height="10" rx="1.5" fill="#fff" ' + S + '/>' +
    '<path d="M8 76 h14 v-4 a4 4 0 1 1 6 0 v4 h10 v18 h-30 Z" fill="#FFE45C" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>');
  G["g-bolsa"] = svg("0 0 120 100",
    '<path d="M14 86 H108 M14 86 V14" ' + S + '/>' +
    '<path d="M22 70 L40 58 L54 64 L72 38 L86 46 L104 20" stroke="#2E7D4F" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M96 20 L104 20 L104 28" stroke="#2E7D4F" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
    [[30, 64, 74], [48, 56, 66], [62, 46, 58], [80, 38, 50]].map(function (c, i) {
      return '<path d="M' + c[0] + ' ' + (c[1] - 5) + ' V' + (c[2] + 5) + '" stroke="' + INK + '" stroke-width="1.8"/>' +
        '<rect x="' + (c[0] - 4) + '" y="' + c[1] + '" width="8" height="' + (c[2] - c[1]) + '" rx="1.5" fill="' + (i % 2 ? "#D0343A" : "#7DBBEA") + '" stroke="' + INK + '" stroke-width="1.8"/>';
    }).join("") +
    '<circle cx="34" cy="28" r="13" fill="#E9C46A" ' + S + '/><text x="34" y="33.5" text-anchor="middle" ' + FONT + ' font-size="15" fill="' + INK + '">€</text>');
  G["g-advent"] = svg("0 0 120 100",
    '<rect x="12" y="12" width="96" height="76" rx="6" fill="#B82A30" ' + S + '/>' +
    [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) {
      var x = 20 + (i % 4) * 22, y = 20 + Math.floor(i / 4) * 32;
      var nums = [3, 17, 9, 24, 12, 1, 20, 6];
      if (i === 5) {
        return '<rect x="' + x + '" y="' + y + '" width="18" height="26" rx="2" fill="#FFE45C" stroke="' + INK + '" stroke-width="2"/>' +
          '<path d="M' + (x + 18) + ' ' + y + ' l9 3 v20 l-9 3" fill="#fff" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
          '<text x="' + (x + 9) + '" y="' + (y + 18) + '" text-anchor="middle" ' + FONT + ' font-size="13" fill="' + INK + '">π</text>';
      }
      return '<rect x="' + x + '" y="' + y + '" width="18" height="26" rx="2" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' +
        '<text x="' + (x + 9) + '" y="' + (y + 17) + '" text-anchor="middle" ' + FONT + ' font-size="10" fill="#B82A30">' + nums[i] + '</text>';
    }).join(""));
  G["g-canguro"] = svg("0 0 120 100",
    '<path d="M46 74 C32 78 20 84 8 92" stroke="#B5713A" stroke-width="8" fill="none" stroke-linecap="round"/>' +
    '<path d="M46 74 C32 78 20 84 8 92" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round" opacity=".35"/>' +
    '<path d="M44 66 C42 46 52 32 66 32 C78 32 84 44 82 58 C80 72 70 82 58 82 C50 82 45 76 44 66Z" fill="#C98A2B" ' + S + '/>' +
    '<path d="M52 78 C54 86 62 90 86 90 C88 90 89 86 85 85 L66 83" fill="#C98A2B" ' + S + '/>' +
    '<path d="M70 36 C70 26 74 18 82 16 C92 14 100 20 100 26 C100 32 92 34 84 34 C78 34 74 36 70 36Z" fill="#C98A2B" ' + S + '/>' +
    '<path d="M78 18 C74 8 76 2 80 2 C84 4 84 10 82 17" fill="#B5713A" ' + S + '/>' +
    '<circle cx="88" cy="22" r="2.6" fill="#24170D"/><circle cx="99.5" cy="25.5" r="1.8" fill="#24170D"/>' +
    '<path d="M76 46 C82 48 86 52 86 56" stroke="' + INK + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
    '<path d="M58 56 C62 66 72 68 78 62" fill="#E9C46A" ' + S + '/>' +
    '<path d="M64 56 C64 52 72 52 72 56 C72 59 68 59 68 62" stroke="' + INK + '" stroke-width="2.3" fill="none" stroke-linecap="round"/><circle cx="68" cy="65.5" r="1.4" fill="' + INK + '"/>');
  G["g-giga"] = svg("0 0 120 100",
    '<rect x="26" y="20" width="68" height="44" rx="5" fill="#fff" ' + S + '/>' +
    '<rect x="32" y="26" width="56" height="32" rx="2" fill="#B82A30"/>' +
    '<circle cx="60" cy="42" r="10" fill="#fff"/>' +
    '<text x="60" y="47" text-anchor="middle" ' + FONT + ' font-size="13" fill="#B82A30">1:1</text>' +
    '<path d="M16 68 H104 L97 80 H23 Z" fill="#DCE6F2" ' + S + '/>' +
    '<rect x="51" y="71" width="18" height="4" rx="2" fill="' + INK + '" opacity=".35"/>' );
  G["g-joho"] = svg("0 0 120 100",
    '<path d="M24 10 H80 L96 26 V90 H24 Z" fill="#fff" ' + S + '/>' +
    '<path d="M80 10 V26 H96" fill="#EEF3FA" ' + S + '/>' +
    '<text x="58" y="48" text-anchor="middle" ' + FONT + ' font-size="18" fill="' + INK + '" letter-spacing="2">1010</text>' +
    '<path d="M34 60 H84 M34 70 H76 M34 80 H64" stroke="#B7C0D1" stroke-width="3.2" stroke-linecap="round"/>' +
    '<circle cx="36" cy="26" r="9" fill="#B82A30"/><path d="M32 26 L35 29 L41 22" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<g transform="rotate(35 96 70)"><rect x="90" y="40" width="10" height="44" rx="2" fill="#E9B23B" ' + S + '/><path d="M90 84 L95 94 L100 84 Z" fill="#F2C6A0" ' + S + '/></g>');
  G["g-plata"] = svg("0 0 120 100",
    '<ellipse cx="56" cy="58" rx="36" ry="27" fill="#F4B7C5" ' + S + '/>' +
    '<path d="M28 50 C22 44 22 36 30 34 C32 40 34 44 36 46" fill="#F4B7C5" ' + S + '/>' +
    '<ellipse cx="90" cy="60" rx="8" ry="10" fill="#EE9CB0" ' + S + '/><circle cx="88" cy="58" r="1.6" fill="' + INK + '"/><circle cx="92" cy="62" r="1.6" fill="' + INK + '"/>' +
    '<circle cx="74" cy="48" r="3" fill="' + INK + '"/>' +
    '<path d="M38 82 V90 M70 82 V90" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' +
    '<rect x="46" y="31" width="20" height="4" rx="2" fill="' + INK + '"/>' +
    '<circle cx="56" cy="16" r="12" fill="#E9C46A" ' + S + '/><text x="56" y="21.5" text-anchor="middle" ' + FONT + ' font-size="14" fill="' + INK + '">¥</text>');
  G["g-sudoku"] = svg("0 0 120 100",
    '<rect x="24" y="8" width="72" height="72" rx="4" fill="#fff" ' + S + '/>' +
    '<path d="M48 8 V80 M72 8 V80 M24 32 H96 M24 56 H96" stroke="' + INK + '" stroke-width="2"/>' +
    [[0, 0, "1"], [2, 0, "3"], [1, 1, "2"], [0, 2, "3"], [2, 2, "1"]].map(function (c) {
      return '<text x="' + (36 + c[0] * 24) + '" y="' + (28 + c[1] * 24) + '" text-anchor="middle" ' + FONT + ' font-size="17" fill="' + INK + '">' + c[2] + '</text>';
    }).join("") +
    '<text x="60" y="52" text-anchor="middle" ' + FONT + ' font-size="17" fill="#B82A30">2</text>' +
    '<path d="M24 88 H96" stroke="#B82A30" stroke-width="3" stroke-linecap="round"/>' +
    '<text x="60" y="98" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-weight="700" font-size="9" fill="' + INK + '" letter-spacing="1">SUDOKU</text>');

  var star = svg("0 0 24 24", '<path d="M12 2.8 l2.8 5.7 6.3 .9 -4.6 4.4 1.1 6.3 -5.6 -3 -5.6 3 1.1 -6.3 -4.6 -4.4 6.3 -.9z" stroke-linejoin="round"/>', "gstar");

  return {
    mate: mate, termo: termo, leaf: leaf, xmark: xmark, fblock: fblock, streak: streak, check: check,
    carpiToken: carpiToken, pz: pz, game: game, packGold: packGold, fig: fig, gold: G, star: star
  };
})();
