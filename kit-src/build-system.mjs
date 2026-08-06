import { readFileSync, writeFileSync, statSync } from "node:fs";

const T = "C:/Users/shies/Pictures/pippo/kit-src/content/";
const OUT = "C:/Users/shies/Pictures/pippo/";
const CSS = readFileSync("C:/Users/shies/Pictures/pippo/kit-src/kit.css", "utf8");

const CAMPAIGN = "PIPPO x Search Dog Foundation";
const MONTH = "August 2026";

const EXTRA_CSS = `
  .trigger{font-size:.72rem;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--copper);margin-bottom:.1rem}
  .reply{background:rgba(0,0,0,.4);border:1px solid var(--line);border-radius:12px;padding:.75rem .9rem;
    font-size:.88rem;line-height:1.5;color:var(--cream);white-space:pre-wrap;word-break:break-word;
    display:flex;gap:.7rem;align-items:flex-start}
  .reply + .reply{margin-top:.45rem}
  .reply .rn{flex:0 0 auto;font-size:.66rem;font-weight:900;color:var(--copper);
    border:1px solid rgba(201,142,73,.4);border-radius:6px;padding:.1rem .34rem;margin-top:.12rem}
  .reply .rt{flex:1 1 auto}
  .reply button{flex:0 0 auto;font-family:inherit;font-size:.68rem;font-weight:800;cursor:pointer;
    background:rgba(219,176,140,.12);color:var(--fur);border:1px solid var(--line);
    border-radius:999px;padding:.3rem .62rem;min-height:30px}
  .reply button:hover{background:rgba(219,176,140,.24)}
  .card.never{border-color:rgba(239,68,68,.45);background:linear-gradient(180deg,rgba(239,68,68,.09),rgba(255,255,255,.02))}
  .card.never .tag{color:#F0A090;border-color:rgba(239,68,68,.5)}
  .card.never .tweet{color:#F3C9BE;border-color:rgba(239,68,68,.32)}
  .card.chan{gap:.7rem}
  .chan-name{font-size:1.2rem;font-weight:800;letter-spacing:-.03em;color:#fff;margin:.1rem 0 0}
  .chan-verdict{font-size:.92rem;line-height:1.5;color:var(--fur-hi);font-weight:600}
.chan-status{display:inline-block;margin:.55rem 0 .1rem;font-size:.64rem;font-weight:800;
  letter-spacing:.11em;text-transform:uppercase;border-radius:999px;padding:.24rem .68rem;
  border:1px solid transparent}
.chan-status.slive{background:rgba(219,176,140,.18);color:#F0D9BE;border-color:rgba(219,176,140,.5)}
.chan-status.sready{background:rgba(255,255,255,.06);color:#C9BFB2;border-color:rgba(255,255,255,.16)}
.chan-status.sblocked{background:rgba(239,68,68,.14);color:#FCA5A5;border-color:rgba(239,68,68,.4)}
.chan-status.snotstarted{background:transparent;color:#8B8175;border-color:rgba(255,255,255,.14)}
.chan-status.sparked{background:transparent;color:#6F675E;border-color:rgba(255,255,255,.09)}
.chan-status.sdead{background:rgba(0,0,0,.35);color:#7A7168;border-color:rgba(255,255,255,.08);text-decoration:line-through}
  .chan-meta{display:flex;gap:.5rem;flex-wrap:wrap}
  .chan-meta span{
    font-size:.6rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--dim);
    border:1px solid var(--line);border-radius:999px;padding:.2rem .6rem;
  }
  .chan-meta b{color:var(--fur);font-weight:900;margin-left:.25rem}
  .chan-split{display:grid;grid-template-columns:1fr;gap:.7rem}
  @media(min-width:520px){.chan-split{grid-template-columns:1fr 1fr}}
  .chan-pro,.chan-con{
    background:rgba(0,0,0,.3);border:1px solid var(--line);border-radius:12px;padding:.7rem .8rem;
  }
  .chan-pro{border-left:2px solid rgba(110,231,168,.55)}
  .chan-con{border-left:2px solid rgba(239,68,68,.5)}
  .chan-lbl{
    display:block;font-size:.58rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;
    margin-bottom:.35rem;
  }
  .chan-pro .chan-lbl{color:#6EE7A8}
  .chan-con .chan-lbl{color:#F0A090}
  .chan-split ul{list-style:none;margin:0;padding:0}
  .chan-split li{
    font-size:.8rem;line-height:1.5;color:var(--dim);padding-left:.75rem;position:relative;
  }
  .chan-split li + li{margin-top:.35rem}
  .chan-split li::before{content:"";position:absolute;left:0;top:.55em;width:4px;height:4px;border-radius:50%;background:currentColor;opacity:.5}
  .card.rule{border-color:rgba(219,176,140,.4)}
  .card.rule .tag{color:var(--fur-hi);border-color:rgba(219,176,140,.55)}
  .skip{position:absolute;left:-9999px;top:0;z-index:200;background:#DBB08C;color:#1A1208;
    font-weight:800;font-size:.85rem;padding:.7rem 1.1rem;border-radius:0 0 10px 0}
  .skip:focus{left:0}
  .logout{margin-left:auto}
  /* hub */
  .state{border:1px solid rgba(219,176,140,.28);background:rgba(255,255,255,.03);border-radius:16px;padding:1.3rem 1.4rem;margin-top:1.6rem}
.state h3{font-size:.78rem;letter-spacing:.14em;text-transform:uppercase;color:#DBB08C;font-weight:800;margin-bottom:.2rem}
.state .asof{font-size:.72rem;color:#8B8175;font-weight:600;margin-bottom:1rem;display:block}
.state-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:.7rem}
.state-grid div{background:rgba(0,0,0,.3);border:1px solid rgba(219,176,140,.14);border-radius:11px;padding:.7rem .8rem}
.state-grid b{display:block;font-size:1.12rem;color:#F0D9BE;font-weight:800;line-height:1.25;word-break:break-word}
.state-grid span{display:block;font-size:.72rem;color:#948A7D;font-weight:700;margin-top:.2rem}
.state-grid div.bad{border-color:rgba(239,68,68,.45)}
.state-grid div.bad b{color:#FCA5A5}
.next{margin-top:1.1rem;border-top:1px solid rgba(219,176,140,.16);padding-top:.95rem}
.next h4{font-size:.72rem;letter-spacing:.13em;text-transform:uppercase;color:#DBB08C;font-weight:800;margin-bottom:.55rem}
.next ol{margin:0;padding-left:1.15rem;color:#A99B89;font-size:.85rem;line-height:1.75}
.next ol b{color:#F2E9DC}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:1rem;margin-top:1.6rem}
  .tile{display:block;text-decoration:none;background:var(--surface);border:1px solid var(--line);
    border-radius:18px;padding:1.4rem;box-shadow:var(--inset),0 24px 48px -30px rgba(0,0,0,.9);
    transition:transform .18s,border-color .18s}
  .tile:hover{transform:translateY(-3px);border-color:rgba(219,176,140,.5)}
  .tile .tno{font-size:.66rem;font-weight:900;letter-spacing:.14em;color:var(--copper)}
  .tile h3{margin:.5rem 0 .4rem;font-size:1.15rem;font-weight:800;letter-spacing:-.025em;color:var(--cream)}
  .tile p{font-size:.83rem;line-height:1.6;color:var(--dim)}
  .tile .who{display:inline-block;margin-top:.8rem;font-size:.62rem;font-weight:800;letter-spacing:.1em;
    text-transform:uppercase;color:var(--fur);border:1px solid var(--line);border-radius:999px;padding:.22rem .6rem}
  .tile.locked{opacity:.34;pointer-events:none}
  .tile.locked .who{color:var(--dim)}
  .campaign{display:flex;align-items:center;gap:.6rem;flex-wrap:wrap;margin-top:1.3rem;
    font-size:.76rem;color:var(--dim)}
  .campaign b{color:var(--fur-hi)}
  .pill{border:1px solid var(--line);border-radius:999px;padding:.25rem .7rem;font-size:.68rem;
    font-weight:700;color:var(--fur)}
`;

