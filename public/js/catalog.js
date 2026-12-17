(function () {
  "use strict";

  const app = document.querySelector("#app");
  const refreshButton = document.querySelector("#refreshButton");

  const fallbackReaders = [
    {
      id: "r-001",
      nickname: "南窗",
      coordinate: "浙江 杭州",
      tags: ["乡土", "夜读", "慢生活"],
      books: [
        book("b-001", "额尔古纳河右岸", "迟子建", "像在雪地里听老人讲完一个民族的迁徙。"),
        book("b-002", "活着", "余华", "苦难没有被修饰，人的韧性也没有被夸张。"),
        book("b-003", "瓦尔登湖", "梭罗", "重新量一量自己真正需要多少东西。"),
        book("b-004", "平如美棠", "饶平如", "日常越细，情感越重。"),
        book("b-005", "悉达多", "赫尔曼·黑塞", "每个人都要亲自经过河流。"),
        book("b-006", "置身事内", "兰小欢", "把县城、土地和财政连成一张真实的网。"),
        book("b-007", "冬牧场", "李娟", "寒冷里有一种很轻的幽默。"),
        book("b-008", "献给阿尔吉侬的花束", "丹尼尔·凯斯", "聪明和善良并不总在同一条路上。"),
        book("b-009", "深夜食堂", "安倍夜郎", "食物只是入口，真正留下的是人。"),
        book("b-010", "呼兰河传", "萧红", "童年的光和冷，都被写得很稳。")
      ],
      recommendation: "我偏爱那些能把普通日子写出纹理的书，读完会更愿意认真生活。"
    },
    {
      id: "r-002",
      nickname: "稻田边的钟",
      coordinate: "四川 成都",
      tags: ["城市", "心理", "女性写作"],
      books: [
        book("b-011", "我的阿勒泰", "李娟", "风很大，但人的心可以很安静。"),
        book("b-012", "可能性的艺术", "刘瑜", "把宏大的政治问题重新放回人的选择。"),
        book("b-013", "始于极限", "上野千鹤子、铃木凉美", "对话的诚实比答案更有力量。"),
        book("b-002", "活着", "余华", "读到最后，反而更想珍惜身边的小事。"),
        book("b-014", "82年生的金智英", "赵南柱", "它把许多沉默的瞬间说了出来。"),
        book("b-015", "长日将尽", "石黑一雄", "克制到近乎疼痛的自我回望。"),
        book("b-016", "被讨厌的勇气", "岸见一郎、古贺史健", "不一定全同意，但适合拿来校准自己。"),
        book("b-017", "俗女养成记", "江鹅", "笑着笑着，会想起自己的家。"),
        book("b-018", "山茶文具店", "小川糸", "写信这件事，让关系慢下来。"),
        book("b-019", "秋园", "杨本芬", "亲人的命运被写得朴素又锋利。")
      ],
      recommendation: "我想收藏那些让人不急着评判，而是先坐下来听一听的书。"
    },
    {
      id: "r-003",
      nickname: "河声",
      coordinate: "广东 广州",
      tags: ["科幻", "社会", "通勤读物"],
      books: [
        book("b-020", "三体", "刘慈欣", "把夜空从背景变成问题。"),
        book("b-021", "你一生的故事", "特德·姜", "科幻最迷人的地方，是把情感写得更精确。"),
        book("b-022", "失控", "凯文·凯利", "很多旧预言仍然像今天的注脚。"),
        book("b-023", "娱乐至死", "尼尔·波兹曼", "越碎片化，越需要警惕自己如何被塑造。"),
        book("b-024", "枪炮、病菌与钢铁", "贾雷德·戴蒙德", "用更长的时间尺度看不平等。"),
        book("b-025", "制造消费者", "安东尼·加卢佐", "购物车背后有一整套被设计的欲望。"),
        book("b-026", "克拉拉与太阳", "石黑一雄", "机器人越单纯，人类越复杂。"),
        book("b-027", "索拉里斯星", "斯坦尼斯瓦夫·莱姆", "外星是镜子，照见人类的孤独。"),
        book("b-028", "打开一颗心", "斯蒂芬·韦斯塔比", "冷静的技术叙事里藏着生死重量。"),
        book("b-029", "鱼翅与花椒", "扶霞·邓洛普", "味觉是进入中国的一条小路。")
      ],
      recommendation: "我喜欢能把世界结构拆开给人看的书，读完通勤路也会变得宽一点。"
    },
    {
      id: "r-004",
      nickname: "书房北墙",
      coordinate: "北京 海淀",
      tags: ["历史", "思想", "注释控"],
      books: [
        book("b-030", "万历十五年", "黄仁宇", "用一年看见制度的疲惫。"),
        book("b-031", "叫魂", "孔飞力", "恐惧如何被组织、转译并放大。"),
        book("b-032", "乡土中国", "费孝通", "很多当下关系，还能从这里找到根。"),
        book("b-033", "中国历代政治得失", "钱穆", "短小，但问题意识很集中。"),
        book("b-034", "邓小平时代", "傅高义", "看一个时代如何在缝隙里转向。"),
        book("b-035", "江城", "彼得·海斯勒", "旁观者写地方，最难得的是有耐心。"),
        book("b-036", "昨日的世界", "茨威格", "文明崩塌前的余温尤其动人。"),
        book("b-024", "枪炮、病菌与钢铁", "贾雷德·戴蒙德", "大历史不是答案，但能修正直觉。"),
        book("b-037", "有所不为的反叛者", "罗新", "知识分子的选择，常常发生在窄门前。"),
        book("b-038", "美的历程", "李泽厚", "把审美放进历史河床里。")
      ],
      recommendation: "历史书对我来说不是结论仓库，而是训练自己少一点轻易断言。"
    },
    {
      id: "r-005",
      nickname: "午后借阅处",
      coordinate: "福建 厦门",
      tags: ["小说", "海边", "疗愈"],
      books: [
        book("b-039", "岛上书店", "加布瑞埃拉·泽文", "书店像一座小岛，也像一条渡船。"),
        book("b-040", "云边有个小卖部", "张嘉佳", "适合在想家的夜里读。"),
        book("b-041", "小王子", "圣埃克苏佩里", "越长大越知道驯养不是占有。"),
        book("b-042", "解忧杂货店", "东野圭吾", "善意穿过时间，仍然能被收到。"),
        book("b-043", "明朝那些事儿", "当年明月", "把历史讲得有烟火气。"),
        book("b-018", "山茶文具店", "小川糸", "每封信都像认真折好的一片海。"),
        book("b-044", "外婆的道歉信", "弗雷德里克·巴克曼", "童话保护孩子，也修补大人。"),
        book("b-045", "一个叫欧维的男人决定去死", "弗雷德里克·巴克曼", "尖硬的人，也可能只是太怕失去。"),
        book("b-046", "人间草木", "汪曾祺", "读起来像晒过太阳的棉布。"),
        book("b-047", "撒哈拉的故事", "三毛", "自由不是远方，是她看世界的方式。")
      ],
      recommendation: "我选的书大多不锋利，但会在心里留一盏小灯。"
    },
    {
      id: "r-006",
      nickname: "旧票根",
      coordinate: "陕西 西安",
      tags: ["非虚构", "家庭", "土地"],
      books: [
        book("b-048", "生死疲劳", "莫言", "土地记得所有轮回，人也记得。"),
        book("b-049", "白鹿原", "陈忠实", "一片原上长出复杂的人心。"),
        book("b-050", "一句顶一万句", "刘震云", "说话难，懂得更难。"),
        book("b-019", "秋园", "杨本芬", "女性一生的忍耐，被写得不再隐形。"),
        book("b-051", "我与地坛", "史铁生", "苦难里仍能长出清明。"),
        book("b-052", "巨流河", "齐邦媛", "个人记忆和时代河流汇在一起。"),
        book("b-053", "夹边沟记事", "杨显惠", "必须有人把沉重的证词留下。"),
        book("b-054", "尘埃落定", "阿来", "命运有时像高原上的风。"),
        book("b-055", "许三观卖血记", "余华", "荒诞到最后，剩下的是父亲。"),
        book("b-056", "浮生六记", "沈复", "细碎日子里也有完整的深情。")
      ],
      recommendation: "我关心书里的人怎样被时代推着走，也怎样偷偷保住一点自己。"
    }
  ];

  const state = {
    readers: [],
    books: [],
    stats: null,
    query: "",
    tag: "全部",
    activeReaderId: "",
    activeRoomReaderId: "",
    roomPanel: "people",
    route: { name: "home" },
    toyDoorOpen: false,
    toyRoomOffset: 0,
    toyRippleOffset: 0,
    usingFallback: false
  };

  function book(id, title, author, quote) {
    return { id, title, author, quote };
  }

  function normalizeReader(reader, index) {
    const books = Array.isArray(reader.books) ? reader.books : [];
    const firstBook = books[0] || reader.representativeBook || {};
    return {
      id: String(reader.id || reader.readerId || `reader-${index + 1}`),
      nickname: reader.nickname || reader.name || `读者 ${index + 1}`,
      coordinate: reader.coordinate || reader.location || "未标注坐标",
      tags: Array.isArray(reader.tags) ? reader.tags : [],
      books: books.map((item, bookIndex) => normalizeBook(item, bookIndex)),
      representativeBook: normalizeBook(firstBook, 0),
      recommendation: reader.recommendation || reader.bio || reader.quote || reader.reason || "这份书单还没有写推荐语。"
    };
  }

  function normalizeBook(item, index) {
    return {
      id: String(item.id || item.bookId || `book-${index + 1}`),
      title: item.title || item.name || "未命名书籍",
      author: item.author || item.writer || "作者未详",
      quote: item.quote || item.note || item.recommendation || item.reason || "暂无推荐语。"
    };
  }

  function deriveBooks(readers) {
    const map = new Map();
    readers.forEach((reader) => {
      reader.books.forEach((item) => {
        if (!map.has(item.id)) {
          map.set(item.id, { ...item, recommenders: [] });
        }
        map.get(item.id).recommenders.push({
          id: reader.id,
          nickname: reader.nickname,
          coordinate: reader.coordinate,
          quote: item.quote
        });
      });
    });
    return Array.from(map.values()).sort((a, b) => b.recommenders.length - a.recommenders.length);
  }

  async function requestJson(path) {
    const response = await fetch(path, { headers: { Accept: "application/json" } });
    if (!response.ok) {
      throw new Error(`${path} ${response.status}`);
    }
    const payload = await response.json();
    return payload && Object.prototype.hasOwnProperty.call(payload, "data") ? payload.data : payload;
  }

  async function loadData({ force = false } = {}) {
    if (state.readers.length && !force) {
      return;
    }
    renderLoading();
    try {
      const [stats, readersPayload, booksPayload] = await Promise.all([
        requestJson("/api/stats"),
        requestJson("/api/readers"),
        requestJson("/api/books").catch(() => null)
      ]);
      const rawReaders = Array.isArray(readersPayload) ? readersPayload : readersPayload.readers || [];
      state.readers = rawReaders.map(normalizeReader);
      state.books = mergeBooks(deriveBooks(state.readers), booksPayload);
      state.stats = normalizeStats(stats);
      state.usingFallback = false;
    } catch (error) {
      state.readers = fallbackReaders.map(normalizeReader);
      state.books = deriveBooks(state.readers);
      state.stats = normalizeStats(null);
      state.usingFallback = true;
      showToast("接口暂不可用，已载入本地样例书格。");
    }
  }

  function normalizeStats(stats) {
    const readers = state.readers.length;
    const books = state.books.length;
    const ties = state.books.reduce((sum, item) => {
      return sum + Math.max(0, item.recommenders.length - 1);
    }, 0);
    return {
      readers: Number(stats && (stats.readers || stats.readerCount)) || readers,
      books: Number(stats && (stats.books || stats.bookCount)) || books,
      ties: Number(stats && (stats.ties || stats.connectionCount || stats.links)) || ties
    };
  }

  function mergeBooks(derivedBooks, booksPayload) {
    const rawBooks = Array.isArray(booksPayload) ? booksPayload : booksPayload && booksPayload.books;
    if (!Array.isArray(rawBooks)) {
      return derivedBooks;
    }
    const details = new Map(rawBooks.map((item, index) => {
      const normalized = normalizeBook(item, index);
      return [normalized.id, normalized];
    }));
    return derivedBooks.map((item) => ({ ...item, ...(details.get(item.id) || {}) }));
  }

  function parseRoute() {
    const hash = window.location.hash.replace(/^#\/?/, "");
    const [name, id] = hash.split("/");
    if (name === "reader" && id) return { name: "reader", id: decodeURIComponent(id) };
    if (name === "book" && id) return { name: "book", id: decodeURIComponent(id) };
    if (name === "room") return { name: "room" };
    if (name === "ripple") return { name: "ripple" };
    if (name === "match") return { name: "match" };
    if (name === "submit") return { name: "submit" };
    return { name: "home" };
  }

  function render() {
    state.route = parseRoute();
    const activeTab = routeToTab(state.route.name);
    document.body.dataset.route = state.route.name;
    document.body.classList.add("is-textless");
    document.body.classList.toggle("is-immersive-home", state.route.name === "home");
    document.querySelectorAll("[data-nav]").forEach((item) => {
      item.setAttribute("aria-current", item.dataset.nav === activeTab ? "page" : "false");
    });
    if (state.route.name === "reader") {
      renderReader(state.route.id);
    } else if (state.route.name === "book") {
      renderBook(state.route.id);
    } else if (state.route.name === "room") {
      renderRoomPage();
    } else if (state.route.name === "ripple") {
      renderRipplePage();
    } else if (state.route.name === "match") {
      renderMatchPage();
    } else if (state.route.name === "submit") {
      renderSubmitPage();
    } else {
      renderHome();
    }
    app.focus({ preventScroll: true });
  }

  function routeToTab(routeName) {
    if (routeName === "reader" || routeName === "book") return "room";
    if (routeName === "match") return "ripple";
    return routeName;
  }

  function renderLoading() {
    app.innerHTML = `
      <section class="loading-state" aria-live="polite">
        <span class="loading-line"></span>
        <p>正在翻开书格...</p>
      </section>
    `;
  }

  function renderHome() {
    const stats = state.stats || normalizeStats(null);
    const wallSpines = Array.from({ length: 10 }, (_, index) => `<i class="gate-web-wall-spine s${index + 1}" aria-hidden="true"></i>`).join("");
    app.innerHTML = `
      <section class="gate-web ${state.toyDoorOpen ? "is-open" : ""}" aria-labelledby="gateTitle">
        <header class="gate-web-top">
          <span>暖书房</span>
          <span>良渚暖村</span>
        </header>

        <div class="gate-web-scene">
          <div class="gate-web-exhibit-status">
            <span>连接场</span>
            <span>Shared Reading</span>
          </div>
          <button class="gate-web-door-button" type="button" data-toy-door aria-pressed="${state.toyDoorOpen ? "true" : "false"}">
            <span class="gate-web-tap">轻点</span>
            <span class="gate-web-wall" aria-hidden="true">
              <span class="gate-web-wall-light"></span>
              ${wallSpines}
              <b class="gate-web-wall-ripple"></b>
            </span>
          </button>
          <p class="gate-web-kicker">暖书房</p>
          <h1 id="gateTitle">千人万书</h1>
          <p class="gate-web-count">${formatNumber(stats.readers)} 位读者 · ${formatNumber(stats.books)} 本书 · 从共同读过的一本开始</p>
          <a class="gate-web-main-entry" href="#/room">开始连接</a>
        </div>

        <nav class="gate-web-portals" aria-label="千人万书入口">
          <a class="primary" href="#/room"><span>找人</span><em>按书单</em><i aria-hidden="true"></i></a>
          <a href="#/ripple"><span>看共读</span><em>同一本书</em><i aria-hidden="true"></i></a>
          <a href="#/submit"><span>送书单</span><em>加入连接</em><i aria-hidden="true"></i></a>
        </nav>
      </section>
    `;
    bindHomeToyEvents();
  }

  function renderRoomPage() {
    const allReaders = rotateItems(getFilteredReaders(), state.toyRoomOffset);
    const isCurated = !state.query && state.tag === "全部";
    const readers = isCurated ? allReaders.slice(0, 8) : allReaders;
    const stageReaders = readers.slice(0, 8);
    const activeReader = state.activeRoomReaderId
      ? state.readers.find((item) => item.id === state.activeRoomReaderId)
      : null;
    const sharedBooks = state.books.filter((item) => item.recommenders.length > 1).slice(0, 8);
    const tags = getTags();
    app.innerHTML = `
      <section class="room-web route-page" aria-labelledby="roomTitle">
        <header class="room-web-head">
          <div class="toy-route-line">
            <a class="mini-back" href="#/">入口</a>
            <button class="toy-pill" type="button" data-room-shuffle>摇一组</button>
          </div>
          <p>连接书格</p>
          <h1 id="roomTitle">从一本书，靠近一个人。</h1>
          <span>${isCurated ? "先看 8 位可能相连的人" : `${formatNumber(readers.length)} 位匹配的人`}</span>
        </header>

        <div class="room-web-guide" aria-label="书格导览">
          <label class="room-web-search">
            <span>⌕</span>
            <input id="roomSearchInput" value="${escapeAttr(state.query)}" placeholder="找一本书、一个人、一个兴趣" />
          </label>

          <div class="room-web-tags" role="list">
            ${tags.map(renderRoomTag).join("")}
          </div>
        </div>

        <div class="room-web-section-label">
          <span>${isCurated ? "连接推荐" : "匹配结果"}</span>
          <small>${formatNumber(readers.length)} 位书单主人</small>
        </div>

        <div class="room-web-stage" aria-label="共同阅读连接场">
          <div class="room-web-rings" aria-hidden="true">
            <i></i><i></i><i></i>
          </div>
          ${stageReaders.map(renderRoomNode).join("")}
        </div>

        <div class="room-web-panel-tabs" aria-label="连接视图">
          <button class="${state.roomPanel === "people" ? "is-active" : ""}" type="button" data-room-panel="people">人</button>
          <button class="${state.roomPanel === "books" ? "is-active" : ""}" type="button" data-room-panel="books">书</button>
          <button class="${state.roomPanel === "tags" ? "is-active" : ""}" type="button" data-room-panel="tags">兴趣</button>
        </div>

        <div class="room-web-slide-shell panel-${escapeAttr(state.roomPanel)}">
          <div class="room-web-slide-track">
            <section class="room-web-slide room-web-slide-people" aria-label="按人连接">
              ${
                readers.length
                  ? readers.slice(0, 12).map(renderRoomReader).join("")
                  : `<p class="room-web-empty">没有匹配的书格。</p>`
              }
            </section>
            <section class="room-web-slide room-web-slide-books" aria-label="按书连接">
              ${sharedBooks.map(renderRoomBookNode).join("")}
            </section>
            <section class="room-web-slide room-web-slide-tags" aria-label="按兴趣连接">
              ${tags.slice(0, 12).map(renderRoomInterestNode).join("")}
            </section>
          </div>
        </div>

        ${renderRoomDrawer(activeReader)}
      </section>
    `;
    bindRoomEvents();
  }

  function renderRoomTag(tag) {
    return `
      <button class="room-web-tag ${state.tag === tag ? "is-active" : ""}" type="button" data-room-tag="${escapeAttr(tag)}">
        ${escapeHtml(tag)}
      </button>
    `;
  }

  function renderRoomReader(reader, index) {
    const spines = reader.books.slice(0, 3).map(renderRoomSpine).join("");
    return `
      <article class="room-web-reader" style="--delay:${Math.min(index * 45, 360)}ms">
        <button class="room-web-reader-main" type="button" data-room-node="${escapeAttr(reader.id)}">
          <span>${String(index + 1).padStart(2, "0")}</span>
          <div>
            <h2>${escapeHtml(reader.nickname)}</h2>
            <p>${escapeHtml(reader.tags.slice(0, 2).join(" / ") || reader.coordinate)}</p>
            <small>与 ${formatNumber(connectionCount(reader))} 人有共同书</small>
          </div>
          <strong>${reader.books.length}</strong>
        </button>
        <div class="room-web-spines" aria-label="${escapeAttr(reader.nickname)}的书">
          ${spines}
        </div>
      </article>
    `;
  }

  function renderRoomNode(reader, index) {
    const active = reader.id === state.activeRoomReaderId;
    return `
      <button
        class="room-web-node node-${index + 1} ${active ? "is-active" : ""}"
        type="button"
        data-room-node="${escapeAttr(reader.id)}"
        aria-label="打开${escapeAttr(reader.nickname)}的连接"
      >
        <span class="room-web-node-mark" aria-hidden="true">
          <i></i><i></i><i></i>
        </span>
        <b>${escapeHtml(reader.nickname)}</b>
      </button>
    `;
  }

  function renderRoomBookNode(bookItem, index) {
    return `
      <a class="room-web-book-node tone-${index % 5}" href="#/book/${encodeURIComponent(bookItem.id)}">
        <span>${escapeHtml(bookItem.title)}</span>
        <small>${formatNumber(bookItem.recommenders.length)} 人</small>
      </a>
    `;
  }

  function renderRoomInterestNode(tag, index) {
    return `
      <button class="room-web-interest-node tone-${index % 5}" type="button" data-room-tag="${escapeAttr(tag)}">
        <span>${escapeHtml(tag)}</span>
      </button>
    `;
  }

  function renderRoomDrawer(reader) {
    if (!reader) return "";
    const represented = reader.representativeBook || reader.books[0] || {};
    return `
      <aside class="room-web-drawer is-open" aria-label="${escapeAttr(reader.nickname)}的连接滑窗">
        <button class="room-web-drawer-close" type="button" data-room-close>关闭</button>
        <div class="room-web-drawer-ripple" aria-hidden="true"></div>
        <div class="room-web-drawer-spines">
          ${reader.books.slice(0, 5).map(renderRoomSpine).join("")}
        </div>
        <div class="room-web-drawer-label">
          <strong>${escapeHtml(reader.nickname)}</strong>
          <span>${escapeHtml(reader.tags.slice(0, 2).join(" / ") || reader.coordinate)}</span>
          <small>${formatNumber(connectionCount(reader))} 条共同书纽带</small>
        </div>
        <a class="room-web-drawer-link" href="#/reader/${encodeURIComponent(reader.id)}">
          ${escapeHtml(represented.title || "进入书格")}
        </a>
      </aside>
    `;
  }

  function renderRoomSpine(bookItem, index) {
    return `
      <span
        class="room-web-spine tone-${index % 5}"
        style="--h:${66 + (index % 3) * 14}px"
        aria-label="打开《${escapeAttr(bookItem.title)}》"
      ></span>
    `;
  }

  function bindRoomEvents() {
    const input = document.querySelector("#roomSearchInput");
    if (input) {
      input.addEventListener("input", (event) => {
        state.query = event.target.value;
        renderRoomPage();
        const nextInput = document.querySelector("#roomSearchInput");
        nextInput.focus();
        nextInput.setSelectionRange(nextInput.value.length, nextInput.value.length);
      });
    }
    document.querySelectorAll("[data-room-tag]").forEach((button) => {
      button.addEventListener("click", () => {
        state.tag = button.dataset.roomTag;
        state.activeRoomReaderId = "";
        renderRoomPage();
      });
    });
    document.querySelectorAll("[data-room-node]").forEach((button) => {
      button.addEventListener("click", () => {
        state.activeRoomReaderId = button.dataset.roomNode;
        renderRoomPage();
      });
    });
    document.querySelectorAll("[data-room-panel]").forEach((button) => {
      button.addEventListener("click", () => {
        state.roomPanel = button.dataset.roomPanel || "people";
        renderRoomPage();
      });
    });
    const closeButton = document.querySelector("[data-room-close]");
    if (closeButton) {
      closeButton.addEventListener("click", () => {
        state.activeRoomReaderId = "";
        renderRoomPage();
      });
    }
    const shuffleButton = document.querySelector("[data-room-shuffle]");
    if (shuffleButton) {
      shuffleButton.addEventListener("click", () => {
        state.toyRoomOffset += 1;
        state.activeRoomReaderId = "";
        renderRoomPage();
      });
    }
  }

  function renderRipplePage() {
    const sharedBooks = state.books.filter((bookItem) => bookItem.recommenders.length > 1);
    const ringBooks = (sharedBooks.length ? sharedBooks : state.books).slice(0, 7);
    app.innerHTML = `
      <section class="ripple-web route-page" aria-labelledby="rippleTitle">
        <header class="ripple-web-head">
          <div class="toy-route-line">
            <a class="mini-back" href="#/">入口</a>
            <button class="toy-pill" type="button" data-ripple-burst>撒开</button>
          </div>
          <p>共读</p>
          <h1 id="rippleTitle">同一本书，会把人轻轻推近。</h1>
        </header>

        <div class="ripple-web-pond burst-${state.toyRippleOffset % 3}" aria-label="共同阅读涟漪">
          <div class="ripple-web-center">
            <span>同书</span>
            <strong>${formatNumber(sharedBooks.length || ringBooks.length)}</strong>
          </div>
          ${ringBooks.map((bookItem, index) => renderRippleNode(bookItem, index, state.toyRippleOffset)).join("")}
        </div>

        <div class="ripple-web-list">
          ${ringBooks.slice(0, 5).map(renderRippleRow).join("")}
        </div>

        <a class="ripple-web-action" href="#/match">输入我的书</a>
      </section>
    `;
    bindRippleEvents();
  }

  function renderRippleNode(bookItem, index, offset = 0) {
    const positions = [
      [12, 16, 1.04],
      [58, 10, 0.9],
      [34, 33, 1.18],
      [8, 58, 0.86],
      [62, 54, 1.02],
      [28, 73, 0.94],
      [72, 78, 0.82]
    ];
    const [x, y, scale] = positions[(index + offset) % positions.length];
    return `
      <a
        class="ripple-web-node wiggle-${(index + offset) % 4}"
        href="#/book/${encodeURIComponent(bookItem.id)}"
        style="--x:${x}%;--y:${y}%;--scale:${scale};--delay:${Math.min(index * 80, 360)}ms"
      >
        <strong>${escapeHtml(bookItem.title)}</strong>
        <span>${bookItem.recommenders.length} 人</span>
      </a>
    `;
  }

  function bindHomeToyEvents() {
    const doorButton = document.querySelector("[data-toy-door]");
    if (!doorButton) return;
    doorButton.addEventListener("click", () => {
      state.toyDoorOpen = !state.toyDoorOpen;
      renderHome();
    });
  }

  function bindRippleEvents() {
    const burstButton = document.querySelector("[data-ripple-burst]");
    if (!burstButton) return;
    burstButton.addEventListener("click", () => {
      state.toyRippleOffset += 1;
      renderRipplePage();
    });
  }

  function renderRippleRow(bookItem) {
    const names = bookItem.recommenders.map((item) => item.nickname).slice(0, 3).join(" / ");
    return `
      <a class="ripple-web-row" href="#/book/${encodeURIComponent(bookItem.id)}">
        <strong>${escapeHtml(bookItem.title)}</strong>
        <span>${escapeHtml(names || "等待推荐人")}</span>
      </a>
    `;
  }

  function metric(label, value) {
    return `<div class="metric"><strong>${formatNumber(value)}</strong><span>${label}</span></div>`;
  }

  function renderReaderCell(reader, index) {
    const represented = reader.representativeBook || reader.books[0] || {};
    const sharedCount = reader.books.reduce((sum, item) => {
      const found = state.books.find((bookItem) => bookItem.id === item.id);
      return sum + Math.max(0, found ? found.recommenders.length - 1 : 0);
    }, 0);
    return `
      <a class="reader-cell" href="#/reader/${encodeURIComponent(reader.id)}" style="animation-delay:${Math.min(index * 30, 240)}ms">
        <div class="cell-top">
          <h3 class="reader-name">${escapeHtml(reader.nickname)}</h3>
          <span class="coord">${escapeHtml(reader.coordinate)}</span>
        </div>
        <div class="tag-list">${reader.tags.slice(0, 3).map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>
        <p class="quote">${escapeHtml(reader.recommendation)}</p>
        <div class="connection-line"><span>共同书纽带</span><strong>${sharedCount}</strong></div>
        <div class="represented-book">
          <span>代表书</span>
          <strong>${escapeHtml(represented.title || "未命名书籍")}</strong>
        </div>
      </a>
    `;
  }

  function renderSeed(reader, index, active) {
    const position = seedPosition(index, state.readers.length);
    const sharedCount = connectionCount(reader);
    return `
      <button
        class="seed ${active ? "is-active" : ""}"
        type="button"
        data-seed-id="${escapeAttr(reader.id)}"
        data-x="${position.x}"
        data-y="${position.y}"
        style="--x:${position.x}%;--y:${position.y}%;--delay:${index * 130}ms;--scale:${position.scale}"
        aria-label="打开 ${escapeAttr(reader.nickname)} 的书格"
      >
        <span class="seed-core"></span>
        <span class="seed-name">${escapeHtml(reader.nickname)}</span>
        <span class="seed-count">${sharedCount}</span>
      </button>
    `;
  }

  function renderBloomPanel(reader) {
    const represented = reader.representativeBook || reader.books[0] || {};
    const sharedBooks = reader.books
      .map((book) => {
        const found = state.books.find((item) => item.id === book.id);
        return { ...book, count: found ? found.recommenders.length : 1 };
      })
      .filter((book) => book.count > 1)
      .slice(0, 3);
    return `
      <article class="bloom-card">
        <div class="bloom-orbit" aria-hidden="true"></div>
        <header>
          <p>${escapeHtml(reader.coordinate)} · ${reader.books.length} 本书</p>
          <h2>${escapeHtml(reader.nickname)}</h2>
        </header>
        <p class="bloom-quote">${escapeHtml(reader.recommendation)}</p>
        <div class="bloom-books">
          <span>代表书</span>
          <strong>${escapeHtml(represented.title || "未命名书籍")}</strong>
        </div>
        ${
          sharedBooks.length
            ? `<div class="thread-list">${sharedBooks
                .map((book) => `<span>《${escapeHtml(book.title)}》连接 ${book.count} 人</span>`)
                .join("")}</div>`
            : `<div class="thread-list"><span>等待第一条共同书纽带</span></div>`
        }
        <div class="bloom-actions">
          <a href="#/reader/${encodeURIComponent(reader.id)}">进入书格</a>
          <a href="#/match">寻找我的缘分</a>
        </div>
      </article>
    `;
  }

  function renderDrawCard(reader, opened) {
    const represented = reader.representativeBook || reader.books[0] || {};
    const tagLine = reader.tags.slice(0, 3).join(" / ") || "十本书，一位主人";
    return `
      <article class="draw-card ${opened ? "is-open" : ""}" data-open-current>
        <div class="draw-card-front">
          <span>未拆书格</span>
          <strong>点击拆开</strong>
          <p>${escapeHtml(tagLine)}</p>
          <div class="draw-spines" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        </div>
        <div class="draw-card-back">
          <small>${escapeHtml(reader.coordinate)} / ${reader.books.length} 本书</small>
          <h3>${escapeHtml(reader.nickname)}</h3>
          <p>${escapeHtml(reader.recommendation)}</p>
          <dl>
            <div><dt>代表书</dt><dd>${escapeHtml(represented.title || "未命名书籍")}</dd></div>
            <div><dt>共同书纽带</dt><dd>${connectionCount(reader)}</dd></div>
          </dl>
          <a href="#/reader/${encodeURIComponent(reader.id)}" data-open-reader>进入书格</a>
        </div>
      </article>
    `;
  }

  function renderRailItem(reader, active) {
    return `
      <button class="draw-rail-item ${active ? "is-active" : ""}" type="button" data-pick-reader="${escapeAttr(reader.id)}">
        <span>${escapeHtml(reader.nickname)}</span>
        <small>${reader.books.length} 本书</small>
      </button>
    `;
  }

  function renderHotBook(bookItem, index) {
    return `
      <a class="draw-hot-book" href="#/book/${encodeURIComponent(bookItem.id)}">
        <span>${index + 1}</span>
        <strong>${escapeHtml(bookItem.title)}</strong>
        <small>${bookItem.recommenders.length} 人</small>
      </a>
    `;
  }

  function renderLibraryCover(reader, index, opened) {
    const represented = reader.representativeBook || reader.books[0] || {};
    const topBooks = reader.books.slice(0, 4);
    const tone = `tone-${index % 4}`;
    return `
      <article class="web-lib-cover ${tone} ${opened ? "is-open" : ""}" data-open-current>
        <div class="web-lib-cover-grain" aria-hidden="true"></div>
        <div class="web-lib-cover-top">
          <span>NO.${String(index + 1).padStart(3, "0")}</span>
          <span>${escapeHtml(reader.coordinate)}</span>
        </div>
        <h3>${escapeHtml(reader.nickname)}</h3>
        <p class="web-lib-tags">${escapeHtml(reader.tags.slice(0, 3).join(" / ") || "十本书，一位主人")}</p>
        <div class="web-lib-book-lines">
          ${topBooks.map((book, bookIndex) => `
            <div><span>${bookIndex + 1}</span><strong>${escapeHtml(book.title)}</strong></div>
          `).join("")}
        </div>
        <div class="web-lib-cover-foot">
          <span>${opened ? `${connectionCount(reader)} 条共同书纽带` : "轻点展开书格"}</span>
          <span>${index + 1} / ${state.readers.length}</span>
        </div>
        ${opened ? `
          <div class="web-lib-open-panel">
            <p>${escapeHtml(reader.recommendation)}</p>
            <div><span>代表书</span><strong>${escapeHtml(represented.title || "未命名书籍")}</strong></div>
            <a href="#/reader/${encodeURIComponent(reader.id)}" data-open-reader>进入完整书格</a>
          </div>
        ` : ""}
      </article>
    `;
  }

  function renderLibraryRailItem(reader, active) {
    return `
      <button class="web-lib-rail-item ${active ? "is-active" : ""}" type="button" data-pick-reader="${escapeAttr(reader.id)}">
        ${escapeHtml(reader.nickname)}
      </button>
    `;
  }

  function renderLibraryHotBook(bookItem) {
    return `
      <a class="web-lib-thread-book" href="#/book/${encodeURIComponent(bookItem.id)}">
        <strong>${escapeHtml(bookItem.title)}</strong>
        <span>${bookItem.recommenders.length} 人读过</span>
      </a>
    `;
  }

  function getHeyteaTabs() {
    const preferred = [
      ["全部", "人气书格", "★"],
      ["自然教育", "自然教育", "叶"],
      ["疗愈", "疗愈身心", "心"],
      ["绘本", "绘本童书", "绘"],
      ["社科", "社科思想", "社"],
      ["教育", "教育学习", "学"],
      ["文学", "文学小说", "文"]
    ];
    const tags = new Set();
    state.readers.forEach((reader) => reader.tags.forEach((tag) => tags.add(tag)));
    return preferred
      .filter(([key]) => key === "全部" || tags.has(key))
      .map(([key, label, icon]) => ({ key, label, icon, active: state.tag === key }));
  }

  function renderHeyteaTab(tab) {
    return `
      <button class="hey-web-tab ${tab.active ? "is-active" : ""}" type="button" data-hey-tab="${escapeAttr(tab.key)}">
        <span>${escapeHtml(tab.icon)}</span>
        <strong>${escapeHtml(tab.label)}</strong>
      </button>
    `;
  }

  function renderHeyteaProduct(reader, selected) {
    const represented = reader.representativeBook || reader.books[0] || {};
    const tone = `tone-${Math.abs(hashString(reader.id)) % 4}`;
    return `
      <article class="hey-web-product ${selected ? "is-selected" : ""}" data-hey-reader="${escapeAttr(reader.id)}">
        <div class="hey-web-product-cover ${tone}"><span>${escapeHtml(reader.nickname.slice(0, 1))}</span></div>
        <div class="hey-web-product-info">
          <h3>${escapeHtml(reader.nickname)}的书格</h3>
          <div class="hey-web-product-tags">${escapeHtml(reader.tags.slice(0, 3).join(" / ") || "十本书，一位主人")}</div>
          <p>${escapeHtml(reader.recommendation)}</p>
          <div class="hey-web-product-foot">
            <div>
              <strong>${reader.books.length} 本书</strong>
              ${connectionCount(reader) ? `<span>共读 ${connectionCount(reader)}</span>` : ""}
            </div>
            <button type="button">选书格</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderHeyteaBookChip(bookItem) {
    return `
      <a class="hey-web-book-chip" href="#/book/${encodeURIComponent(bookItem.id)}">
        <strong>${escapeHtml(bookItem.title)}</strong>
        <span>${bookItem.recommenders.length} 人</span>
      </a>
    `;
  }

  function hashString(value) {
    return String(value).split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
  }

  function seedPosition(index, total) {
    const points = [
      [52, 40, 1.16],
      [28, 54, 0.98],
      [72, 56, 1.02],
      [36, 30, 0.9],
      [64, 26, 0.86],
      [22, 76, 0.8],
      [78, 78, 0.82],
      [50, 70, 0.94]
    ];
    const point = points[index % points.length];
    return { x: point[0], y: point[1], scale: point[2] };
  }

  function connectionCount(reader) {
    return reader.books.reduce((sum, item) => {
      const found = state.books.find((bookItem) => bookItem.id === item.id);
      return sum + Math.max(0, found ? found.recommenders.length - 1 : 0);
    }, 0);
  }

  function drawCaveThreads() {
    const canvas = document.querySelector("#threadCanvas");
    const stage = document.querySelector("#caveStage");
    if (!canvas || !stage) return;
    const seeds = Array.from(stage.querySelectorAll(".seed"));
    const active = stage.querySelector(".seed.is-active");
    const rect = stage.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.height * dpr));
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);
    if (!active) return;
    const activeReader = state.readers.find((reader) => reader.id === active.dataset.seedId);
    if (!activeReader) return;
    const activeBooks = new Set(activeReader.books.map((book) => book.id));
    const activeBox = active.getBoundingClientRect();
    const ax = activeBox.left - rect.left + activeBox.width / 2;
    const ay = activeBox.top - rect.top + activeBox.height / 2;
    seeds.forEach((seed) => {
      if (seed === active) return;
      const reader = state.readers.find((item) => item.id === seed.dataset.seedId);
      if (!reader || !reader.books.some((book) => activeBooks.has(book.id))) return;
      const box = seed.getBoundingClientRect();
      const bx = box.left - rect.left + box.width / 2;
      const by = box.top - rect.top + box.height / 2;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.quadraticCurveTo((ax + bx) / 2, Math.min(ay, by) - 38, bx, by);
      ctx.strokeStyle = "rgba(240, 214, 149, 0.52)";
      ctx.lineWidth = 1.4;
      ctx.stroke();
    });
  }

  function renderReader(id) {
    const reader = state.readers.find((item) => item.id === id);
    if (!reader) {
      renderMissing("没有找到这位书单主人。");
      return;
    }
    app.innerHTML = `
      <a class="back-link" href="#/room">← 回到书格</a>
      <section class="detail-layout">
        <header class="detail-hero">
          <h1>${escapeHtml(reader.nickname)}</h1>
          <div class="detail-meta">
            <span>${escapeHtml(reader.coordinate)}</span>
            <span>${reader.books.length} 本书</span>
          </div>
          <div class="tag-list">${reader.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>
          <p class="quote">${escapeHtml(reader.recommendation)}</p>
        </header>
        <section aria-labelledby="readerBooksTitle">
          <div class="section-head">
            <h2 id="readerBooksTitle">十本书</h2>
            <span>点击书名查看共同书入口</span>
          </div>
          <ol class="book-list">
            ${reader.books.map((item) => renderBookItem(item)).join("")}
          </ol>
          <div id="bookmarkPanel" class="embedded-module"></div>
        </section>
      </section>
    `;
    renderBookmarkPanel({
      readerId: reader.id,
      readerName: reader.nickname,
      bookId: reader.books[0] && reader.books[0].id,
      bookTitle: reader.books[0] && reader.books[0].title
    });
  }

  function renderBookItem(item) {
    const found = state.books.find((bookItem) => bookItem.id === item.id);
    const count = found ? found.recommenders.length : 1;
    return `
      <li class="book-item">
        <a href="#/book/${encodeURIComponent(item.id)}">${escapeHtml(item.title)}</a>
        <small>${escapeHtml(item.author)} · ${count} 人推荐</small>
        <small>${escapeHtml(item.quote)}</small>
      </li>
    `;
  }

  function renderBook(id) {
    const bookItem = state.books.find((item) => item.id === id);
    if (!bookItem) {
      renderMissing("没有找到这本书的交汇记录。");
      return;
    }
    app.innerHTML = `
      <a class="back-link" href="#/room">← 回到书格</a>
      <section class="detail-layout">
        <header class="detail-hero">
          <h1>${escapeHtml(bookItem.title)}</h1>
          <div class="detail-meta">
            <span>${escapeHtml(bookItem.author)}</span>
            <span>${bookItem.recommenders.length} 人推荐</span>
          </div>
          <p class="quote">同一本书在不同书格里留下了不同的入口。</p>
        </header>
        <section aria-labelledby="recommendersTitle">
          <div class="section-head">
            <h2 id="recommendersTitle">被谁推荐</h2>
            <span>不同推荐语</span>
          </div>
          <ul class="recommender-list">
            ${bookItem.recommenders.map(renderRecommender).join("")}
          </ul>
          <div id="bookmarkPanel" class="embedded-module"></div>
        </section>
      </section>
    `;
    const firstRecommender = bookItem.recommenders[0] || {};
    renderBookmarkPanel({
      readerId: firstRecommender.id || "",
      readerName: firstRecommender.nickname || "",
      bookId: bookItem.id,
      bookTitle: bookItem.title
    });
  }

  function renderMatchPage() {
    app.innerHTML = `
      <a class="back-link" href="#/ripple">← 回到共读</a>
      <section class="module-page">
        <div id="matchModule"></div>
      </section>
    `;
    if (window.QRWSParticipation) {
      window.QRWSParticipation.renderMatch(document.querySelector("#matchModule"));
    }
  }

  function renderSubmitPage() {
    app.innerHTML = `
      <a class="back-link" href="#/">← 回到入口</a>
      <section class="module-page">
        <div id="submissionModule"></div>
      </section>
    `;
    if (window.QRWSParticipation) {
      window.QRWSParticipation.renderSubmission(document.querySelector("#submissionModule"));
    }
  }

  function renderBookmarkPanel(context) {
    const target = document.querySelector("#bookmarkPanel");
    if (!target || !window.QRWSParticipation) return;
    window.QRWSParticipation.renderBookmark(target, context);
  }

  function renderRecommender(item) {
    return `
      <li class="recommender-item">
        <a href="#/reader/${encodeURIComponent(item.id)}">${escapeHtml(item.nickname)}</a>
        <small>${escapeHtml(item.coordinate)}</small>
        <small>${escapeHtml(item.quote)}</small>
      </li>
    `;
  }

  function renderMissing(message) {
    app.innerHTML = `
      <a class="back-link" href="#/">← 回到入口</a>
      <section class="empty-state"><p>${escapeHtml(message)}</p></section>
    `;
  }

  function getTags() {
    const tags = new Set();
    state.readers.forEach((reader) => reader.tags.forEach((tag) => tags.add(tag)));
    return ["全部", "自然教育", "疗愈", "绘本", "社科", "教育", "文学"].filter((tag) => tag === "全部" || tags.has(tag));
  }

  function getFilteredReaders() {
    const query = state.query.trim().toLowerCase();
    return state.readers.filter((reader) => {
      const matchesTag = state.tag === "全部" || reader.tags.includes(state.tag);
      const haystack = [
        reader.nickname,
        reader.coordinate,
        reader.recommendation,
        ...reader.tags,
        ...reader.books.flatMap((item) => [item.title, item.author, item.quote])
      ]
        .join(" ")
        .toLowerCase();
      return matchesTag && (!query || haystack.includes(query));
    });
  }

  function rotateItems(items, offset) {
    if (!items.length) return items;
    const start = Math.abs(offset) % items.length;
    return items.slice(start).concat(items.slice(0, start));
  }

  function bindHomeEvents() {
    const heySearchInput = document.querySelector("#heySearchInput");
    if (heySearchInput) {
      heySearchInput.addEventListener("input", (event) => {
        state.query = event.target.value;
        renderHome();
        const nextInput = document.querySelector("#heySearchInput");
        nextInput.focus();
        nextInput.setSelectionRange(nextInput.value.length, nextInput.value.length);
      });
    }
    document.querySelectorAll("[data-hey-tab]").forEach((button) => {
      button.addEventListener("click", () => {
        state.tag = button.dataset.heyTab;
        renderHome();
      });
    });
    document.querySelectorAll("[data-hey-reader]").forEach((card) => {
      card.addEventListener("click", () => {
        state.activeReaderId = card.dataset.heyReader;
        renderHome();
      });
    });
    const openSelectedButton = document.querySelector("[data-open-selected]");
    if (openSelectedButton) {
      openSelectedButton.addEventListener("click", () => {
        if (state.activeReaderId) {
          window.location.hash = `#/reader/${encodeURIComponent(state.activeReaderId)}`;
        }
      });
    }
    const searchInput = document.querySelector("#searchInput");
    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        state.query = event.target.value;
        renderHome();
        const nextInput = document.querySelector("#searchInput");
        nextInput.focus();
        nextInput.setSelectionRange(nextInput.value.length, nextInput.value.length);
      });
    }
    document.querySelectorAll("[data-seed-id]").forEach((button) => {
      button.addEventListener("click", () => {
        state.activeReaderId = button.dataset.seedId;
        renderHome();
      });
    });
    document.querySelectorAll("[data-pick-reader]").forEach((button) => {
      button.addEventListener("click", () => {
        state.activeReaderId = button.dataset.pickReader;
        renderHome();
      });
    });
    const randomButton = document.querySelector("[data-draw-random]");
    if (randomButton) {
      randomButton.addEventListener("click", () => {
        const pool = state.readers.filter((reader) => reader.id !== state.activeReaderId);
        const next = pool[Math.floor(Math.random() * pool.length)] || state.readers[0];
        state.activeReaderId = next.id;
        renderHome();
      });
    }
    const card = document.querySelector("[data-open-current]");
    if (card) {
      card.addEventListener("click", (event) => {
        if (event.target.closest("[data-open-reader]")) return;
        if (!state.activeReaderId) {
          state.activeReaderId = state.readers[0] && state.readers[0].id;
          renderHome();
        }
      });
    }
  }

  function formatNumber(value) {
    return new Intl.NumberFormat("zh-CN").format(Number(value) || 0);
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function escapeAttr(value) {
    return escapeHtml(value);
  }

  function showToast(message) {
    const template = document.querySelector("#toastTemplate");
    const toast = template.content.firstElementChild.cloneNode(true);
    toast.textContent = message;
    document.body.appendChild(toast);
    window.setTimeout(() => toast.remove(), 2600);
  }

  refreshButton.addEventListener("click", async () => {
    await loadData({ force: true });
    render();
  });

  window.addEventListener("hashchange", render);
  window.addEventListener("resize", () => {
    if (state.route.name === "home") window.requestAnimationFrame(drawCaveThreads);
  });

  loadData().then(render);
})();
