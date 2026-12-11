/* Ilustraciones originales en SVG. Trazo de birome y colores planos. */
window.RUMBO_ART = (function () {
  var INK = "#1E2A78";
  var S = 'stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';

  function svg(vb, body, cls) {
    return '<svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"' + (cls ? ' class="' + cls + '"' : "") + ">" + body + "</svg>";
  }

  // Carpi de cuerpo entero, mirando a la derecha
  var carpiBody =
    '<ellipse cx="104" cy="161" rx="84" ry="7" fill="' + INK + '" opacity=".09"/>' +
    '<rect x="50" y="116" width="20" height="40" rx="10" fill="#7A5230"/>' +
    '<rect x="137" y="116" width="20" height="40" rx="10" fill="#7A5230"/>' +
    '<path d="M22 104 C20 64 60 46 106 48 C148 50 170 68 172 96 C175 126 150 142 106 142 C60 142 24 135 22 104Z" fill="#9C6B43"/>' +
    '<path d="M58 66 q8 -6 16 -2 M90 58 q8 -6 16 -2 M122 62 q8 -5 15 0" stroke="#7A5230" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<path d="M44 126 C70 138 128 140 160 120" stroke="#7A5230" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/>' +
    '<rect x="64" y="120" width="22" height="38" rx="11" fill="#9C6B43"/>' +
    '<rect x="150" y="118" width="22" height="40" rx="11" fill="#9C6B43"/>' +
    '<path d="M70 152 h6 M156 152 h6" stroke="#5E3E22" stroke-width="2.5" stroke-linecap="round"/>' +
    '<path d="M132 56 C129 31 151 17 176 19 C198 21 208 38 207 57 C206 77 192 88 172 88 C151 88 134 77 132 56Z" fill="#9C6B43"/>' +
    '<path d="M187 24 C201 30 208 42 207 57 C206 71 199 81 188 85 C195 67 195 42 187 24Z" fill="#7A5230" opacity=".5"/>' +
    '<g transform="rotate(-18 148 22)"><rect x="126" y="18" width="42" height="6.5" rx="3" fill="' + INK + '" stroke="#fff" stroke-width="1.2"/>' +
    '<path d="M168 18.2 l8 3 -8 3.1z" fill="' + INK + '" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/><rect x="126" y="17" width="7" height="8.5" rx="2" fill="#FFE45C"/></g>' +
    '<ellipse cx="151" cy="24" rx="9.5" ry="7.5" fill="#7A5230"/>' +
    '<ellipse cx="151" cy="25" rx="4.5" ry="3.5" fill="#5E3E22"/>' +
    '<g class="eye-open"><circle cx="172" cy="43" r="4.6" fill="#24170D"/><circle cx="173.7" cy="41.3" r="1.5" fill="#fff"/></g>' +
    '<path class="eye-happy" d="M166 45 q6 -7 12 0" stroke="#24170D" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="201" cy="46" rx="2.7" ry="1.9" fill="#24170D"/>' +
    '<path class="mouth" d="M190 72 q5 4 11 -1" stroke="#24170D" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
    '<circle cx="178" cy="63" r="6.5" fill="#E27D6A" opacity=".35"/>';

  var carpi = svg("0 0 214 170", carpiBody, "carpi-svg");

  // Carpi chico para el tablero del juego
  var carpiMini = svg("0 0 214 170", carpiBody, "carpi-mini");

  // Cabeza para la marca y el favicon
  var carpiHead = svg("120 6 96 90",
    '<path d="M132 56 C129 31 151 17 176 19 C198 21 208 38 207 57 C206 77 192 88 172 88 C151 88 134 77 132 56Z" fill="#9C6B43"/>' +
    '<path d="M187 24 C201 30 208 42 207 57 C206 71 199 81 188 85 C195 67 195 42 187 24Z" fill="#7A5230" opacity=".5"/>' +
    '<g transform="rotate(-18 148 22)"><rect x="126" y="18" width="42" height="6.5" rx="3" fill="' + INK + '" stroke="#fff" stroke-width="1.2"/><path d="M168 18.2 l8 3 -8 3.1z" fill="' + INK + '" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/><rect x="126" y="17" width="7" height="8.5" rx="2" fill="#FFE45C"/></g>' +
    '<ellipse cx="151" cy="24" rx="9.5" ry="7.5" fill="#7A5230"/>' +
    '<circle cx="172" cy="43" r="5" fill="#24170D"/><circle cx="173.8" cy="41.2" r="1.6" fill="#fff"/>' +
    '<ellipse cx="201" cy="46" rx="2.9" ry="2" fill="#24170D"/>' +
    '<path d="M190 72 q5 4 11 -1" stroke="#24170D" stroke-width="2.8" fill="none" stroke-linecap="round"/>' +
    '<circle cx="178" cy="63" r="6.5" fill="#E27D6A" opacity=".35"/>' +
    '',
    "carpi-head");

  // Iconos de las casas
  var house = {
    ombu: svg("0 0 48 48",
      '<path d="M7 21 C5 12 14 6 22 8 C29 4 41 9 40 18 C45 24 39 32 31 30 C27 34 18 34 15 30 C8 32 4 26 7 21Z" fill="#2E7D4F"/>' +
      '<path d="M20 29 C20 35 18 39 12 42 H36 C30 39 28 35 28 29Z" fill="#9C7B5B"/>' +
      '<path d="M8 43 H40" stroke="#5E3E22" stroke-width="2.5" stroke-linecap="round"/>'),
    ceibo: svg("0 0 48 48",
      '<path d="M26 45 C25 36 22 28 17 20" stroke="#2E7D4F" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M30 34 C35 32 39 33 41 36 C37 38 33 37 30 34Z" fill="#2E7D4F"/>' +
      '<path d="M17 20 C8 18 6 8 11 3 C18 5 21 12 17 20Z" fill="#D0343A"/>' +
      '<path d="M19 21 C23 12 32 10 37 14 C33 21 25 23 19 21Z" fill="#B82A30"/>' +
      '<path d="M17 23 C12 27 5 27 3 23 C7 18 13 18 17 23Z" fill="#E0484E"/>'),
    hornero: svg("0 0 48 48",
      '<rect x="3" y="37" width="42" height="5" rx="2.5" fill="#7A5230"/>' +
      '<path d="M8 37 C8 20 15 11 24 11 C33 11 40 20 40 37Z" fill="#C98A2B"/>' +
      '<path d="M26 37 C26 30 28 26 32 26 C35 26 36 30 36 37Z" fill="#5B3A10"/>' +
      '<path d="M13 24 q4 -2 8 0 M22 17 q4 -2 8 0 M12 31 q4 -2 8 0" stroke="#9C6420" stroke-width="2" fill="none" stroke-linecap="round"/>'),
    tero: svg("0 0 48 48",
      '<path d="M18 38 L17 46 M25 38 L26 46" stroke="#D0343A" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M5 27 C5 19 14 15 23 16 C31 17 36 21 38 26 C35 34 27 38 19 38 C11 38 5 33 5 27Z" fill="#8C97A3"/>' +
      '<path d="M9 31 C14 37 25 38 33 31 C29 39 16 41 9 31Z" fill="#fff"/>' +
      '<path d="M25 22 C29 25 34 25 37 22 C36 27 29 29 25 22Z" fill="#23284A"/>' +
      '<circle cx="33" cy="14" r="7" fill="#8C97A3"/>' +
      '<path d="M29 10 C25 5 20 4 15 6" stroke="#23284A" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
      '<path d="M39.5 14 l7 1.6 -7 1.6z" fill="#D0343A"/><circle cx="34.5" cy="13" r="1.6" fill="#D0343A"/>'),
    none: svg("0 0 48 48",
      '<circle cx="24" cy="24" r="17" fill="#fff" stroke="' + INK + '" stroke-width="2.5" stroke-dasharray="4 4"/>' +
      '<path d="M19 19 C19 14 29 14 29 19 C29 23 24 23 24 27" stroke="' + INK + '" stroke-width="2.8" fill="none" stroke-linecap="round"/><circle cx="24" cy="32.5" r="1.9" fill="' + INK + '"/>')
  };

  // Cruz de birome para "Marcá con una cruz"
  var cross = svg("0 0 32 32", '<path class="x1" d="M7 8 L25 25"/><path class="x2" d="M24 7 L8 25"/>', "cross");

  var arrow = svg("0 0 24 24", '<path d="M12 20 V5 M5.5 11 L12 4.5 L18.5 11" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>', "arrow");
  var repeat = svg("0 0 24 24", '<path d="M19 12 A7 7 0 1 1 15.5 6" stroke="currentColor" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M14 2.5 L17.5 6 L13.5 9" stroke="currentColor" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>', "repeat");
  var star = svg("0 0 24 24", '<path d="M12 2.8 l2.8 5.7 6.3 .9 -4.6 4.4 1.1 6.3 -5.6 -3 -5.6 3 1.1 -6.3 -4.6 -4.4 6.3 -.9z" stroke-linejoin="round"/>', "star");
  var stone = svg("0 0 40 40", '<path d="M6 30 C4 22 10 15 17 15 C21 9 31 10 33 18 C38 21 36 30 30 31 H10 C8 31 6 31 6 30Z" fill="#B7C0D1" ' + S + '/><path d="M14 22 q3 -2 6 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>', "stone");
  var pond = svg("0 0 40 40",
    '<ellipse cx="20" cy="24" rx="16.5" ry="11" fill="#7DBBEA" ' + S + '/>' +
    '<path d="M11 24 q4.5 -3.5 9 0 q4.5 3.5 9 0" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
    '<path d="M31 17 C31 11 32 7 33.5 4 M35 18 C35.5 13 37 10 38 8" stroke="#2E7D4F" stroke-width="2.4" fill="none" stroke-linecap="round"/>', "pond");

  // Ilustraciones de los retos
  var game = {
    carpi: svg("0 0 160 100",
      '<g stroke="#C9D7EA" stroke-width="1.5">' +
      '<path d="M20 10 V90 M44 10 V90 M68 10 V90 M92 10 V90 M116 10 V90 M140 10 V90 M20 10 H140 M20 30 H140 M20 50 H140 M20 70 H140 M20 90 H140"/></g>' +
      '<g transform="translate(22 50) scale(.105)">' + carpiBody + '</g>' +
      '<g transform="translate(116 70)"><ellipse cx="12" cy="11" rx="11" ry="7" fill="#7DBBEA" ' + S + '/></g>' +
      '<path d="M50 60 H84 M78 54 L84 60 L78 66" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M104 52 V74 M98 68 L104 74 L110 68" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<g transform="translate(70 12)"><path d="M3 15 C2 10 6 6 10 6 C12 3 18 3 19 8 C22 10 21 15 18 16 H5Z" fill="#B7C0D1" ' + S + '/></g>'),
    precio: svg("0 0 160 100",
      '<ellipse cx="58" cy="78" rx="24" ry="7" fill="#E9C46A" ' + S + '/>' +
      '<path d="M34 78 V70 M82 78 V70" ' + S + '/>' +
      '<ellipse cx="58" cy="70" rx="24" ry="7" fill="#FFE45C" ' + S + '/>' +
      '<ellipse cx="58" cy="62" rx="24" ry="7" fill="#E9C46A" ' + S + '/>' +
      '<path d="M34 62 V54 M82 62 V54" ' + S + '/>' +
      '<ellipse cx="58" cy="54" rx="24" ry="7" fill="#FFE45C" ' + S + '/>' +
      '<text x="58" y="58.5" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="12" fill="' + INK + '">$</text>' +
      '<g transform="rotate(12 116 44)"><path d="M96 26 H132 L142 44 L132 62 H96 Z" fill="#fff" ' + S + '/><circle cx="133" cy="44" r="3.5" fill="#fff" ' + S + '/>' +
      '<text x="112" y="52" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="22" fill="#D0343A">?</text></g>'),
    mito: svg("0 0 160 100",
      '<rect x="50" y="10" width="50" height="82" rx="9" fill="#fff" ' + S + '/>' +
      '<rect x="56" y="20" width="38" height="58" rx="3" fill="#DCE6F2"/>' +
      '<path d="M62 32 H88 M62 40 H84 M62 48 H86" stroke="#9FB3CF" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="106" cy="58" r="17" fill="#fff" fill-opacity=".7" stroke="' + INK + '" stroke-width="4"/>' +
      '<path d="M118 70 L134 86" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>' +
      '<text x="106" y="65" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="20" fill="#7A4FA0">?</text>' +
      '<g transform="translate(18 26)"><path d="M0 8 C0 3 4 0 9 0 H25 C30 0 34 3 34 8 V16 C34 21 30 24 25 24 H14 L6 31 L8 24 C3 24 0 21 0 16Z" fill="#FFE45C" ' + S + '/><text x="17" y="17" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="13" fill="' + INK + '">!</text></g>')
  };

  // Iconos de familias
  var family = {
    oficio: svg("0 0 48 48",
      '<ellipse cx="13" cy="12" rx="6" ry="8" fill="#E9B23B" ' + S + '/>' +
      '<path d="M13.5 20 L16 42" stroke="#9C6B43" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path d="M22 40 L36 22" stroke="#9C6B43" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M33 13 C33 8 37 5 41 6 L37.5 10.5 L39.5 14.5 L43.5 15 L46 11 C47 16 43 20 39 19.5 L35 24 L30 19.5 Z" fill="#B7C0D1" ' + S + '/>'),
    mentor: svg("0 0 48 48",
      '<path d="M5 12 C5 8 8 6 12 6 H26 C30 6 33 8 33 12 V19 C33 23 30 25 26 25 H16 L9 31 L10 25 C7 25 5 23 5 19Z" fill="#fff" ' + S + '/>' +
      '<path d="M43 26 C43 22 40 20 36 20 H24 C20 20 17 22 17 26 V32 C17 36 20 38 24 38 H33 L39 43 L38 38 C41 38 43 36 43 32Z" fill="#FFE45C" ' + S + '/>' +
      '<path d="M11 13 H27 M11 18 H21" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>'),
    muestras: svg("0 0 48 48",
      '<rect x="6" y="9" width="36" height="32" rx="4" fill="#fff" ' + S + '/>' +
      '<path d="M6 18 H42" ' + S + '/><path d="M15 5 V12 M33 5 V12" ' + S + '/>' +
      '<path d="M24 22.5 l2.4 4.8 5.3 .8 -3.8 3.7 .9 5.3 -4.8 -2.5 -4.8 2.5 .9 -5.3 -3.8 -3.7 5.3 -.8z" fill="#D0343A" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>')
  };

  // Sobre de figuritas
  var pack = svg("0 0 220 300",
    '<path d="M14 40 L24 28 L34 40 L44 28 L54 40 L64 28 L74 40 L84 28 L94 40 L104 28 L114 40 L124 28 L134 40 L144 28 L154 40 L164 28 L174 40 L184 28 L194 40 L204 28 L206 40 V286 C206 291 202 294 197 294 H23 C18 294 14 291 14 286 Z" fill="' + INK + '"/>' +
    '<g class="pack-top"><path d="M14 40 L24 28 L34 40 L44 28 L54 40 L64 28 L74 40 L84 28 L94 40 L104 28 L114 40 L124 28 L134 40 L144 28 L154 40 L164 28 L174 40 L184 28 L194 40 L204 28 L206 40 V10 C206 7 204 6 201 6 H19 C16 6 14 7 14 10 Z" fill="#2A3A9C"/>' +
    '<path d="M30 20 H190" stroke="#FFE45C" stroke-width="2" stroke-dasharray="6 6"/></g>' +
    '<rect x="30" y="62" width="160" height="150" rx="14" fill="#FFE45C"/>' +
    '<g transform="translate(42 88) scale(.64)">' + carpiBody + '</g>' +
    '<text x="110" y="246" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="26" fill="#fff">Liceo en juego</text>' +
    '<text x="110" y="272" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-weight="700" font-size="14" fill="#C9D3F5" letter-spacing=".5">figuritas</text>');

  // Figuritas
  var F = {};
  F.ceibal = svg("0 0 120 100",
    '<rect x="28" y="16" width="64" height="44" rx="5" fill="#fff" ' + S + '/>' +
    '<rect x="34" y="22" width="52" height="32" rx="2" fill="#2A6FAA"/>' +
    '<text x="60" y="44" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="15" fill="#fff">2007</text>' +
    '<path d="M18 64 H102 L95 78 H25 Z" fill="#DCE6F2" ' + S + '/>' +
    '<rect x="51" y="68" width="18" height="4" rx="2" fill="' + INK + '" opacity=".35"/>');
  F.microbit = svg("0 0 120 100",
    '<rect x="20" y="14" width="80" height="60" rx="9" fill="#2D6E62" ' + S + '/>' +
    (function () {
      var lit = [1, 2, 4, 7, 8, 9, 10];
      var out = "";
      for (var r = 0; r < 3; r++) for (var c = 0; c < 4; c++) {
        var i = r * 4 + c;
        out += '<rect x="' + (41 + c * 11) + '" y="' + (26 + r * 11) + '" width="6" height="6" rx="1.5" fill="' + (lit.indexOf(i) > -1 ? "#FFE45C" : "#1E4E45") + '"/>';
      }
      return out;
    })() +
    '<circle cx="30" cy="38" r="5" fill="' + INK + '"/><circle cx="90" cy="38" r="5" fill="' + INK + '"/>' +
    (function () {
      var out = "";
      for (var k = 0; k < 7; k++) out += '<rect x="' + (27 + k * 10) + '" y="72" width="6" height="14" rx="1.5" fill="#E9B23B" stroke="' + INK + '" stroke-width="1.6"/>';
      return out;
    })());
  F.butia = svg("0 0 120 100",
    '<path d="M60 22 V12" ' + S + '/><circle cx="60" cy="10" r="4.5" fill="#D0343A" ' + S + '/>' +
    '<rect x="30" y="22" width="60" height="46" rx="10" fill="#DCE6F2" ' + S + '/>' +
    '<circle cx="47" cy="43" r="9" fill="#fff" ' + S + '/><circle cx="47" cy="43" r="4" fill="' + INK + '"/>' +
    '<circle cx="73" cy="43" r="9" fill="#fff" ' + S + '/><circle cx="73" cy="43" r="4" fill="' + INK + '"/>' +
    '<rect x="50" y="56" width="20" height="5" rx="2.5" fill="#2A6FAA"/>' +
    '<circle cx="38" cy="78" r="11" fill="' + INK + '"/><circle cx="38" cy="78" r="4.5" fill="#DCE6F2"/>' +
    '<circle cx="82" cy="78" r="11" fill="' + INK + '"/><circle cx="82" cy="78" r="4.5" fill="#DCE6F2"/>');
  F.olimpiada = svg("0 0 120 100",
    '<path d="M40 14 C30 14 28 34 44 38 M80 14 C90 14 92 34 76 38" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<path d="M40 12 H80 V30 C80 44 71 52 60 52 C49 52 40 44 40 30 Z" fill="#FFE45C" ' + S + '/>' +
    '<rect x="55" y="52" width="10" height="12" fill="#E9C46A" ' + S + '/>' +
    '<rect x="40" y="64" width="40" height="12" rx="3" fill="#2A6FAA" ' + S + '/>' +
    '<path d="M60 20 l3 6 6.6 1 -4.8 4.6 1.1 6.6 -5.9 -3.1 -5.9 3.1 1.1 -6.6 -4.8 -4.6 6.6 -1z" fill="#fff" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>' +
    '<path d="M22 84 H98" ' + S + '/>');
  F.japon = svg("0 0 120 100",
    '<circle cx="30" cy="26" r="13" fill="#D0343A"/>' +
    '<path d="M86 10 L56 60" stroke="#9C6B43" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M47 56 L65 66 L55 88 L28 75 Z" fill="#E9B23B" ' + S + '/>' +
    '<path d="M36 78 L44 63 M43 82 L51 67 M50 85 L58 70" stroke="#8A5A10" stroke-width="2" stroke-linecap="round"/>' +
    '<circle cx="88" cy="80" r="5.5" fill="#DCE6F2"/><circle cx="99" cy="72" r="3.5" fill="#DCE6F2"/><circle cx="78" cy="89" r="3.5" fill="#DCE6F2"/>');
  F.finlandia = svg("0 0 120 100",
    '<path d="M16 26 H56 V40 C70 34 70 66 56 60 V74 H16 Z" fill="#7A4FA0" ' + S + '/>' +
    '<path d="M56 26 H104 V74 H56 V60 C70 66 70 34 56 40 Z" fill="#FFE45C" ' + S + '/>' +
    '<text x="34" y="57" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="20" fill="#fff">Aa</text>' +
    '<text x="86" y="58" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="22" fill="' + INK + '">π</text>');
  F.tutorias = svg("0 0 120 100",
    '<circle cx="34" cy="22" r="9" fill="#C68B59" ' + S + '/>' +
    '<path d="M22 84 V46 C22 38 46 38 46 46 V84" fill="#2E7D4F" ' + S + '/>' +
    '<circle cx="60" cy="38" r="8" fill="#F2C6A0" ' + S + '/>' +
    '<path d="M50 84 V58 C50 51 70 51 70 58 V84" fill="#D0343A" ' + S + '/>' +
    '<circle cx="85" cy="52" r="7" fill="#8D5524" ' + S + '/>' +
    '<path d="M76 84 V68 C76 62 94 62 94 68 V84" fill="#E9B23B" ' + S + '/>' +
    '<path d="M44 52 C52 60 62 62 70 60" stroke="' + INK + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
    '<path d="M12 84 H108" ' + S + '/>');
  F.fll = svg("0 0 120 100",
    '<circle cx="46" cy="56" r="22" fill="none" stroke="' + INK + '" stroke-width="9" stroke-dasharray="6.2 5.3"/>' +
    '<circle cx="46" cy="56" r="17" fill="#DCE6F2" ' + S + '/><circle cx="46" cy="56" r="6" fill="#fff" ' + S + '/>' +
    '<circle cx="84" cy="34" r="15" fill="#FFE45C" ' + S + '/>' +
    '<path d="M78 48 H90 V56 C90 58 88 60 86 60 H82 C80 60 78 58 78 56 Z" fill="#DCE6F2" ' + S + '/>' +
    '<path d="M84 12 V6 M100 20 L105 16 M68 20 L63 16 M104 34 H110" ' + S + '/>');
  F.ja = svg("0 0 120 100",
    '<path d="M26 32 V58 M94 32 V58" ' + S + '/>' +
    '<path d="M16 32 L26 14 H94 L104 32 Z" fill="#fff" ' + S + '/>' +
    '<path d="M28 14 L22 32 H34 L38 14 Z M50 14 L46 32 H58 L60 14 Z M72 14 L70 32 H82 L82 14 Z" fill="#D0343A"/>' +
    '<path d="M16 32 L26 14 H94 L104 32 Z" fill="none" ' + S + '/>' +
    '<rect x="32" y="44" width="13" height="13" rx="2" fill="#2A6FAA" ' + S + '/>' +
    '<circle cx="60" cy="50" r="7" fill="#2E7D4F" ' + S + '/>' +
    '<rect x="72" y="47" width="15" height="10" rx="2" fill="#FFE45C" ' + S + '/>' +
    '<rect x="20" y="58" width="80" height="24" rx="3" fill="#E9B23B" ' + S + '/>' +
    '<g transform="rotate(-10 92 76)"><rect x="80" y="68" width="22" height="13" rx="2" fill="#fff" ' + S + '/><text x="91" y="79" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="11" fill="' + INK + '">$</text></g>');
  F.ombu = svg("0 0 120 100",
    '<path d="M14 44 C8 29 22 15 38 19 C44 7 66 5 74 17 C90 11 108 25 104 41 C110 53 96 63 82 59 C74 67 50 67 42 59 C26 65 10 57 14 44Z" fill="#2E7D4F" ' + S + '/>' +
    '<path d="M30 38 q6 -5 12 0 M66 30 q6 -5 12 0 M54 48 q6 -5 12 0" stroke="#59A27A" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
    '<path d="M50 59 C50 70 44 78 30 86 H90 C76 78 70 70 70 59 Z" fill="#9C7B5B" ' + S + '/>' +
    '<path d="M18 88 C24 86 30 86 34 86 M86 86 C92 86 98 86 102 88" ' + S + ' fill="none"/>');
  F.ceibo = svg("0 0 120 100",
    '<path d="M10 90 C40 72 70 52 110 18" stroke="#7A5230" stroke-width="5" fill="none" stroke-linecap="round"/>' +
    '<path d="M44 70 C46 80 54 86 62 84 C60 76 52 70 44 70Z M84 42 C92 46 100 44 104 38 C96 34 88 36 84 42Z" fill="#2E7D4F" ' + S + '/>' +
    (function () {
      var fl = [[34, 70, -20], [62, 50, 10], [92, 28, -5]];
      return fl.map(function (p) {
        return '<g transform="translate(' + p[0] + ' ' + p[1] + ') rotate(' + p[2] + ')">' +
          '<path d="M0 0 C-14 -6 -16 -24 -6 -32 C4 -26 6 -12 0 0Z" fill="#D0343A" ' + S + '/>' +
          '<path d="M2 -2 C10 -14 22 -14 26 -6 C18 0 10 2 2 -2Z" fill="#B82A30" ' + S + '/>' +
          '</g>';
      }).join("");
    })());
  F.hornero = svg("0 0 120 100",
    '<rect x="53" y="64" width="14" height="32" fill="#9C6B43" ' + S + '/>' +
    '<path d="M24 66 C24 40 40 28 60 28 C80 28 96 40 96 66 Z" fill="#C98A2B" ' + S + '/>' +
    '<path d="M66 66 C66 54 70 48 77 48 C83 48 86 54 86 66 Z" fill="#5B3A10"/>' +
    '<path d="M34 50 q6 -3 12 0 M44 38 q6 -3 12 0 M32 60 q6 -3 12 0" stroke="#9C6420" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
    '<g transform="translate(46 4)"><path d="M2 20 C2 13 8 10 14 11 C19 11 22 15 22 19 C20 25 12 27 6 25 C3 24 2 22 2 20Z" fill="#B5713A" ' + S + '/>' +
    '<circle cx="21" cy="11" r="5.5" fill="#B5713A" ' + S + '/><path d="M26 11 l5 1 -5 1.6z" fill="' + INK + '"/><circle cx="22" cy="10" r="1.2" fill="' + INK + '"/>' +
    '<path d="M2 20 L-6 22" ' + S + '/><path d="M11 26 V29 M16 26 V29" ' + S + '/></g>');
  F.tero = svg("0 0 120 100",
    '<path d="M46 74 L44 92 M62 74 L64 92" stroke="#D0343A" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M14 54 C14 38 32 30 52 32 C70 34 82 42 86 54 C80 70 64 76 46 76 C28 76 14 68 14 54Z" fill="#8C97A3" ' + S + '/>' +
    '<path d="M22 62 C32 74 56 76 76 62 C68 78 38 82 22 62Z" fill="#fff"/>' +
    '<path d="M56 44 C64 50 76 50 84 44 C82 54 66 58 56 44Z" fill="#23284A"/>' +
    '<path d="M26 46 C34 40 42 40 48 44" stroke="#6E7A86" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
    '<circle cx="78" cy="28" r="14" fill="#8C97A3" ' + S + '/>' +
    '<path d="M70 18 C62 8 52 6 42 10" stroke="#23284A" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
    '<path d="M91 27 l12 3 -12 3z" fill="#D0343A" ' + S + '/>' +
    '<circle cx="81" cy="25" r="3" fill="#D0343A"/><circle cx="81" cy="25" r="1.2" fill="#23284A"/>' +
    '<path d="M68 36 C72 40 80 40 86 37" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>');
  F.carpi = svg("0 0 214 170", carpiBody);

  return {
    carpi: carpi, carpiMini: carpiMini, carpiHead: carpiHead, house: house, cross: cross,
    arrow: arrow, repeat: repeat, star: star, stone: stone, pond: pond, game: game,
    family: family, pack: pack, figu: F
  };
})();