// ---------- shared page shell ----------
function page({ title, eyebrow, h1, sub, rulesTitle, rules, note, body, script }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#DBB08C">
<meta name="robots" content="noindex, nofollow">
<title>${title}</title>
<link rel="icon" href="/logo-pippo.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;600;700;800;900&display=swap">
<style>
${CSS}${EXTRA_CSS}</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<main id="main" class="wrap">
  <header>
    <span class="eyebrow">${eyebrow}</span>
    <h1>${h1}</h1>
    <p class="sub">${sub}</p>
    <div class="tabs">
      <a class="tab" href="/hub">&#8592; Hub</a>
      <a class="tab ghost" href="/">Site</a>
      <a class="tab ghost logout" href="/login">Switch access</a>
    </div>
  </header>
${rules ? `
  <div class="playbook">
    <h2>${rulesTitle}</h2>
    <div class="rules">
      ${rules.map(([b, p]) => `<div class="rule"><b>${b}</b><p>${p}</p></div>`).join("\n      ")}
    </div>
  </div>` : ""}
${body}
${note ? `  <div class="note">${note}</div>` : ""}
</main>
${script || ""}
</body>
</html>
`;
}

// ---------- card renderer used by every kit page ----------
const CARD_JS = (kind, label) => `
<script>
(function(){
  "use strict";
  var KIND=${JSON.stringify(kind)}, LABEL=${JSON.stringify(label)}, DATA=__DATA__;
  var grid=document.getElementById("grid"), filters=document.getElementById("filters");
  var cats=["All"].concat(DATA.map(function(d){return d.cat;}).filter(function(v,i,a){return a.indexOf(v)===i;}));
  var active="All";
  function esc(s){var d=document.createElement("div");d.textContent=s;return d.innerHTML;}
  function copy(t,b){navigator.clipboard.writeText(t).then(function(){var o=b.textContent;b.textContent="Copied";setTimeout(function(){b.textContent=o;},1300);});}
  function render(){
    grid.innerHTML="";
    DATA.filter(function(d){return active==="All"||d.cat===active;}).forEach(function(d){
      var never=d.cat==="NEVER", rule=d.cat==="Rule"||d.cat==="Gate";
      var c=document.createElement("div");
      c.className="card"+(never?" never":"")+(rule?" rule":"");
      var head='<div class="card-top"><span class="num">'+String(d.n).padStart(2,"0")+'</span><span class="tag">'+esc(d.cat)+'</span></div>';
      if(KIND==="replies"){
        c.innerHTML=head+'<p class="trigger">When we post</p>'+
          '<p class="why" style="font-style:normal;color:var(--cream)">'+esc(d.hook)+'</p>'+
          '<span class="prompt-label">'+esc(LABEL)+'</span><div class="replies"></div>';
        var box=c.querySelector(".replies");
        d.r.forEach(function(t,i){
          var row=document.createElement("div");
          row.className="reply";
          row.innerHTML='<span class="rn">'+(i+1)+'</span><span class="rt">'+esc(t)+'</span><button>Copy</button>';
          row.querySelector("button").addEventListener("click",function(){copy(t,this);});
          box.appendChild(row);
        });
      } else if(KIND==="channel"){
        var li=function(a){return a.map(function(x){return '<li>'+esc(x)+'</li>';}).join("");};
        c.className="card chan";
        c.innerHTML=head+
          '<h3 class="chan-name">'+esc(d.name)+'</h3>'+
          '<p class="chan-verdict">'+esc(d.verdict)+'</p>'+
          '<div class="chan-meta"><span>effort <b>'+esc(d.effort)+'</b></span><span>ceiling <b>'+esc(d.ceiling)+'</b></span>'+
            (d.lane?'<span>lane <b>'+esc(d.lane)+'</b></span>':'')+'</div>'+
          (d.status?'<div class="chan-status s-'+esc(String(d.status).toLowerCase().replace(/[^a-z]/g,""))+'">'+esc(d.status)+'</div>':'')+
          '<div class="chan-split">'+
            '<div class="chan-pro"><span class="chan-lbl">Pro</span><ul>'+li(d.pros)+'</ul></div>'+
            '<div class="chan-con"><span class="chan-lbl">Con</span><ul>'+li(d.cons)+'</ul></div>'+
          '</div>'+
          '<span class="prompt-label">How to win it</span>'+
          '<div class="prompt">'+esc(d.algo)+'</div>'+
          '<div class="btns"><button class="b-main">Copy playbook</button></div>';
        var NL=String.fromCharCode(10);
        c.querySelector(".b-main").addEventListener("click",function(){copy([d.name,"",(d.status?"STATUS: "+d.status:"")+(d.lane?"   LANE: "+d.lane:""),"effort "+d.effort+"   ceiling "+d.ceiling,"",d.verdict,"","PRO","- "+d.pros.join(NL+"- "),"","CON","- "+d.cons.join(NL+"- "),"",d.algo].filter(Boolean).join(NL),this);});
      } else {
        var showBtns=!never;
        c.innerHTML=head+'<p class="why">'+esc(d.hook)+'</p>'+
          '<div class="tweet">'+esc(d.t)+'</div>'+
          (KIND==="posts"&&!never?'<div class="count">'+d.t.length+' / 280</div>':'')+
          '<span class="prompt-label">'+esc(LABEL)+'</span>'+
          '<div class="prompt">'+esc(d.img)+'</div>'+
          (showBtns?'<div class="btns"><button class="b-main">Copy</button><button class="b-alt">Copy notes</button></div>':'');
        if(showBtns){
          c.querySelector(".b-main").addEventListener("click",function(){copy(d.t,this);});
          c.querySelector(".b-alt").addEventListener("click",function(){copy(d.img,this);});
        }
      }
      grid.appendChild(c);
    });
  }
  cats.forEach(function(cat){
    var b=document.createElement("button");
    b.textContent=cat;
    if(cat===active)b.className="on";
    b.addEventListener("click",function(){active=cat;[].forEach.call(filters.children,function(x){x.className="";});b.className="on";render();});
    filters.appendChild(b);
  });
  render();
})();
</script>`;

function kitPage(cfg, rows) {
  if (rows.length !== cfg.expect) {
    console.error(`GUARD FAIL ${cfg.file}: ${rows.length} rows, expected ${cfg.expect}`);
    process.exit(1);
  }
  const html = page({
    ...cfg,
    body: `  <div class="filters" id="filters"></div>\n  <div class="grid" id="grid"></div>`,
    script: CARD_JS(cfg.kind, cfg.label).replace("__DATA__", JSON.stringify(rows)),
  });
  writeFileSync(OUT + cfg.file, html, "utf8");
  console.log(`ok  ${cfg.file.padEnd(16)} ${String(rows.length).padStart(2)} cards  ${Math.round(statSync(OUT + cfg.file).size / 1024)} KB`);
}

// ---------------- HUB ----------------
const TILES = [
  ["00", "Silly + Pete READ ME", "/urgent", "What changed, what you can no longer say, and the one thing that blocks everything. Start here.", "comm"],
  ["01", "Tier 1 - Main account", "/marketing", "The brand voice. Long-form, sourced, full punctuation. 30 posts.", "main"],
  ["02", "Tier 2 - Amplify", "/amplify", "When the main account posts, you reply. 30 triggers, 90 replies.", "comm"],
  ["03", "Tier 3 - KOL replies", "/raid", "Replies for other people's threads. Ticker included. 30 scenarios.", "comm"],
  ["04", "Tier 4 - Press", "/press", "Journalist targets, email templates and the rules that keep you out of trouble.", "press"],
  ["05", "Ops - admin only", "/ops", "Gate checklist, weekly rhythm, onboarding homework, scripts and the experiment log.", "admin"],
  ["06", "Launch sequence", "/plan", "Phase 0 through the flywheel. Order of operations for X, short-form, press and the Robinhood moment.", "admin"],
  ["07", "Meeting questions", "/questions", "20 questions for the GBACK meeting, with good vs bad answers for each.", "admin"],
  ["08", "The presentation", "/presentation", "What we present, in order. Opens with the dogs, closes with Card 09.", "admin"],
  ["09", "Pitches", "/pitches", "Scripts for every outbound conversation: SDF crypto onboarding, GBF, CoinBarrel, partners, creators, shelters.", "admin"],
  ["10", "The SDF call", "/call", "Live call sheet for Debra Roets, word for word. Plus the X accounts to follow today.", "admin"],
  ["11", "Onboarding", "/onboarding", "Every channel that brings holders, ranked. Plus DM templates and the week-one order of operations.", "comm"],
  ["12", "War room", "/warroom", "Every channel and tactic with an honest pro/con and how its algorithm actually works. Start here.", "comm"],
  ["13", "TikTok scripts", "/tiktok", "30 finished videos. Frame-by-frame timing, on-screen text, captions, sound and footage notes. Copy and shoot.", "comm"],
  ["14", "Telegram", "/telegram", "Group setup, buybot config, pinned message, announcement templates, raid protocol and how to run the room daily.", "comm"],
  ["15", "Instagram", "/instagram", "@1in30dogs. Bio, grid, carousels, Stories, hashtags and every AI image prompt you need.", "comm"],
  ["16", "StockTwits", "/stocktwits", "The $HOOD stream play. Robinhood's own retail audience, and nobody in crypto is using it.", "comm"],
  ["17", "14-day calendar", "/calendar", "One card per day. Exactly what posts where, referencing every other page. Start here each morning.", "comm"],
  ["18", "Listings", "/listings", "CoinGecko, CMC, DexScreener, StockTwits. What works pre-bond, what unlocks at graduation, and the exact order.", "comm"],
  ["19", "Paid raiders", "/raiders", "Sourcing, payment, QC, 20 rotating variants and the under-competed venues. Admin only - keep the coordination private.", "admin"],
  ["20", "Account building", "/accounts", "How to build a credible Reddit and StockTwits account from zero. The karma clock starts the day you create it.", "comm"],
  ["21", "Community + CTA", "/community", "The ladder from stranger to advocate, CTA design, rituals and roles. Built for 35 holders, not 35,000.", "comm"],
  ["22", "Persuasion / NEPQ", "/persuasion", "The question framework for the SDF call, partners, contributors and press. Plus objection handling.", "admin"],
  ["23", "Distribution map", "/distribution", "Every channel ranked by fit - search, Facebook groups, Pinterest, Quora, Discord discovery, forums, Telegram funnels, account architecture.", "comm"],
  ["24", "Lanes + roles", "/lanes", "Team composition. Five lanes, what each owns, the default action on a dead day, and what breaks when someone goes quiet.", "comm"],
  ["25", "The Archive (public)", "/archive", "The rescue dog map. 26 pins, 22 with real photos. No ticker anywhere on it - this is the one dog communities can share.", "comm"],
];

const hubBody = `
  <div class="campaign">
    <span class="pill">Active campaign</span>
    <b>${CAMPAIGN}</b>
    <span>&middot;</span>
    <span>${MONTH}</span>
  </div>

  <div class="state">
    <h3>Verified state</h3>
    <span class="asof">Checked on-chain and on-platform. Re-verify before quoting any of these.</span>
    <div class="state-grid">
      <div><b>35</b><span>holders</span></div>
      <div><b>341,502,484</b><span>distributed of 1B (34.2%)</span></div>
      <div><b>3.0%</b><span>largest non-curve holder</span></div>
      <div><b>3% + 1%</b><span>tax split 50/50, plus Flap fee</span></div>
      <div class="bad"><b>NOT SET</b><span>charity wallet address</span></div>
      <div class="bad"><b>$0</b><span>donated to date</span></div>
      <div><b>3% disclosed</b><span>dev wallet, public on site</span></div>
      <div class="bad"><b>~85-90% spam</b><span>X follower sample (53)</span></div>
    </div>
    <div class="next">
      <h4>Next actions, ranked</h4>
      <ol>
        <li><b>Lock replies on the pinned post.</b> 28 of 28 are spam sitting under the best asset. 10 minutes.</li>
        <li><b>Get the charity wallet address published.</b> Blocks the live balance and three kit claims.</li>
        <li><b>Publish the distribution trigger</b> - "first distribution at $X or by [date]". Removes the hoarding read.</li>
        <li><b>DM all 35 holders individually.</b> One evening. Never possible again after this.</li>
        <li><b>Move acquisition to dog communities.</b> Crypto X is proven worthless for us.</li>
      </ol>
    </div>
  </div>

  <div class="tiles" id="tiles"></div>
`;

const hubScript = `
<script>
(function(){
  "use strict";
  var GRANTS={
    admin:["/marketing","/amplify","/raid","/press","/ops","/plan","/questions","/presentation","/pitches","/call","/onboarding","/warroom","/tiktok","/telegram","/instagram","/stocktwits","/calendar","/listings","/raiders","/accounts","/community","/persuasion","/distribution","/lanes","/urgent","/archive"],
    main:["/marketing"],
    press:["/press"],
    comm:["/amplify","/raid","/onboarding","/warroom","/tiktok","/telegram","/instagram","/stocktwits","/calendar","/listings","/accounts","/community","/distribution","/lanes","/urgent","/archive"]
  };
  var TILES=${JSON.stringify(TILES)};
  function cookie(n){
    var m=document.cookie.match(new RegExp("(?:^|; )"+n+"=([^;]*)"));
    return m?decodeURIComponent(m[1]):null;
  }
  var scope=cookie("pippo_scope")||"comm";
  var allowed=GRANTS[scope]||[];
  var box=document.getElementById("tiles");
  TILES.forEach(function(t){
    var no=t[0],name=t[1],href=t[2],desc=t[3],who=t[4];
    var ok=allowed.indexOf(href)!==-1;
    var a=document.createElement(ok?"a":"div");
    a.className="tile"+(ok?"":" locked");
    if(ok)a.href=href;
    a.innerHTML='<span class="tno">'+no+'</span><h3>'+name+'</h3><p>'+desc+'</p>'+
      '<span class="who">'+(ok?"open":"locked - "+who+" access")+'</span>';
    box.appendChild(a);
  });
  var lbl={admin:"Admin - full access",main:"Tier 1 - main account",press:"Tier 4 - press",comm:"Tier 2 + 3 - community"};
  var el=document.getElementById("scopelabel");
  if(el)el.textContent=lbl[scope]||scope;
})();
</script>`;

writeFileSync(OUT + "hub.html", page({
  title: "$PIPPO - Campaign Hub",
  eyebrow: 'Signed in as <b id="scopelabel">-</b>',
  h1: "Campaign <em>hub.</em>",
  sub: "Everything for the current campaign, filtered to your access level. Locked tiles need a different password.",
  rules: null,
  note: `<b>This system is built to run for months.</b> Each campaign gets its own content set. When a new S-tier narrative appears, we archive the current cards and drop in a new campaign - the tiers, passwords and rules stay exactly the same.
    <br><br><b>Rotate the community password every campaign.</b> Assume it has leaked, because it has.`,
  body: hubBody,
  script: hubScript,
}), "utf8");
console.log(`ok  hub.html         ${TILES.length} tiles  ${Math.round(statSync(OUT + "hub.html").size / 1024)} KB`);

// ---------------- TIER PAGES ----------------
kitPage({
  file: "marketing.html", kind: "posts", label: "Image prompt", expect: 30,
  title: "$PIPPO - Tier 1 Main Account",
  eyebrow: "Tier 1 &middot; main account only",
  h1: "The <em>brand voice.</em>",
  sub: "These define what $PIPPO is. Long-form, sourced, unhurried. Post from the main account only.",
  rulesTitle: "What makes a Tier 1 post",
  rules: [
    ["Sourced or silent", "Every dog, date and deployment comes from SDF's own published profiles. If you cannot link it, do not post it."],
    ["No ticker in the story", "Dog posts never carry a price, chart or contract address."],
    ["Say the negatives", "\"They have not endorsed us\" earns more trust than any claim ever will."],
    ["Full sentences", "Tier 1 uses real punctuation. The community kits can be casual. This one cannot."],
    ["Abrupt ending", "End on the hardest line and stop. No sign-off, no emoji parade."],
  ],
  note: `<b>Fill every blank marked with underscores</b> with a real number, and never post a receipt post before the money has cleared.<br><br><b>Never claim a partnership.</b> Post 21 exists so you can say the quiet part out loud.`,
}, JSON.parse(readFileSync(T + "tweets.json", "utf8")));

kitPage({
  file: "amplify.html", kind: "replies", label: "Pick one and retype it", expect: 30,
  title: "$PIPPO - Tier 2 Amplify",
  eyebrow: "Tier 2 &middot; replying to our own posts",
  h1: "When we post, <em>you reply.</em>",
  sub: "Find the post the main account just put out, pick <b>one</b> of its three replies, and change the words before you send it.",
  rulesTitle: "How to run an amplify pass",
  rules: [
    ["Stagger, do not swarm", "First reply within 5 minutes, then spread the rest over an hour. Thirty replies in ninety seconds reads as a bot farm."],
    ["One reply each", "Pick one of the three. Never post two."],
    ["Retype it", "Change the wording into your own voice. Identical stacked replies is the pattern X down-ranks."],
    ["No ticker here", "These sit under our own posts. Adding the ticker makes organic support look purchased."],
    ["Memorial posts", "Cards 13 and 14 are dead dogs. No emoji beyond the candle, no ticker, no enthusiasm."],
  ],
  note: `<b>The three replies are alternatives, not a script.</b> If four people want to reply, the fourth writes something original or skips it.<br><br><b>If you have nothing to add, like it and move on.</b>`,
}, JSON.parse(readFileSync(T + "amplify.json", "utf8")));

kitPage({
  file: "raid.html", kind: "posts", label: "Notes", expect: 30,
  title: "$PIPPO - Tier 3 KOL Replies",
  eyebrow: "Tier 3 &middot; replying under other accounts",
  h1: "Other people's <em>replies.</em>",
  sub: "For dropping under big accounts. These carry the ticker. Match the reply to what they actually posted - relevance is the entire game.",
  rulesTitle: "Read this or you will get the account limited",
  rules: [
    ["Relevance first, always", "Find the card that matches what they posted about. A ticker under an unrelated thread is spam and gets reported."],
    ["One reply per account per day", "Never reply to the same KOL twice in a day."],
    ["Never first in the replies", "Being the instant top reply with a ticker is the most reportable thing you can do. Wait."],
    ["Do not argue", "One reply. If they push back, like it and leave."],
    ["Card 30 cannot bend", "No ticker on grief. No ticker on live disasters. Ever."],
  ],
  note: `<b>The fastest way to kill this is to be the ticker guy.</b> If you cannot find a relevant card, post nothing.<br><br><b>Card 30 exists so nobody has to guess.</b> There is no version of disaster-jacking that is acceptable.`,
}, JSON.parse(readFileSync(T + "raid.json", "utf8")));

kitPage({
  file: "press.html", kind: "press", label: "Notes before sending", expect: 20,
  title: "$PIPPO - Tier 4 Press",
  eyebrow: "Tier 4 &middot; journalists &middot; handle with care",
  h1: "The <em>press kit.</em>",
  sub: "Targets ranked by likelihood, templates per vertical, and the rules that decide whether this lands or backfires. The token is never the story - the dogs are.",
  rulesTitle: "Before you email anyone",
  rules: [
    ["A receipt, or nothing", "\"We plan to donate\" is not a story. \"We donated $X, here is the hash\" is. You get one first impression per outlet."],
    ["Dogs first, token last", "No journalist writes about a fee split. They write about a shelter dog that found someone alive."],
    ["Volunteer the conflict", "Say plainly that you benefit from coverage. Admitting it is what makes the rest credible."],
    ["Never send SDF photos", "Attribution is not a licence. Offer to connect them to SDF and let them request images properly."],
    ["Sequence, do not blast", "Warmest two outlets first. One outlet covering it makes the next pitch ten times easier."],
  ],
  note: `<b>Warmest lead is the Ventura County Star</b> - SDF is headquartered in Santa Paula, CA. Local paper, local charity, unusual funding source.<br><br><b>Second is Protos</b> - they already covered Hank Wyatt's testimony, so the reporter knows the name.<br><br><b>Card 16 is the gate.</b> Nothing else on this page matters until a real donation has cleared.`,
}, JSON.parse(readFileSync(T + "press.json", "utf8")));

