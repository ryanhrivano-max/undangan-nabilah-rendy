/* ==========================================================================
   AR-010 LUXURY JAWA ART 2 — DENSE JAVANESE KERATON ENGRAVING ORNAMENTS
   Authentic, richly detailed Javanese heritage vector art with animated layers:
   - Batik Kawung & Parang Heritage Patterns
   - Carved Gebyok Jepara/Solo Archways + Hanging Ronce Melati
   - Multi-Layer Animated Joglo Pendopo + Twin Wayang + Twin Gunungan Diorama
   - Ornate Gunungan & Ukiran Jepara Side Motifs, Dividers, Pillar Strips
   - Lush Swaying Misty Sepia Botanical Trees & Melati Garlands
   - Ornate Wedding Gift Carved Botanical Crest & Corners
   ========================================================================== */

window.JAWA_ORNAMENTS = (function () {
  const SVG_DEFS = `
  <svg id="jawa-svg-defs" width="0" height="0" style="position:absolute;pointer-events:none" aria-hidden="true">
    <defs>
      <linearGradient id="sepiaDark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#5E4536"/>
        <stop offset="45%" stop-color="#3F2C21"/>
        <stop offset="100%" stop-color="#241710"/>
      </linearGradient>
      <linearGradient id="sepiaGold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E8D7C2"/>
        <stop offset="45%" stop-color="#B59B82"/>
        <stop offset="100%" stop-color="#614838"/>
      </linearGradient>
      <linearGradient id="sepiaBronze" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#D9C4AC"/>
        <stop offset="50%" stop-color="#8F735D"/>
        <stop offset="100%" stop-color="#3E2A1E"/>
      </linearGradient>
      <linearGradient id="sepiaSoft" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#8E7561" stop-opacity="0.78"/>
        <stop offset="100%" stop-color="#564033" stop-opacity="0.28"/>
      </linearGradient>
      <linearGradient id="sepiaLightFoliage" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#EFE7DB" stop-opacity="0.94"/>
        <stop offset="55%" stop-color="#CDBCA8" stop-opacity="0.72"/>
        <stop offset="100%" stop-color="#9A8572" stop-opacity="0.2"/>
      </linearGradient>
      <linearGradient id="jogloRoof" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#332218"/>
        <stop offset="50%" stop-color="#584031"/>
        <stop offset="100%" stop-color="#261810"/>
      </linearGradient>
      <linearGradient id="wayangGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#694E3D"/>
        <stop offset="50%" stop-color="#3D291E"/>
        <stop offset="100%" stop-color="#20140D"/>
      </linearGradient>
      <linearGradient id="wayangLightGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#DFCCB6"/>
        <stop offset="55%" stop-color="#A58C75"/>
        <stop offset="100%" stop-color="#5D4637"/>
      </linearGradient>
      <radialGradient id="gununganGlow" cx="50%" cy="42%" r="58%">
        <stop offset="0%" stop-color="#DFCCB6"/>
        <stop offset="52%" stop-color="#856955"/>
        <stop offset="100%" stop-color="#312016"/>
      </radialGradient>
      <radialGradient id="lanternWarm" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF5DE" stop-opacity="0.95"/>
        <stop offset="45%" stop-color="#E5C087" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="#E5C087" stop-opacity="0"/>
      </radialGradient>

      <!-- Intricate Javanese Ukiran Jepara Carving Texture -->
      <pattern id="ukiranRepeat" width="32" height="32" patternUnits="userSpaceOnUse">
        <path d="M16 1 C22 7 22 12 16 16 C10 12 10 7 16 1 Z" fill="none" stroke="#CBB59D" stroke-width="0.9" opacity="0.62"/>
        <path d="M1 16 C7 10 12 10 16 16 C12 22 7 22 1 16 Z" fill="none" stroke="#CBB59D" stroke-width="0.9" opacity="0.62"/>
        <path d="M31 16 C25 10 20 10 16 16 C20 22 25 22 31 16 Z" fill="none" stroke="#CBB59D" stroke-width="0.9" opacity="0.62"/>
        <path d="M16 31 C22 25 22 20 16 16 C10 20 10 25 16 31 Z" fill="none" stroke="#CBB59D" stroke-width="0.9" opacity="0.62"/>
        <path d="M4 4 C10 6 10 10 8 12 M28 4 C22 6 22 10 24 12 M4 28 C10 26 10 22 8 20 M28 28 C22 26 22 22 24 20"
              fill="none" stroke="#DFCBB5" stroke-width="0.65" opacity="0.45"/>
        <circle cx="16" cy="16" r="2.4" fill="#E0CEB9" opacity="0.72"/>
        <circle cx="0" cy="0" r="1.8" fill="#9E826A" opacity="0.55"/>
        <circle cx="32" cy="0" r="1.8" fill="#9E826A" opacity="0.55"/>
        <circle cx="0" cy="32" r="1.8" fill="#9E826A" opacity="0.55"/>
        <circle cx="32" cy="32" r="1.8" fill="#9E826A" opacity="0.55"/>
      </pattern>

      <!-- Subtle Heritage Batik Kawung Watermark (Parchment Light) -->
      <pattern id="batikKawungLight" width="44" height="44" patternUnits="userSpaceOnUse">
        <ellipse cx="11" cy="11" rx="9" ry="4.8" transform="rotate(45 11 11)" fill="none" stroke="#7A604D" stroke-width="0.75" opacity="0.14"/>
        <ellipse cx="33" cy="11" rx="9" ry="4.8" transform="rotate(-45 33 11)" fill="none" stroke="#7A604D" stroke-width="0.75" opacity="0.14"/>
        <ellipse cx="11" cy="33" rx="9" ry="4.8" transform="rotate(-45 11 33)" fill="none" stroke="#7A604D" stroke-width="0.75" opacity="0.14"/>
        <ellipse cx="33" cy="33" rx="9" ry="4.8" transform="rotate(45 33 33)" fill="none" stroke="#7A604D" stroke-width="0.75" opacity="0.14"/>
        <circle cx="22" cy="22" r="2" fill="#7A604D" opacity="0.14"/>
        <circle cx="0" cy="22" r="1.2" fill="#7A604D" opacity="0.12"/>
        <circle cx="44" cy="22" r="1.2" fill="#7A604D" opacity="0.12"/>
        <circle cx="22" cy="0" r="1.2" fill="#7A604D" opacity="0.12"/>
        <circle cx="22" cy="44" r="1.2" fill="#7A604D" opacity="0.12"/>
      </pattern>
    </defs>
  </svg>`;

  // 1. DENSE CARVED GEBYOK DOUBLE-DOOR HALF ARCH (Cover Gate Left & Right)
  function gebyokHalfArch(side) {
    const transform = side === 'right' ? 'transform="translate(215,0) scale(-1,1)"' : '';
    return `
    <svg viewBox="0 0 215 460" preserveAspectRatio="none" class="gebyok-door-svg" aria-hidden="true">
      <g ${transform}>
        <!-- Deep Carved Teakwood Gebyok Spandrel & Side Pillar -->
        <path d="M0,0 L215,0 L215,66 C164,66 122,82 90,114 C62,142 46,180 44,226 L44,460 L0,460 Z"
              fill="url(#sepiaDark)"/>
        <path d="M0,0 L215,0 L215,66 C164,66 122,82 90,114 C62,142 46,180 44,226 L44,460 L0,460 Z"
              fill="url(#ukiranRepeat)" opacity="0.88"/>

        <!-- Outer Architectural Molding Frame -->
        <rect x="0" y="0" width="215" height="14" fill="#2A1B12" opacity="0.85"/>
        <path d="M4,5 L215,5 M4,13 L215,13 M4,22 L215,22" stroke="#DECBB4" stroke-width="1.2" opacity="0.7"/>
        <path d="M4,4 L4,460 M11,13 L11,460 M36,22 L36,460" stroke="#CDB8A0" stroke-width="1.1" opacity="0.6"/>

        <!-- Rich Javanese Lung-Lungan Vine Reliefs inside Spandrel -->
        <g stroke="#E5D3BD" fill="none" stroke-width="1.25" opacity="0.9">
          <path d="M215,24 C194,24 186,42 168,42 C150,42 142,24 124,28 C106,32 102,52 84,56 C64,60 56,42 40,52 C24,62 28,84 18,104"/>
          <path d="M215,38 C190,38 178,56 154,58 C132,60 120,46 100,58 C80,70 70,90 54,106 C38,122 30,144 24,170"/>
          <path d="M215,54 C168,54 126,68 92,100 C60,130 42,172 38,224 L38,460" stroke="#EFE2D1" stroke-width="2.2"/>
          <path d="M215,62 C170,62 130,76 98,106 C68,134 50,174 46,226 L46,460" stroke="#9B7E67" stroke-width="1.4"/>
        </g>

        <!-- Double-Tiered Scalloped Gebyok Arch Lace (Kubah Keraton) -->
        <path d="M215,66
                 Q198,82 182,72 Q166,89 150,81 Q135,100 120,95 Q105,115 91,114
                 Q81,135 67,137 Q60,158 48,166 Q50,188 40,198 Q46,216 40,232
                 L40,460 L32,460 L32,226 C36,176 54,136 86,106 C120,74 164,58 215,58 Z"
              fill="url(#sepiaGold)" opacity="0.9"/>
        <path d="M215,66
                 Q198,82 182,72 Q166,89 150,81 Q135,100 120,95 Q105,115 91,114
                 Q81,135 67,137 Q60,158 48,166 Q50,188 40,198 Q46,216 40,232"
              fill="none" stroke="#24160F" stroke-width="1.6"/>

        <!-- Crown Kala / Padma Apex Medallion (Half) -->
        <g fill="url(#sepiaGold)" stroke="#24160F" stroke-width="0.95">
          <path d="M215,8 C204,8 196,18 194,30 C202,25 209,23 215,23 Z"/>
          <path d="M215,24 C198,24 184,34 176,48 C190,46 204,48 215,54 Z"/>
          <path d="M215,44 C204,46 196,52 192,62 C202,60 209,62 215,66 Z"/>
          <circle cx="203" cy="36" r="3.2" fill="#F4EAE0"/>
          <circle cx="170" cy="46" r="2.8" fill="#E3D2BE"/>
          <circle cx="136" cy="58" r="2.7" fill="#E3D2BE"/>
          <circle cx="102" cy="78" r="2.6" fill="#E3D2BE"/>
          <circle cx="72" cy="108" r="2.5" fill="#E3D2BE"/>
          <circle cx="50" cy="146" r="2.4" fill="#E3D2BE"/>
        </g>

        <!-- Hanging Javanese Ronce Melati Garland Draping from Arch -->
        <g class="melati-sway" stroke="#DFCEB9" fill="#F2E7D8" opacity="0.82">
          <path d="M98,108 Q86,138 78,164" fill="none" stroke-width="1"/>
          <circle cx="94" cy="118" r="2.2"/><circle cx="90" cy="129" r="2.1"/>
          <circle cx="86" cy="140" r="2"/><circle cx="82" cy="151" r="1.9"/>
          <path d="M78,162 L75,170 L81,170 Z" fill="#C9B29A"/>
          <path d="M68,136 Q60,164 56,192" fill="none" stroke-width="0.95"/>
          <circle cx="65" cy="147" r="2"/><circle cx="62" cy="159" r="1.9"/>
          <circle cx="59" cy="171" r="1.8"/><circle cx="57" cy="182" r="1.8"/>
          <path d="M56,190 L53,198 L59,198 Z" fill="#C9B29A"/>
        </g>

        <!-- Vertical Carved Saka Pillar Reliefs (Lotus + Kawung Medallions) -->
        <g fill="none" stroke="#E0CEB9" stroke-width="1.15" opacity="0.82">
          <rect x="8" y="168" width="24" height="52" rx="12"/>
          <path d="M20,174 C27,184 27,204 20,214 C13,204 13,184 20,174 Z" fill="#8C715C" opacity="0.58"/>
          <circle cx="20" cy="194" r="3" fill="#EFE4D6"/>

          <rect x="8" y="232" width="24" height="52" rx="12"/>
          <path d="M20,238 C27,248 27,268 20,278 C13,268 13,248 20,238 Z" fill="#8C715C" opacity="0.58"/>
          <circle cx="20" cy="258" r="3" fill="#EFE4D6"/>

          <rect x="8" y="296" width="24" height="52" rx="12"/>
          <path d="M20,302 C27,312 27,332 20,342 C13,332 13,312 20,302 Z" fill="#8C715C" opacity="0.58"/>
          <circle cx="20" cy="322" r="3" fill="#EFE4D6"/>

          <rect x="8" y="360" width="24" height="52" rx="12"/>
          <path d="M20,366 C27,376 27,396 20,406 C13,396 13,376 20,366 Z" fill="#8C715C" opacity="0.58"/>
          <circle cx="20" cy="386" r="3" fill="#EFE4D6"/>
        </g>

        <!-- Bottom Corner Mini Gunungan & Ukiran Anchor -->
        <g transform="translate(26,434)" opacity="0.72">
          <path d="M0,-36 C12,-20 22,-4 24,14 L-20,14 C-18,-4 -10,-20 0,-36 Z" fill="url(#sepiaGold)" stroke="#24160F" stroke-width="1"/>
          <path d="M0,12 L0,-24 M0,-4 C-8,-8 -12,-12 -12,-16 M0,-4 C8,-8 12,-12 12,-16" stroke="#2B1C13" stroke-width="1.2" fill="none"/>
        </g>
      </g>
    </svg>`;
  }

  // 2. FULL SYMMETRICAL GEBYOK TOP ARCHWAY HEADER (Mempelai & Countdown/Event)
  function gebyokArchHeader(variant) {
    const id = variant || 'std';
    return `
    <svg viewBox="0 0 430 172" class="gebyok-arch-header-svg" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <g>
        <!-- Carved Dark Teakwood Spandrel -->
        <path d="M0,0 L430,0 L430,172 L396,172 L396,144 C392,90 338,48 215,48 C92,48 38,90 34,144 L34,172 L0,172 Z"
              fill="url(#sepiaDark)"/>
        <path d="M0,0 L430,0 L430,172 L396,172 L396,144 C392,90 338,48 215,48 C92,48 38,90 34,144 L34,172 L0,172 Z"
              fill="url(#ukiranRepeat)" opacity="0.86"/>

        <!-- Top Carved Cornice Bars -->
        <line x1="0" y1="6" x2="430" y2="6" stroke="#DFCCB6" stroke-width="1.5" opacity="0.75"/>
        <line x1="0" y1="13" x2="430" y2="13" stroke="#B69E87" stroke-width="1" opacity="0.55"/>

        <!-- Concentric Carved Arch Reliefs -->
        <path d="M16,172 L16,140 C20,78 82,28 215,28 C348,28 410,78 414,140 L414,172"
              fill="none" stroke="#E5D4BF" stroke-width="2.2" opacity="0.88"/>
        <path d="M26,172 L26,144 C30,88 88,40 215,40 C342,40 400,88 404,144 L404,172"
              fill="none" stroke="#C5AE96" stroke-width="1.4" opacity="0.78"/>

        <!-- Intricate Scalloped Inner Lace Cusp Border -->
        <path d="M34,170 C36,140 44,116 58,98 Q72,102 78,86 Q94,90 104,74 Q120,78 134,63 Q150,70 166,56 Q182,65 198,52 Q215,66 232,52 Q248,65 264,56 Q280,70 296,63 Q310,78 326,74 Q336,90 352,86 Q358,102 372,98 C386,116 394,140 396,170"
              fill="none" stroke="#E8D8C4" stroke-width="2.4"/>
        <path d="M34,170 C36,140 44,116 58,98 Q72,102 78,86 Q94,90 104,74 Q120,78 134,63 Q150,70 166,56 Q182,65 198,52 Q215,66 232,52 Q248,65 264,56 Q280,70 296,63 Q310,78 326,74 Q336,90 352,86 Q358,102 372,98 C386,116 394,140 396,170"
              fill="none" stroke="#24160F" stroke-width="0.9"/>

        <!-- Centerpiece Royal Kala / Gunungan Crown Medallion -->
        <g transform="translate(215,28)">
          <path d="M0,-24 C14,-16 22,-6 36,2 C22,7 12,15 0,24 C-12,15 -22,7 -36,2 C-22,-6 -14,-16 0,-24 Z"
                fill="url(#sepiaGold)" stroke="#24160F" stroke-width="1.1"/>
          <path d="M0,-15 C8,-8 13,0 22,2 C13,6 7,10 0,16 C-7,10 -13,6 -22,2 C-13,0 -8,-8 0,-15 Z"
                fill="#F2E7D8" opacity="0.88"/>
          <circle cx="0" cy="2" r="3.8" fill="#463124"/>
          <circle cx="-18" cy="2" r="2.2" fill="#463124"/>
          <circle cx="18" cy="2" r="2.2" fill="#463124"/>
        </g>

        <!-- Symmetrical Javanese Ukiran Spandrel Scrolls -->
        <g stroke="#E5D4BF" fill="none" stroke-width="1.3" opacity="0.82">
          <path d="M12,16 C48,16 80,26 112,44 M12,32 C44,32 66,46 84,68 M12,56 C34,58 48,74 56,96"/>
          <path d="M418,16 C382,16 350,26 318,44 M418,32 C386,32 364,46 346,68 M418,56 C396,58 382,74 374,96"/>
          <circle cx="52" cy="34" r="4" fill="#D2BEA6"/>
          <circle cx="378" cy="34" r="4" fill="#D2BEA6"/>
          <circle cx="98" cy="22" r="2.8" fill="#D2BEA6"/>
          <circle cx="332" cy="22" r="2.8" fill="#D2BEA6"/>
          <circle cx="28" cy="76" r="3" fill="#D2BEA6"/>
          <circle cx="402" cy="76" r="3" fill="#D2BEA6"/>
        </g>

        <!-- Delicate Swaying Ronce Melati Strands Inside Arch -->
        <g class="melati-sway" stroke="#D5C0A7" fill="#F5ECE0" opacity="0.85">
          <path d="M74,88 Q68,116 64,142" fill="none" stroke-width="1"/>
          <circle cx="71" cy="100" r="2.2"/><circle cx="69" cy="112" r="2"/><circle cx="67" cy="124" r="1.9"/><circle cx="65" cy="135" r="1.8"/>
          <path d="M356,88 Q362,116 366,142" fill="none" stroke-width="1"/>
          <circle cx="359" cy="100" r="2.2"/><circle cx="361" cy="112" r="2"/><circle cx="363" cy="124" r="1.9"/><circle cx="365" cy="135" r="1.8"/>
        </g>
      </g>
    </svg>`;
  }

  // 3. MULTI-LAYER ANIMATED PANORAMIC JOGLO PENDOPO + TWIN WAYANG + TWIN GUNUNGAN DIORAMA
  function jogloWayangDiorama(theme) {
    const baseFill = theme === 'light-to-dark' ? '#3E2E26' : (theme === 'dark-to-light' ? '#EDE5D7' : 'transparent');
    const isDarkBg = theme === 'dark-to-light';
    const treeFill = isDarkBg ? '#9B826D' : '#6E5746';

    return `
    <svg viewBox="0 0 430 192" class="joglo-diorama-svg" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      ${baseFill !== 'transparent' ? `<path d="M0,156 Q215,144 430,156 L430,192 L0,192 Z" fill="${baseFill}"/>` : ''}

      <!-- Misty Keraton Courtyard Banyan Trees Silhouette -->
      <g opacity="0.26" fill="${treeFill}">
        <path d="M18,150 C18,104 42,84 62,96 C74,76 102,78 112,100 C128,96 134,122 126,150 Z"/>
        <path d="M304,150 C296,122 302,96 318,100 C328,78 356,76 368,96 C388,84 412,104 412,150 Z"/>
      </g>

      <!-- ANIMATED LEFT GUNUNGAN (KAYON) -->
      <g class="diorama-gunungan-l">
        <g transform="translate(50,104) rotate(-14) scale(0.76)">
          <path d="M0,-80 C18,-52 40,-22 46,14 C50,36 42,56 29,64 L-29,64 C-42,56 -50,36 -46,14 C-40,-22 -18,-52 0,-80 Z"
                fill="url(#gununganGlow)" stroke="#24160F" stroke-width="2"/>
          <!-- Flame / Sulur outer rim -->
          <path d="M0,-66 C14,-44 30,-18 35,12 C38,30 32,46 22,54 L-22,54 C-32,46 -38,30 -35,12 C-30,-18 -14,-44 0,-66 Z"
                fill="none" stroke="#EFE4D6" stroke-width="1.4" stroke-dasharray="3.5,2.2"/>
          <!-- Kalpataru Sacred Tree of Life -->
          <path d="M0,52 L0,-40 M0,24 C-16,16 -26,4 -28,-8 M0,24 C16,16 26,4 28,-8 M0,0 C-14,-10 -20,-22 -20,-32 M0,0 C14,-10 20,-22 20,-32 M0,-20 C-8,-26 -12,-34 -10,-42 M0,-20 C8,-26 12,-34 10,-42"
                stroke="#261710" stroke-width="2" fill="none" stroke-linecap="round"/>
          <!-- Gapura Keraton Temple Gate inside Gunungan -->
          <rect x="-15" y="30" width="30" height="24" fill="#362318" stroke="#E8D8C4" stroke-width="1.3"/>
          <path d="M-19,30 L0,16 L19,30 Z" fill="#5D4434" stroke="#E8D8C4" stroke-width="1.1"/>
          <line x1="0" y1="30" x2="0" y2="54" stroke="#E8D8C4" stroke-width="1"/>
          <circle cx="0" cy="-24" r="4.2" fill="#F4EAE0"/>
          <circle cx="-18" cy="4" r="2.4" fill="#F4EAE0"/>
          <circle cx="18" cy="4" r="2.4" fill="#F4EAE0"/>
        </g>
      </g>

      <!-- ANIMATED RIGHT GUNUNGAN (KAYON) -->
      <g class="diorama-gunungan-r">
        <g transform="translate(380,104) rotate(14) scale(-0.76,0.76)">
          <path d="M0,-80 C18,-52 40,-22 46,14 C50,36 42,56 29,64 L-29,64 C-42,56 -50,36 -46,14 C-40,-22 -18,-52 0,-80 Z"
                fill="url(#gununganGlow)" stroke="#24160F" stroke-width="2"/>
          <path d="M0,-66 C14,-44 30,-18 35,12 C38,30 32,46 22,54 L-22,54 C-32,46 -38,30 -35,12 C-30,-18 -14,-44 0,-66 Z"
                fill="none" stroke="#EFE4D6" stroke-width="1.4" stroke-dasharray="3.5,2.2"/>
          <path d="M0,52 L0,-40 M0,24 C-16,16 -26,4 -28,-8 M0,24 C16,16 26,4 28,-8 M0,0 C-14,-10 -20,-22 -20,-32 M0,0 C14,-10 20,-22 20,-32 M0,-20 C-8,-26 -12,-34 -10,-42 M0,-20 C8,-26 12,-34 10,-42"
                stroke="#261710" stroke-width="2" fill="none" stroke-linecap="round"/>
          <rect x="-15" y="30" width="30" height="24" fill="#362318" stroke="#E8D8C4" stroke-width="1.3"/>
          <path d="M-19,30 L0,16 L19,30 Z" fill="#5D4434" stroke="#E8D8C4" stroke-width="1.1"/>
          <line x1="0" y1="30" x2="0" y2="54" stroke="#E8D8C4" stroke-width="1"/>
          <circle cx="0" cy="-24" r="4.2" fill="#F4EAE0"/>
          <circle cx="-18" cy="4" r="2.4" fill="#F4EAE0"/>
          <circle cx="18" cy="4" r="2.4" fill="#F4EAE0"/>
        </g>
      </g>

      <!-- ANIMATED LEFT WAYANG KULIT GUARDIAN (ARJUNA / RAMA) -->
      <g class="diorama-wayang-l">
        <g transform="translate(88,122) scale(0.82)">
          <!-- Gelung Supit Urang Crown -->
          <path d="M-18,-58 C-30,-74 -12,-88 0,-78 C8,-70 8,-58 3,-49 C12,-47 16,-40 13,-34 C6,-32 1,-36 -5,-36 C-13,-36 -19,-46 -18,-58 Z"
                fill="url(#wayangGrad)" stroke="#E5D4BF" stroke-width="1.1"/>
          <!-- Refined Wayang Profile -->
          <path d="M3,-49 L16,-44 L9,-40 L11,-36 L3,-34 L-4,-38 Z" fill="#3A271C" stroke="#EFE2D1" stroke-width="0.9"/>
          <!-- Ornate Praba Wing -->
          <path d="M-8,-32 C-30,-40 -46,-22 -41,-2 C-36,14 -20,18 -8,11 Z"
                fill="url(#sepiaGold)" stroke="#24160F" stroke-width="1.2"/>
          <path d="M-12,-24 C-26,-26 -34,-14 -30,-2" fill="none" stroke="#2B1C13" stroke-width="1"/>
          <!-- Torso + Kalung Sungsang -->
          <path d="M-8,-32 L7,-30 L13,-8 L5,15 L-13,15 L-17,-10 Z"
                fill="url(#wayangGrad)" stroke="#E6D5C0" stroke-width="1.1"/>
          <path d="M-4,-28 Q2,-14 -4,-4" fill="none" stroke="#EFE2D1" stroke-width="1.1"/>
          <!-- Graceful Long Wayang Arms + Mudra -->
          <path d="M9,-24 L28,-10 L40,8 M-13,-20 L-28,5 L-18,24"
                stroke="#362318" stroke-width="3.8" stroke-linecap="round" fill="none"/>
          <path d="M9,-24 L28,-10 L40,8 M-13,-20 L-28,5 L-18,24"
                stroke="#DFCCB6" stroke-width="1.1" stroke-linecap="round" fill="none"/>
          <!-- Royal Dodot & Kain Batik Parang -->
          <path d="M-13,15 L9,15 L25,54 L-30,54 Z" fill="url(#sepiaDark)" stroke="#E5D4BF" stroke-width="1.3"/>
          <path d="M-13,15 L9,15 L25,54 L-30,54 Z" fill="url(#ukiranRepeat)" opacity="0.78"/>
          <!-- Filigree jewels -->
          <circle cx="-18" cy="-14" r="2.3" fill="#F4EAE0"/>
          <circle cx="-27" cy="-4" r="1.9" fill="#F4EAE0"/>
          <circle cx="0" cy="-18" r="2.3" fill="#F4EAE0"/>
        </g>
      </g>

      <!-- ANIMATED RIGHT WAYANG KULIT GUARDIAN (SRIKANDI / SHINTA — mirrored) -->
      <g class="diorama-wayang-r">
        <g transform="translate(342,122) scale(-0.82,0.82)">
          <path d="M-18,-58 C-30,-74 -12,-88 0,-78 C8,-70 8,-58 3,-49 C12,-47 16,-40 13,-34 C6,-32 1,-36 -5,-36 C-13,-36 -19,-46 -18,-58 Z"
                fill="url(#wayangGrad)" stroke="#E5D4BF" stroke-width="1.1"/>
          <path d="M3,-49 L16,-44 L9,-40 L11,-36 L3,-34 L-4,-38 Z" fill="#3A271C" stroke="#EFE2D1" stroke-width="0.9"/>
          <path d="M-8,-32 C-30,-40 -46,-22 -41,-2 C-36,14 -20,18 -8,11 Z"
                fill="url(#sepiaGold)" stroke="#24160F" stroke-width="1.2"/>
          <path d="M-12,-24 C-26,-26 -34,-14 -30,-2" fill="none" stroke="#2B1C13" stroke-width="1"/>
          <path d="M-8,-32 L7,-30 L13,-8 L5,15 L-13,15 L-17,-10 Z"
                fill="url(#wayangGrad)" stroke="#E6D5C0" stroke-width="1.1"/>
          <path d="M-4,-28 Q2,-14 -4,-4" fill="none" stroke="#EFE2D1" stroke-width="1.1"/>
          <path d="M9,-24 L28,-10 L40,8 M-13,-20 L-28,5 L-18,24"
                stroke="#362318" stroke-width="3.8" stroke-linecap="round" fill="none"/>
          <path d="M9,-24 L28,-10 L40,8 M-13,-20 L-28,5 L-18,24"
                stroke="#DFCCB6" stroke-width="1.1" stroke-linecap="round" fill="none"/>
          <path d="M-13,15 L9,15 L25,54 L-30,54 Z" fill="url(#sepiaDark)" stroke="#E5D4BF" stroke-width="1.3"/>
          <path d="M-13,15 L9,15 L25,54 L-30,54 Z" fill="url(#ukiranRepeat)" opacity="0.78"/>
          <circle cx="-18" cy="-14" r="2.3" fill="#F4EAE0"/>
          <circle cx="-27" cy="-4" r="1.9" fill="#F4EAE0"/>
          <circle cx="0" cy="-18" r="2.3" fill="#F4EAE0"/>
        </g>
      </g>

      <!-- CENTERPIECE: STATELY KERATON JOGLO PENDOPO AGENG -->
      <g class="diorama-joglo" transform="translate(215,14)">
        <!-- Mustaka Finial & Wuwungan Crest -->
        <path d="M0,6 L6,22 L-6,22 Z" fill="#463124" stroke="#E5D4BF" stroke-width="0.9"/>
        <circle cx="0" cy="6" r="3" fill="#DFCCB6"/>
        <path d="M-28,22 L28,22 L23,29 L-23,29 Z" fill="#352319" stroke="#DFCCB6" stroke-width="1"/>
        <path d="M-32,20 C-27,13 -20,13 -18,22 M32,20 C27,13 20,13 18,22" stroke="#E5D4BF" stroke-width="1.3" fill="none"/>

        <!-- Tier 1: Steep Trapezoidal Joglo Brunjung Roof -->
        <path d="M-24,27 L24,27 L50,70 L-50,70 Z" fill="url(#jogloRoof)" stroke="#20140D" stroke-width="1.3"/>
        <g stroke="#C5AE96" stroke-width="0.75" opacity="0.58">
          <line x1="-16" y1="28" x2="-35" y2="69"/><line x1="-8" y1="28" x2="-18" y2="69"/>
          <line x1="0" y1="28" x2="0" y2="69"/>
          <line x1="8" y1="28" x2="18" y2="69"/><line x1="16" y1="28" x2="35" y2="69"/>
          <line x1="-31" y1="41" x2="31" y2="41"/><line x1="-40" y1="55" x2="40" y2="55"/>
        </g>

        <!-- Tier 2: Sweeping Middle Pendopo Roof (Penanggap) -->
        <path d="M-50,68 L50,68 C78,82 108,91 134,95 L130,103 L-130,103 L-134,95 C-108,91 -78,82 -50,68 Z"
              fill="url(#jogloRoof)" stroke="#20140D" stroke-width="1.4"/>
        <g stroke="#D1BDA6" stroke-width="0.8" opacity="0.52">
          <line x1="-40" y1="71" x2="-102" y2="95"/><line x1="-25" y1="71" x2="-64" y2="95"/>
          <line x1="-12" y1="71" x2="-30" y2="95"/><line x1="0" y1="71" x2="0" y2="95"/>
          <line x1="12" y1="71" x2="30" y2="95"/><line x1="25" y1="71" x2="64" y2="95"/>
          <line x1="40" y1="71" x2="102" y2="95"/>
          <path d="M-82,83 Q0,79 82,83" fill="none"/>
        </g>

        <!-- Ornate Carved Eaves Fascia (Lisplang Ukiran) -->
        <rect x="-130" y="99" width="260" height="7" fill="#352319" stroke="#E5D4BF" stroke-width="1"/>
        <path d="M-126,106 Q-118,112 -110,106 Q-102,112 -94,106 Q-86,112 -78,106 Q-70,112 -62,106 Q-54,112 -46,106 Q-38,112 -30,106 Q-22,112 -14,106 Q-6,112 2,106 Q10,112 18,106 Q26,112 34,106 Q42,112 50,106 Q58,112 66,106 Q74,112 82,106 Q90,112 98,106 Q106,112 114,106 Q122,112 128,106"
              fill="none" stroke="#E5D4BF" stroke-width="1.2"/>

        <!-- Interior Pendopo Hall + Carved Gebyok Wall -->
        <rect x="-112" y="106" width="224" height="36" fill="#261810" opacity="0.92"/>
        <rect x="-58" y="108" width="116" height="34" fill="#4E3729" stroke="#CBB59D" stroke-width="1"/>
        <rect x="-58" y="108" width="116" height="34" fill="url(#ukiranRepeat)" opacity="0.7"/>

        <!-- Glowing Warm Keraton Lanterns (Animated Candlelight Pulse!) -->
        <g class="lantern-glow">
          <circle cx="-72" cy="118" r="14" fill="url(#lanternWarm)"/>
          <circle cx="72" cy="118" r="14" fill="url(#lanternWarm)"/>
          <circle cx="0" cy="116" r="16" fill="url(#lanternWarm)"/>
        </g>
        <g fill="#F4E6CF" stroke="#5A4234" stroke-width="0.8">
          <line x1="-72" y1="106" x2="-72" y2="114" stroke="#DFCCB6"/><ellipse cx="-72" cy="118" rx="3.4" ry="4.8"/>
          <line x1="72" y1="106" x2="72" y2="114" stroke="#DFCCB6"/><ellipse cx="72" cy="118" rx="3.4" ry="4.8"/>
          <line x1="0" y1="106" x2="0" y2="112" stroke="#DFCCB6"/><ellipse cx="0" cy="116" rx="3.8" ry="5.2"/>
        </g>

        <!-- Central Palace Double Door -->
        <rect x="-16" y="116" width="32" height="26" fill="#2A1B12" stroke="#E5D4BF" stroke-width="1.1"/>
        <line x1="0" y1="116" x2="0" y2="142" stroke="#E5D4BF" stroke-width="1"/>
        <circle cx="-3.5" cy="130" r="1.3" fill="#E5D4BF"/><circle cx="3.5" cy="130" r="1.3" fill="#E5D4BF"/>

        <!-- Six Teakwood Saka Guru Pillars + Stone Umpak -->
        <g fill="url(#sepiaGold)" stroke="#24160F" stroke-width="0.9">
          <rect x="-112" y="106" width="7.5" height="36"/><rect x="-82" y="106" width="7" height="36"/>
          <rect x="-44" y="106" width="8" height="36"/><rect x="36" y="106" width="8" height="36"/>
          <rect x="75" y="106" width="7" height="36"/><rect x="104.5" y="106" width="7.5" height="36"/>
        </g>
        <g fill="#2A1B12">
          <rect x="-114" y="138" width="11.5" height="5"/><rect x="-84" y="138" width="11" height="5"/>
          <rect x="-46" y="138" width="12" height="5"/><rect x="34" y="138" width="12" height="5"/>
          <rect x="73" y="138" width="11" height="5"/><rect x="102.5" y="138" width="11.5" height="5"/>
        </g>

        <!-- Tiered Keraton Terrace & Steps -->
        <rect x="-132" y="142" width="264" height="6" fill="#7D6451" stroke="#24160F" stroke-width="1"/>
        <rect x="-144" y="148" width="288" height="7" fill="#5A4335" stroke="#24160F" stroke-width="1"/>
        <rect x="-156" y="155" width="312" height="7" fill="#3A271C" stroke="#20140D" stroke-width="1"/>
        <rect x="-30" y="143" width="60" height="4.5" fill="#DFCCB6"/>
        <rect x="-36" y="148.5" width="72" height="5" fill="#C4AF98"/>
        <rect x="-42" y="154.5" width="84" height="5.5" fill="#A58E77"/>
      </g>

      <!-- Foreground Carved Javanese Scrollwork & Floral Base -->
      <path d="M0,178 Q58,165 118,176 Q168,184 215,174 Q262,184 312,176 Q372,165 430,178 L430,192 L0,192 Z"
            fill="url(#sepiaDark)" opacity="0.96"/>
      <path d="M8,178 Q58,167 118,177 Q168,184 215,175 Q262,184 312,177 Q372,167 422,178"
            fill="none" stroke="#E5D4BF" stroke-width="1.4" opacity="0.82"/>
    </svg>`;
  }

  // 4. LUSH SWAYING MISTY SEPIA BOTANICAL TREES & MELATI CORNERS
  function foliageCorner(pos, tone) {
    const fill = tone === 'light' ? 'url(#sepiaLightFoliage)' : 'url(#sepiaSoft)';
    const stroke = tone === 'light' ? '#F0E7DB' : '#584133';
    const flip = {
      tl: '',
      tr: 'transform="translate(240,0) scale(-1,1)"',
      bl: 'transform="translate(0,240) scale(1,-1)"',
      br: 'transform="translate(240,240) scale(-1,-1)"'
    }[pos || 'tl'];
    const swayClass = (pos === 'tl' || pos === 'bl') ? 'foliage-sway-l' : 'foliage-sway-r';

    return `
    <svg viewBox="0 0 240 240" class="foliage-svg foliage-${pos} ${swayClass}" aria-hidden="true">
      <g ${flip}>
        <g fill="${fill}" opacity="0.9">
          <path d="M0,0 L195,0 C178,28 152,32 132,48 C114,62 110,84 86,96 C64,108 50,134 34,162 C22,184 14,208 0,224 Z" opacity="0.3"/>
          <ellipse cx="48" cy="28" rx="42" ry="20" transform="rotate(-18 48 28)" opacity="0.48"/>
          <ellipse cx="108" cy="20" rx="38" ry="16" transform="rotate(-8 108 20)" opacity="0.42"/>
          <ellipse cx="156" cy="14" rx="28" ry="12" transform="rotate(-4 156 14)" opacity="0.34"/>
          <ellipse cx="26" cy="88" rx="34" ry="17" transform="rotate(-68 26 88)" opacity="0.45"/>
          <ellipse cx="74" cy="72" rx="28" ry="13" transform="rotate(-38 74 72)" opacity="0.36"/>
          <ellipse cx="16" cy="146" rx="26" ry="12" transform="rotate(-80 16 146)" opacity="0.34"/>
        </g>
        <g stroke="${stroke}" fill="none" stroke-linecap="round" opacity="0.7">
          <path d="M-4,-4 C42,26 102,42 178,22" stroke-width="1.8"/>
          <path d="M-4,12 C32,54 62,108 54,188" stroke-width="1.7"/>
          <path d="M22,26 C64,56 98,78 134,106" stroke-width="1.25"/>
          <path d="M44,18 C52,4 68,4 72,16 C60,23 50,23 44,18 Z" fill="${fill}" stroke-width="0.95"/>
          <path d="M82,28 C94,12 112,14 114,26 C102,35 90,33 82,28 Z" fill="${fill}" stroke-width="0.95"/>
          <path d="M124,28 C136,14 154,16 156,28 C144,35 132,35 124,28 Z" fill="${fill}" stroke-width="0.95"/>
          <path d="M98,34 C108,48 124,52 132,42 C120,34 108,32 98,34 Z" fill="${fill}" stroke-width="0.95"/>
          <path d="M22,56 C6,66 4,82 16,88 C26,78 28,66 22,56 Z" fill="${fill}" stroke-width="0.95"/>
          <path d="M40,88 C56,86 68,98 60,112 C46,110 40,100 40,88 Z" fill="${fill}" stroke-width="0.95"/>
          <path d="M46,120 C30,130 28,146 40,152 C52,142 52,130 46,120 Z" fill="${fill}" stroke-width="0.95"/>
          <path d="M52,148 C68,150 76,164 66,176 C54,170 50,158 52,148 Z" fill="${fill}" stroke-width="0.95"/>
          <!-- Delicate Javanese Melati Blossoms -->
          <circle cx="178" cy="22" r="3.2" fill="${stroke}" opacity="0.6"/>
          <circle cx="134" cy="106" r="2.8" fill="${stroke}" opacity="0.55"/>
          <circle cx="54" cy="188" r="3" fill="${stroke}" opacity="0.6"/>
          <circle cx="84" cy="60" r="2.6" fill="${stroke}" opacity="0.5"/>
          <circle cx="112" cy="84" r="2.4" fill="${stroke}" opacity="0.5"/>
        </g>
      </g>
    </svg>`;
  }

  // 5. SMALL JOGLO EMBLEM ABOVE ASSALAMU'ALAIKUM
  const JOGLO_EMBLEM = `
  <svg viewBox="0 0 140 68" class="joglo-emblem-svg" aria-hidden="true">
    <g transform="translate(70,4)">
      <path d="M0,0 L4.5,9 L-4.5,9 Z" fill="#5A4335"/>
      <path d="M-16,9 L16,9 L28,28 L-28,28 Z" fill="#463124" stroke="#9B7E67" stroke-width="0.9"/>
      <path d="M-28,27 L28,27 C42,35 54,40 64,42 L-64,42 C-54,40 -42,35 -28,27 Z" fill="#5C4435" stroke="#2A1B12" stroke-width="0.9"/>
      <rect x="-54" y="42" width="108" height="3.5" fill="#352319"/>
      <g fill="#6D5242">
        <rect x="-46" y="45.5" width="4" height="13"/><rect x="-20" y="45.5" width="4.5" height="13"/>
        <rect x="15.5" y="45.5" width="4.5" height="13"/><rect x="42" y="45.5" width="4" height="13"/>
      </g>
      <rect x="-58" y="57" width="116" height="4" rx="1.5" fill="#463124"/>
    </g>
  </svg>`;

  // 6. SIDE GUNUNGAN + UKIRAN MOTIFS (Mempelai & Quote edges, animated gently!)
  function gununganSide(side) {
    const flip = side === 'right' ? 'transform="translate(92,0) scale(-1,1)"' : '';
    return `
    <svg viewBox="0 0 92 210" class="gunungan-side-svg gunungan-${side}" aria-hidden="true">
      <g ${flip} opacity="0.82">
        <path d="M0,14 C32,38 64,74 74,118 C80,152 66,182 42,196 L0,196 Z"
              fill="url(#gununganGlow)" stroke="#2F1F16" stroke-width="1.6"/>
        <path d="M0,30 C25,52 50,82 58,118 C64,144 52,170 32,182 L0,182 Z"
              fill="none" stroke="#F4EAE0" stroke-width="1.2" stroke-dasharray="3.5,2.2"/>
        <path d="M8,178 L8,60 M8,140 C26,130 40,118 46,104 M8,110 C22,102 34,90 38,78 M8,82 C18,76 26,68 28,60"
              stroke="#261710" stroke-width="2" fill="none" stroke-linecap="round"/>
        <rect x="0" y="152" width="22" height="26" fill="#3B271C" stroke="#E8D8C4" stroke-width="1.1"/>
        <circle cx="16" cy="70" r="3.4" fill="#F4EAE0"/>
        <circle cx="38" cy="122" r="2.8" fill="#F4EAE0"/>
        <circle cx="28" cy="94" r="2.4" fill="#F4EAE0"/>
      </g>
    </svg>`;
  }

  // 7. ORNATE JAVANESE GUNUNGAN + UKIRAN SECTION DIVIDER
  function jawaDivider(tone) {
    const stroke = tone === 'light' ? '#DFCCB6' : '#6A5141';
    const fill = tone === 'light' ? '#CBB59D' : '#4E382A';
    return `
    <svg viewBox="0 0 280 34" class="jawa-divider-svg" aria-hidden="true">
      <line x1="8" y1="17" x2="108" y2="17" stroke="${stroke}" stroke-width="1.1" opacity="0.65"/>
      <line x1="172" y1="17" x2="272" y2="17" stroke="${stroke}" stroke-width="1.1" opacity="0.65"/>
      <!-- Symmetrical Ukiran Scrolls -->
      <path d="M108,17 C100,9 88,9 82,17 C88,25 100,25 108,17 Z M172,17 C180,9 192,9 198,17 C192,25 180,25 172,17 Z"
            fill="none" stroke="${stroke}" stroke-width="1.2" opacity="0.82"/>
      <path d="M64,17 Q72,11 80,17 Q72,23 64,17 Z M216,17 Q208,11 200,17 Q208,23 216,17 Z"
            fill="${fill}" opacity="0.55"/>
      <!-- Center Mini Gunungan Emblem -->
      <path d="M140,2 C148,10 156,16 156,24 C156,28 150,31 140,31 C130,31 124,28 124,24 C124,16 132,10 140,2 Z"
            fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M140,8 L140,27 M140,18 L133,14 M140,18 L147,14" stroke="${tone === 'light' ? '#352319' : '#EDE5D7'}" stroke-width="1.2" stroke-linecap="round"/>
      <circle cx="114" cy="17" r="2.2" fill="${stroke}"/>
      <circle cx="166" cy="17" r="2.2" fill="${stroke}"/>
    </svg>`;
  }

  // 8. CARVED JAVANESE UKIRAN VERTICAL PILLAR STRIP (Event Section Left/Right)
  const PILLAR_STRIP = `
  <svg viewBox="0 0 24 240" preserveAspectRatio="none" class="pillar-strip-svg" aria-hidden="true">
    <rect x="0" y="0" width="24" height="240" fill="url(#sepiaDark)"/>
    <rect x="0" y="0" width="24" height="240" fill="url(#ukiranRepeat)" opacity="0.88"/>
    <line x1="2" y1="0" x2="2" y2="240" stroke="#DFCCB6" stroke-width="1" opacity="0.65"/>
    <line x1="22" y1="0" x2="22" y2="240" stroke="#DFCCB6" stroke-width="1" opacity="0.65"/>
    <g fill="#CBB59D" opacity="0.72">
      <path d="M12,12 C18,22 18,38 12,48 C6,38 6,22 12,12 Z"/>
      <path d="M12,72 C18,82 18,98 12,108 C6,98 6,82 12,72 Z"/>
      <path d="M12,132 C18,142 18,158 12,168 C6,158 6,142 12,132 Z"/>
      <path d="M12,192 C18,202 18,218 12,228 C6,218 6,202 12,192 Z"/>
    </g>
  </svg>`;

  // 9. ORNATE WEDDING GIFT CORNER & TOP CREST (Lush AR-010 Botanical Ukiran Frame)
  const GIFT_FRAME_CORNER = `
  <svg viewBox="0 0 96 96" class="gift-corner-svg" aria-hidden="true">
    <path d="M5,90 L5,18 C5,10 10,5 18,5 L90,5" fill="none" stroke="#473225" stroke-width="2.6"/>
    <path d="M12,90 L12,22 C12,15 15,12 22,12 L90,12" fill="none" stroke="#8C715B" stroke-width="1.3"/>
    <path d="M10,10 C26,12 38,22 44,38 C28,38 14,26 10,10 Z" fill="#6A4F3E" stroke="#2A1B12" stroke-width="1"/>
    <path d="M32,10 C44,16 52,24 62,18 C54,8 42,6 32,10 Z" fill="#9B816B" stroke="#3D291E" stroke-width="0.8"/>
    <path d="M10,32 C16,44 24,52 18,62 C8,54 6,42 10,32 Z" fill="#9B816B" stroke="#3D291E" stroke-width="0.8"/>
    <circle cx="25" cy="25" r="4.2" fill="#F4EAE0" stroke="#473225" stroke-width="1.3"/>
    <circle cx="25" cy="25" r="1.6" fill="#473225"/>
    <path d="M40,26 C52,26 62,32 70,24 M26,40 C26,52 32,62 24,70" fill="none" stroke="#5A4234" stroke-width="1.2"/>
    <circle cx="70" cy="24" r="2.2" fill="#6A4F3E"/>
    <circle cx="24" cy="70" r="2.2" fill="#6A4F3E"/>
  </svg>`;

  // 10. DARK ESPRESSO CORNER FILIGREE FOR GALLERY & LOVE STORY
  function darkCornerUkiran(pos) {
    const flip = pos === 'tr' ? 'transform="translate(120,0) scale(-1,1)"' : '';
    return `
    <svg viewBox="0 0 120 120" class="dark-corner-svg dark-corner-${pos}" aria-hidden="true">
      <g ${flip} opacity="0.42">
        <path d="M0,0 L110,0 C90,18 68,26 52,44 C36,62 24,86 0,110 Z" fill="url(#sepiaGold)" opacity="0.22"/>
        <path d="M6,6 L96,6 M6,6 L6,96" stroke="#DFCCB6" stroke-width="1.4" fill="none"/>
        <path d="M14,14 C38,16 54,28 66,46 M14,14 C16,38 28,54 46,66" stroke="#DFCCB6" stroke-width="1.2" fill="none"/>
        <path d="M14,14 C28,16 38,26 42,42 C26,38 16,28 14,14 Z" fill="#CBB59D" opacity="0.65"/>
        <circle cx="26" cy="26" r="3" fill="#3E2E26"/>
        <circle cx="68" cy="18" r="2.2" fill="#DFCCB6"/>
        <circle cx="18" cy="68" r="2.2" fill="#DFCCB6"/>
      </g>
    </svg>`;
  }

  // 11. SYMMETRICAL TWIN WAYANG + GUNUNGAN GUARDIANS FLANKING FOOTER PORTRAIT
  function wayangGuardian(side) {
    const flip = side === 'right' ? 'transform="translate(122,0) scale(-1,1)"' : '';
    const swayCls = side === 'left' ? 'wayang-footer-l' : 'wayang-footer-r';
    return `
    <svg viewBox="0 0 122 190" class="footer-wayang-svg footer-wayang-${side} ${swayCls}" aria-hidden="true">
      <g ${flip} opacity="0.92">
        <!-- Subtle Mini Gunungan Halo Behind Wayang -->
        <path d="M10,180 C2,118 22,42 64,10 C92,24 108,68 104,122 C102,150 90,172 74,184 Z"
              fill="url(#sepiaGold)" opacity="0.2"/>
        <!-- Crown & Gelung -->
        <path d="M48,40 C32,20 50,2 68,14 C78,22 78,40 70,50 C82,53 88,62 84,70 C74,73 68,66 60,66 C50,66 46,53 48,40 Z"
              fill="url(#wayangLightGrad)" stroke="#24160F" stroke-width="1.2"/>
        <!-- Wayang Profile -->
        <path d="M70,50 L88,56 L79,61 L82,66 L70,69 L62,63 Z" fill="#B59B82" stroke="#24160F" stroke-width="1"/>
        <!-- Praba Wing -->
        <path d="M54,70 C28,62 8,84 14,108 C22,128 40,134 54,124 Z"
              fill="url(#sepiaGold)" stroke="#24160F" stroke-width="1.2"/>
        <!-- Torso -->
        <path d="M54,70 L74,72 L84,102 L72,130 L50,130 L44,98 Z"
              fill="url(#wayangLightGrad)" stroke="#24160F" stroke-width="1.2"/>
        <!-- Graceful Arms -->
        <path d="M76,82 L100,98 L112,120 M48,86 L28,116 L40,142"
              stroke="#DFCCB6" stroke-width="4.2" stroke-linecap="round" fill="none"/>
        <path d="M76,82 L100,98 L112,120 M48,86 L28,116 L40,142"
              stroke="#2A1B12" stroke-width="1.2" stroke-linecap="round" fill="none"/>
        <!-- Royal Kain Batik -->
        <path d="M50,130 L76,130 L94,182 L30,182 Z" fill="#9A806B" stroke="#24160F" stroke-width="1.2"/>
        <path d="M50,130 L76,130 L94,182 L30,182 Z" fill="url(#ukiranRepeat)" opacity="0.88"/>
        <circle cx="38" cy="96" r="2.8" fill="#352319"/>
        <circle cx="64" cy="90" r="2.8" fill="#352319"/>
      </g>
    </svg>`;
  }

  // 12. SURYA MAJAPAHIT ROYAL SUNBURST MANDALA (Behind Cover & Hero Mirror Frames)
  const SURYA_MAJAPAHIT_HALO = `
  <svg viewBox="0 0 320 320" class="surya-halo-svg" aria-hidden="true">
    <g transform="translate(160,160)">
      <circle r="148" fill="none" stroke="#D4AF37" stroke-width="0.9" stroke-dasharray="4,5" opacity="0.45"/>
      <circle r="134" fill="none" stroke="#B59B82" stroke-width="1.2" opacity="0.5"/>
      <circle r="112" fill="none" stroke="#D4AF37" stroke-width="0.8" opacity="0.4"/>
      <!-- 16 Outer Lotus Petals / Surya Rays -->
      <g fill="none" stroke="#D4AF37" stroke-width="1.1" opacity="0.58">
        <path d="M0,-152 L10,-118 L0,-108 L-10,-118 Z"/>
        <path d="M0,152 L10,118 L0,108 L-10,118 Z"/>
        <path d="M-152,0 L-118,10 L-108,0 L-118,-10 Z"/>
        <path d="M152,0 L118,10 L108,0 L118,-10 Z"/>
        <g transform="rotate(45)">
          <path d="M0,-148 L9,-116 L0,-106 L-9,-116 Z"/>
          <path d="M0,148 L9,116 L0,106 L-9,116 Z"/>
          <path d="M-148,0 L-116,9 L-106,0 L-116,-9 Z"/>
          <path d="M148,0 L116,9 L106,0 L116,-9 Z"/>
        </g>
        <g transform="rotate(22.5)">
          <path d="M0,-140 L5,-118 L0,-110 L-5,-118 Z" opacity="0.65"/>
          <path d="M0,140 L5,118 L0,110 L-5,118 Z" opacity="0.65"/>
          <path d="M-140,0 L-118,5 L-110,0 L-118,-5 Z" opacity="0.65"/>
          <path d="M140,0 L118,5 L110,0 L118,-5 Z" opacity="0.65"/>
        </g>
        <g transform="rotate(67.5)">
          <path d="M0,-140 L5,-118 L0,-110 L-5,-118 Z" opacity="0.65"/>
          <path d="M0,140 L5,118 L0,110 L-5,118 Z" opacity="0.65"/>
          <path d="M-140,0 L-118,5 L-110,0 L-118,-5 Z" opacity="0.65"/>
          <path d="M140,0 L118,5 L110,0 L118,-5 Z" opacity="0.65"/>
        </g>
      </g>
      <!-- Tiny Pearl Dots Around Mandala Ring -->
      <g fill="#E5C88B" opacity="0.72">
        <circle cx="0" cy="-134" r="2.6"/><circle cx="0" cy="134" r="2.6"/>
        <circle cx="-134" cy="0" r="2.6"/><circle cx="134" cy="0" r="2.6"/>
        <circle cx="95" cy="-95" r="2.2"/><circle cx="-95" cy="-95" r="2.2"/>
        <circle cx="95" cy="95" r="2.2"/><circle cx="-95" cy="95" r="2.2"/>
      </g>
    </g>
  </svg>`;

  // 13. BATIK PARANG RUSAK ROYAL HERITAGE RIBBON BORDER
  function batikParangStrip(tone) {
    const stroke = tone === 'light' ? '#E5C88B' : '#7A5B3E';
    const fill = tone === 'light' ? '#CBB59D' : '#A67C37';
    return `
    <svg viewBox="0 0 430 22" preserveAspectRatio="none" class="batik-parang-svg" aria-hidden="true">
      <defs>
        <pattern id="parangUnit_${tone}" width="36" height="22" patternUnits="userSpaceOnUse">
          <path d="M2,18 C10,16 14,6 22,4 C26,3 29,6 26,10 C22,14 14,14 10,20" fill="none" stroke="${stroke}" stroke-width="1.3" opacity="0.62"/>
          <path d="M16,18 C22,16 26,8 34,6" fill="none" stroke="${stroke}" stroke-width="1" opacity="0.45"/>
          <polygon points="18,11 21,8 24,11 21,14" fill="${fill}" opacity="0.45"/>
        </pattern>
      </defs>
      <line x1="0" y1="2" x2="430" y2="2" stroke="${stroke}" stroke-width="0.9" opacity="0.4"/>
      <rect x="0" y="3" width="430" height="16" fill="url(#parangUnit_${tone})"/>
      <line x1="0" y1="20" x2="430" y2="20" stroke="${stroke}" stroke-width="0.9" opacity="0.4"/>
    </svg>`;
  }

  // 14. ORNATE JAVANESE CARD FILIGREE CROWN (Top of Luxury Cards)
  function cardCrown(tone) {
    const stroke = tone === 'light' ? '#E5C88B' : '#8F6A34';
    const fill = tone === 'light' ? '#C8A870' : '#A67C37';
    return `
    <svg viewBox="0 0 180 28" class="card-crown-svg" aria-hidden="true">
      <path d="M10,16 Q50,16 74,10 Q90,2 90,2 Q90,2 106,10 Q130,16 170,16" fill="none" stroke="${stroke}" stroke-width="1.2" opacity="0.72"/>
      <path d="M68,14 C74,6 82,4 90,2 C98,4 106,6 112,14 C104,18 96,22 90,25 C84,22 76,18 68,14 Z"
            fill="${fill}" fill-opacity="0.22" stroke="${stroke}" stroke-width="1.15"/>
      <circle cx="90" cy="13" r="3" fill="${stroke}"/>
      <circle cx="60" cy="15" r="2" fill="${stroke}" opacity="0.75"/>
      <circle cx="120" cy="15" r="2" fill="${stroke}" opacity="0.75"/>
    </svg>`;
  }

  // 15. DELICATE GOLD-SEPIA CORNER UKIRAN FOR LIQUID GLASS CARDS
  function cardCorner(tone) {
    const stroke = tone === 'light' ? '#E5C88B' : '#966F33';
    return `
    <svg viewBox="0 0 48 48" class="card-corner-svg" aria-hidden="true">
      <path d="M4,42 L4,12 C4,7 7,4 12,4 L42,4" fill="none" stroke="${stroke}" stroke-width="1.5" opacity="0.78"/>
      <path d="M9,26 C9,14 14,9 26,9" fill="none" stroke="${stroke}" stroke-width="1" opacity="0.55"/>
      <path d="M8,8 C16,9 22,14 24,22 C16,22 10,16 8,8 Z" fill="${stroke}" opacity="0.32"/>
      <circle cx="15" cy="15" r="2.2" fill="${stroke}" opacity="0.85"/>
    </svg>`;
  }

  return {
    SVG_DEFS,
    gebyokHalfArch,
    gebyokArchHeader,
    jogloWayangDiorama,
    foliageCorner,
    JOGLO_EMBLEM,
    gununganSide,
    jawaDivider,
    PILLAR_STRIP,
    GIFT_FRAME_CORNER,
    darkCornerUkiran,
    wayangGuardian,
    SURYA_MAJAPAHIT_HALO,
    batikParangStrip,
    cardCrown,
    cardCorner
  };
})();
