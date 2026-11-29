/*
 * 陵安论坛 —— 帖子详情渲染
 * 读取 post.html?id=xxx，从归档数据中渲染唯一一篇帖子。
 * 可选增强：audio（音频条）、jumpscare（跳脸杀，delay 秒后全屏闪动）。
 */
(function (global) {
  "use strict";

  function getQueryParam(name) {
    /* 优先用 URLSearchParams：它不会因为畸形的 % 序列直接抛异常，避免整页白屏 */
    try {
      if (window.URLSearchParams) {
        return new URLSearchParams(location.search).get(name);
      }
    } catch (e) {
      /* 忽略，走下面的兜底解析 */
    }
    var safeName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    var m = location.search.match(new RegExp("[?&]" + safeName + "=([^&]*)"));
    if (!m) return null;
    try {
      return decodeURIComponent(m[1].replace(/\+/g, " "));
    } catch (e2) {
      return m[1];
    }
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderSite() {
    var SITE = window.SITE || {};
    var set = function (id, v) {
      var el = document.getElementById(id);
      if (el) el.innerHTML = v || "";
    };
    set("logo-title", SITE.logo || "陵安论坛");
    set("logo-sub", (SITE.logoEn || "LING'AN BBS") + " · 归档存档 · 只读");
    set("footer-text", SITE.footer || "");
  }

  function bindJumpscare(post) {
    var cfg = post && post.jumpscare;
    if (!cfg || !cfg.enabled) return;
    var image = cfg.image || "";
    var text = cfg.text || "";
    var delay = (typeof cfg.delay === "number" && cfg.delay >= 0) ? cfg.delay : 3;

    setTimeout(function () {
      var overlay = document.createElement("div");
      overlay.className = "jumpscare-overlay";
      overlay.innerHTML =
        (image ? "<img class='jumpscare-img' src='" + escapeHtml(image) + "' />" : "") +
        "<div class='jumpscare-text'>" + escapeHtml(text) + "</div>";
      overlay.addEventListener("click", function () {
        if (document.body.contains(overlay)) document.body.removeChild(overlay);
      });
      document.body.appendChild(overlay);
    }, delay * 1000);
  }

  function renderRoot(post, root) {
    document.title = post.title + " - 陵安论坛";

    var html = "";

    if (post.abnormal) {
      html +=
        '<div class="abnormal-strip">' +
        "数据异常：" + escapeHtml(post.abnormalNote || "") +
        "</div>";
    }

    html +=
      '<div class="post-meta">' +
      '<span class="post-forum">版块：' + escapeHtml(post.forum) + "</span>" +
      '<span class="post-count">浏览 ' + post.views + " · 回复 " + post.replies + "</span>" +
      "</div>";

    html += '<div class="post-layout">';

    html +=
      '<div class="post-author">' +
      '<div class="avatar">' + escapeHtml(String(post.author).charAt(0)) + "</div>" +
      '<div class="author-name">' + escapeHtml(post.author) + "</div>" +
      '<div class="author-rank">' + escapeHtml(post.authorRank || "") + "</div>" +
      '<div class="author-posttime">发表于<br/>' + escapeHtml(post.time) + "</div>" +
      "</div>";

    html +=
      '<div class="post-body">' +
      '<h1 class="post-title">' + escapeHtml(post.title) + "</h1>" +
      '<div class="post-content">' + post.content + "</div>" +
      '<div class="post-sign">————————<br/>一个人的回声，终究需要一个山谷来收留。</div>' +
      "</div>";

    html += "</div>";

    /* 音频：若有 audio 字段则渲染播放条 */
    if (post.audio) {
      html +=
        '<div class="post-audio">' +
        '<span class="audio-label">[附件音频]</span>' +
        "<audio controls preload='none'>" +
        "<source src='" + escapeHtml(post.audio) + "' />" +
        "您的浏览器不支持音频播放。" +
        "</audio>" +
        "</div>";
    }

    html +=
      '<div class="post-locked">' +
      "本帖已被锁定，无法回复。<br/>" +
      '<span class="locked-sub">（您正在浏览论坛归档存档。）</span>' +
      "</div>";

    html +=
      '<div class="post-foot">' +
      "<a href='index.html'>← 返回首页 / 继续搜索</a>" +
      "</div>";

    root.innerHTML = html;
  }

  function render() {
    var id = getQueryParam("id");
    var post = null;
    for (var i = 0; i < (global.POSTS || []).length; i++) {
      if (global.POSTS[i].id === id) {
        post = global.POSTS[i];
        break;
      }
    }

    var root = document.getElementById("post-root");
    if (!post) {
      root.innerHTML =
        '<div class="search-empty">' +
        "<p>没有找到这篇帖子。它可能已被归档删除，或者从未存在过。</p>" +
        "<p class='search-hint'>试试从 <a href='index.html'>首页</a> 的搜索框重新开始。</p>" +
        "</div>";
      return;
    }

    renderRoot(post, root);
    bindJumpscare(post);
  }

  function init() {
    renderSite();
    render();
  }

  if (window.ForumData && window.ForumData.ready) {
    window.ForumData.ready.then(init);
  } else {
    init();
  }
})(window);