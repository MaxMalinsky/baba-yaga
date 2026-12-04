// Game engine: screens, rendering, typewriter text, saving endings.
(() => {
  const $ = (sel) => document.querySelector(sel);
  const SAVE_KEY = "babayaga.endings.v2";
  const PREF_KEY = "babayaga.animate";
  const CHAR_MS = 9; // typewriter speed

  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v == null ? fallback : JSON.parse(v); }
      catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
    },
  };

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let animate = store.get(PREF_KEY, !reducedMotion);
  let found = store.get(SAVE_KEY, {});

  // `cause` holds the result/why of the choice that led to a death ending.
  const state = { story: null, nodeId: null, flags: new Set(), history: [], cause: null };
  let reveal = null; // { finish, cancel } while text is typing

  /* ---------- screens ---------- */
  function show(id) {
    if (reveal) reveal.cancel();
    reveal = null;
    document.querySelectorAll(".screen").forEach((s) => (s.hidden = s.id !== id));
    window.scrollTo(0, 0);
  }

  const endingsOf = (story) => Object.entries(story.nodes).filter(([, n]) => n.ending);

  function renderSelect() {
    const list = $("#char-list");
    list.innerHTML = "";
    Object.values(STORIES).forEach((story, idx) => {
      const mine = found[story.id] || {};
      const endings = endingsOf(story)
        .sort(([, a], [, b]) => (a.ending === "win" ? -1 : b.ending === "win" ? 1 : 0))
        .map(([id, n]) => {
          const got = mine[id];
          const kind = n.ending === "win" ? "win" : "death";
          const icon = kind === "win" ? "✦" : SKULL;
          return `<li class="end ${got ? kind : "unknown"}"><span class="end-icon">${got ? icon : "?"}</span>${got ? n.title : "??????"}</li>`;
        })
        .join("");
      const count = Object.keys(mine).length;

      const btn = document.createElement("button");
      btn.className = "char-row";
      btn.style.setProperty("--accent", story.accent);
      btn.innerHTML = `
        <div class="char-portrait"></div>
        <div class="char-info">
          <span class="char-name"><span class="num">${idx + 1}.</span> ${story.name}</span>
          <span class="char-tag">${story.tagline}</span>
          <span class="char-count">Endings found: ${count} of 3</span>
          <ul class="ends">${endings}</ul>
        </div>`;
      btn.querySelector(".char-portrait").appendChild(pixelArt(PORTRAITS[story.id], 32, 32));
      btn.addEventListener("click", () => startStory(story.id));
      list.appendChild(btn);
    });
    $("#animate-toggle").checked = animate;
  }

  /* ---------- story flow ---------- */
  function startStory(id) {
    state.story = STORIES[id];
    state.flags = new Set();
    state.history = [];
    state.cause = null;
    document.documentElement.style.setProperty("--accent", state.story.accent);
    const portrait = $("#hdr-portrait");
    portrait.innerHTML = "";
    portrait.appendChild(pixelArt(PORTRAITS[id], 32, 32));
    $("#hdr-name").textContent = state.story.name;
    resetMenuButton();
    show("story");
    goTo(state.story.start);
  }

  const passes = (c) => (!c.if || state.flags.has(c.if)) && (!c.ifNot || !state.flags.has(c.ifNot));

  function resolve(id) {
    let node = state.story.nodes[id];
    let guard = 0;
    while (node && node.route && guard++ < 20) {
      const r = node.route.find(passes);
      if (r.result || r.why) state.cause = { result: r.result, why: r.why };
      id = r.next;
      node = state.story.nodes[id];
    }
    return [id, node];
  }

  function goTo(rawId) {
    const [id, node] = resolve(rawId);
    if (!node) { console.error("Missing node", rawId); return; }
    state.nodeId = id;
    renderNode(node);
  }

  function choose(choice) {
    state.history.push({ nodeId: state.nodeId, flags: [...state.flags] });
    if (choice.set) state.flags.add(choice.set);
    state.cause = choice.result || choice.why ? { result: choice.result, why: choice.why } : null;
    goTo(choice.next);
  }

  function retryLastChoice() {
    const last = state.history.pop();
    if (!last) return startStory(state.story.id);
    state.flags = new Set(last.flags);
    state.cause = null;
    goTo(last.nodeId);
  }

  /* ---------- rendering ---------- */
  function paragraphHTML(p, extraClass = "") {
    if (typeof p === "string") return `<p class="para ${extraClass}">${p}</p>`;
    const sp = SPEAKERS[p.s] || { name: p.s, cls: "" };
    return `<p class="para line ${sp.cls} ${extraClass}"><span class="tag">${sp.name}:</span> <span class="said">“${p.t}”</span></p>`;
  }

  function renderStatus(isEnding) {
    const total = state.story.steps;
    const done = Math.min(state.history.length, total);
    const bar = Array.from({ length: total }, (_, i) => `<span class="pip ${i < done ? "on" : ""}"></span>`).join("");
    $("#progress").innerHTML = bar;
    $("#progress").setAttribute("aria-label", isEnding ? "Story finished" : `Choice ${done + 1} of about ${total}`);
  }

  function renderNode(node) {
    const card = $("#card");
    const isEnding = !!node.ending;
    card.className = "card" + (isEnding ? ` ending ending-${node.ending}` : "");
    renderStatus(isEnding);

    const art = $("#art");
    art.innerHTML = "";
    if (SCENES[node.art]) art.appendChild(pixelArt(SCENES[node.art], 120, 72));

    const body = $("#story-text");
    let html = "";
    if (isEnding) {
      const win = node.ending === "win";
      const banner = win ? (state.story.id === "cat" ? "You are free!" : "You survived!") : "You have died.";
      html += `<h2 class="para banner">${banner}</h2><p class="para end-title">~ ${node.title} ~</p>`;
      const cause = !win && state.cause;
      if (cause && cause.result) html += paragraphHTML(cause.result);
      html += node.text.map((p) => paragraphHTML(p)).join("");
      const why = (cause && cause.why) || node.why;
      if (!win && why) html += `<p class="para why"><span class="tag">What went wrong:</span> ${why}</p>`;
      html += `<p class="para closing">${CLOSINGS[Math.floor(Math.random() * CLOSINGS.length)]}</p>`;
    } else {
      html += node.text.map((p) => paragraphHTML(p)).join("");
    }
    body.innerHTML = html;

    const choices = $("#choices");
    choices.innerHTML = "";
    choices.hidden = true;
    $("#prompt").hidden = true;
    $("#prompt").firstChild.textContent = isEnding ? "What now?" : "What is your choice?";

    let buttons;
    if (isEnding) {
      saveEnding(state.story.id, state.nodeId);
      buttons = [];
      if (node.ending === "death") buttons.push({ t: "Try again from your last choice", fn: retryLastChoice });
      buttons.push({ t: "Start this story over", fn: () => startStory(state.story.id) });
      buttons.push({ t: "Choose another character", fn: () => { renderSelect(); show("select"); } });
    } else {
      buttons = node.choices.filter(passes).map((c) => ({ t: c.t, fn: () => choose(c) }));
    }

    buttons.forEach((b, i) => {
      const el = document.createElement("button");
      el.className = "choice";
      el.innerHTML = `<span class="num">${i + 1}.</span><span class="label">${b.t}</span>`;
      el.addEventListener("click", b.fn);
      choices.appendChild(el);
    });

    startReveal(body, () => {
      $("#prompt").hidden = false;
      choices.hidden = false;
      $("#skip-hint").hidden = true;
    });

    window.scrollTo(0, 0);
    body.focus({ preventScroll: true });
  }

  // Typewriter: types the text nodes of each paragraph in order.
  function startReveal(body, done) {
    if (reveal) reveal.cancel();
    const paras = [...body.querySelectorAll(".para")];
    paras.forEach((p) => p.classList.add("shown"));
    if (!animate) { reveal = null; done(); return; }

    const parts = [];
    paras.forEach((p) => {
      const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = walker.nextNode())) { parts.push({ node: n, full: n.textContent }); n.textContent = ""; }
    });

    $("#skip-hint").hidden = false;
    body.classList.add("typing");
    let pi = 0, ci = 0, timer = null, finished = false;
    const tick = () => {
      // type a few characters per tick to keep the speed steady
      for (let k = 0; k < 2 && pi < parts.length; k++) {
        const part = parts[pi];
        ci++;
        part.node.textContent = part.full.slice(0, ci);
        if (ci >= part.full.length) { pi++; ci = 0; }
      }
      if (pi >= parts.length) return finish();
      timer = setTimeout(tick, CHAR_MS * 2);
    };
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      parts.forEach((p) => (p.node.textContent = p.full));
      body.classList.remove("typing");
      reveal = null;
      done();
    };
    reveal = { finish, cancel() { finished = true; clearTimeout(timer); body.classList.remove("typing"); } };
    tick();
  }

  function saveEnding(storyId, nodeId) {
    found[storyId] = found[storyId] || {};
    if (!found[storyId][nodeId]) {
      found[storyId][nodeId] = true;
      store.set(SAVE_KEY, found);
    }
  }

  /* ---------- header menu (two-step confirm) ---------- */
  let menuTimer = null;
  function resetMenuButton() {
    const b = $("#menu-btn");
    b.textContent = "[Esc] Menu";
    b.classList.remove("confirm");
    clearTimeout(menuTimer);
  }
  function menuPressed() {
    const b = $("#menu-btn");
    const atEnding = $("#card").classList.contains("ending");
    if (atEnding || b.classList.contains("confirm")) {
      resetMenuButton();
      renderSelect();
      show("select");
      return;
    }
    b.textContent = "Leave story? Press again";
    b.classList.add("confirm");
    menuTimer = setTimeout(resetMenuButton, 3000);
  }
  $("#menu-btn").addEventListener("click", menuPressed);

  /* ---------- input ---------- */
  const skip = () => reveal && reveal.finish();
  $("#story-text").addEventListener("click", skip);
  $("#art").addEventListener("click", skip);
  $("#skip-hint").addEventListener("click", skip);

  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const n = parseInt(e.key, 10);

    if (!$("#title").hidden && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      $("#begin-btn").click();
      return;
    }
    if (!$("#select").hidden) {
      const rows = $("#char-list").children;
      if (n >= 1 && n <= rows.length) { e.preventDefault(); rows[n - 1].click(); }
      return;
    }
    if ($("#story").hidden) return;

    if (e.key === "Escape") { e.preventDefault(); menuPressed(); return; }
    if (reveal && (e.key === " " || e.key === "Enter")) {
      e.preventDefault();
      reveal.finish();
      return;
    }
    if (n >= 1 && n <= 9 && !$("#choices").hidden) {
      const btn = $("#choices").children[n - 1];
      if (btn) { e.preventDefault(); btn.click(); }
    }
  });

  $("#begin-btn").addEventListener("click", () => { renderSelect(); show("select"); });
  $("#back-title").addEventListener("click", () => show("title"));
  $("#animate-toggle").addEventListener("change", (e) => {
    animate = e.target.checked;
    store.set(PREF_KEY, animate);
  });
  $("#reset-progress").addEventListener("click", (e) => {
    const b = e.currentTarget;
    if (!b.classList.contains("confirm")) {
      b.classList.add("confirm");
      b.textContent = "Really erase?";
      setTimeout(() => { b.classList.remove("confirm"); b.textContent = "Erase found endings"; }, 3000);
      return;
    }
    found = {};
    store.set(SAVE_KEY, found);
    b.classList.remove("confirm");
    b.textContent = "Erase found endings";
    renderSelect();
  });

  $("#title-art").appendChild(pixelArt(SCENES.hut, 120, 72));
  show("title");

  // Debug helper: every link points to a real node, every node is reachable,
  // every story has exactly 3 endings, and every death has a "why".
  window.checkStories = () => {
    const problems = [];
    for (const story of Object.values(STORIES)) {
      const nodes = story.nodes;
      const links = (n) => [...(n.choices || []), ...(n.route || [])];
      for (const [id, n] of Object.entries(nodes)) {
        for (const l of links(n)) {
          const target = nodes[l.next];
          if (!target) { problems.push(`${story.id}: ${id} → missing ${l.next}`); continue; }
          if (target.ending === "death" && !l.why && !target.why) problems.push(`${story.id}: ${id} → ${l.next} has no why`);
        }
        if (!n.ending && links(n).length === 0) problems.push(`${story.id}: ${id} is a dead end`);
        if (n.art && !SCENES[n.art]) problems.push(`${story.id}: ${id} unknown art ${n.art}`);
      }
      const seen = new Set(); const stack = [story.start];
      while (stack.length) { const id = stack.pop(); if (seen.has(id) || !nodes[id]) continue; seen.add(id); stack.push(...links(nodes[id]).map((l) => l.next)); }
      for (const id of Object.keys(nodes)) if (!seen.has(id)) problems.push(`${story.id}: ${id} unreachable`);
      const count = endingsOf(story).length;
      if (count !== 3) problems.push(`${story.id}: has ${count} endings, expected 3`);
    }
    return problems.length ? problems : "All stories OK";
  };
})();