kitPage({
  file: "ops.html", kind: "press", label: "Notes", expect: 15,
  title: "$PIPPO - Ops (Admin)",
  eyebrow: "Admin only &middot; do not share this password",
  h1: "Ops, scripts &amp; <em>homework.</em>",
  sub: "The gate checklist, the weekly rhythm, onboarding for new people, response scripts for hard questions, and the running experiment log.",
  rulesTitle: "Admin responsibilities",
  rules: [
    ["Own the gate", "Card 01 is the pre-launch checklist. No tier launches around it, including you."],
    ["Rotate COMM monthly", "Assume the community password has leaked. It has."],
    ["Update the experiment log", "Card 14. After every launch, win or lose. The log is the real asset."],
    ["Guard Tier 1", "The brand voice only stays consistent if very few hands touch it."],
    ["Archive, never delete", "Each campaign gets dated and archived. You will want the old cards later."],
  ],
  note: `<b>This page is the only one that survives a campaign change.</b> The post cards get archived monthly. The gate, the scripts, the homework and the experiment log carry forward.<br><br><b>Card 10 has ended other projects.</b> Read it before every news cycle.`,
}, JSON.parse(readFileSync(T + "ops.json", "utf8")));

// ---------------- ADMIN STRATEGY PAGES ----------------
kitPage({
  file: "questions.html", kind: "press", label: "What a good vs bad answer looks like", expect: 20,
  title: "$PIPPO - Meeting Questions",
  eyebrow: "Admin only &middot; GBACK meeting",
  h1: "Questions for <em>the meeting.</em>",
  sub: "Grouped by theme, with what a good answer sounds like and what a bad one sounds like. Lead with card 01 - fiscal sponsorship is worth more than anything else on the table.",
  rulesTitle: "How to run this meeting",
  rules: [
    ["Lead with the ask you want", "Card 01. Fiscal sponsorship could solve the entire tax-receipt problem. Everything else is secondary."],
    ["Watch how, not what", "Card 08 and 16 have no good answers. How they handle a question they cannot answer well is the real information."],
    ["State red lines early", "Cards 19 and 20. Say them once, calmly, before anything becomes a negotiation."],
    ["Do not assign a wallet", "No partner address goes in the contract until the relationship is documented. Hold it."],
    ["Get a number, not a concept", "Card 13. 1.5% of WHAT. Do not leave without a defined base."],
  ],
  note: `<b>The single most valuable outcome is an introduction to The Giving Back Fund about fiscal sponsorship.</b> Their own materials say it grants automatic tax-exempt status - that may solve the receipt problem structurally.<br><br><b>Everything else is optional.</b> If you get the intro and nothing else, the meeting was worth it.`,
}, JSON.parse(readFileSync(T + "questions.json", "utf8")));

