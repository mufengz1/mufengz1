/*
 * 陵安论坛 —— 内容加载器
 * -----------------------
 * 数据来源优先级：
 *   1. 本地管理面板保存（localStorage，key: ly_admin_content_v4）
 *   2. content.json（部署/项目目录里的内容文件——修改内容的主入口）
 *   3. 内置默认快照（仅在以上都不可用时兜底）
 *
 * 帖子正文为 HTML 字符串；keywords 用于搜索命中。
 * 可选字段：audio（音频 URL）、jumpscare（跳脸杀配置）。
 * 本文件由 scripts/rebuild_data.py 生成，请勿手动编辑数据块。
 */
(function (global) {
  "use strict";

  var STORE_KEY = "ly_admin_content_v4";
  var DEFAULT_CONTENT = {"site": {"title": "陵安论坛", "logo": "陵安论坛", "logoEn": "LING'AN BBS", "slogan": "一座已经关停的论坛 · 埋在旧时代角落里的声音", "noticeTitle": "【站务公告】本论坛已永久关闭 · 仅保留搜索存档", "notice": "陵安论坛服务器已停止服务。所有板块锁定为只读，注册、发帖、回复功能均已停用，仅保留<strong>搜索存档</strong>功能，供访问者检索历史内容。<br/><br/>管理员最后一次登录时留言：<em>“如果有一天有人找到这里——不管是从哪个短视频平台摸过来的，请帮我找到她。先搜索：</em><a href='#' class='hint-link' data-suggest='雪夜'><strong>雪夜</strong></a><em>。”</em>", "entry": "（归档日志）管理员最后一条系统日志，内容未知：<br/><span class='cipher'>decreqekx</span><br/>如果谁看得懂这行字，说明你来得正是时候。", "footer": "© 2005-01-13 至 2020-07-15 陵安论坛（LING'AN BBS） · Powered by EchoBoard 2.0 · 陵ICP备<strong>0417</strong>号 · 本站为只读归档镜像", "lastVisit": "2016-04-17 04:16", "today": "417", "total": "4,170,417", "online": "0", "boards": [{"name": "新人报到区", "desc": "多年前新居民的落脚地。如今无人说话。"}, {"name": "技术讨论", "desc": "服务器、硬件、代码，以及机器无法解释的事情。"}, {"name": "奇闻异事", "desc": "广播杂音、荒地怪圈、锁着的地下室。"}, {"name": "陵安大学", "desc": "校内讨论版。帖子不多，但都很怪。"}, {"name": "广播与信号", "desc": "收听报告与频率日志。信号有时重复。"}, {"name": "站务公告", "desc": "管理员住所。最后一条公告停留在 2020-07-15。"}, {"name": "棋牌游戏", "desc": "被封禁的版块。请不要试图进入。"}]}, "posts": [{"id": "post-maintenance", "forum": "站务公告", "title": "【最终公告】论坛将于今日 12:53 关闭", "author": "管理员", "authorRank": "站长", "time": "2020-07-15 12:53", "views": 529, "replies": 0, "abnormal": false, "abnormalNote": "", "keywords": ["公告", "陵安论坛"], "content": "致所有陵安论坛的居民：<br/><br/>服务器将于 <strong>2020 年 07 月 15 日 12:53</strong> 正式停止服务。<br/>届时所有板块锁定为只读，数据进入归档，<strong>仅保留搜索功能</strong>。<br/><br/>谢谢大家这些年的陪伴。<br/><br/>—— 管理员 E<br/><br/>----<br/>（归档日志）管理员最后一条系统日志，内容未知：<br/><span class='cipher'>AABI</span><br/>如果谁看得懂这行字，说明你来得正是时候。"}, {"id": "post-xueye", "forum": "奇闻异事", "title": "雪夜", "author": "游客", "authorRank": "游客", "time": "2022-03-10 22:14", "views": 184, "replies": 5, "abnormal": true, "abnormalNote": "该帖时间晚于论坛关闭日期，数据来源未知。", "keywords": ["雪夜"], "content": "见鬼了，这个论坛明明 2020 年就关了，我居然还能在这里发帖？还是说这帖子其实一直都在，只是现在才被人搜出来？<br/><br/>算了，正文：<br/><br/>有没有人见过一个叫<strong>「雪夜」</strong>的姑娘？她说她是陵安大学的学生，说自己在躲什么人。<br/><strong>2020 年 2 月 23 日</strong>之后，就再也没有人见过她。<br/><br/>她失踪前给我留了一句话：<br/>“如果哪天网站还在，就到那个<strong>废弃论坛</strong>找我。他们能看见我发的帖子，也能看见你的。”"}, {"id": "post-night-photo", "forum": "奇闻异事", "title": "林雪眠", "author": "神秘人", "authorRank": "游客", "time": "2023-11-03 23:47", "views": 203, "replies": 8, "abnormal": true, "abnormalNote": "该帖时间晚于论坛关闭日期。发布者身份未知，附件为一张证件照。", "keywords": ["林雪眠", "linxuemian", "神秘人"], "content": "有人让我把这些东西放上来。<br/><br/>凌晨四点十七分，一个陌生人敲了我家的门，把一个牛皮纸信封塞进门缝就走了。信封上没有名字，只有一张照片、一张打印纸。<br/><br/>打印纸上只写了一句话：<strong>“如果有人还在找她，就把这些贴出去。”</strong><br/><br/><div class='photo-frame'><img src='img/linxuemian.jpg' alt='林雪眠' /><div class='photo-caption'>林雪眠 · 陵安大学 · 档案照</div></div><br/><br/>姓名：<strong>林雪眠</strong><br/>网名：雪夜<br/>单位：陵安大学<br/>失踪：2020 年 2 月 23 日<br/>报案结果：不予立案<br/><br/>照片背面还写着一行小字，像是匆忙写下的：<br/><span class='cipher'>azrextyve</span><br/><br/>我不知道该不该相信。但既然她能找到我，说明看这个帖子的人，也可能已经被找到了。<br/><br/>—— 发帖人身份未知"}, {"id": "post-university-missing", "forum": "陵安大学", "title": "陵安大学失踪事件", "author": "匿名", "authorRank": "游客", "time": "2024-02-23 04:17", "views": 371, "replies": 21, "abnormal": true, "abnormalNote": "该帖时间晚于论坛关闭日期。内容与一张旧报纸扫描件一致。", "keywords": ["陵安大学失踪事件"], "content": "【陵安大学失踪事件】<br/><br/>2020 年 2 月 23 日，陵安大学学生雪夜在校内失踪。<br/>校方声称她是自行离校，家属多次报案均未立案。<br/><br/>调查这起案件时，派出的<strong>七名警察</strong>也相继失踪，活不见人，死不见尸。<br/>这件事被压下去了，网上搜不到，报纸上也没有。<br/><br/>我只能把线索留在搜索引擎还能扫到的地方。<br/>如果你是因为找「雪夜」来到这里的——你已经比大多数人更接近真相了。"}, {"id": "post-seven-cops", "forum": "陵安大学", "title": "七名警察失踪", "author": "匿名", "authorRank": "游客", "time": "2020-05-24 04:17", "views": 0, "replies": 14, "abnormal": true, "abnormalNote": "该帖发布于论坛关闭前，浏览量为 0，回复数异常。", "keywords": ["警察", "七名警察"], "content": "【七名警察失踪】<br/><br/>2020 年 5 月 24 日，陵安大学失踪案专案组的七名警察，在同一晚全部失去联系。<br/><br/>他们最后一次出现，是在陵安大学旧校区的地下室附近。监控拍到他们一起走进去，却没有拍到任何一个人走出来。<br/><br/>校方第二天就封锁了整片区域，对外说“地下室早已废弃”。<br/>可一个早已废弃的地下室，为什么至今还有人定期更新它的监控？<br/><br/>七个人，一个都没找到。案子在 2020 年 5 月 24 日之后，再没有向前推进过一步。"}, {"id": "post-yuanyuan", "forum": "陵安大学", "title": "怨渊会", "author": "匿名", "authorRank": "游客", "time": "2020-08-17 04:17", "views": 0, "replies": 417, "abnormal": true, "abnormalNote": "该帖时间晚于论坛关闭日期。发帖人：当年调查陵安大学失踪案的一名警察，卧底进入怨渊会内部。", "keywords": ["怨渊会"], "content": "【怨渊会】<br/><br/>陵安大学旧校区的地下，有一群人。他们把这个组织叫作<strong>怨渊会</strong>。<br/><br/>他们不做别的事，只收集冤魂——那些死得不明不白、连名字都被抹掉的人。雪夜、陈夏、还有那七个警察……都只是他们名单上的一行。<br/><br/>被他们收走的人不会离开陵安。他们只是被带到了地下，带到了那个本不该存在的房间。<br/><br/>如果你在搜索栏里一次次撞见这个名字，说明你已经离他们的入口很近了。"}, {"id": "post-chen-xia", "forum": "陵安大学", "title": "陈夏", "author": "匿名", "authorRank": "游客", "time": "2024-03-02 04:17", "views": 166, "replies": 9, "abnormal": true, "abnormalNote": "该帖时间晚于论坛关闭日期。发帖人：当年调查陵安大学失踪案的一名警察，卧底进入怨渊会内部。", "keywords": ["陈夏"], "content": "陈夏，如果你能看到这个帖子：<br/><br/>你调查的东西，比你想象的深。<br/>收到这条消息的时候，别回头——<strong>他们正在看着你</strong>。<br/><br/>他们留给你的话，你应该已经解出来了：<br/><span class='cipher'>I CAN SEE YOU</span><br/><br/>我知道你在找林雪眠。她让我们带句话：<strong>“陈夏，不要再调查下去了。真相并不重要，他们的力量远比你想象的强大。我只希望你好好活下去。”</strong>"}, {"id": "post-basement-icsy", "forum": "陵安大学", "title": "地下室的字", "author": "匿名", "authorRank": "游客", "time": "2019-11-05 23:12", "views": 88, "replies": 3, "abnormal": true, "abnormalNote": "该帖发布于论坛关闭前，部分内容疑似由系统自动补全。", "keywords": ["I CAN SEE YOU"], "content": "陵安大学旧校区东侧那栋楼，地下一层从来不让人进。<br/><br/>昨晚我跟着两个学长撬了锁下去。走廊尽头那面墙上，用类似血迹的东西写下来一行字：<br/><br/><span class='cipher'>I CAN SEE YOU</span>"}, {"id": "post-chen-oasis", "forum": "陵安大学", "title": "求助", "author": "陈夏", "authorRank": "游客", "time": "2024-02-23 04:17", "views": 999, "replies": 0, "abnormal": true, "abnormalNote": "该帖时间晚于论坛关闭日期。发布后 3 分钟即被锁定。", "keywords": ["绿洲"], "content": "我是陈夏。我知道你在找什么。<br/><br/>2020 年 2 月 23 日，雪夜消失。四年后的同一天，我收到了这封信。<br/><br/><div class='photo-frame'><img src='img/oasis-help.png' alt='求助信' /><div class='photo-caption'>2024-02-23 · 最后一封信</div></div><br/><br/>她说：<strong>“谁能帮我？我被盯上了。如果你足够聪明，请找到我。入口在『绿洲』。”</strong><br/><br/>我不知道「绿洲」在哪里，但我知道它一定和这个论坛有关。"}, {"id": "post-library", "forum": "陵安大学", "title": "图书馆闭馆后的声音", "author": "陵大学生", "authorRank": "LV.2 注册会员", "time": "2020-02-26 22:41", "views": 97, "replies": 3, "abnormal": true, "abnormalNote": "该帖发布于论坛关闭前，归档数据存在异常。", "keywords": ["图书馆", "tushuguan"], "content": "有人遇到过吗？<br/><br/>陵安大学老图书馆每晚十一点闭馆，可最近几次自习到闭馆，都能听到<strong>地板下面有人敲墙</strong>。<br/>很有节奏：32 24 32 11 43 23 24 13 23 15 33 53 24 11 43 23 15 33 22 42 24 的规律重复循环。<br/><br/>问过保安，他说地下没有房间，是老鼠。"}, {"id": "post-deleted", "forum": "站务公告", "title": "我在这个论坛发的东西被删了", "author": "游客", "authorRank": "游客", "time": "2015-06-30 09:12", "views": 88, "replies": 4, "abnormal": false, "abnormalNote": "", "keywords": ["删除", "举报", "色情", "被封", "搜索"], "content": "我昨天发的帖子被删了。<br/><br/>不是管理员删的，是“系统检测”删的，理由是【<strong>涉嫌发布色情内容</strong>】。<br/>哈哈，我一个寻人的帖子，色情在哪？<br/><br/>后来我知道了：他们不想让【“绿洲”】这个词出现在搜索引擎的可见范围里。<br/>所以如果你看懂了这个帖子——别在帖子里提那个词。<strong>去搜索框里输入它</strong>。"}, {"id": "post-goodbye", "forum": "奇闻异事", "title": "再见，陵安", "author": "夜航员", "authorRank": "LV.6 元老", "time": "2020-07-15 08:47", "views": 411, "replies": 27, "abnormal": false, "abnormalNote": "", "keywords": ["再见", "陵安", "告别"], "content": "还有几个小时论坛就关了。<br/><br/>翻了翻这些年的帖子，从新人报到看到信号日志，真像一场梦。<br/><br/>最后一件事：如果以后有人修好了这座论坛，请替我告诉后来者——<br><strong>搜索栏里，还留着没被删干净的东西。</strong><br/><br/>再见，陵安。"}, {"id": "post-elevator", "forum": "技术讨论", "title": "服务器机房电梯坏了", "author": "管理员", "authorRank": "站长", "time": "2019-01-17 10:02", "views": 154, "replies": 6, "abnormal": false, "abnormalNote": "", "keywords": ["机房"], "content": "机房大楼的电梯又坏了，停在 B1 一直不动。<br/>维修师傅说楼下根本没有 B1 层，电梯面板上怎么会有 B1 的按钮？<br/>我说那就当它真的停在 B1 吧，反正没人会下到<strong>地下</strong>去。"}, {"id": "post-am", "forum": "广播与信号", "title": "有人在听广播吗", "author": "一颗糖", "authorRank": "LV.4 资深会员", "time": "2006-12-01 00:05", "views": 201, "replies": 12, "abnormal": false, "abnormalNote": "", "keywords": ["广播", "AM", "0417", "零四一七", "信号", "数数", "老广播塔"], "content": "晚上又在 AM 波段收到那段声音了。<br/>断断续续四个音，像是有人在数数：<span class='cipher'>零 · 四 · 一 · 七</span><br/>楼下说那是老广播塔的杂音，可老广播塔 1999 年就拆了。"}, {"id": "post-vote", "forum": "站务公告", "title": "关于关闭论坛的投票", "author": "管理员", "authorRank": "站长", "time": "2020-01-20 23:59", "views": 342, "replies": 30, "abnormal": false, "abnormalNote": "", "keywords": ["关闭", "投票", "停止"], "content": "朋友们，陵安论坛运营快15年了。最近服务器一直报故障，机房也快撑不住了。<br/>我打算在明年把论坛关闭，所有帖子只保留搜索索引。倒不是舍不得，就是：<br/><br/><em>有些东西，放出来容易，收回去难。</em><br/><br/>大家投个票吧。过完年我统计。"}, {"id": "post-jiangchen", "forum": "陵安大学", "title": "江沉", "author": "匿名", "authorRank": "游客", "time": "2026-11-29 04:17", "views": 0, "replies": 0, "abnormal": true, "abnormalNote": "该词条不属于本时间线。搜索是唯一入口。", "keywords": ["江沉", "jiangchen"], "content": "【人物词条 · 江沉】<br/><br/>能搜到这个名字，说明你已经把那行乱码解开了。<br/><br/>江沉，陵安大学学生。<br/>但他不属于我们这个陵安——档案里说，他来自另一个平行世界。<br/><br/>在那个世界里，也有一个陵安大学，也有地下室那面写满字的墙，也有一个叫怨渊会的东西在夜里收集冤魂。<br/>唯一不同的是，那里多了一个江沉。<br/><br/>他把那个世界的灯一盏一盏点亮，把那扇本该被关上的门重新封死，把所有不该醒来的东西，一起按回了黑暗里。<br/>从那以后，那个陵安再没有失踪的人。可能那个世界的陈夏与林雪眠可以永远在一起。<br/><br/>他们说，是江沉彻底结束了那个灵异时代。<br/><br/>——如果他真的存在，那我们这里的结局，会不会也有人来写？"}, {"id": "post-0417-code", "forum": "奇闻异事", "title": "0417", "author": "匿名", "authorRank": "游客", "time": "2020-08-17 04:17", "views": 0, "replies": 0, "abnormal": true, "abnormalNote": "该词条不属于本时间线。搜索是唯一入口。", "keywords": ["0417"], "content": "【0417】<br/><br/>0417——怨渊会的内部暗号。<br/><br/>在陵安，它不是日期，也不是门牌号，而是一句只有他们自己人才听得懂的问候：<br/><strong>“0417。”</strong><br/><br/>听到这四个字的人，要么已经走进来了，要么，正在被他们看着。"}, {"id": "post-chen-profile", "forum": "陵安大学", "title": "陈夏的个人信息", "author": "匿名", "authorRank": "游客", "time": "2026-11-29 16:02", "views": 0, "replies": 0, "abnormal": true, "abnormalNote": "该帖时间晚于论坛关闭日期。档案来源未知。", "keywords": ["生日"], "content": "【人物档案 · 陈夏】<br/><br/>姓名：<strong>陈夏</strong><br/>生日：<strong>2000 年 8 月 20 日</strong><br/>学校：陵安大学<br/>年级：<strong>2019 级</strong><br/>档案编号：LY-2019-0820<br/>最后更新：2020 年 2 月 23 日<br/><br/>备注：档案的其余字段是空的，只剩下这一页。<br/>（来源：陵安大学旧教务系统）"}, {"id": "post-genshin", "forum": "棋牌游戏", "title": "原神启动", "author": "匿名", "authorRank": "游客", "time": "2026-11-29 16:09", "views": 0, "replies": 0, "abnormal": true, "abnormalNote": "该帖时间晚于论坛关闭日期。该版块处于封禁状态，帖子来源未知。", "keywords": ["原神", "原神启动"], "content": "【系统提示】检测到未归档的访问记录。<br/><br/><strong>原神，启动！</strong><br/><br/>……开玩笑的，这里没有原神。<br/>只有一台 2005 年的服务器，和一个早就被封禁的棋牌游戏版块。<br/><br/>如果你看到这条帖子，说明归档系统又出错了。<br/>请不要告诉管理员。"}, {"id": "post-to-players", "forum": "新人报到区", "title": "对玩家的话", "author": "管理员", "authorRank": "站长", "time": "2026-11-29 16:12", "views": 0, "replies": 0, "abnormal": true, "abnormalNote": "该帖时间晚于论坛关闭日期。发帖账号已停用。", "keywords": ["玩家", "对玩家的话"], "content": "致看到这里的玩家：<br/><br/>如果你是从短视频平台找过来的，欢迎。<br/>这里没有游戏可玩，只有一座已经关掉的论坛，和一些没能说完的话。<br/><br/>你可以继续往下搜，也可以在这里停下。<br/>但请记得：搜索栏里打出的每一个名字，都曾经是某个人。<br/><br/>—— 管理员"}, {"id": "post-admin-e", "forum": "站务公告", "title": "管理员E", "author": "归档系统", "authorRank": "系统", "time": "2016-04-17 04:17", "views": 41, "replies": 0, "abnormal": false, "abnormalNote": "", "keywords": ["管理员E"], "content": "【归档词条 · 管理员 E】<br/><br/>用户名：<strong>E</strong><br/>身份：陵安论坛管理员（站务公告版主）<br/>加入论坛：2005 年<br/>离开论坛：2016 年 4 月（三天）<br/>负责事务：论坛归档、对外联络、旧校区地下档案移交<br/>真实姓名：不详<br/>离开原因：<span class='cipher'>[已涂改]</span><br/><br/>备注：2016 年 4 月，E 以“网络维护”为由离开论坛三天。回来后，他关闭了站务公告版的访客留言。<br/><br/>（来源：早期归档系统；部分字段已损坏）<br/><br/>校验码：<span class='cipher'>spztzndrvib</span>"}, {"id": "post-e-conclusion", "forum": "站务公告", "title": "【归档】雪夜失踪案最终结论", "author": "管理员 E", "authorRank": "站长", "time": "2026-05-17 04:17", "views": 417, "replies": 0, "abnormal": true, "abnormalNote": "该帖时间晚于论坛关闭日期。发帖账号已注销。", "keywords": ["雪夜死亡"], "content": "【归档 · 雪夜失踪案最终结论】<br/><br/>经陵安大学与陵安警方联合复核，现确认：<br/><br/>雪夜，本名<strong>林雪眠</strong>，陵安大学 2018 级学生，已于 <strong>2020 年 2 月 23 日</strong>死亡。遗体于旧校区地下二层被发现，身份经家属确认，死因登记为失踪当夜意外坠落。<br/><br/>此前以“雪夜”名义流传的求救信、照片与录音，均非她本人留下。相关帖子不再具备检索价值。<br/><br/>请停止继续搜索。她已经不在了，让她安静。<br/><br/>—— 管理员 E<br/>2026 年 5 月 17 日"}]};

  function sortPosts(posts) {
    return posts.slice().sort(function (a, b) {
      return String(b.time).localeCompare(String(a.time));
    });
  }

  function pick(data) {
    if (!data || !data.posts || !data.site) return null;
    return {
      site: data.site,
      posts: sortPosts(data.posts)
    };
  }

  function normalizeData(raw) {
    if (typeof raw === "string") {
      try { raw = JSON.parse(raw); } catch (e) { return null; }
    }
    return pick(raw);
  }

  var readyPromise = (function load() {
    /* 1. localStorage：管理面板保存的覆盖内容优先 */
    try {
      var local = global.localStorage.getItem(STORE_KEY);
      if (local) {
        var fromLocal = normalizeData(local);
        if (fromLocal) return Promise.resolve(fromLocal);
      }
    } catch (e) { /* localStorage 不可用时忽略 */ }

    /* 2. content.json：项目内容文件 */
    if (global.fetch) {
      return fetch("content.json", { cache: "no-store" })
        .then(function (res) {
          if (!res.ok) throw new Error("status " + res.status);
          return res.json();
        })
        .then(normalizeData)
        .then(function (d) { return d || pick(JSON.parse(JSON.stringify(DEFAULT_CONTENT))); })
        .catch(function () { return pick(JSON.parse(JSON.stringify(DEFAULT_CONTENT))); });
    }

    /* 3. 内置兜底 */
    return Promise.resolve(pick(JSON.parse(JSON.stringify(DEFAULT_CONTENT))));
  })();

  var ForumData = {
    ready: readyPromise,
    getSite: function () { return global.SITE || null; },
    getPosts: function () { return global.POSTS || []; },
    /* 供管理面板保存：保存后立即生效（刷新页面即用最新） */
    saveLocal: function (data) {
      try {
        global.localStorage.setItem(STORE_KEY, JSON.stringify(data));
        return true;
      } catch (e) { return false; }
    },
    clearLocal: function () {
      try {
        global.localStorage.removeItem(STORE_KEY);
        global.localStorage.removeItem("ly_admin_content_v1");
        global.localStorage.removeItem("ly_admin_content_v2");
        global.localStorage.removeItem("ly_admin_content_v3");
        return true;
      } catch (e) { return false; }
    },
    hasLocal: function () {
      try { return !!global.localStorage.getItem(STORE_KEY); }
      catch (e) { return false; }
    },
    STORE_KEY: STORE_KEY
  };

  readyPromise.then(function (data) {
    global.SITE = data.site;
    global.POSTS = data.posts;
    global.dispatchEvent(new global.Event("ly-ready"));
  }).catch(function () {});

  global.ForumData = ForumData;
})(window);
