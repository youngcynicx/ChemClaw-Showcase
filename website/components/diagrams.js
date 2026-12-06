// Mecha-Inspired Swiss Robotics Editorial Technical Diagrams (SVG)
// Palette: Ink #202629 · Brand blue #3155B8 · Sky #C5F0F7 · Steel #687980 / #E9EDEF

export function renderSidebarCADSVG(lang) {
  return `
    <svg viewBox="0 0 280 156" width="100%" role="img" aria-label="${lang === 'zh' ? '双 FR3 模块化工作台轴测示意图' : 'Isometric dual-FR3 modular workcell schematic'}">
      <g fill="none" stroke="#202629" stroke-width="0.9" stroke-opacity="0.45">
        <!-- Isometric Bench Base -->
        <polygon points="140,20 264,74 140,128 16,74" fill="#FFFFFF" fill-opacity="0.55"/>
        <polygon points="16,74 140,128 140,140 16,86" fill="#D3DBDE" fill-opacity="0.7"/>
        <polygon points="264,74 140,128 140,140 264,86" fill="#687980" fill-opacity="0.22"/>
        <!-- Isometric Dock Grid Lines -->
        <line x1="78" y1="47" x2="202" y2="101" stroke-dasharray="2 2"/>
        <line x1="202" y1="47" x2="78" y2="101" stroke-dasharray="2 2"/>
        <line x1="47" y1="60.5" x2="171" y2="114.5" stroke-opacity="0.2"/>
        <line x1="109" y1="33.5" x2="233" y2="87.5" stroke-opacity="0.2"/>
      </g>
      <!-- Isometric Active Modular Docks -->
      <g stroke="#202629" stroke-width="1">
        <!-- Dock Module A (Reagent Rack) -->
        <polygon points="140,42 174,57 140,72 106,57" fill="#C5F0F7" fill-opacity="0.65"/>
        <polygon points="106,57 140,72 140,81 106,66" fill="#202629" fill-opacity="0.14"/>
        <polygon points="174,57 140,72 140,81 174,66" fill="#202629" fill-opacity="0.26"/>
        <!-- Dock Module B (3-Pos Stirrer) -->
        <polygon points="184,68 214,81 184,94 154,81" fill="#3155B8" fill-opacity="0.18" stroke="#3155B8"/>
        <ellipse cx="184" cy="81" rx="7" ry="3.5" fill="none" stroke="#3155B8"/>
        <!-- Dock Module C (Vial Array) -->
        <polygon points="98,68 128,81 98,94 68,81" fill="#FFFFFF"/>
      </g>
      <!-- Wireframe Dual-FR3 Kinematic Skeleton -->
      <g fill="none" stroke="#202629" stroke-width="1.4" stroke-linecap="square">
        <!-- Left FR3 -->
        <circle cx="52" cy="70" r="4.5" fill="#202629"/>
        <polyline points="52,70 68,36 108,42 126,56"/>
        <circle cx="68" cy="36" r="2.6" fill="#FFFFFF"/>
        <circle cx="108" cy="42" r="2.6" fill="#FFFFFF"/>
        <circle cx="126" cy="56" r="3" fill="#3155B8" stroke="#3155B8"/>
        <!-- Right FR3 -->
        <circle cx="228" cy="70" r="4.5" fill="#202629"/>
        <polyline points="228,70 212,34 176,46 184,74"/>
        <circle cx="212" cy="34" r="2.6" fill="#FFFFFF"/>
        <circle cx="176" cy="46" r="2.6" fill="#FFFFFF"/>
        <circle cx="184" cy="74" r="3" fill="#3155B8" stroke="#3155B8"/>
      </g>
      <!-- Spatial Transform Callout -->
      <path d="M 126 56 Q 155 28 184 74" fill="none" stroke="#3155B8" stroke-width="1" stroke-dasharray="3 2"/>
      <text x="12" y="16" font-family="IBM Plex Mono" font-size="12" fill="#41535a">DUAL FR3</text>
      <text x="12" y="150" font-family="IBM Plex Mono" font-size="11" fill="#41535a">SE(3) SPATIAL API</text>
    </svg>
  `;
}

