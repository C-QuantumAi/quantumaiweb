/* QuantumAI Arena public beta block for the Downloads page (shown under the Vault section).
   The page bundle renders <div id="arena-beta"> with this HTML; styles are scoped to #arena-beta. */
(function () {
  var REL = "https://github.com/C-QuantumAi/quantumai-arena/releases";
  var ISS = "https://github.com/C-QuantumAi/quantumai-arena/issues";
  // What the public download holds today. When the next release is out, set this to null:
  // the "Next beta" tags and the sentence about today's download go away by themselves.
  // e.g. { tag: "v0.1.4-beta", fighters: 34, stages: 26, size: "about 1.1 GB" }
  var OUT = null;
  // The public release. On a new one, change this and the ?v= of this file in index.html,
  // so browsers fetch the new page instead of the copy they kept.
  var NOW = { tag: "v0.1.5-beta", date: "January 2, 2027" };
  // [image, name, 1 = new in this beta, home stage, one of the fighter's win lines]
  var FIGHTERS = [
    ["rossella", "Rossella", 1, "mempool", "I did say no weapons on the dance floor. I meant yours."],
    ["delilah", "Delilah", 1, "prayer", "You could have just told me. It would have hurt less."],
    ["solomon", "King Solomon", 1, "palace", "Two women, one baby, one sword. You were an easier case."],
    ["ashmedai", "Ashmedai", 1, "palace", "Solomon is out begging. I am the one in his chair."],
    ["shaul", "King Shaul", 1, "shaul", "I went out looking for donkeys. I came back with a kingdom."],
    ["maccabee", "Yehuda Maccabee", 1, "revolt", "They brought elephants. I brought my brothers."],
    ["antiochus", "King Antiochus IV Epiphanes", 1, "revolt", "I abolished your holidays. You may thank me for the free time."],
    ["samson", "Samson", 1, "den", "Everybody asks about the hair. Nobody asks about the hands."],
    ["lot", "Lot", 1, "sodom", "I told you not to look back. Nobody ever listens to that part."],
    ["agag", "King Agag", 1, "agag", "One more night was all I ever asked for."],
    ["jeroboam", "King Jeroboam", 1, "bethel", "Why walk to Jerusalem? I built something closer."],
    ["cush", "King of Cush", 1, "cush", "Egypt built them bigger. We built them sharper."],
    ["achish", "King Achish", 1, "gath", "Am I short of madmen, that you came too?"],
    ["yosef", "Yosef ben Ephraim", 0, "rooftop", "My father's sword does not miss twice."],
    ["lior", "Lior ben Iftah", 0, "third-heights", "I was sent. You were warned."],
    ["makeda", "Queen Makeda", 0, "sheba", "Mind the lion. He has opinions."],
    ["armilus", "Armilus", 0, "endtimes", "Bring me the crown. Then bring me the next one."],
    ["samael", "Samael The Fallen Angel", 0, "throne", "Nothing personal. I accuse everyone."],
    ["shemyaza", "Shemyaza The Fallen Angel", 0, "frozen", "Pull on the chain again. I enjoy the company."],
    ["kokabiel", "Kokabiel", 0, "apocalypse", "Look up. That one is for you."],
    ["azazel", "Azazel The Fallen Angel", 0, "sands", "Send me another goat."],
    ["david", "King David", 0, "third-heights", "The sword was never the point."],
    ["goliath", "Goliath The Philistine", 0, "jericho", "Forty days I asked for a man. They sent you."],
    ["moses", "Moses", 0, "redsea", "The sea moved. You will too."],
    ["ramses", "Pharaoh Ramses", 0, "egypt", "The river rises when I say so."],
    ["noah", "Noah", 0, "ark", "Two by two. You came alone."],
    ["nimrod", "King Nimrod", 0, "babylon", "Run. It is more interesting when they run."],
    ["titus", "General Titus", 0, "coliseum", "Rome does not retreat. It surrounds."],
    ["cain", "Cain", 0, "cain", "Am I your keeper?"],
    ["lilith", "Lilith", 0, "lilith", "I left the garden on my own two feet."],
    ["michael", "Archangel Michael", 0, "heaven", "Who is like God? Not you."],
    ["gabriel", "Archangel Gabriel", 0, "sinai", "The trumpet sounds once. Listen."],
    ["raphael", "Archangel Raphael", 0, "eden", "This will sting. Then it will mend."],
    ["uriel", "Archangel Uriel", 0, "genesis", "Ash and light. Choose."],
    ["metatron", "Metatron", 0, "ayinsoph", "Every line meets. Every angle closes."],
    ["israel", "Israel", 0, "rooftop", "Get up. I'll wait."],
    ["stuntz", "Super Stuntz", 0, "mempool", "No doubles. No retakes."],
    ["shoshana", "Shoshana", 0, "genesis", "The ruins taught me better."],
    ["angel", "Angel of Death", 0, "sodom", "Your time was never yours."],
    ["satan", "The Satan", 0, "vault", "Do come back. There is always room."],
    ["sitra", "The Sitra Achra", 0, "sodom", "Every light casts me."],
    ["theodore", "General Theodore", 0, "desert", "Enhanced? No. Prepared."],
    ["nephilim", "Nephilim", 0, "ledger", "My footprints are lakes now. You fell in one."],
    ["axis", "AXIS", 0, "vault", "Approval denied."],
    ["bulwark", "Bulwark", 0, "ledger", "You knocked. I answered."],
    ["cipher", "Cipher", 0, "genesis", "You never had the key."],
    ["volt", "Volt", 0, "mempool", "Fast hands, no fees."]
  ];
  // [image, name, 1 = new in this beta]
  var STAGES = [["prayer", "Samson's Last Prayer", 1], ["mempool", "Mempool Station", 1], ["palace", "King Solomon's Palace", 1], ["shaul", "King Shaul's Throne", 1], ["revolt", "Maccabean Revolt", 1], ["agag", "Agag's Defeat", 1], ["den", "Samson's Den", 1], ["bethel", "The Temple and The Calf", 1], ["cush", "Land of Cush", 1], ["gath", "Land of Gath", 1], ["sheba", "Land of Sheba"], ["endtimes", "End of Times"], ["throne", "Samael's Throne"], ["apocalypse", "Apocalypse Now"], ["frozen", "Frozen in Time"], ["sands", "Sands of Time"], ["ark", "Noah's Ark"], ["cain", "The Land of Cain"], ["lilith", "Lilith's Lair"], ["redsea", "Splitting The Red Sea"], ["ayinsoph", "Ayin Soph"], ["jericho", "The Walls of Jericho"], ["sodom", "Sodom & Gomorrah"], ["coliseum", "Roman Coliseum"], ["egypt", "Sands of Egypt"], ["babylon", "Tower of Babylon"], ["sinai", "Mount Sinai"], ["eden", "Garden of Eden"], ["heaven", "Heaven's Gates"], ["desert", "Desert Storm"], ["third-heights", "The Temple"], ["vault", "Gates of Gehenna"], ["genesis", "Genesis Eruption"], ["ledger", "On the Ledger"], ["rooftop", "Event Horizon"]];
  // [image, caption]: pictures taken in the running game
  var SHOTS = [
    ["final", "The last battle, three against three: Yosef, King David and Moses in Ayin Soph"],
    ["rossella", "Rossella fires at Delilah on the platform of Mempool Station, in her gold Divine Edition"],
    ["delilah", "Delilah cuts Samson's hair, and takes his power with it"],
    ["home", "The last picture of the story: Yosef walks home with his family"],
    ["lot", "Lot lets a stone of salt fly at the Angel of Death, Sodom burning behind them"],
    ["story", "Every chapter of the story names the place it is written"],
    ["lead", "Before the last battle you choose whom you lead"],
    ["moses", "Moses brings lightning down on Pharaoh Ramses at the Red Sea"],
    ["editions", "Gold Divine Edition against blue QuantumAI Edition"],
    ["kokabiel", "Kokabiel throws a star at Archangel Uriel on Apocalypse Now"],
    ["makeda", "Queen Makeda sends her black lion after General Titus"],
    ["samael", "Samael's serpent hunts along the floor of his throne room"],
    ["goliath", "King David stands up to Goliath at the Walls of Jericho"],
    ["sodom", "The Angel of Death and The Sitra Achra at Sodom & Gomorrah"],
    ["shemyaza", "Shemyaza strikes Nephilim in the city Frozen in Time"],
    ["archangels", "Michael and Uriel: bars and names now stay in front of the wings"],
    ["select", "All 47 fighters on the select screen"],
    ["brawl", "The Brawl Room, for up to four players"],
    ["winline", "Every winner has their own last word"]
  ];
  var NEWS = [
    ["A new look", "Every menu and selection screen is redrawn: metal hexagons on the title screen, name plates for both players, glowing cards in the Brawl Room, an icon for every setting, and the right keys and buttons at the foot of each screen."],
    ["A new story", "A city in the far future asks its machine one question too many, and the Sitra Achra answers. 37 chapters run from the Garden of Eden to the End of Times, and on into the world to come. The Torah chapters follow the Torah, the Tanakh, the Talmud and the Zohar, and every card names its source."],
    ["Three against three", "The last battle is in Ayin Soph: Yosef, King David and Moses against Samael, the Sitra Achra and the Angel of Death, all six on the screen at once. You choose whom you lead."],
    ["A real ending", "Death itself is gone, the world to come begins, all nations become one, and Yosef walks into the sunlight with Rossella, Shoshana and their baby son."],
    ["Thirteen new fighters", "Rossella with two curved blades and a pistol, Delilah, King Solomon and Ashmedai, King Shaul and King Agag, Yehuda Maccabee and King Antiochus, Samson, King Jeroboam, the King of Cush, King Achish of Gath, and Lot."],
    ["Rossella is now Shoshana", "The knife fighter keeps her moves, her looks and her stage under a new name. What you unlocked for her stays unlocked."],
    ["Nine new stages", "From Solomon's throne with its twelve lions to the hills of the Maccabean Revolt, with war elephants on the road. Mempool Station has a new picture too."],
    ["It sees your controls", "The first start shows a picture of your keyboard and controllers and what every key does, then offers a short tutorial. You can skip it."],
    ["Two players, no setup", "Everybody gets a controller or a part of the keyboard by itself, and the game says who has what. It works on a laptop without a number pad too, and on French and German keyboards. Tab swaps."],
    ["Cleaner hits", "New hit flashes and energy balls for every fighter. The square flashes are gone."],
    ["A last word for everyone", "235 win lines, five for each fighter, and no two fighters share one."]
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
    "#arena-beta .ab-gs{flex-basis:clamp(270px,47%,540px)}",
    "#arena-beta .ab-gs figcaption{font-weight:500;color:rgba(225,236,255,.88)}",
    "#arena-beta .ab-home{display:block;margin-top:.2rem;font-size:.74rem;font-weight:500;line-height:1.35;color:rgba(180,210,255,.65)}",
    "#arena-beta .ab-st q{display:block;margin-top:.45rem;font-size:.78rem;font-weight:400;font-style:italic;line-height:1.4;color:#FFD682}",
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
  function stageName(id) { for (var i = 0; i < STAGES.length; i++) if (STAGES[i][0] === id) return STAGES[i][1]; return ""; }
  function homeOf(id) { return FIGHTERS.filter(function (f) { return f[3] === id; }).map(function (f) { return f[1]; }); }
  function fig(cls, src, alt, isNew, cap) {
    return '<figure class="ab-st' + cls + '"><img src="/arena/' + src + '" alt="' + esc(alt) + '" loading="lazy">' +
      (isNew ? '<span class="ab-new">' + (OUT ? 'Next beta' : 'New') + '</span>' : '') + '<figcaption>' + cap + '</figcaption></figure>';
  }
  var fighters = FIGHTERS.map(function (f) {
    return fig(" ab-ft", "f-" + f[0] + ".webp", f[1], f[2], esc(f[1]) + '<span class="ab-home">Home: ' + esc(stageName(f[3])) + '</span><q>' + esc(f[4]) + '</q>');
  }).join("");
  var stages = STAGES.map(function (s) {
    var h = homeOf(s[0]);
    return fig("", "s-" + s[0] + ".jpg", s[1] + " stage", s[2], esc(s[1]) + (h.length ? '<span class="ab-home">Home of ' + esc(h.join(h.length > 2 ? ", " : " and ")) + '</span>' : ''));
  }).join("");
  var shots = SHOTS.map(function (s) { return fig(" ab-gs", "g-" + s[0] + ".webp", s[1], 0, esc(s[1])); }).join("");
  function strip(title, what, inner) {
    return '<div class="ab-sh"><h3>' + title + '</h3><div class="ab-nb"><button type="button" data-ab-step="-1" aria-label="Previous ' + what + '">‹</button><button type="button" data-ab-step="1" aria-label="Next ' + what + '">›</button></div></div>' +
      '<div class="ab-strip" tabindex="0" role="group" aria-label="' + title + '">' + inner + '</div>';
  }
  var news = NEWS.map(function (n) { return '<div class="ab-card"><h3>' + n[0] + '</h3><p>' + n[1] + '</p></div>'; }).join("");
  window.__ARENA_BETA_HTML =
    '<div class="ab-hero">' +
      '<div class="ab-badge"><i></i>' + (OUT ? 'Public beta' : NOW.tag + ' is out') + ' · Free</div>' +
      '<h2 class="ab-title">QuantumAI Arena</h2>' +
      '<p class="ab-sub">' + (OUT ? 'Our 2D fighting game keeps growing: the next beta takes it from ' + OUT.fighters + ' fighters to 47 and from ' + OUT.stages + ' HD painted stages to 35, with a new story and a new look.' : 'Our 2D fighting game. Forty-seven fighters, thirty-five HD painted stages and a four-player Brawl Room.') + ' Free to play, works offline, plays best with a controller.</p>' +
      '<div class="ab-chips"><span class="ab-chip ab-chip17"><img src="/arena/badge-17-small.webp" alt="17+" width="32" height="28">Mature</span><span class="ab-chip">Windows 10/11 · 64-bit</span>' + (OUT ? '<span class="ab-chip">' + OUT.fighters + ' fighters today, 47 next</span><span class="ab-chip">' + OUT.stages + ' stages today, 35 next</span>' : '<span class="ab-chip">47 fighters</span><span class="ab-chip">35 stages + 11 Brawl</span>') + '<span class="ab-chip">PlayStation · Xbox · keyboard</span><span class="ab-chip">Free</span></div>' +
      '<div class="ab-shot"><img src="/arena/hero.jpg" alt="QuantumAI Arena title screen: the game logo over a neon-lit rainy street" loading="lazy"></div>' +
      '<p class="ab-cap">The title screen of the ' + (OUT ? 'next' : 'current') + ' beta.</p>' +
    '</div>' +
    '<div class="ab-grid">' +
      '<div class="ab-card"><h3>Download the beta</h3>' +
        '<p>Builds come straight from our GitHub releases page, so this button always points at the newest beta.' + (OUT ? ' Today that is ' + OUT.tag + ', with ' + OUT.fighters + ' fighters and ' + OUT.stages + ' stages. Everything marked <b class="ab-nb1">Next beta</b> arrives with the next one.' : '') + '</p>' +
        '<div class="ab-tags"><span class="ab-tag">' + (OUT ? OUT.tag : NOW.tag + ' · ' + NOW.date) + '</span><span class="ab-tag">Windows 64-bit</span><span class="ab-tag">' + (OUT ? OUT.size : 'about 1.3 GB') + '</span></div>' +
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
    strip(OUT ? "See the next beta in action" : "See it in action", "pictures", shots) +
    strip("47 fighters", "fighters", fighters) +
    strip("35 painted stages", "stages", stages) +
    '<div class="ab-sh ab-nh"><h3>' + (OUT ? 'New in the next beta' : 'New in ' + NOW.tag) + '</h3></div>' +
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
