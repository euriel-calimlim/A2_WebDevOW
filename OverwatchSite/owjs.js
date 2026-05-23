  /* ===========================
     HERO DATA
  =========================== */
  const heroes = {
    sierra: {
      name: 'Sierra', title: 'Head of Security, Watchpoint: Grand Mesa',
      role: 'damage', icon: '🎯', hp: 200, speed: '6 m/s', diff: 'Hard',
      desc: "Hero 51. Upbeat and adaptable under pressure, she joins Overwatch with one condition: they tell her everything about her mother — the first Soldier Enhancement test subject.",
      ultLine: "Target acquired. Initiating Trailblazer!",
      abilities: [
        { key:'LMB', name:'Helix Rifle',    desc:'Primary weapon firing in a helix pattern at mid-to-long range.' },
        { key:'RMB', name:'Tracking Shot',  desc:'Tag an enemy — your Helix Rifle then homes in on them.' },
        { key:'SHF', name:'Anchor Drone',   desc:'Deploy drone Dorothy. Grapple to her for rapid repositioning.' },
        { key:'E',   name:'Tremor Charges', desc:'Throw explosive charges that detonate on impact.' },
        { key:'Q',   name:'Trailblazer',    desc:'Devastating targeted strike against grouped enemies.', ult: true },
      ]
    },
    tracer: {
      name: 'Tracer', title: 'Chronal Accelerator',
      role: 'damage', icon: '⚡', hp: 150, speed: '6 m/s', diff: 'Hard',
      desc: "The youngest person ever inducted into Overwatch's experimental flight program. A time-jumping adventurer and irrepressible force for good.",
      ultLine: "Cheers love, the cavalry's here!",
      abilities: [
        { key:'LMB', name:'Pulse Pistols', desc:'Twin short-range automatic pistols with rapid burst damage.' },
        { key:'SHF', name:'Blink',         desc:'Instantly teleport a short distance in any direction.' },
        { key:'E',   name:'Recall',        desc:'Rewind to your position and health from 3 seconds ago.' },
        { key:'Q',   name:'Pulse Bomb',    desc:'Sticky bomb that deals massive burst damage on detonation.', ult: true },
      ]
    },
    hanzo: {
      name: 'Hanzo', title: 'Master Archer',
      role: 'damage', icon: '🏹', hp: 200, speed: '5.5 m/s', diff: 'Hard',
      desc: "The Shimada heir who rejected his clan's criminal empire. A disciplined archer capable of devastating burst damage from range.",
      ultLine: "Ryuu-jin no ken wo kurae!",
      abilities: [
        { key:'LMB', name:'Storm Bow',    desc:'Charge and release arrows — up to 125 damage at full draw.' },
        { key:'RMB', name:'Storm Arrows', desc:'Rapidly fire multiple arrows in quick succession.' },
        { key:'SHF', name:'Lunge',        desc:'Leap horizontally mid-air for quick repositioning.' },
        { key:'E',   name:'Sonic Arrow',  desc:'Reveals enemies within 7m through walls.' },
        { key:'Q',   name:'Dragonstrike', desc:'Two spectral dragons travel through walls devouring enemies.', ult: true },
      ]
    },
    widowmaker: {
      name: 'Widowmaker', title: 'Talon Assassin',
      role: 'damage', icon: '🔵', hp: 175, speed: '6 m/s', diff: 'Medium',
      desc: "Engineered by Talon into the perfect assassin. Formerly Amélie Lacroix — cold, calculating, and lethal at any range.",
      ultLine: "No one can hide from my sight.",
      abilities: [
        { key:'LMB', name:"Widow's Kiss (Auto)",   desc:'Automatic mode for close-range engagements.' },
        { key:'RMB', name:"Widow's Kiss (Sniper)", desc:'Scope in — up to 300 damage on a fully charged headshot.' },
        { key:'SHF', name:'Grappling Hook',        desc:'Launch a hook to reach high ground rapidly.' },
        { key:'E',   name:'Venom Mine',            desc:'Proximity mine that poisons and damages enemies.' },
        { key:'Q',   name:'Infra-Sight',           desc:'Reveal all enemies through walls for your team for 12 seconds.', ult: true },
      ]
    },
    reaper: {
      name: 'Reaper', title: 'Talon Operative',
      role: 'damage', icon: '💀', hp: 250, speed: '5.5 m/s', diff: 'Easy',
      desc: "Gabriel Reyes — once Overwatch's strike commander, now a relentless Talon operative. Excels at close-range flanking.",
      ultLine: "Die! Die! Die!",
      abilities: [
        { key:'LMB', name:'Hellfire Shotguns', desc:'Twin shotguns dealing massive damage at close range.' },
        { key:'SHF', name:'Wraith Form',       desc:'Briefly become invulnerable and move faster. Cannot attack.' },
        { key:'E',   name:'Shadow Step',       desc:'Teleport to a targeted location.' },
        { key:'Q',   name:'Death Blossom',     desc:'Spin and fire shotguns in all directions — devastating nearby enemies.', ult: true },
      ]
    },
    reinhardt: {
      name: 'Reinhardt', title: 'Crusader',
      role: 'tank', icon: '🛡️', hp: 300, speed: '5.5 m/s', diff: 'Easy',
      desc: "Experienced, dedicated warrior. His enormous hammer and massive shield protect teammates on the front line of every fight.",
      ultLine: "Hammer... DOWN!",
      abilities: [
        { key:'LMB', name:'Rocket Hammer', desc:'Melee dealing 85 damage in a wide arc per swing.' },
        { key:'RMB', name:'Barrier Field', desc:'1,600 HP shield absorbing incoming damage.' },
        { key:'SHF', name:'Charge',        desc:'Pin an enemy against a wall for massive damage.' },
        { key:'E',   name:'Fire Strike',   desc:'Fiery projectile that passes through barriers.' },
        { key:'Q',   name:'Earthshatter',  desc:'Slam the ground and knock down all enemies in a wide cone.', ult: true },
      ]
    },
    dva: {
      name: 'D.Va', title: 'MEKA Pilot',
      role: 'tank', icon: '🎮', hp: 650, speed: '5.5 m/s', diff: 'Medium',
      desc: "Former pro gamer and South Korea's best MEKA pilot. Immense firepower and a defensive matrix capable of deleting incoming projectiles.",
      ultLine: "Nerf this!",
      abilities: [
        { key:'LMB', name:'Fusion Cannons', desc:'Continuous fire slowing movement but dealing high DPS.' },
        { key:'RMB', name:'Defense Matrix', desc:'Delete incoming projectiles in front of you for 2.5 seconds.' },
        { key:'SHF', name:'Boosters',       desc:'Propel forward, knocking back enemies on contact.' },
        { key:'E',   name:'Micro Missiles', desc:'Volley of mini-rockets exploding on impact.' },
        { key:'Q',   name:'Self-Destruct',  desc:'Eject and send your MEKA into a massive explosion.', ult: true },
      ]
    },
    ramattra: {
      name: 'Ramattra', title: 'Leader of Null Sector',
      role: 'tank', icon: '🔮', hp: 450, speed: '5.5 m/s', diff: 'Medium',
      desc: "Leader of Null Sector and Zenyatta's former pupil. His evolved philosophy drives him to fight for omnics through any means necessary.",
      ultLine: "I will make you suffer... as we have suffered.",
      abilities: [
        { key:'LMB', name:'Void Accelerator', desc:'Fire a sustained burst of projectiles dealing damage.' },
        { key:'SHF', name:'Nemesis Form',     desc:'Transform — gaining massive melee range and Pummel attack.' },
        { key:'E',   name:'Void Barrier',     desc:'Create a barrier wall at a target location.' },
        { key:'Q',   name:'Annihilation',     desc:'Swirling field that follows your movement, draining nearby enemies.', ult: true },
      ]
    },
    mercy: {
      name: 'Mercy', title: 'Combat Medic',
      role: 'support', icon: '💛', hp: 200, speed: '5.5 m/s', diff: 'Easy',
      desc: "Dr. Angela Ziegler — peerless healer and guardian angel. Her Caduceus Staff heals allies or boosts their damage, while Valkyrie grants enhanced free flight.",
      ultLine: "Heroes never die!",
      abilities: [
        { key:'LMB', name:'Caduceus Staff',   desc:'Heal a beam ally for 55 HP/s or boost their damage by 30%.' },
        { key:'RMB', name:'Caduceus Blaster', desc:'Sidearm dealing 20 damage per shot.' },
        { key:'SHF', name:'Guardian Angel',   desc:'Fly rapidly towards a targeted ally.' },
        { key:'E',   name:'Flash Heal',       desc:'Instantly burst-heal yourself. Now integrated into base kit.' },
        { key:'Q',   name:'Valkyrie',         desc:'Enhanced flight, chain healing, and buffed blaster.', ult: true },
      ]
    },
    ana: {
      name: 'Ana', title: 'Veteran Sniper',
      role: 'support', icon: '💉', hp: 200, speed: '5.5 m/s', diff: 'Hard',
      desc: "One of Overwatch's founders. Heals allies and damages enemies from long range. The highest-skill support in the game.",
      ultLine: "Nano boost administered! You can do this!",
      abilities: [
        { key:'LMB', name:'Biotic Rifle',   desc:'Heal allies for 75 HP or deal 70 damage to enemies per shot.' },
        { key:'SHF', name:'Sleep Dart',     desc:'Put an enemy to sleep for up to 5.5 seconds.' },
        { key:'E',   name:'Biotic Grenade', desc:'Heal allies and anti-heal enemies in an area.' },
        { key:'Q',   name:'Nano Boost',     desc:'Supercharge an ally — boosting damage and reducing damage taken.', ult: true },
      ]
    },
    lucio: {
      name: 'Lúcio', title: 'Freedom Fighter',
      role: 'support', icon: '🎵', hp: 200, speed: '6.5 m/s', diff: 'Medium',
      desc: "International music sensation turned freedom fighter. Uses music-based tech to heal or speed up allies while delivering sonic attacks.",
      ultLine: "Oh, let's break it down!",
      abilities: [
        { key:'LMB', name:'Sonic Amplifier', desc:'Fire sonic projectiles in a burst pattern.' },
        { key:'RMB', name:'Soundwave',       desc:'Knock back nearby enemies.' },
        { key:'SHF', name:'Crossfade',       desc:'Toggle between Healing Boost and Speed Boost aura.' },
        { key:'E',   name:'Amp It Up',       desc:'Triple the effectiveness of your current aura briefly.' },
        { key:'Q',   name:'Sound Barrier',   desc:'Give all nearby allies a large temporary shield that rapidly decays.', ult: true },
      ]
    },
  };
 
 
  /* ===========================
     NAVIGATION
  =========================== */
  function navigate(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    const link = document.querySelector(`.nav-links a[data-page="${pageId}"]`);
    if (link) link.classList.add('active');
    closePanel();
    window.scrollTo(0, 0);
  }
 
  // Single event listener using event delegation (intermediate technique)
  document.addEventListener('click', function(e) {
    const el = e.target.closest('[data-page]');
    if (el) { e.preventDefault(); navigate(el.dataset.page); }
  });
 
 
  /* ===========================
     TICKER (seamless loop)
  =========================== */
  const track = document.getElementById('ticker');
  track.innerHTML += track.innerHTML;
 
 
  /* ===========================
     HERO ROLE FILTER
  =========================== */
  document.querySelector('.filter-bar').addEventListener('click', function(e) {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const role = btn.dataset.role;
    document.querySelectorAll('.hero-card').forEach(card => {
      card.style.display = (role === 'all' || card.dataset.role === role) ? '' : 'none';
    });
  });
 
 
  /* ===========================
     HERO DETAIL PANEL
  =========================== */
  const panel  = document.getElementById('heroDetail');
  const ultBtn = document.getElementById('ultBtn');
  let activeHero = null;
 
  function openPanel(heroId) {
    const h = heroes[heroId];
    if (!h) return;
    activeHero = h;
 
    // Populate detail panel
    document.getElementById('d-icon').textContent = h.icon;
    document.getElementById('d-name').textContent = h.name;
    document.getElementById('d-title').textContent = h.title;
    document.getElementById('d-desc').textContent  = h.desc;
    document.getElementById('d-hp').textContent    = h.hp;
    document.getElementById('d-spd').textContent   = h.speed;
    document.getElementById('d-dif').textContent   = h.diff;
 
    const roleEl = document.getElementById('d-role');
    roleEl.textContent = h.role.charAt(0).toUpperCase() + h.role.slice(1);
    roleEl.className   = 'detail-role-tag ' + h.role;
 
    // Build abilities HTML dynamically
    document.getElementById('d-abilities').innerHTML = h.abilities.map(a =>
      `<div class="ability">
        <div class="ab-key ${a.ult ? 'ult' : ''}">${a.key}</div>
        <div>
          <div class="ab-name">${a.name}</div>
          <div class="ab-desc">${a.desc}</div>
        </div>
      </div>`
    ).join('');
 
    // Reset ult button state
    ultBtn.classList.remove('playing');
    ultBtn.textContent = '▶ Play Ultimate Voice Line';
 
    panel.classList.add('open');
  }
 
  function closePanel() {
    panel.classList.remove('open');
    window.speechSynthesis.cancel();
    activeHero = null;
  }
 
  // Open panel when hero card is clicked
  document.querySelector('.heroes-grid').addEventListener('click', function(e) {
    const card = e.target.closest('.hero-card');
    if (card) openPanel(card.dataset.hero);
  });
 
  document.getElementById('detailClose').addEventListener('click', closePanel);
 
 
  /* ===========================
     WEB SPEECH API
     Plays the hero's ultimate voice line
     using the browser's text-to-speech engine
  =========================== */
  ultBtn.addEventListener('click', function() {
    if (!activeHero) return;
 
    // Cancel any currently playing speech
    window.speechSynthesis.cancel();
 
    const utterance = new SpeechSynthesisUtterance(activeHero.ultLine);
 
    // Adjust voice pitch and rate based on hero role
    if (activeHero.role === 'tank')    { utterance.pitch = 0.7; utterance.rate = 0.85; }
    if (activeHero.role === 'damage')  { utterance.pitch = 1.1; utterance.rate = 1.1; }
    if (activeHero.role === 'support') { utterance.pitch = 1.2; utterance.rate = 1.0; }
 
    utterance.onstart = () => {
      ultBtn.classList.add('playing');
      ultBtn.textContent = `🔊 "${activeHero.ultLine}"`;
    };
    utterance.onend = () => {
      ultBtn.classList.remove('playing');
      ultBtn.textContent = '▶ Play Ultimate Voice Line';
    };
 
    window.speechSynthesis.speak(utterance);
  });
 
 
  /* ===========================
     PATCH NOTES ACCORDION
  =========================== */
  document.querySelectorAll('.patch-header').forEach(function(header) {
    header.addEventListener('click', function() {
      const body = this.nextElementSibling;
      const isOpen = body.classList.contains('open');
      document.querySelectorAll('.patch-body').forEach(b => b.classList.remove('open'));
      if (!isOpen) body.classList.add('open');
    });
  });
 
 
  /* ===========================
     SCROLL FADE-IN ANIMATION
     Uses IntersectionObserver to
     trigger CSS transitions on scroll
  =========================== */
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });
 
  document.querySelectorAll('.fade-in').forEach(function(el) {
    observer.observe(el);
  });
// ===== TRAILER THUMBNAIL CLICK =====
document.addEventListener("click", function(e) {
  if (e.target.closest(".trailer-thumb")) {
    window.open("https://youtu.be/UO6gGCKJzjI", "_blank");
  }
});

document.querySelectorAll("[data-page]").forEach(link => {
  link.addEventListener("click", () => {
    const page = link.getAttribute("data-page");

    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById(page).classList.add("active");
  });
});