export function renderVisionFixedSVG(lang) {
  const lblFixed = lang === 'zh' ? '固定螺栓工位' : 'BOLTED STATION';
  const lblManual = lang === 'zh' ? '人工示教坐标' : 'MANUAL TEACH';
  return `
    <svg viewBox="0 0 380 140" width="100%" role="img" aria-label="${lang === 'zh' ? '固定工作台示意图' : 'Fixed workcell diagram'}">
      <rect x="6" y="10" width="368" height="120" fill="#FFFFFF" stroke="#202629" stroke-opacity="0.22"/>
      <g stroke="#202629" stroke-opacity="0.1" stroke-dasharray="3 3">
        <line x1="6" y1="70" x2="374" y2="70"/>
        <line x1="190" y1="10" x2="190" y2="130"/>
      </g>
      <rect x="26" y="34" width="84" height="72" fill="#E9EDEF" stroke="#202629" stroke-opacity="0.45"/>
      <circle cx="32" cy="40" r="2.2" fill="#202629"/><circle cx="104" cy="40" r="2.2" fill="#202629"/>
      <circle cx="32" cy="100" r="2.2" fill="#202629"/><circle cx="104" cy="100" r="2.2" fill="#202629"/>
      <text x="68" y="68" text-anchor="middle" font-family="IBM Plex Mono" font-size="9" fill="#202629">TASK A</text>
      <text x="68" y="82" text-anchor="middle" font-family="IBM Plex Mono" font-size="8" fill="#687980">${lblFixed}</text>

      <rect x="148" y="34" width="84" height="72" fill="#E9EDEF" stroke="#202629" stroke-opacity="0.45"/>
      <circle cx="154" cy="40" r="2.2" fill="#202629"/><circle cx="226" cy="40" r="2.2" fill="#202629"/>
      <circle cx="154" cy="100" r="2.2" fill="#202629"/><circle cx="226" cy="100" r="2.2" fill="#202629"/>
      <text x="190" y="68" text-anchor="middle" font-family="IBM Plex Mono" font-size="9" fill="#202629">HARD-CODED</text>
      <text x="190" y="82" text-anchor="middle" font-family="IBM Plex Mono" font-size="8" fill="#687980">X=412 Y=188</text>

      <rect x="270" y="34" width="84" height="72" fill="#FFFFFF" stroke="#202629" stroke-opacity="0.35" stroke-dasharray="4 3"/>
      <text x="312" y="68" text-anchor="middle" font-family="IBM Plex Mono" font-size="9" fill="#687980">IDLE / LOCKED</text>
      <text x="312" y="82" text-anchor="middle" font-family="IBM Plex Mono" font-size="8" fill="#687980">${lblManual}</text>
    </svg>
  `;
}

export function renderVisionReconfigSVG(lang) {
  const lblApi = lang === 'zh' ? 'Spatial API 动态解算' : 'SPATIAL API SOLVED';
  return `
    <svg viewBox="0 0 380 140" width="100%" role="img" aria-label="${lang === 'zh' ? '可重构工作台示意图' : 'Reconfigurable workcell diagram'}">
      <rect x="6" y="10" width="368" height="120" fill="#FFFFFF" stroke="#202629"/>
      ${[0,1,2,3].map(i => `
        <rect x="${22 + i*86}" y="24" width="74" height="42" fill="none" stroke="#687980" stroke-dasharray="3 2"/>
        <text x="${28 + i*86}" y="35" font-family="IBM Plex Mono" font-size="8" fill="#687980">D0${i+1}</text>
      `).join('')}
      <rect x="26" y="38" width="66" height="24" fill="#C5F0F7" stroke="#202629"/>
      <text x="59" y="53" text-anchor="middle" font-family="IBM Plex Mono" font-size="8.5" fill="#202629">REAGENT</text>

      <rect x="112" y="38" width="66" height="24" fill="#3155B8" stroke="#3155B8"/>
      <text x="145" y="53" text-anchor="middle" font-family="IBM Plex Mono" font-size="8.5" fill="#FFFFFF">STIRRER 3x</text>

      <rect x="284" y="38" width="66" height="24" fill="#E9EDEF" stroke="#202629"/>
      <text x="317" y="53" text-anchor="middle" font-family="IBM Plex Mono" font-size="8.5" fill="#202629">VIAL RACK</text>

      <path d="M 178 50 C 214 16, 250 16, 284 50" fill="none" stroke="#3155B8" stroke-width="1.5" stroke-dasharray="4 3"/>
      <polygon points="284,50 276,46 278,53" fill="#3155B8"/>

      <rect x="22" y="82" width="336" height="34" fill="#202629"/>
      <text x="190" y="103" text-anchor="middle" font-family="IBM Plex Mono" font-size="9" fill="#C5F0F7">T_world = T_dock(D_k) · T_mod · p_local  |  ${lblApi}</text>
    </svg>
  `;
}