kitPage({
  file: "presentation.html", kind: "press", label: "Delivery note", expect: 16,
  title: "$PIPPO - Presentation",
  eyebrow: "Admin only &middot; what we present",
  h1: "The <em>pitch.</em>",
  sub: "In order. Open with the dogs, close with the dog we haven't met. The token is the middle, never the beginning or the end.",
  rulesTitle: "How to deliver it",
  rules: [
    ["Open with dogs, not tokenomics", "Have the Hall of Fame on screen. It is the strongest thing in the room."],
    ["Volunteer the weakness first", "Card 10. No token, no community, no donation yet. Say it before they find it."],
    ["Name a small ask", "Card 07. One introduction. Easy to grant, and it reveals if they want something bigger."],
    ["State limits once, early", "Card 14. It stops being a negotiation if it was never on the table."],
    ["Close on the dog", "Card 16. Do not let the last thing in the room be a number."],
  ],
  note: `<b>The step-down is the story.</b> Charity rises, our cut falls, written in and verifiable. Every other project takes more as it succeeds.<br><br><b>If they push hard for revshare to holders, that tells you what they actually want from this.</b>`,
}, JSON.parse(readFileSync(T + "presentation.json", "utf8")));

kitPage({
  file: "plan.html", kind: "press", label: "Notes", expect: 15,
  title: "$PIPPO - Launch Sequence",
  eyebrow: "Admin only &middot; order of operations",
  h1: "The <em>sequence.</em>",
  sub: "Phase 0 is three phone calls and one donation. Nothing deploys until those are done, because the fee split gets baked in at launch and receipt structure cannot be fixed afterwards.",
  rulesTitle: "The order matters",
  rules: [
    ["Phase 0 is not optional", "CPA, Debra Roets, GBACK meeting, first donation. Everything else is blocked on these."],
    ["The dogs are the flywheel", "Short-form video is top of funnel. Dog content, never crypto content. The token is discovered."],
    ["Disclose before you prove", "Post 5 (not affiliated) goes out BEFORE post 6 (the receipt). That order is what makes the receipt land."],
    ["Save the Robinhood moment", "One shot. Only after a dog is funded and a paper has covered it."],
    ["Rotate the campaign, never the charity", "Same beneficiary forever. New goal monthly. Fresh attention without amnesia."],
  ],
  note: `<b>Card 15 is the gate.</b> Any unticked box means no press, no raid, no amplify.<br><br><b>Card 14 is the discipline.</b> If you optimise for price you will make decisions that destroy the thing that makes this work.`,
}, JSON.parse(readFileSync(T + "plan.json", "utf8")));

