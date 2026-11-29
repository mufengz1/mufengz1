/*
 * 回声谷 BBS —— 搜索模块
 * 论坛已归档，搜索是唯一入口。
 * 本文件不参与论坛业务，只做一件事：让关键词找到它该找到的东西。
 */
(function (global) {
  "use strict";

  /* 同义/别名映射：把玩家可能会用的说法，映射到帖子里的关键词 */
  /* 注意：不要把“雪夜/绿洲/陈夏/I CAN SEE YOU”等主线专属词写进这里，
     它们必须走 keywords 唯一命中，避免一个搜索词同时串到多个帖子。 */
  var ALIAS = {
    "零四一七": ["0417"],
    "四月十七": ["0417"],
    "四一七": ["0417"],
    "零四17": ["0417"],
    "凌晨417": ["0417"],
    "零四一七号": ["0417"]
  };

  /* 特殊跳转规则（搜索词 → 专属处理）
   * type:
   *   flash —— 先全屏覆盖图片，delay 毫秒后跳转到 postId 帖子
   *   jump  —— 直接跳转到 postId 帖子
   * 注意：这些词必须与 content.json 中对应帖子的 keywords 保持唯一，
   *       不要在别的帖子里堆叠同样的关键词。
   * key 一律使用 normalize 之后的紧凑小写形式（无空格）。 */
  var SPECIAL_ROUTES = {
    "icanseeyou": { type: "flash", image: "img/flash-see-you.png", postId: "post-basement-icsy", delay: 2000, fit: "cover" },
    "seeyou": { type: "flash", image: "img/flash-see-you.png", postId: "post-basement-icsy", delay: 2000, fit: "cover" },
    "我看见你了": { type: "flash", image: "img/flash-see-you.png", postId: "post-basement-icsy", delay: 2000, fit: "cover" },
    "绿洲": { type: "jump", postId: "post-chen-oasis" },
    "lvzhou": { type: "jump", postId: "post-chen-oasis" },
    "林雪眠": { type: "flash", image: "img/linxuemian-scare.jpg", postId: "post-night-photo", delay: 2000, fit: "cover" },
    "linxuemian": { type: "flash", image: "img/linxuemian-scare.jpg", postId: "post-night-photo", delay: 2000, fit: "cover" }
  };

  function normalize(s) {
    return String(s)
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "");
  }

  function stripHtml(html) {
    var text = String(html || "")
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<\/(p|div|pre|blockquote|li|h[1-6])>/gi, " ");
    var div = document.createElement("div");
    div.innerHTML = text;
    return div.textContent || div.innerText || "";
  }

  /* 搜索只命中 keywords，不匹配标题 / 作者 / 版块 / 正文。
   * 每个帖子只能通过作者预设的关键词被找到，且必须整词命中，
   * 避免“陵安”这类版块词或关键词的一部分带出额外结果。
   * 拼音索引 POST_PINYIN 与 keywords 一一对应，不扩大搜索范围。 */
  function keywordIndex(post) {
    var raw = post.keywords || [];
    var texts = [];
    var pinyins = [];
    var py = (global.POST_PINYIN || {})[post.id] || [];
    for (var i = 0; i < raw.length; i++) {
      texts.push(normalize(raw[i]));
      if (py[i]) pinyins.push(normalize(py[i]));
    }
    return { texts: texts, pinyins: pinyins };
  }

  /* 一次搜索可以带多个词（空格 / 逗号 / 顿号 / 加号分隔），必须全部命中。
   * 整串先查别名，保证“零四一七”“陈 夏”这类写法仍按原样工作。 */
  function tokenize(rawQuery) {
    var raw = String(rawQuery || "").trim().toLowerCase();
    if (!raw) return [];

    var compact = normalize(raw);
    if (ALIAS[compact]) return ALIAS[compact].map(normalize);

    var parts = raw.split(/[\s,，、+]+/);
    var tokens = [];
    for (var i = 0; i < parts.length; i++) {
      var t = normalize(parts[i]);
      if (!t) continue;
      var expanded = ALIAS[t] || [t];
      for (var j = 0; j < expanded.length; j++) {
        var n = normalize(expanded[j]);
        if (n && tokens.indexOf(n) === -1) tokens.push(n);
      }
    }
    return tokens;
  }

  function matchPost(post, tokens) {
    if (!tokens.length) return false;
    var idx = keywordIndex(post);
    var all = idx.texts.concat(idx.pinyins);
    /* 兼容“陈 夏”“I CAN SEE YOU”这类被空格拆开的关键词 */
    if (tokens.length > 1 && all.indexOf(tokens.join("")) !== -1) return true;
    for (var i = 0; i < tokens.length; i++) {
      if (all.indexOf(tokens[i]) === -1) return false;
    }
    return true;
  }

  function scorePost(post, tokens) {
    var idx = keywordIndex(post);
    var score = 0;
    for (var i = 0; i < tokens.length; i++) {
      if (idx.texts.indexOf(tokens[i]) !== -1) score += 100;
      else if (idx.pinyins.indexOf(tokens[i]) !== -1) score += 40;
    }
    return score;
  }

  /* 返回特殊跳转规则；普通词返回 null。
   * 首页搜索框提交前先调用它，命中则不走普通结果列表。 */
  function specialRoute(rawQuery) {
    var q = normalize(rawQuery);
    if (!q) return null;
    if (Object.prototype.hasOwnProperty.call(SPECIAL_ROUTES, q)) {
      return SPECIAL_ROUTES[q];
    }
    /* 兼容“I CAN SEE YOU”“i can see you”等大小写/空格差异 */
    var compact = q;
    if (compact === "icanseeyou" || compact === "seeyou") {
      return SPECIAL_ROUTES["icanseeyou"];
    }
    return null;
  }

  function search(rawQuery) {
    var tokens = tokenize(rawQuery);
    if (!tokens.length) return [];

    var results = [];
    for (var i = 0; i < global.POSTS.length; i++) {
      var post = global.POSTS[i];
      if (matchPost(post, tokens)) {
        results.push({
          post: post,
          score: scorePost(post, tokens)
        });
      }
    }

    results.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return b.post.time.localeCompare(a.post.time);
    });

    return results.map(function (r) { return r.post; });
  }

  function excerpt(post, queryNorm) {
    var text = stripHtml(post.content).replace(/\s+/g, " ").trim();
    if (text.length > 120) text = text.slice(0, 120) + "…";
    return text;
  }

  /* 渲染搜索结果列表到容器 */
  function renderResults(container, posts, rawQuery) {
    container.innerHTML = "";

    if (!posts.length) {
      var empty = document.createElement("div");
      empty.className = "search-empty";
      empty.innerHTML =
        '<p>抱歉，没有找到与「<strong>' +
        escapeHtml(rawQuery) +
        '</strong>」匹配的内容。</p>' +
        '<p>论坛存档的搜索范围有限，请换一个词再试试。</p>' +
        '<p>关键词要完整命中；也可以试试关键词的完整拼音（例如 chenxia）。</p>' +
        '<p class="search-hint">管理员曾说过，那些重要的词，往往和山、水、太阳、回声，以及<strong>数字</strong>有关。</p>' +
        '<p class="search-hint2">如果不知道从哪开始，可以试试：<a href="#" data-suggest="机房">机房</a> · ' +
        '<a href="#" data-suggest="投票">投票</a> · <a href="#" data-suggest="再见">再见</a></p>';
      container.appendChild(empty);

      var suggestLinks = empty.querySelectorAll("a[data-suggest]");
      Array.prototype.forEach.call(suggestLinks, function (link) {
        link.addEventListener("click", function (e) {
          e.preventDefault();
          var box = document.getElementById("search-input");
          if (box) {
            box.value = link.getAttribute("data-suggest");
            if (typeof global.runSearch === "function") global.runSearch();
          }
        });
      });
      return;
    }

    var table = document.createElement("table");
    table.className = "search-table";
    table.innerHTML =
      "<thead><tr>" +
      "<th>主题</th><th>版块</th><th>作者</th><th>时间</th>" +
      "</tr></thead><tbody></tbody>";

    var tbody = table.querySelector("tbody");
    for (var i = 0; i < posts.length; i++) {
      var p = posts[i];
      var tr = document.createElement("tr");
      var abnormalBadge = p.abnormal
        ? ' <span class="badge-abnormal">异常</span>'
        : "";
      tr.innerHTML =
        "<td class='td-title'><a href='post.html?id=" +
        p.id +
        "'>" +
        escapeHtml(p.title) +
        "</a>" +
        abnormalBadge +
        "<div class='td-excerpt'>" +
        escapeHtml(excerpt(p, normalize(rawQuery))) +
        "</div></td>" +
        "<td>" + escapeHtml(p.forum) + "</td>" +
        "<td>" + escapeHtml(p.author) + "</td>" +
        "<td>" + escapeHtml(p.time) + "</td>";
      tbody.appendChild(tr);
    }

    container.appendChild(table);
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  global.ForumSearch = {
    search: search,
    renderResults: renderResults,
    specialRoute: specialRoute
  };
})(window);