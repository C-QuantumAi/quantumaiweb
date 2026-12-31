/* QuantumAI Arena public beta block for the Downloads page (shown under the Vault section).
   The page bundle renders <div id="arena-beta"> with this HTML; styles are scoped to #arena-beta. */
(function () {
  var REL = "https://github.com/C-QuantumAi/quantumai-arena/releases";
  var ISS = "https://github.com/C-QuantumAi/quantumai-arena/issues";
  // What the public download holds today. When the next release is out, set this to null:
  // the "Next beta" tags and the sentence about today's download go away by themselves.
  var OUT = { tag: "v0.1.3-beta", fighters: 14, stages: 9 };
  // [image, name, 1 = not in the public download yet]
  var FIGHTERS = [["yosef", "Yosef ben Ephraim"], ["lior", "Lior ben Iftah"], ["makeda", "Queen Makeda", 1], ["armilus", "Armilus", 1], ["samael", "Samael The Fallen Angel", 1], ["shemyaza", "Shemyaza The Fallen Angel", 1], ["kokabiel", "Kokabiel", 1], ["azazel", "Azazel The Fallen Angel", 1], ["david", "King David", 1], ["goliath", "Goliath The Philistine", 1], ["moses", "Moses", 1], ["ramses", "Pharaoh Ramses", 1], ["noah", "Noah", 1], ["nimrod", "King Nimrod", 1], ["titus", "General Titus", 1], ["cain", "Cain", 1], ["lilith", "Lilith", 1], ["michael", "Archangel Michael", 1], ["gabriel", "Archangel Gabriel", 1], ["raphael", "Archangel Raphael", 1], ["uriel", "Archangel Uriel", 1], ["metatron", "Metatron", 1], ["israel", "Israel"], ["stuntz", "Super Stuntz"], ["rossella", "Rossella"], ["angel", "Angel of Death"], ["satan", "The Satan"], ["sitra", "The Sitra Achra"], ["theodore", "General Theodore"], ["nephilim", "Nephilim"], ["axis", "AXIS"], ["bulwark", "Bulwark"], ["cipher", "Cipher"], ["volt", "Volt"]];
  var STAGES = [["sheba", "Land of Sheba", 1], ["endtimes", "End of Times", 1], ["throne", "Samael's Throne", 1], ["apocalypse", "Apocalypse Now", 1], ["frozen", "Frozen in Time", 1], ["sands", "Sands of Time", 1], ["ark", "Noah's Ark", 1], ["cain", "The Land of Cain", 1], ["lilith", "Lilith's Lair", 1], ["redsea", "Splitting The Red Sea", 1], ["ayinsoph", "Ayin Soph", 1], ["jericho", "The Walls of Jericho", 1], ["sodom", "Sodom & Gomorrah", 1], ["coliseum", "Roman Coliseum", 1], ["egypt", "Sands of Egypt", 1], ["babylon", "Tower of Babylon", 1], ["sinai", "Mount Sinai", 1], ["eden", "Garden of Eden"], ["heaven", "Heaven's Gates"], ["desert", "Desert Storm"], ["third-heights", "The Temple"], ["vault", "Gates of Gehenna"], ["genesis", "Genesis Eruption"], ["mempool", "Mempool Station"], ["ledger", "On the Ledger"], ["rooftop", "Event Horizon"]];
  var NEWS = [
    ["Rebuilt fighters", "Every fighter is now drawn frame by frame, with about 60 poses each: the fourteen you know, redrawn from scratch, and twenty new ones."],
    ["Power-ups", "Fight as the blue QuantumAI Edition or the gold Divine Edition, with an aura that burns the whole match. The plain look stays."],
    ["Living stages", "Seas move, lava falls and storms roll in. A heavy hit throws up dust, or water at the Red Sea."],
    ["Story Tower and Boss Rush", "A 29-chapter story, a five-bout run against the powers of darkness, and an Arcade ending for every fighter."],
    ["Online matches", "Host a match or join a friend, one on one or as a team. The host may need to open a port on the router."],
    ["Music and training", "Music on every menu and every stage. Training shows hitboxes and has five combo trials to clear."]
  ];
  var css = [
    "#arena-beta{margin:0 0 3.5rem;color:var(--white,#F5F9FF)}",
    "#arena-beta .ab-hero{text-align:center;padding:2.5rem 0 1.5rem;border-top:.5px solid rgba(255,255,255,.08);background:radial-gradient(ellipse 80% 55% at 50% 0%,rgba(123,47,255,.16),transparent 70%)}",
    "#arena-beta .ab-badge{display:inline-flex;gap:.5rem;align-items:center;font-size:.72rem;font-weight:700;color:#FFD54F;background:rgba(255,213,79,.08);border:.5px solid rgba(255,213,79,.3);padding:.35rem .9rem;border-radius:30px;margin-bottom:1rem}",
    "#arena-beta .ab-badge i{width:7px;height:7px;border-radius:50%;background:#FFD54F;box-shadow:0 0 10px #FFD54F}",
    "#arena-beta .ab-title{font-size:clamp(2rem,5vw,3.2rem);font-weight:800;letter-spacing:-.04em;line-height:1.05;background:linear-gradient(180deg,#fff,rgba(255,255,255,.62));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;margin:0 0 .75rem}",
    "#arena-beta .ab-sub{color:rgba(180,210,255,.62);max-width:600px;margin:0 auto 1.25rem;font-size:1rem;line-height:1.6}",
    "#arena-beta .ab-chips{display:flex;gap:.5rem;justify-content:center;flex-wrap:wrap;margin-bottom:1.75rem}",
    "#arena-beta .ab-chip{font-size:.78rem;font-weight:600;padding:.38rem .9rem;border-radius:30px;background:rgba(255,255,255,.05);border:.5px solid rgba(255,255,255,.1);color:rgba(200,225,255,.8)}",
    "#arena-beta .ab-shot{border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.1);box-shadow:0 40px 100px rgba(0,0,0,.6),0 0 80px rgba(0,198,255,.08);aspect-ratio:16/9;background:#05070d}",
    "#arena-beta .ab-shot img{width:100%;height:100%;object-fit:cover;display:block}",
    "#arena-beta .ab-cap{font-size:.75rem;color:rgba(180,210,255,.45);margin-top:.6rem}",
    "#arena-beta .ab-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:1.25rem;margin:1.5rem 0}",
    "@media(max-width:760px){#arena-beta .ab-grid,#arena-beta .ab-safe{grid-template-columns:minmax(0,1fr)!important}}",
    "#arena-beta .ab-card{background:rgba(255,255,255,.035);border:.5px solid rgba(255,255,255,.08);border-radius:20px;padding:1.5rem}",
    "#arena-beta .ab-card h3{font-size:1.15rem;font-weight:700;letter-spacing:-.03em;margin:0 0 .4rem}",
    "#arena-beta .ab-card p{color:rgba(180,210,255,.65);font-size:.88rem;line-height:1.55;margin:0}",
    "#arena-beta .ab-tags{display:flex;gap:.5rem;flex-wrap:wrap;margin:.9rem 0 1.2rem}",
    "#arena-beta .ab-tag{font-size:.7rem;font-weight:600;padding:.2rem .6rem;border-radius:6px;background:rgba(255,255,255,.06);color:rgba(180,210,255,.65)}",
    "#arena-beta .ab-age{display:flex;align-items:center;gap:1rem;margin:0 0 1.2rem;padding:.7rem 1rem .7rem .7rem;border-radius:16px;background:#07080e;border:.5px solid rgba(255,198,84,.28)}",
    "#arena-beta .ab-age img{flex:0 0 auto;width:124px;height:auto;display:block}",
    "#arena-beta .ab-age b{display:block;font-size:.98rem;line-height:1.3;color:#FFD682;margin-bottom:.3rem}",
    "#arena-beta .ab-age span{display:block;font-size:.84rem;line-height:1.45;color:rgba(214,228,255,.82)}",
    "@media(max-width:480px){#arena-beta .ab-age{flex-direction:column;text-align:center;gap:.6rem;padding:1rem}#arena-beta .ab-age img{width:176px}}",
    "#arena-beta .ab-chip17{display:inline-flex;align-items:center;gap:.45rem;padding-left:.4rem;color:#FFD682;border-color:rgba(255,198,84,.35)}",
    "#arena-beta .ab-chip17 img{width:32px;height:28px;display:block;margin:-6px 0}",
    "#arena-beta .ab-btn{display:flex;align-items:center;justify-content:center;gap:.6rem;width:100%;min-height:48px;border-radius:12px;font-weight:700;font-size:.95rem;text-decoration:none;color:#fff;background:linear-gradient(135deg,#0072FF,#00C6FF);box-shadow:0 6px 20px rgba(0,114,255,.3);transition:transform .2s,box-shadow .2s}",
    "#arena-beta .ab-btn:hover{transform:translateY(-2px);box-shadow:0 10px 28px rgba(0,114,255,.42)}",
    "#arena-beta .ab-row{display:grid;grid-template-columns:1fr 1fr;gap:.6rem;margin-top:.6rem}",
    "#arena-beta .ab-ghost{display:flex;align-items:center;justify-content:center;min-height:44px;border-radius:12px;font-size:.85rem;font-weight:600;text-decoration:none;color:#dbeaff;background:rgba(255,255,255,.06);border:.5px solid rgba(255,255,255,.12)}",
    "#arena-beta a:focus-visible,#arena-beta button:focus-visible{outline:2px solid #00C6FF;outline-offset:3px}",
    "#arena-beta .ab-note{margin-top:1rem;font-size:.82rem;color:rgba(200,225,255,.72);background:rgba(0,198,255,.06);border:.5px solid rgba(0,198,255,.18);border-radius:12px;padding:.75rem .9rem;line-height:1.5}",
    "#arena-beta .ab-note b{color:#fff}",
    "#arena-beta table{width:100%;border-collapse:collapse;font-size:.85rem;margin-top:.75rem}",
    "#arena-beta th{text-align:left;font-size:.72rem;font-weight:600;color:rgba(180,210,255,.6);padding:0 0 .5rem;border-bottom:.5px solid rgba(255,255,255,.08)}",
    "#arena-beta td{padding:.55rem .5rem .55rem 0;border-bottom:.5px solid rgba(255,255,255,.05);vertical-align:top;color:rgba(225,236,255,.88)}",
    "#arena-beta td:first-child{color:rgba(180,210,255,.6);width:30%}",
    "#arena-beta .ab-small{font-size:.78rem;color:rgba(180,210,255,.5);margin-top:.6rem}",
    "#arena-beta .ab-sh{display:flex;justify-content:space-between;align-items:end;gap:.75rem;flex-wrap:wrap;margin:.5rem 0 .9rem}",
    "#arena-beta .ab-sh h3{font-size:1.25rem;font-weight:700;letter-spacing:-.03em;margin:0}",
    "#arena-beta .ab-nb{display:flex;gap:.5rem}",
    "#arena-beta .ab-nb button{width:44px;height:44px;border-radius:50%;border:.5px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#fff;font-size:1.1rem;cursor:pointer}",
    "#arena-beta .ab-strip{display:flex;gap:.9rem;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:.6rem;scrollbar-width:thin}",
    "#arena-beta .ab-st{flex:0 0 clamp(220px,30%,320px);scroll-snap-align:start;border-radius:14px;overflow:hidden;background:#05070d;border:.5px solid rgba(255,255,255,.08);margin:0}",
    "#arena-beta .ab-st img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block}",
    "#arena-beta .ab-st figcaption{padding:.6rem .75rem;font-size:.85rem;font-weight:600}",
    "#arena-beta .ab-st{position:relative}",
    "#arena-beta .ab-ft{flex-basis:clamp(148px,17.5%,190px)}",
    "#arena-beta .ab-ft img{aspect-ratio:6/7}",
    "#arena-beta .ab-new{position:absolute;top:.5rem;left:.5rem;font-size:.7rem;font-weight:700;line-height:1;padding:.32rem .5rem;border-radius:6px;color:#1b1204;background:#FFC654}",
    "#arena-beta .ab-nb1{font-weight:700;color:#FFD682}",
    "#arena-beta .ab-strip + .ab-sh{margin-top:1.75rem}",
    "#arena-beta .ab-news{margin-top:0}",
    "#arena-beta .ab-safe{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.9rem;margin-top:1.5rem}",
    "#arena-beta .ab-safe h3{font-size:1rem}",
    "#arena-beta .ab-warn{border-color:rgba(255,69,58,.3);background:rgba(255,69,58,.05)}",
    "#arena-beta .ab-warn h3{color:#ff8b83}"
  ].join("\n");
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);
  function esc(s) { return s.replace(/&/g, "&amp;"); }
  function figs(list, cls, pre, ext, word) {
    return list.map(function (s) {
      return '<figure class="ab-st' + cls + '"><img src="/arena/' + pre + s[0] + ext + '" alt="' + esc(s[1]) + word + '" loading="lazy">' +
        (OUT && s[2] ? '<span class="ab-new">Next beta</span>' : '') + '<figcaption>' + esc(s[1]) + '</figcaption></figure>';
    }).join("");
  }
  function strip(title, what, inner) {
    return '<div class="ab-sh"><h3>' + title + '</h3><div class="ab-nb"><button type="button" data-ab-step="-1" aria-label="Previous ' + what + '">‹</button><button type="button" data-ab-step="1" aria-label="Next ' + what + '">›</button></div></div>' +
      '<div class="ab-strip" tabindex="0" role="group" aria-label="' + title + '">' + inner + '</div>';
  }
  var news = NEWS.map(function (n) { return '<div class="ab-card"><h3>' + n[0] + '</h3><p>' + n[1] + '</p></div>'; }).join("");
  window.__ARENA_BETA_HTML =
    '<div class="ab-hero">' +
      '<div class="ab-badge"><i></i>Public beta · Free</div>' +
      '<h2 class="ab-title">QuantumAI Arena</h2>' +
      '<p class="ab-sub">' + (OUT ? 'Our 2D fighting game keeps growing: the next beta takes it to 34 fighters and 26 HD painted stages, plus a four-player Brawl Room.' : 'Our 2D fighting game. Thirty-four fighters, twenty-six HD painted stages and a four-player Brawl Room.') + ' Free to play, works offline, plays best with a controller.</p>' +
      '<div class="ab-chips"><span class="ab-chip ab-chip17"><img src="/arena/badge-17-small.webp" alt="17+" width="32" height="28">Mature</span><span class="ab-chip">Windows 10/11 · 64-bit</span><span class="ab-chip">34 fighters</span><span class="ab-chip">26 stages + 11 Brawl</span><span class="ab-chip">PlayStation · Xbox · keyboard</span><span class="ab-chip">Free</span></div>' +
      '<div class="ab-shot"><img src="/arena/hero.jpg" alt="QuantumAI Arena title screen: the game logo over a neon-lit rainy street" loading="lazy"></div>' +
      '<p class="ab-cap">The title screen of the current beta.</p>' +
    '</div>' +
    '<div class="ab-grid">' +
      '<div class="ab-card"><h3>Download the beta</h3>' +
        '<p>Builds come straight from our GitHub releases page, so this button always points at the newest beta.' + (OUT ? ' Today that is ' + OUT.tag + ', with ' + OUT.fighters + ' fighters and ' + OUT.stages + ' stages. Everything marked <b class="ab-nb1">Next beta</b> arrives with the next one.' : '') + '</p>' +
        '<div class="ab-tags"><span class="ab-tag">Latest beta</span><span class="ab-tag">Windows 64-bit</span><span class="ab-tag">about 1 GB</span></div>' +
        '<div class="ab-age"><img src="/arena/badge-17.webp" alt="17+ Mature badge" width="480" height="451"><div><b>Recommended for ages 17 and up</b><span>Violence, blood, demonic and occult themes, suggestive themes.</span></div></div>' +
        '<a class="ab-btn" href="' + REL + '" target="_blank" rel="noopener">⬇&nbsp; Download for Windows</a>' +
        '<div class="ab-row"><a class="ab-ghost" href="' + ISS + '" target="_blank" rel="noopener">Report a bug</a><a class="ab-ghost" href="' + REL + '" target="_blank" rel="noopener">Release notes</a></div>' +
        '<div class="ab-note"><b>Windows may say “Windows protected your PC.”</b> The beta isn\'t code-signed yet. Click <b>More info → Run anyway</b>. macOS and Linux downloads are on the same page.</div>' +
      '</div>' +
      '<div class="ab-card"><h3>System requirements</h3>' +
        '<table><thead><tr><th></th><th>Minimum</th><th>Recommended</th></tr></thead><tbody>' +
        '<tr><td>System</td><td>Windows 10 64-bit</td><td>Windows 11 64-bit</td></tr>' +
        '<tr><td>Memory</td><td>8 GB RAM</td><td>16 GB RAM</td></tr>' +
        '<tr><td>Graphics</td><td>2 GB, OpenGL 3.3</td><td>4 GB+ (GTX 1650 / RX 570)</td></tr>' +
        '<tr><td>Processor</td><td>4-core i5 / Ryzen 5</td><td>6-core i5 / Ryzen 5</td></tr>' +
        '<tr><td>Storage</td><td>3 GB free</td><td>5 GB+ with imports</td></tr>' +
        '</tbody></table>' +
        '<p class="ab-small">Recommended specs are for the 4-player Brawl Room. 1-on-1 fights run on the minimum.</p>' +
      '</div>' +
    '</div>' +
    strip("34 fighters", "fighters", figs(FIGHTERS, " ab-ft", "f-", ".webp", "")) +
    strip("26 painted stages", "stages", figs(STAGES, "", "s-", ".jpg", " stage")) +
    '<div class="ab-sh ab-nh"><h3>' + (OUT ? 'New in the next beta' : 'New in this beta') + '</h3></div>' +
    '<div class="ab-safe ab-news">' + news + '</div>' +
    '<div class="ab-safe">' +
      '<div class="ab-card ab-warn"><h3>Official downloads only</h3><p>The game is free. It never asks for your seed phrase, private keys or a payment to download or play. The only official link is the button on this page.</p></div>' +
      '<div class="ab-card"><h3>It\'s a beta</h3><p>Expect rough edges, and saves or settings may reset between beta versions. Tell us what breaks through Report a bug.</p></div>' +
      '<div class="ab-card"><h3>Wallet is optional</h3><p>Every fighter and stage is playable without a wallet. Linking one only unlocks cosmetic looks.</p></div>' +
    '</div>';
  function step(btn, d) {
    var s = btn.classList.contains("ab-strip") ? btn : btn.closest(".ab-sh").nextElementSibling;
    var c = s && s.querySelector(".ab-st");
    if (s) s.scrollBy({ left: d * (c ? c.offsetWidth + 14 : 300), behavior: "smooth" });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("#arena-beta [data-ab-step]");
    if (b) step(b, +b.getAttribute("data-ab-step"));
  });
  document.addEventListener("keydown", function (e) {
    var s = e.target.closest && e.target.closest("#arena-beta .ab-strip");
    if (!s) return;
    if (e.key === "ArrowRight") step(s, 1);
    if (e.key === "ArrowLeft") step(s, -1);
  });
})();