kitPage({
  file: "pitches.html", kind: "press", label: "Delivery note", expect: 18,
  title: "$PIPPO - Pitches",
  eyebrow: "Admin only &middot; outbound scripts",
  h1: "Every <em>conversation.</em>",
  sub: "Scripts for every outbound call and email. The SDF crypto onboarding pitch is the one that unlocks everything else - make that call first.",
  rulesTitle: "True in every pitch on this page",
  rules: [
    ["Donors, not partners", "Say it before you are asked. SDF has not endorsed us and we say so unprompted."],
    ["Same-day takedown", "If anyone asks us to stop referencing them, we stop. No argument, no delay."],
    ["Never lead with the ticker", "Lead as a donor with an unusual asset, or as a person who likes dogs. The token comes last or not at all."],
    ["Always leave them an out", "Every pitch has a route where they can decline crypto and still receive the money. That is what gets replies."],
    ["Nothing in writing, nothing claimed", "No relationship gets referenced publicly until it is documented."],
  ],
  note: `<b>Call order:</b> Debra Roets at SDF (805) 229-0083 first, then apply to GBF directly, then CoinBarrel. The GBACK meeting is last and lowest stakes - you no longer need anything from it.<br><br><b>Card 09 is the fallback that makes SDF a guaranteed yes.</b> If they refuse crypto entirely, route through a donor-advised fund and they receive a normal cash grant from a recognised institution. The answer is never no, only which route.`,
}, JSON.parse(readFileSync(T + "pitches.json", "utf8")));

kitPage({
  file: "call.html", kind: "press", label: "What to listen for", expect: 22,
  title: "$PIPPO - The SDF Call",
  eyebrow: "Admin only &middot; do this today",
  h1: "Call <em>Debra.</em>",
  sub: "A live call sheet, in order. Read card 03 word for word, then stop talking. Cards 17-22 are the X accounts to follow today - zero-following caps your reach before you post anything.",
  rulesTitle: "The five rules of this call",
  rules: [
    ["You are a donor, not a project", "Do not say token, memecoin or $PIPPO in the first thirty seconds. You are someone with an unusual asset who wants to give."],
    ["Volunteer the token before she asks", "Card 04. Disclosing it unprompted is what separates you from every other caller she has ignored."],
    ["Q2 decides the campaign", "Can many small donors pool into one $20,000 sponsorship? Do not hang up without an answer."],
    ["Never promise naming", "It is not a listed sponsorship benefit. If she offers it, get it in writing first."],
    ["Follow up within the hour", "Most people never send the email. That is the entire reason they will remember you."],
  ],
  note: `<b>Card 08 is the escape hatch.</b> If crypto is a problem for their finance team, a donor-advised fund gets them a normal cash grant from a recognised institution - no policy change, no board meeting, no crypto. The answer is never no, only which route.<br><br><b>Card 16 is the one you will want to break.</b> The urge to post "just got off the phone with SDF" will be strong. Do not. A donor call is not a partnership and treating it like one loses you both.`,
}, JSON.parse(readFileSync(T + "call.json", "utf8")));

kitPage({
  file: "onboarding.html", kind: "press", label: "Notes", expect: 20,
  title: "$PIPPO - Onboarding",
  eyebrow: "Tier 2 &middot; community &middot; where holders come from",
  h1: "Every <em>channel.</em>",
  sub: "Ranked by what actually brings holders, with the DM templates and the order to do it in. Card 01 first - it explains why the chain-native channels are worth winning fast and then worth very little.",
  rulesTitle: "The five that matter",
  rules: [
    ["Own TG group before anything else", "Card 06. Without somewhere to land, every click you generate leaks straight back out."],
    ["Be a regular before you shill", "The chain has under 800 people in its two main channels. Everyone notices the guy who only posts his own ticker."],
    ["Dog subs are brand, not acquisition", "Card 09. One ticker mention and you are banned permanently and the story dies with it."],
    ["Rotate everything", "Never paste identical text twice - not in DMs, not in groups, not across subreddits."],
    ["Sequence it", "Card 18 is the week-one order. Doing day 5 on day 1 wastes the asset."],
  ],
  note: `<b>The chain is small.</b> @robinhood_early_trending has 377 subscribers and @RobinhoodDexscreener has 405. That is the entire native audience. You can become top-5 here in a week - and then you will need the dogs to reach anyone new.<br><br><b>Card 20 is the discipline.</b> Holders and Telegram members are the only numbers that compound. If you start optimising for price you will make the decisions that destroy the thing that makes this work.`,
}, JSON.parse(readFileSync(T + "onboarding.json", "utf8")));

kitPage({
  file: "warroom.html", kind: "channel", label: "How to win it", expect: 31,
  title: "$PIPPO - War Room",
  eyebrow: "Tier 2 &middot; every channel, honestly assessed",
  h1: "The <em>war room.</em>",
  sub: "Every forum, platform and tactic available to us - with the real case for and against each, and how its algorithm actually works. Filter by category. Card 20 is the answer if you only read one.",
  rulesTitle: "How to read this page",
  rules: [
    ["Read the CON first", "Every card leads with what it costs you. If the con is disqualifying, the pro does not matter."],
    ["Effort vs Ceiling", "Effort is what it takes from us. Ceiling is how big it can get. Chase high ceiling, low effort first."],
    ["This is a map, not a to-do list", "Doing three channels properly beats doing twenty badly. Card 20 names the three."],
    ["The MrBeast frame applies everywhere", "Hook in the first second, match expectations, no dull moments, abrupt ending. Every platform."],
    ["Some channels are brand, not acquisition", "The dog subs and the shelters will never show up in your holder count. Run them anyway."],
  ],
  note: `<b>Card 14 is the one nobody else can run.</b> Gary the Cat went to $2.5M on McDonald's interactions - post content featuring a brand, brand engages, everyone sees it. We have a real version of that: Robinhood tweeted at Pippo in 2023 and we launched on their chain. That is one shot and it is worth more than every paid promo on this page combined.<br><br><b>Card 09 is the one that can end us.</b> The dog subreddits are the highest-value audience here and one ticker mention gets you banned permanently with the story attached to your name.`,
}, JSON.parse(readFileSync(T + "warroom.json", "utf8")));

