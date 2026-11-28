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
    "icanseeyou": { type: "flash", image: "img/flash-see-you.png", postId: "post-basement-icsy", delay: 2000 },
    "seeyou": { type: "flash", image: "img/flash-see-you.png", postId: "post-basement-icsy", delay: 2000 },
    "我看见你了": { type: "flash", image: "img/flash-see-you.png", postId: "post-basement-icsy", delay: 2000 },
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
    var div = document.createElement("div");
    div.innerHTML = html || "";
    return div.textContent || div.innerText || "";
  }

  /* 搜索只命中标题 / 作者 / 版块 / 关键词，不全文匹配正文。
   * 作用：让“陈夏只能靠陈夏来搜索”——正文提到陈夏的帖子不会被搜出来。 */
  function buildHaystack(post) {
    var parts = [
      post.title,
      post.author,
      post.forum,
      (post.keywords || []).join(" ")
    ];
    return normalize(parts.join(" "));
  }

  function matchPost(post, queryNorm) {
    var hay = buildHaystack(post);
    var keys = ALIAS[queryNorm] || [queryNorm];
    for (var i = 0; i < keys.length; i++) {
      if (hay.indexOf(normalize(keys[i])) !== -1) return true;
    }
    return false;
  }

  function scorePost(post, queryNorm) {
    var hay = buildHaystack(post);
    var keys = ALIAS[queryNorm] || [queryNorm];
    var score = 0;
    for (var i = 0; i < keys.length; i++) {
      var k = normalize(keys[i]);
      if (normalize(post.title).indexOf(k) !== -1) score += 100;
      else if ((post.keywords || []).join(" ").toLowerCase().indexOf(k) !== -1) score += 60;
      else if (hay.indexOf(k) !== -1) score += 30;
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
    var q = normalize(rawQuery);
    if (!q) return [];

    var results = [];
    for (var i = 0; i < global.POSTS.length; i++) {
      var post = global.POSTS[i];
      if (matchPost(post, q)) {
        results.push({
          post: post,
          score: scorePost(post, q)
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
        '<p class="search-hint">管理员曾说过，那些重要的词，往往和山、水、太阳、回声，以及<strong>数字</strong>有关。</p>' +
        '<p class="search-hint2">如果不知道从哪开始，可以试试：<a href="#" data-suggest="电梯">电梯</a> · ' +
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