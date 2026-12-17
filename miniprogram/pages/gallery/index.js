const api = require("../../utils/api");

const BASE_CATEGORIES = [
  { key: "all", label: "全部" },
  { key: "自然教育", label: "自然" },
  { key: "疗愈", label: "疗愈" },
  { key: "绘本", label: "绘本" },
  { key: "社科", label: "社科" },
  { key: "教育", label: "教育" },
  { key: "文学", label: "文学" }
];

Page({
  data: {
    safeTop: 24,
    readers: [],
    filteredReaders: [],
    stageReaders: [],
    sharedBooks: [],
    categoryTabs: [],
    activeCategory: "all",
    q: "",
    countText: "",
    sectionTitle: "连接推荐",
    sectionCount: "8 位书单主人",
    selectedReader: null,
    selectedReaderId: "",
    windowIndex: 0,
    toyOffset: 0
  },

  onLoad() {
    const windowInfo = this.getWindowInfo();
    this.setData({ safeTop: (windowInfo.statusBarHeight || 0) + 18 });
    this.load();
  },

  onPullDownRefresh() {
    this.load().finally(() => wx.stopPullDownRefresh());
  },

  async load() {
    wx.showNavigationBarLoading();
    try {
      const [stats, readers] = await Promise.all([api.stats(), api.readers()]);
      const normalized = this.normalizeReaders(readers || []);
      this.setData({
        readers: normalized,
        categoryTabs: this.buildCategoryTabs("all", normalized),
        activeCategory: "all",
        countText: `${stats.readerCount || normalized.length} 位书单主人`
      });
      this.applyFilters();
    } catch (error) {
      wx.showToast({ title: "数据加载失败", icon: "none" });
    } finally {
      wx.hideNavigationBarLoading();
    }
  },

  normalizeReaders(readers) {
    const bookCounts = new Map();
    const normalized = readers.map((reader, index) => ({
      ...reader,
      books: Array.isArray(reader.books) ? reader.books : [],
      tags: Array.isArray(reader.tags) ? reader.tags : [],
      delay: Math.min(index * 45, 360)
    }));

    normalized.forEach((reader) => {
      reader.books.forEach((book) => {
        bookCounts.set(book.id, (bookCounts.get(book.id) || 0) + 1);
      });
    });

    normalized.forEach((reader) => {
      reader.firstBook = reader.books[0] || { id: "", title: "未命名书籍" };
      reader.bookCount = reader.books.length;
      reader.tagText = reader.tags.slice(0, 2).join(" / ") || reader.location || "十本书，一位主人";
      reader.connectionCount = reader.books.reduce((sum, book) => sum + Math.max(0, (bookCounts.get(book.id) || 1) - 1), 0);
      reader.displayBooks = reader.books.slice(0, 3).map((book, bookIndex) => ({
        ...book,
        tone: `tone-${bookIndex % 5}`,
        spineHeight: 108 + (bookIndex % 3) * 22
      }));
    });

    return normalized
      .sort((a, b) => {
        return b.connectionCount - a.connectionCount || String(a.name || "").localeCompare(String(b.name || ""), "zh-CN");
      })
      .map((reader, index) => ({
        ...reader,
        order: String(index + 1).padStart(2, "0"),
        fieldClass: `field-${(index % 8) + 1}`,
        delay: Math.min(index * 45, 360)
      }));
  },

  buildCategoryTabs(activeCategory, readers) {
    const tagSet = new Set();
    readers.forEach((reader) => reader.tags.forEach((tag) => tagSet.add(tag)));
    return BASE_CATEGORIES
      .filter((item) => item.key === "all" || tagSet.has(item.key))
      .map((item) => ({ ...item, active: item.key === activeCategory }));
  },

  onSearchInput(event) {
    this.setData({ q: event.detail.value || "" });
    this.applyFilters();
  },

  onCategoryTap(event) {
    const activeCategory = event.currentTarget.dataset.key || "all";
    this.setData({
      activeCategory,
      categoryTabs: this.buildCategoryTabs(activeCategory, this.data.readers)
    });
    this.applyFilters();
  },

  applyFilters() {
    const q = (this.data.q || "").trim().toLowerCase();
    const activeCategory = this.data.activeCategory;
    const matchedReaders = this.rotateItems(this.data.readers.filter((reader) => {
      const categoryMatch = activeCategory === "all" || reader.tags.includes(activeCategory);
      const haystack = [
        reader.name,
        reader.location,
        reader.bio,
        reader.tags.join(" "),
        reader.books.map((book) => `${book.title} ${book.author} ${book.note}`).join(" ")
      ].join(" ").toLowerCase();
      return categoryMatch && (!q || haystack.includes(q));
    }), this.data.toyOffset);
    const isCurated = !q && activeCategory === "all";
    const filteredReaders = isCurated ? matchedReaders.slice(0, 8) : matchedReaders;
    const sharedBooks = this.buildSharedBooks(this.data.readers);
    const selectedReader = filteredReaders.find((reader) => reader.id === this.data.selectedReaderId) || null;
    this.setData({
      filteredReaders,
      stageReaders: filteredReaders.slice(0, 8),
      sharedBooks,
      selectedReader,
      sectionTitle: isCurated ? "连接推荐" : "匹配结果",
      sectionCount: `${filteredReaders.length} 位书单主人`
    });
  },

  buildSharedBooks(readers) {
    const map = new Map();
    readers.forEach((reader) => {
      reader.books.forEach((book) => {
        const id = book.id || book.title;
        if (!map.has(id)) {
          map.set(id, { ...book, id, count: 0 });
        }
        map.get(id).count += 1;
      });
    });
    return Array.from(map.values())
      .filter((book) => book.count > 1)
      .sort((a, b) => b.count - a.count)
      .slice(0, 8)
      .map((book, index) => ({ ...book, tone: `tone-${index % 5}` }));
  },

  shuffleReaders() {
    this.setData({ toyOffset: this.data.toyOffset + 1, selectedReader: null, selectedReaderId: "" });
    this.applyFilters();
  },

  selectReader(event) {
    const selectedReaderId = event.currentTarget.dataset.id || "";
    const selectedReader = this.data.readers.find((reader) => reader.id === selectedReaderId) || null;
    this.setData({ selectedReaderId, selectedReader });
  },

  closeDrawer() {
    this.setData({ selectedReader: null, selectedReaderId: "" });
  },

  onWindowChange(event) {
    this.setData({ windowIndex: event.detail.current || 0 });
  },

  switchWindow(event) {
    this.setData({ windowIndex: Number(event.currentTarget.dataset.index || 0) });
  },

  rotateItems(items, offset) {
    if (!items.length) return items;
    const start = Math.abs(offset) % items.length;
    return items.slice(start).concat(items.slice(0, start));
  },

  openReader(event) {
    wx.navigateTo({
      url: `/pages/reader/index?id=${encodeURIComponent(event.currentTarget.dataset.id)}`
    });
  },

  openBook(event) {
    const id = event.currentTarget.dataset.id;
    if (!id) return;
    wx.navigateTo({
      url: `/pages/book/index?id=${encodeURIComponent(id)}`
    });
  },

  getWindowInfo() {
    if (wx.getWindowInfo) return wx.getWindowInfo();
    return wx.getSystemInfoSync ? wx.getSystemInfoSync() : { statusBarHeight: 20 };
  }
});