kitPage({
  file: "tiktok.html", kind: "press", label: "Footage &amp; production notes", expect: 30,
  title: "$PIPPO - TikTok Scripts",
  eyebrow: "Tier 2 &middot; 30 finished videos &middot; copy and shoot",
  h1: "Thirty <em>videos.</em>",
  sub: "Every card is one complete video: frame-one hook, shot-by-shot timing, every on-screen text, the caption, the sound direction and where to get the footage. Nothing here needs writing - only shooting.",
  rulesTitle: "The five that decide whether this works",
  rules: [
    ["Hook in frame one", "Not the first second - the first FRAME. Text on screen before anything moves. Most people watch muted."],
    ["7-12 seconds", "Completion rate is the entire ranking signal. Shorter finishes, and finishing is what gets you served to strangers."],
    ["Never say crypto", "Not token, not coin, not $PIPPO, no charts, no CA. One mention teaches the algorithm you are a crypto account and caps you forever."],
    ["Reply in the first hour", "Comments are weighted enormously. Cards 25 and 26 exist purely to farm them - answer every single one."],
    ["Post 20 before you judge", "The algorithm needs 20-30 posts to understand the account. Most people quit at 8."],
  ],
  note: `<b>Start with cards 11, 2, 14, 5, 13 in that order.</b> Card 11 is pure motion graphics and needs no footage. Card 2 is the template every dog video follows. Card 14 is the strongest thing on the page and it is 10 seconds long.<br><br><b>Card 23 is your daily post.</b> Same format, same sound, same structure, three minutes to make. Series recognition beats variety - people start looking for day 12.<br><br><b>Cards 09 and 10 are dead dogs.</b> No trending audio, no emoji beyond the candle, never on the same day as something upbeat, never promoted.`,
}, JSON.parse(readFileSync(T + "tiktok.json", "utf8")));

kitPage({
  file: "telegram.html", kind: "press", label: "Operator note", expect: 20,
  title: "$PIPPO - Telegram",
  eyebrow: "Tier 2 &middot; run the room",
  h1: "The <em>room.</em>",
  sub: "Setup, buybot config, the pinned message, every announcement template and the raid protocol. Cards 01 and 02 are the two decisions that matter most - get those right and the rest is maintenance.",
  rulesTitle: "The five rules of running it",
  rules: [
    ["One chat. No sections.", "People will ask for topics and then never use them. Six half-dead rooms look abandoned; one busy room looks alive."],
    ["Buybot threshold LOW", "A $30 buy that fills the screen reads as activity. Silence kills a new token faster than red candles do."],
    ["Ignore 95% of suggestions", "Everyone has to have an opinion. Listen for signal, not volume. Noted, and move on, is a complete answer."],
    ["Post MORE on red days", "Going quiet when the chart is down is the single most damaging thing an operator does. Card 16 is what you post instead."],
    ["Answer FUD once, then stop", "Every second reply is free distribution for the FUD. One factual answer, then let holders carry it."],
  ],
  note: `<b>Cards 01 and 02 come from Xipz and they are correct.</b> One chat, low buybot threshold. Both standard, both work, neither worth reinventing.<br><br><b>Card 16 is the one nobody else can post.</b> When the chart is red every other project goes silent. You post a number that has only ever gone up. That is what the charity is worth strategically - something true to say on the days that decide whether people stay.<br><br><b>Card 12 is free distribution.</b> "6 more to 100" converts better than almost anything else you can send, because it gives people a reason to act now that has nothing to do with price.`,
}, JSON.parse(readFileSync(T + "telegram.json", "utf8")));

kitPage({
  file: "instagram.html", kind: "press", label: "Notes", expect: 22,
  title: "$PIPPO - Instagram",
  eyebrow: "Tier 2 &middot; @1in30dogs &middot; the dog page",
  h1: "The <em>dog page.</em>",
  sub: "Handle, bio, grid strategy, four ready-made carousels, the Story rotation, hashtag sets and every AI image prompt. Nothing on this profile says crypto - the link does all the work.",
  rulesTitle: "Running @1in30dogs",
  rules: [["Nothing says crypto","Not the name, not the bio, not the category, not a single caption. The link in bio is the only place the token exists."],["Name field is searchable","Instagram indexes the Name, not the username. Shelter Dogs to Search Dogs puts you in two high-volume searches."],["Carousels get saved","Saves are the strongest signal on IG. One carousel is one upload that performs like ten posts."],["Export clean","A TikTok watermark gets you suppressed. Twenty extra seconds in the editor doubles your reach."],["Answer the crypto question honestly","Card 13. Someone will ask. Answering straight, once, in public is what keeps the dog audience."]],
  note: "<b>Cards 17-22 are the image prompts.</b> Copy them into Midjourney, Sora, Flux or Nano Banana. Card 21 is the 30-dot graphic - build it once and it works on the website, in TikTok TT-11, and in carousel 3.<br><br><b>Card 04 is the first thing to make.</b> The eight-dog carousel is the highest-saving post available to you and it is one upload.",
}, JSON.parse(readFileSync(T + "instagram.json", "utf8")));

kitPage({
  file: "stocktwits.html", kind: "press", label: "Notes", expect: 15,
  title: "$PIPPO - StockTwits",
  eyebrow: "Tier 2 &middot; the $HOOD play",
  h1: "The <em>$HOOD stream.</em>",
  sub: "StockTwits is where Robinhood's actual retail base lives, and almost no memecoin uses it because almost none of them have a reason to be there. We have a real one.",
  rulesTitle: "How to run it",
  rules: [["The $HOOD stream is the play","Thousands of retail investors watch it daily. Robinhood tweeted at Pippo. That is genuinely on-topic, not spam."],["Lead with trivia, not a pitch","$HOOD watchers engage with a Robinhood fact. They scroll past an advert."],["Never post the CA","Site link only, every time. The contract address in a stock stream is what gets you dismissed instantly."],["Tag sentiment honestly","Everything tagged Bullish reads as a bot. Leave the story posts untagged."],["Never claim affiliation","We reference a public tweet. We are not associated with Robinhood and $HOOD holders will fact-check it."]],
  note: "<b>This is the highest-value unclaimed channel in the war room.</b> Every other platform puts us in front of crypto people. This one puts us in front of the retail investors who already care about Robinhood.<br><br><b>Low effort, unique audience, occasional big hit.</b> Fifteen minutes a day, 2-3 posts, weekdays only. Do not overinvest - but do not skip it.",
}, JSON.parse(readFileSync(T + "stocktwits.json", "utf8")));

kitPage({
  file: "calendar.html", kind: "press", label: "Notes", expect: 18,
  title: "$PIPPO - 14 Day Calendar",
  eyebrow: "Tier 2 &middot; open this every morning",
  h1: "Fourteen <em>days.</em>",
  sub: "One card per day. Exactly what goes out on X, TikTok, Instagram, StockTwits and Telegram, with the card number to copy it from. If a slot is empty that day, it is empty on purpose.",
  rulesTitle: "How to run the fortnight",
  rules: [["Card 02 is the gate","Telegram live, handles claimed, X following, and the donation SENT. Day 5 does not work without a receipt."],["Day 5 order is critical","The disclosure post goes out BEFORE the receipt post. That order is what makes the proof land."],["Day 7 starts the daily series","TT-23 every day after. Same sound, same format, three minutes. People start looking for day 12."],["Day 12 is a memorial","Cole. No trending sound, no promotion, nothing upbeat that day. One day of restraint buys enormous credibility."],["Day 14 is a review, not a finish","Kill what produced nothing, double what produced replies. Week 3 is this plan with the dead parts removed."]],
  note: "<b>Do not run ahead.</b> The sequence is doing work you cannot see - it alternates heavy and light, it discloses before it proves, and it introduces the ask on day 10 only after nine days of story.<br><br><b>If the donation has not cleared, shift everything back.</b> Posting a receipt post without a receipt is the one mistake on this page that cannot be undone.",
}, JSON.parse(readFileSync(T + "calendar.json", "utf8")));

