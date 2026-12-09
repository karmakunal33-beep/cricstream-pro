/* ============================================================================
   CRICSTREAM PRO — CENTRALIZED THEMES CATALOG (themes-data.js)
   ============================================================================
   HOW TO ADD A NEW THEME IN 10 SECONDS:
   1. Copy any object block inside THEMES_LIST below.
   2. Paste it at the end of the array (don't forget the comma).
   3. Change `id` (unique slug), `name`, `category`, `tag`, `description`,
      `price`, `mockupStyle` ("metallic" | "classic" | "franchise" | "minimal" | "heritage" | "ultra"),
      and sample scoreboard preview fields (`preview`).
   4. Save! It will automatically appear on index.html (top 3), themes.html (all),
      and dashboard.html (My Themes).
   ============================================================================ */

const THEMES_LIST = [
  {
    id: "pro-metallic-dark",
    name: "Pro Metallic Dark",
    category: "Pro",
    tags: ["Pro", "T20"],
    tag: "PRO EDITION",
    description: "Brushed obsidian-titanium HUD with crisp pure-white telemetry and 5-tab match info hub.",
    price: "₹299/mo",
    mockupStyle: "metallic",
    preview: {
      watermark: "CRICSTREAM HD",
      teams: "IND vs AUS",
      score: "186/3",
      overs: "(18.4)",
      player: "KOHLI* 74 (42)",
      stat: "CRR 9.96",
    },
  },
  {
    id: "classic-broadcast-obsidian",
    name: "Monochrome TV Feed",
    category: "ODI",
    tags: ["ODI", "Pro"],
    tag: "ODI FEED",
    description: "World-feed inspired broadcast lower-third with razor-sharp white typography and silver borders.",
    price: "₹299/mo",
    mockupStyle: "classic",
    preview: {
      watermark: "WORLD FEED",
      teams: "IND vs NZ",
      score: "264/4",
      overs: "(42.3)",
      player: "ROHIT* 108 (94)",
      stat: "PROJ 328",
    },
  },
  {
    id: "franchise-t20-pro",
    name: "Franchise T20 Pro",
    category: "T20",
    tags: ["T20", "Pro"],
    tag: "T20 LEAGUE",
    description: "High-energy T20 scoreboard with live last-6-balls strip, strike indicators, and chase calculator.",
    price: "₹299/mo",
    mockupStyle: "franchise",
    preview: {
      watermark: "T20 ARENA",
      teams: "MI vs CSK",
      score: "212/4",
      overs: "(19.1)",
      player: "LAST 6: 6 4 1 W 6 2",
      stat: "NEED 18 IN 5",
    },
  },
  {
    id: "minimal-glass-hud",
    name: "Minimal Glass Strip",
    category: "Minimal",
    tags: ["Minimal", "T20"],
    tag: "MINIMAL",
    description: "Ultra-clean translucent edge-to-edge ticker built for distraction-free facecam & watch-along streams.",
    price: "₹299/mo",
    mockupStyle: "minimal",
    preview: {
      watermark: "WATCHALONG LIVE",
      teams: "RCB vs KKR",
      score: "174/2",
      overs: "(16.0)",
      player: "SALT* 82 (45)",
      stat: "CRR 10.88",
    },
  },
  {
    id: "test-heritage-edition",
    name: "Test Heritage Edition",
    category: "Minimal",
    tags: ["Minimal", "ODI", "Test"],
    tag: "TEST / CLASSIC",
    description: "Editorial monochrome scorecard with session tracker, lead/trail strip, and bowler economy bar.",
    price: "₹299/mo",
    mockupStyle: "heritage",
    preview: {
      watermark: "TEST MATCH",
      teams: "AUS vs ENG",
      score: "342/6",
      overs: "(88.2)",
      player: "SMITH* 134 (218)",
      stat: "LEAD BY 118",
    },
  },
  {
    id: "premier-league-ultra",
    name: "Premier League Ultra",
    category: "T20",
    tags: ["T20", "Pro", "League"],
    tag: "ULTRA PRO",
    description: "Studio-grade split-bar HUD featuring live win-probability meter, partnership badge, and powerplay tag.",
    price: "₹299/mo",
    mockupStyle: "ultra",
    preview: {
      watermark: "ULTRA BROADCAST",
      teams: "GT vs RR",
      score: "198/5",
      overs: "(19.4)",
      player: "GILL* 89 (51)",
      stat: "WIN PROB 68%",
    },
  },
];

/**
 * Shared helper to render the scoreboard thumbnail mockup for any theme object.
 * Used by index.html, themes.html, and dashboard.html so cards stay visually identical.
 */
function buildThemePreviewMarkup(theme) {
  const p = theme.preview || {};
  return `
    <div class="theme-preview theme-preview--${theme.mockupStyle || "metallic"}">
      <div class="sb-mockup-top">
        <span class="sb-live-tag"><span class="sb-live-dot" aria-hidden="true"></span>LIVE</span>
        <span class="js-preview-watermark">${p.watermark || "CRICSTREAM HD"}</span>
      </div>
      <div class="sb-mockup-bar">
        <div class="sb-row">
          <span class="sb-team-badge">
            <span class="sb-flag js-t1-color"></span>
            ${p.teams || "TEAM A vs TEAM B"}
          </span>
          <span class="sb-score">${p.score || "0/0"} <small>${p.overs || "(0.0)"}</small></span>
        </div>
        <div class="sb-meta">
          <span>${p.player || "BATTER* 0 (0)"}</span>
          <span class="sb-stat-accent">${p.stat || "CRR 0.00"}</span>
        </div>
      </div>
    </div>
  `;
}
