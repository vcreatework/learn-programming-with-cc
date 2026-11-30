(function () {
  "use strict";
  var COURSE = window.COURSE || [];
  var body = document.body;
  var root = body.getAttribute("data-root") || "./";
  var current = body.getAttribute("data-lesson");
  var KEY = "lp-progress-v1";
  // Spaced review: review again this many days after the previous review.
  var INTERVALS = [1, 3, 7, 21, 60];
  var DAY = 24 * 60 * 60 * 1000;

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function save(p) {
    try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) { /* storage blocked */ }
  }
  var progress = load();

  function href(lesson) { return root + "lessons/" + lesson.file; }
  function allLessons() {
    var out = [];
    COURSE.forEach(function (m) { m.lessons.forEach(function (l) { out.push(Object.assign({ module: m }, l)); }); });
    return out;
  }
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (html != null) e.innerHTML = html;
    return e;
  }

  /* ---------- Shell: top bar + sidebar ---------- */
  function buildShell() {
    var page = document.querySelector(".page");
    if (!page) return;
    var top = el("header", { class: "topbar" });
    top.innerHTML =
      '<button class="menu-btn" aria-label="Toggle menu">&#9776;</button>' +
      '<a class="brand" href="' + root + 'index.html">Full-Stack Path</a>' +
      '<span class="spacer"></span>' +
      '<a class="top-link" href="' + root + 'index.html#roadmap">Roadmap</a>' +
      '<a class="top-link" href="' + root + 'index.html#review">Review</a>';
    var layout = el("div", { class: "layout" });
    var side = el("nav", { class: "sidebar", "aria-label": "Course" });
    var html = "";
    COURSE.forEach(function (m, i) {
      html += "<h4>" + i + ". " + m.title + "</h4>";
      m.lessons.forEach(function (l) {
        var tick = progress[l.id] ? "&#10003;" : "";
        if (l.file) {
          html += '<a href="' + href(l) + '"' + (l.id === current ? ' class="active"' : "") + '><span class="tick">' + tick + "</span>" + l.title + "</a>";
        } else {
          html += '<span class="soon"><span class="tick"></span>' + l.title + " (soon)</span>";
        }
      });
    });
    side.innerHTML = html;
    var main = el("main", { class: "content" });
    page.parentNode.insertBefore(top, page);
    page.parentNode.insertBefore(layout, page);
    layout.appendChild(side);
    layout.appendChild(main);
    main.appendChild(page);
    top.querySelector(".menu-btn").addEventListener("click", function () { body.classList.toggle("nav-open"); });
    main.addEventListener("click", function () { body.classList.remove("nav-open"); });
  }

  /* ---------- Quizzes ---------- */
  function buildQuizzes() {
    document.querySelectorAll(".quiz").forEach(function (quiz) {
      var answer = (quiz.getAttribute("data-answer") || "").toLowerCase();
      var items = quiz.querySelectorAll("ol > li");
      var fb = el("div", { class: "feedback", "aria-live": "polite" });
      var list = quiz.querySelector("ol");
      if (list) list.after(fb);
      items.forEach(function (li, i) {
        var letter = String.fromCharCode(97 + i);
        li.setAttribute("data-letter", letter);
        li.setAttribute("tabindex", "0");
        li.setAttribute("role", "button");
        function pick() {
          items.forEach(function (x) { x.classList.remove("correct", "wrong"); });
          if (letter === answer) {
            li.classList.add("correct");
            fb.textContent = "Correct. Open the explanation below to check your reasoning.";
          } else {
            li.classList.add("wrong");
            fb.textContent = "Not quite. Think again, or open the answer below.";
          }
        }
        li.addEventListener("click", pick);
        li.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
      });
    });
  }

  /* ---------- Lesson footer: complete + prev/next ---------- */
  function buildFooter() {
    if (!current) return;
    var page = document.querySelector(".page");
    var list = allLessons().filter(function (l) { return l.file; });
    var idx = list.findIndex(function (l) { return l.id === current; });
    var prev = list[idx - 1], next = list[idx + 1];
    var foot = el("div", { class: "lesson-footer" });
    var btn = el("button", { class: "btn primary", type: "button" });
    function paint() {
      var done = !!progress[current];
      btn.className = "btn " + (done ? "done" : "primary");
      btn.innerHTML = done ? "&#10003; Completed (click to undo)" : "Mark lesson complete";
    }
    btn.addEventListener("click", function () {
      if (progress[current]) delete progress[current];
      else progress[current] = { done: Date.now(), last: Date.now(), reviews: 0 };
      save(progress); paint();
    });
    paint();
    var nav = el("div", { style: "display:flex;gap:8px;flex-wrap:wrap" });
    if (prev) nav.appendChild(el("a", { class: "btn", href: href(prev) }, "&larr; " + prev.title));
    if (next) nav.appendChild(el("a", { class: "btn", href: href(next) }, next.title + " &rarr;"));
    foot.appendChild(btn);
    foot.appendChild(nav);
    page.appendChild(foot);
  }

  /* ---------- Home: roadmap + review queue ---------- */
  function buildHome() {
    var grid = document.getElementById("roadmap-grid");
    if (grid) {
      grid.innerHTML = COURSE.map(function (m, i) {
        var ready = m.lessons.filter(function (l) { return l.file; });
        var done = m.lessons.filter(function (l) { return progress[l.id]; }).length;
        var pct = Math.round((done / m.lessons.length) * 100);
        var first = ready[0];
        return '<div class="card' + (first ? "" : " soon") + '">' +
          '<span class="num">MODULE ' + i + "</span><h3>" + m.title + "</h3><p>" + m.blurb + "</p>" +
          "<p>" + m.lessons.length + " lessons &middot; " + ready.length + " ready &middot; " + done + " done</p>" +
          (first ? '<a class="go" href="' + href(first) + '">Open module &rarr;</a>' : '<p><em>Coming soon</em></p>') +
          '<div class="bar"><span style="width:' + pct + '%"></span></div></div>';
      }).join("");
    }
    var rv = document.getElementById("review-list");
    if (rv) {
      var now = Date.now();
      var due = allLessons().filter(function (l) {
        var p = progress[l.id];
        if (!p || p.reviews >= INTERVALS.length) return false;
        return now - p.last >= INTERVALS[p.reviews] * DAY;
      });
      if (!due.length) {
        rv.innerHTML = '<p class="lead">Nothing due right now. Finish a lesson and it will show up here tomorrow for its first review.</p>';
      } else {
        rv.innerHTML = due.map(function (l) {
          return '<div class="card"><div><h3><a href="' + href(l) + '">' + l.title + '</a></h3><p>Re-do the quiz and questions without peeking.</p></div>' +
            '<button class="btn" data-review="' + l.id + '">I reviewed it</button></div>';
        }).join("");
        rv.querySelectorAll("[data-review]").forEach(function (b) {
          b.addEventListener("click", function () {
            var p = progress[b.getAttribute("data-review")];
            p.reviews += 1; p.last = Date.now(); save(progress);
            b.closest(".card").remove();
          });
        });
      }
    }
  }

  buildShell();
  buildQuizzes();
  buildFooter();
  buildHome();
})();