kitPage({
  file: "listings.html", kind: "press", label: "Notes", expect: 18,
  title: "$PIPPO - Listings",
  eyebrow: "Tier 2 &middot; pre-bond and post-graduation",
  h1: "Getting <em>listed.</em>",
  sub: "What works while we are still on the Flap bonding curve, what unlocks the moment we graduate at 80%, and the exact order to do it in. Card 17 is the whole sequence on one screen.",
  rulesTitle: "The five that matter",
  rules: [
    ["Preview Listing is the pre-bond unlock", "CoinGecko has a mode for tokens not yet trading on a tracked exchange. Apply now, it activates on graduation."],
    ["Never submit a standard listing on the curve", "It auto-fails because there is no verifiable trading data, and a failed application makes reapplying harder."],
    ["Lock the LP or get rejected", "CoinGecko flags unlocked liquidity as rug-pull risk explicitly. Publish the lock proof."],
    ["Nobody spams CoinGecko. Ever.", "Card 15. Repeated community when-list campaigns get the token permanently disqualified. Put it in the pin today."],
    ["Build the asset pack once", "Every form asks for the same ten things. Card 18. Assemble it and each listing drops from 40 minutes to 5."],
  ],
  note: `<b>Seven things on card 17 can be done today and none of them need the curve to fill.</b> Contract verification, the asset pack, the CoinGecko Preview application, RobinTrending, a domain email, the first $HOOD post, and the no-spam rule in the Telegram pin.<br><br><b>You are right that StockTwits is under-competed.</b> You do not need a listing to post there - card 06. The same handful of accounts shill memes into those streams and none of them have a Robinhood story to tell in the $HOOD stream.<br><br><b>Card 15 is the one that can quietly kill this.</b> One enthusiastic holder tagging CoinGecko fifty times ends the application permanently, and you will never be told why.`,
}, JSON.parse(readFileSync(T + "listings.json", "utf8")));

kitPage({
  file: "raiders.html", kind: "press", label: "Operator note", expect: 20,
  title: "$PIPPO - Paid Amplification",
  eyebrow: "ADMIN ONLY &middot; do not share this page",
  h1: "Paid <em>amplification.</em>",
  sub: "Where to source people, what to pay, how to rotate so nobody posts the same thing, and the venues nobody is competing in. Card 01 is the distinction that decides whether this survives contact with a journalist.",
  rulesTitle: "The five rules of running waves",
  rules: [
    ["Pay for reach, not fake sentiment", "Card 01. Your own holders posting because they hold beats strangers posting because they were paid $2 - and costs the same."],
    ["Rotate every variant, every wave", "Nobody posts the same text twice and no two people post the same text on the same day. Log who got which number."],
    ["Spread over hours, not minutes", "Timing clustering gets flagged harder than wording. Twenty posts in ninety seconds is the signal."],
    ["Pay on proof, hold 50% for 24h", "Screenshot, link, and the post still live a day later. It is the only thing that stops delete-and-collect."],
    ["Never raid the dog channels", "Card 16. The dog subreddits, SDF, the shelters and the school are brand assets, not raid targets. Those are yours alone, unpaid."],
  ],
  note: `<b>Card 13 is the real find.</b> StockTwits is not the only under-competed venue - TradingView's $HOOD chart has an Ideas feed and a chat stream with effectively zero crypto presence, and Yahoo Finance and Investing.com both have HOOD conversation tabs full of retail and no memecoins. All of them share a Robinhood audience and no competition.<br><br><b>Card 19 needs deciding before the first wave.</b> If a raider is asked directly whether they are paid, the answer has to be yes. A disclosed bounty program is boring and normal. A denied one that gets proven is the story that ends this.<br><br><b>Card 20 is the kill switch.</b> The organic channels are worth more than every raid wave combined. Never risk those to save a campaign.`,
}, JSON.parse(readFileSync(T + "raiders.json", "utf8")));

kitPage({
  file: "accounts.html", kind: "press", label: "Notes", expect: 20,
  title: "$PIPPO - Account Building",
  eyebrow: "Tier 2 &middot; Reddit and StockTwits from zero",
  h1: "Building <em>standing.</em>",
  sub: "How to take a Reddit and a StockTwits account from nothing to credible. Reddit is a six-month investment and the clock starts the day you create it. StockTwits pays out in a week.",
  rulesTitle: "The five that matter",
  rules: [
    ["Create the Reddit account today", "Karma can be earned in weeks. Account age cannot be faked or accelerated. Six months from now you either have it or you do not."],
    ["Your dog content IS the karma farm", "Card 01. Most projects burn weeks on filler. Your Hall of Fame stories build karma, brand and audience in the same action."],
    ["90/10, forever", "No more than one in ten posts about your own thing. It is enforced by automod and by humans, and breaking it is the top cause of shadowbans."],
    ["One good account beats five linked ones", "Card 08. If Reddit links your alts, they all die together - including the six-month-old one."],
    ["Tag sentiment honestly on StockTwits", "Card 14. An account that tags everything Bullish is instantly readable as promotional. Being visibly bearish sometimes is the cheapest credibility on the platform."],
  ],
  note: `<b>You are unusually well set up for this.</b> The normal Reddit karma grind is weeks of unrelated filler with zero brand value. You have eight sourced dog stories that genuinely perform in r/rescuedogs - so the farm and the brand build are the same activity. Almost no project can say that.<br><br><b>Card 19 is the one that ends both at once.</b> Posting the ticker in a dog subreddit bans the account, burns the karma, turns the community, and is screenshottable forever. The dog subs are the reason the account is worth building. Never spend that standing on a ticker post.<br><br><b>StockTwits is the near-term bet.</b> No karma system, no age gate - you can be effective within a week. Reddit is the quarter-out play. Start both today.`,
}, JSON.parse(readFileSync(T + "accounts.json", "utf8")));

kitPage({
  file: "community.html", kind: "press", label: "Notes", expect: 22,
  title: "$PIPPO - Community + CTA",
  eyebrow: "Tier 2 &middot; building from 35",
  h1: "Thirty-five <em>people.</em>",
  sub: "Community building and CTA design for the stage we are actually at. Verified on-chain: 35 holders. Every broadcast tactic is wrong at that number, and that is an advantage nobody gets twice.",
  rulesTitle: "The five that matter",
  rules: [
    ["You do not have an audience, you have 35 people", "Card 01. At 35 you can contact every single holder individually in one evening. Once you pass a few hundred that is gone forever."],
    ["Crypto X is proven worthless for us", "Card 02. All 28 replies on the pinned post are spam. ~85-90% of a 53-follower sample are reply guys and promo sellers. 2,395 views produced 35 holders."],
    ["One ask per rung of the ladder", "Cards 03-04. Asking a stranger to join a community fails. Asking them to read one dog story works."],
    ["Cadence beats campaigns", "Card 10. Two rituals held every week for six months beat twelve launched and abandoned."],
    ["Never post the ticker in a dog community", "Card 16. It bans the account, burns the standing, and it is screenshottable forever. Those communities are the asset, not the exit."],
  ],
  note: `<b>The number that reframes everything: 2,395 views produced 35 holders.</b> The views were real. The viewers were sellers, not buyers. Growth on crypto X is not slow here, it is structurally impossible - the audience is the crypto services industry.<br><br><b>The flagship CTA is "post your rescue".</b> Free, 20 seconds, no wallet, makes the poster look good, and works on people who will never buy. Same mechanic that got Binance to change its logo for \$FUR - the ask cost them nothing and was reversible. Ours does not expire, because rescue dogs are not a trend.<br><br><b>Do the 35 DMs first.</b> Card 08. It is the highest-value action available and the window closes permanently.`,
}, JSON.parse(readFileSync(T + "community.json", "utf8")));

