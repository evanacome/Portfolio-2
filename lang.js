"use strict";
// Lets a visitor read the site in another language. English stays in the pages themselves.
// Each other language is one file in lang/, which lists the English words beside their translation.
// Words that are missing from that file simply stay in English.
// To add a language, write lang/<code>.js and add a line here.
(() => {
  const languages = {
    en: {name: "English"},
    "zh-HK": {name: "中文", file: "zh-HK.js?v=4"},
    fr: {name: "Français", file: "fr.js?v=4"},
    it: {name: "Italiano", file: "it.js?v=4"},
    es: {name: "Español", file: "es.js?v=4"},
    de: {name: "Deutsch", file: "de.js?v=3"},
    pl: {name: "Polski", file: "pl.js?v=3"}
  };
  const root = document.documentElement, here = document.currentScript.src;
  const store = {
    get() { try { return localStorage.getItem("language"); } catch { return null; } },
    set(code) { try { localStorage.setItem("language", code); } catch {} }
  };
  // A link such as https://evanacome.com/?lang=zh-HK opens the site in that language.
  const url = new URL(location.href), asked = url.searchParams.get("lang");
  if (languages[asked]) {
    store.set(asked);
    url.searchParams.delete("lang");
    try { history.replaceState(history.state, "", url); } catch {}
  }
  const code = [asked, store.get(), root.dataset.lang].find(one => languages[one]) || "en";

  // The language menu goes at the end of whichever top bar the page has.
  function addSwitch() {
    if (document.querySelector(".language")) return;
    const bar = document.querySelector("header:has(> #tabs)") || document.querySelector(".project-bar:not([hidden])");
    if (!bar) return;
    const menu = document.createElement("select");
    menu.className = "language";
    menu.setAttribute("aria-label", "Language");
    for (const [one, {name}] of Object.entries(languages)) {
      const option = new Option(name, one, one === code, one === code);
      option.lang = one;
      menu.add(option);
    }
    menu.onkeydown = event => event.stopPropagation(); // The home page uses the arrow keys too.
    menu.onchange = () => {
      const to = menu.value;
      store.set(to);
      if (store.get() === to) return location.reload();
      const link = new URL(location.href);
      link.searchParams.set("lang", to);
      location.href = link;
    };
    // The browser may bring back an earlier choice when someone presses Back.
    addEventListener("pageshow", () => { menu.value = code; });
    (bar.querySelector(":scope > #tabs") || bar).append(menu);
  }
  const ready = run => document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", run) : run();
  // The books build their top bar after the page has loaded.
  ready(() => {
    addSwitch();
    const reader = document.getElementById("reader");
    if (reader) new MutationObserver(addSwitch).observe(reader, {childList: true});
  });
  if (code === "en") return;

  root.lang = code;
  root.classList.add("translating");
  const show = () => root.classList.remove("translating");
  setTimeout(show, 2500); // Never leave the page blank if the words are slow to arrive.

  const script = document.createElement("script");
  script.src = new URL("lang/" + languages[code].file, here);
  script.onerror = show;
  script.onload = () => ready(() => { start(window.siteWords); show(); });
  document.head.append(script);

  const wrote = new WeakMap(); // What this script last wrote in each place, so it is never translated twice.
  function start({words, blocks = {}, rules = [], joiner = ", ", lower, untouched = []}) {
    const known = new Map(), missing = window.siteWordsMissing = new Set();
    const keep = new Set(untouched), chinese = /[\u3400-\u9fff]/;
    const tidy = text => text.replace(/\u2060/g, "").replace(/[\s\u00a0]+/g, " ").trim();

    function look(text) {
      if (Object.hasOwn(words, text)) return words[text];
      if (keep.has(text)) return text;
      for (const [pattern, make] of rules) {
        const found = text.match(pattern);
        const made = found && make(found, translate);
        if (made) return made;
      }
      return null;
    }
    // Lines such as "Velare, Charlotte, NC, Spring 2025" are put together from smaller pieces.
    function pieces(text, mark, put) {
      const parts = text.split(mark);
      if (parts.length < 2) return null;
      const done = [];
      for (let i = 0; i < parts.length;) {
        let j = parts.length, made = null;
        for (; j > i; j--) if (made = look(parts.slice(i, j).join(mark))) break;
        if (!made) return null;
        // "Velare, Printemps 2025" reads "Velare, printemps 2025" in languages that ask for it.
        if (i && mark === ", " && lower?.test(made)) made = made[0].toLowerCase() + made.slice(1);
        done.push(made);
        i = j;
      }
      return done.join(put);
    }
    function translate(raw) {
      const text = tidy(raw);
      if (!/[A-Za-z]{2}/.test(text) || chinese.test(text)) return null;
      if (!known.has(text)) {
        const made = look(text) || pieces(text, " | ", " | ") || pieces(text, " · ", " · ") || pieces(text, ", ", joiner);
        if (!made) missing.add(text);
        known.set(text, made);
      }
      return known.get(text);
    }

    const skip = "script,style,svg,noscript,.language";
    const write = node => {
      const parent = node.parentElement;
      if (!parent || parent.closest(skip)) return;
      const text = node.data;
      if (wrote.get(node) !== text) {
        // data-say gives the full meaning of a word that reads differently elsewhere on the site.
        const made = translate(parent.dataset.say || text);
        if (made && tidy(text) !== tidy(made)) {
          const full = text.match(/^\s*/)[0] + made + text.match(/\s*$/)[0];
          wrote.set(node, full);
          node.data = full;
        }
      }
      if (chinese.test(node.data)) parent.dataset.translated = "";
      else if ("translated" in parent.dataset && !chinese.test(parent.textContent)) delete parent.dataset.translated;
    };
    const named = ["alt", "aria-label", "title"];
    function label(el) {
      if (el.matches(".language")) return;
      const mine = wrote.get(el) || {};
      wrote.set(el, mine);
      for (const name of named) {
        const text = el.getAttribute(name);
        if (!text || mine[name] === text) continue;
        const made = translate(text);
        if (made && made !== text) el.setAttribute(name, mine[name] = made);
      }
    }
    // A sentence with links inside is translated whole, because its words change places.
    const own = text => {
      const node = document.createTextNode(text);
      wrote.set(node, text);
      return node;
    };
    function block(el) {
      if (!el.firstElementChild || ![...el.childNodes].some(node => node.nodeType === 3 && node.data.trim())) return;
      const inner = [...el.children];
      const key = tidy([...el.childNodes].map(node => node.nodeType === 3 ? node.data : node.nodeType === 1 ? `{${inner.indexOf(node)}}${node.textContent}{/}` : "").join(""));
      if (!Object.hasOwn(blocks, key)) return;
      const parts = blocks[key].split(/\{(\d)\}(.*?)\{\/\}/), out = [];
      for (let i = 0; i < parts.length; i += 3) {
        if (parts[i]) out.push(own(parts[i]));
        if (i + 1 < parts.length) {
          const child = inner[parts[i + 1]];
          child.replaceChildren(own(parts[i + 2]));
          out.push(child);
        }
      }
      el.replaceChildren(...out);
    }
    function sweep(top) {
      if (top.nodeType === 3) return write(top);
      if (top.nodeType !== 1 || top.closest(skip)) return;
      for (const el of [top, ...top.querySelectorAll("p,li")]) block(el);
      label(top);
      for (const el of top.querySelectorAll("[alt],[aria-label],[title]")) label(el);
      const texts = document.createTreeWalker(top, NodeFilter.SHOW_TEXT);
      while (texts.nextNode()) write(texts.currentNode);
    }
    sweep(document.body);
    const title = document.querySelector("title");
    if (title) sweep(title);
    // The pages write new words as people move around, so keep listening.
    new MutationObserver(changes => {
      for (const {type, target, addedNodes} of changes) {
        if (type === "childList") addedNodes.forEach(node => { if (node.isConnected) sweep(node); });
        else if (type === "characterData") write(target);
        else if (!target.closest(skip)) label(target);
      }
    }).observe(root, {subtree: true, childList: true, characterData: true, attributeFilter: named});
  }
})();
