/* Fritstop: puntzak die toont hoeveel er nog is, stand van vandaag en een portie vastleggen */
(function () {
  "use strict";
  var K = window.Kit, $ = K.$, $$ = K.$$;

  /* een puntzak vol frieten tekenen: elke friet is een balkje met een licht en een donker vlak */
  function zak(svg, aantal) {
    var z = 7, r = function () { z = (z * 16807) % 2147483647; return z / 2147483647; }, uit = '<path d="M62 128 238 128 150 408Z" fill="#c9c2b0"/>';
    for (var i = 0; i < aantal; i++) {
      var rij = Math.floor(i / aantal * 4), q = r(), x = 74 + q * 152, a = (x - 150) * .24 + (r() - .5) * 17, h = 108 + r() * 60, y = 14 + rij * 21 + Math.abs(x - 150) * .3 + r() * 16, b = 15 + r() * 4, t = ["#ffc93d", "#ffbf2e", "#f9b01f", "#ffd45c"][i % 4];
      uit += '<g class="friet" data-n="' + i + '" style="--w:' + (i % 9) * .035 + 's"><g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + a.toFixed(1) + ')"><path d="M' + -b / 2 + " 0h" + b + "v" + h + "h" + -b + 'Z" fill="' + t + '"/><path d="M' + b / 2 + " 0l5-5v" + h + "l-5 5Z" + '" fill="#d98708"/><path d="M' + -b / 2 + " 0l5-5h" + b + "l-5 5Z" + '" fill="#ffe28a"/><path d="M' + (-b / 2 + 3) + " 8v" + (h * .5).toFixed(0) + '" stroke="#fff" stroke-opacity=".4" stroke-width="2.5" stroke-linecap="round"/></g></g>';
    }
    svg.innerHTML = uit + '<path d="M50 140C92 122 124 152 160 138s60-10 90 2L154 412c-2 6-6 6-8 0Z" fill="#fffdf6"/><path d="M160 138c30-10 60-10 90 2L154 412c-1 3-3 4-5 3Z" fill="#e9e2d2"/><path d="M50 140C92 122 124 152 160 138s60-10 90 2" fill="none" stroke="#fff" stroke-width="4"/><text x="146" y="206" text-anchor="middle" font-family="Stardos Stencil" font-weight="700" font-size="27.5" fill="#ff6a13" transform="rotate(-3 146 206)">FRITSTOP</text>';
    return $$(".friet", svg);
  }

  /* laadscherm */
  var lf = []; Laad({ duur: 1650, weg: 900, begin: function (b) { lf = zak($("[data-zakje]", b), 26); lf.forEach(function (f) { f.style.transition = "none"; f.style.opacity = 0; }); },
    teken: function (v) { lf.forEach(function (f, i) { var q = Laad.deel(v, .04 + i / 26 * .72, .04 + i / 26 * .72 + .17), e = q < 1 ? q * q : 1; f.style.opacity = q > 0 ? 1 : 0; f.style.transform = "translateY(" + (e - 1) * 420 + "px)"; }); } });

  /* de stand van vandaag. In de demo bewaart je eigen browser wat je aantikt. */
  var frieten = zak($("[data-hoofdzak]"), 34), stand = "ja"; try { stand = localStorage.getItem("fritstop-stand") || "ja"; } catch (e) { }
  var S = {
    ja: ["Er zijn frieten", "Er zijn nog frieten", "De aardappelen van vandaag zijn gesneden. Kom langs of leg je portie al vast.", 34],
    bijna: ["Bijna op", "Bijna op", "Er zijn nog een paar porties. Bel of leg de jouwe nu vast, dan houden we ze bij.", 9],
    op: ["Uitverkocht", "Uitverkocht voor vandaag", "Alles is op. Voor morgen kan je je portie nu al vastleggen.", 0],
    verlof: ["Verlof", "We zijn er even tussenuit", "De frituur is dicht wegens verlof. Hier lees je wanneer de ketel weer aangaat.", 0]
  };
  function toonStand() {
    var s = S[stand] || S.ja; $("[data-led]").textContent = s[0]; $("[data-stand-kop]").textContent = s[1]; $("[data-stand-tekst]").textContent = s[2];
    frieten.forEach(function (f, i) { f.classList.toggle("weg2", (i * 13) % 34 >= s[3]); });
    $$("[data-toog] button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.w === stand); });
    $$(".draai").forEach(function (x) { x.style.setProperty("--stand", { ja: 130, bijna: 40, op: -70, verlof: -110 }[stand] + "deg"); });
  }
  K.keuze($("[data-toog]"), function (v) { stand = v; try { localStorage.setItem("fritstop-stand", v); } catch (e) { } toonStand(); maakDagen(); });

  /* portie vastleggen */
  var W = [["kl", "Kleine friet", ""], ["gr", "Grote friet", ""], ["bu", "Fritstopburger", "De favoriet van de klanten"], ["br", "Brochette", ""], ["sn", "Snack", "Schrijf hieronder welke"], ["bb", "Belegd broodje", "Schrijf hieronder welk beleg"]], n = {}, dag = null, tijd = "", f = $("[data-bestel]"), dagen = [];
  $("[data-waren]").innerHTML = W.map(function (w) { return '<div class="waar"><b>' + w[1] + (w[2] ? "<small>" + w[2] + "</small>" : "") + '</b><span class="tel"><button type="button" data-k="' + w[0] + '" data-d="-1" aria-label="Eentje minder, ' + w[1] + '">&minus;</button><output data-o="' + w[0] + '">0</output><button type="button" data-k="' + w[0] + '" data-d="1" aria-label="Eentje meer, ' + w[1] + '">+</button></span></div>'; }).join("");
  $("[data-nr]").textContent = "Afhalen, betalen aan de toog";
  function bon() {
    var l = W.filter(function (w) { return n[w[0]]; }).map(function (w) { return [w[1], n[w[0]]]; }), x = f.elements.extra.value.trim();
    $("[data-lijst]").innerHTML = l.map(function (r) { return "<li><span>" + r[0] + "</span><b>" + r[1] + "</b></li>"; }).join("") + (x ? "<li><span>" + K.esc(x) + "</span></li>" : "");
    $("[data-niets]").hidden = !!(l.length || x); $("[data-wanneer]").textContent = dag && tijd ? dag.vol.charAt(0).toUpperCase() + dag.vol.slice(1) + " om " + tijd : "Kies een avond en een uur"; $("[data-opnaam]").textContent = f.elements.naam.value.trim();
    return l.map(function (r) { return r[1] + " x " + r[0].toLowerCase().replace("fritstop", "Fritstop"); }).concat(x ? [x] : []);
  }
  $("[data-waren]").addEventListener("click", function (e) { var b = e.target.closest("[data-k]"); if (!b) return; n[b.dataset.k] = Math.max(0, Math.min(30, (n[b.dataset.k] || 0) + +b.dataset.d)); $('[data-o="' + b.dataset.k + '"]').textContent = n[b.dataset.k]; $("[data-fout]").textContent = ""; bon(); });
  function maakDagen() {
    var nu = K.nu(); dagen = K.komend(7).filter(function (d) { return (K.blokken(d.dag) || []).length; }).slice(0, 5);
    $("[data-dagen]").innerHTML = dagen.map(function (d, i) { var b = K.blokken(d.dag), dicht = d.na === 0 && (stand === "op" || stand === "verlof" || b[b.length - 1][1] - 30 < nu.min); return '<button type="button" data-w="' + i + '" aria-pressed="false"' + (dicht ? " disabled" : "") + ">" + d.naam + "</button>"; }).join("");
    var eerst = $("[data-dagen] button:not([disabled])"); if (eerst) eerst.click(); else { dag = null; tijd = ""; $("[data-tijden]").innerHTML = ""; bon(); }
  }
  K.keuze($("[data-dagen]"), function (v) { dag = dagen[+v]; tijd = ""; var nu = K.nu(), o = ""; K.blokken(dag.dag).forEach(function (b) { for (var m = b[0] + 15; m <= b[1] - 15; m += 30) if (dag.na > 0 || m > nu.min + 15) o += '<button type="button" data-w="' + K.klok(m) + '" aria-pressed="false">' + K.klok(m) + "</button>"; }); $("[data-tijden]").innerHTML = o; bon(); });
  K.keuze($("[data-tijden]"), function (v) { tijd = v; bon(); });
  f.addEventListener("input", bon);
  f.addEventListener("submit", function (e) {
    e.preventDefault(); var l = bon(), naam = f.elements.naam.value.trim(), mis = []; if (!l.length) mis.push("kies wat je wil eten"); if (!tijd) mis.push("kies een uur"); if (!naam) mis.push("vul je naam in");
    $("[data-fout]").textContent = mis.length ? "Nog even: " + K.lijst(mis) + "." : ""; if (mis.length) { $("[data-fout]").scrollIntoView({ block: "center", behavior: K.rust ? "auto" : "smooth" }); return; }
    K.bericht({ kop: "Je portie voor de toog", naar: "Fritstop, 0475 31 89 21", via: "sms", tekst: "Hallo Fritstop,\n\nLeg je dit vast op naam van " + naam + "?\n" + l.join("\n") + "\n\nIk kom " + dag.vol + " om " + tijd + ".\nTot straks!" });
  });
  toonStand(); maakDagen();
})();