kitPage({
  file: "persuasion.html", kind: "press", label: "Notes", expect: 22,
  title: "$PIPPO - Persuasion / NEPQ",
  eyebrow: "Admin &middot; conversations, not campaigns",
  h1: "Ask, don't <em>pitch.</em>",
  sub: "The NEPQ question framework applied to the conversations we actually have: SDF, fiscal sponsorship, contributors, press and public skeptics. Neutral tone throughout.",
  rulesTitle: "The five that matter",
  rules: [
    ["Not for pressuring retail buyers", "Card 01. Consequence and urgency questions aimed at someone buying a volatile token manufacture financial pressure. With a charity as the hook that ends in real harm. For buyers the pitch is one sentence: here is the claim, go check it."],
    ["Detachment is congruent with our thesis", "Card 02. Our claim is 'go check it'. Sounding excited undermines that. Sound like a report."],
    ["Build The Gap by asking, never by telling", "Card 04. The moment they describe the problem in their own words, the persuasion is finished."],
    ["If they will not commit, go back to stage 2", "Card 03. There is a concern you never uncovered. Do not push harder at the close."],
    ["Concede the true part immediately", "Cards 14 and 21. 'Yes, the cause is why you heard of us' is what makes everything after it credible. Defending errors is the threat, not the errors."],
  ],
  note: `<b>NEPQ is the anti-shill methodology, which is exactly why it fits.</b> Jeremy Miner's framework runs on a neutral, detached, curious posture - you ask questions until the other person reaches their own conclusion, and you actively disqualify people who are not a fit. Someone you talk INTO something can be talked out of it. Someone who reached their own conclusion cannot.<br><br><b>Never open a charity conversation with the token.</b> Card 08. Open as a donor who has already given and is not asking for anything.<br><br><b>Consequence questions are off-limits with SDF.</b> Card 10. Applying urgency to a nonprofit's funding gap is coercive. Use them with commercial partners, never with the charity.`,
}, JSON.parse(readFileSync(T + "persuasion.json", "utf8")));

kitPage({
  file: "distribution.html", kind: "press", label: "Notes", expect: 26,
  title: "$PIPPO - Distribution Map",
  eyebrow: "Tier 2 &middot; every channel, ranked",
  h1: "Every <em>stone.</em>",
  sub: "Search, Facebook groups, Pinterest, Quora, Discord discovery, forums, Telegram funnels, podcasts, email and the account architecture. Ranked by fit, sequenced so three people can actually run it.",
  rulesTitle: "The five that matter",
  rules: [
    ["Tier A is almost entirely untouched", "Card 01. Facebook rescue groups, Google long-tail, Pinterest and Quora. Big, high-affinity, older, wealthier, and no crypto competition. We have been living in Tier D."],
    ["Search compounds, social decays", "Cards 02-04. A ranking article delivers for years. A tweet is dead in six hours. Nobody competes for dog queries."],
    ["The stories go in, the ticker never does", "Card 22. Every channel here bans on first offence and dog communities talk across platforms. One bad post closes several doors at once."],
    ["Three disclosed voices, never fake ones", "Cards 15-16. A founder account saying 'I built this' beats a fake bystander, because it is accountable and cannot be exposed later."],
    ["Measure buy-path completion before adding channel twelve", "Card 24. If completion is 5%, every channel here is 20x less effective than it looks. Nobody has measured it."],
  ],
  note: `<b>Sequencing matters more than the list.</b> Card 21. Three people cannot run twelve channels - attempting it produces twelve dead channels and burns each audience once. Week 1 is: fix the pin, write one article, and create the Reddit and Facebook accounts so the clocks start. Those account tasks cost minutes and unlock everything later.<br><br><b>On Craigslist, honestly:</b> card 14. Poor fit - crypto posts get flagged, the audience is transactional, no community forms. The one version that works is recruiting volunteers in the community section. Nextdoor is the better version of that idea.<br><br><b>The highest-leverage move on this entire page is not a channel.</b> Card 26 - a single sentence of acknowledgement from SDF beats every tactic here, and it is earned by donating first and being impossible to object to.`,
}, JSON.parse(readFileSync(T + "distribution.json", "utf8")));

kitPage({
  file: "lanes.html", kind: "press", label: "Notes", expect: 24,
  title: "$PIPPO - Lanes + Roles",
  eyebrow: "Tier 2 &middot; team composition",
  h1: "Five <em>lanes.</em>",
  sub: "489 cards and three people. The kit was never the bottleneck - unassigned strategy is worth nothing. This is who owns what, what to do on a dead day, and what breaks when a lane goes quiet.",
  rulesTitle: "The five that matter",
  rules: [
    ["Build for how people actually work", "Card 01. Some go quiet for days, some burst then vanish. A plan that only works if everyone shows up is a wish, not a plan."],
    ["Jungle must never be empty", "Cards 05 and 12. A quiet community lane reads as abandoned within 48 hours - nothing else fails that fast. If someone has to double-lane, they cover jungle."],
    ["Empty lane beats wrong person", "Card 21. A bad contributor must be managed, corrected and removed, and may say something publicly you cannot take back."],
    ["Reversible decisions need no permission", "Card 19. Ship posts, articles, pins, listings. Only irreversible things - published numbers, anything about SDF, moving funds - need two people to agree."],
    ["Pay in status, never in supply", "Card 16. Paying turns a member into a contractor and kills the identity. Capped dollar invoices for defined deliverables only - never percentages, never a contract wallet."],
  ],
  note: `<b>Two people are carrying, and that is the actual risk.</b> Card 02. If either goes dark the project stops rather than slows. The fix is not effort - it is writing down what the carries know so a lane can be picked up cold. That is what the 489 cards are for, and they should be used that way.<br><br><b>Do not retire the raid lane, repoint it.</b> Card 17. Same people, different target: Disboard bumping, Quora answers, Pinterest, forum posts to earn signature rights. Repetitive and assignable, but pointed at channels that compound instead of an audience that is 85-90% service sellers.<br><br><b>Capacity, honestly:</b> card 22. Three people can run content plus community plus proof plus ONE acquisition channel. Not twelve. Pick one this month - Facebook rescue groups or SEO - and add the second only when the first is on rails.`,
}, JSON.parse(readFileSync(T + "lanes.json", "utf8")));

kitPage({
  file: "urgent.html", kind: "press", label: "Notes", expect: 12,
  title: "$PIPPO - Silly + Pete READ ME",
  eyebrow: "Start here &middot; what changed and what you can no longer say",
  h1: "Read <em>this first.</em>",
  sub: "A lot moved in one session. Some of it changes what you are allowed to say, not just how the site looks. Six cards will get you current.",
  rulesTitle: "The five that matter",
  rules: [
    ["The tax split was wrong and is fixed", "Card 02. It is 3% split 50/50 - half holders, half charity. Not 50/40/10. We were understating the charity share. There is no burn pre-bond."],
    ["'Every trade saves a dog' is dead", "Card 02. Zero trades have saved any dog. It was baked into a JPG so no text search found it for weeks. Do not put it back in a graphic."],
    ["Never state anything about Pippo's origin", "Card 09. We do not know if he was a rescue. He is the namesake, not a case study. The narrative pulls you toward calling him one - do not."],
    ["Nothing has been donated. $0.", "Card 05. If we ever seed it personally it gets labelled SEED, separately from tax proceeds. Never imply otherwise."],
    ["The ticker never goes in a dog community", "Card 09. Reddit, Facebook groups, Nextdoor, forums, Discord. The stories go in, the ticker never does. It burns the standing permanently."],
  ],
  note: `<b>The audience was wrong the whole time.</b> Card 06. All 28 replies on our pinned post were spam soliciting business from us, ~85-90% of a follower sample were reply guys and promo sellers, and 2,395 views produced 35 holders. Meanwhile Robinhood Chain has <b>1.7% overlap with existing crypto users</b> - twelve times below the floor of any protocol measured. These are new people with a Robinhood Wallet, not degens.<br><br><b>One thing blocks four others:</b> the charity wallet address. The site is built and waiting - the moment it exists the live balance turns on and the proof story works. Everything else can proceed without it.<br><br><b>If you do one thing, do card 12.</b> Message the shelters that gave up the dogs on our map. Twelve messages, no gatekeeper, no permission needed, and they will post about it themselves.`,
}, JSON.parse(readFileSync(T + "urgent.json", "utf8")));
