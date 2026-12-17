const api = require("../../utils/api");

Page({
  data: {
    safeTop: 24,
    sharedCount: 0,
    ringBooks: [],
    sourceBooks: [],
    listBooks: [],
    toyOffset: 0,
    burstClass: "burst-0"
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
      const books = await api.books();
      const shared = (books || []).filter((book) => (book.readerCount || 0) > 1);
      const source = (shared.length ? shared : books || []).slice(0, 7);
      const ringBooks = source.map((book, index) => ({
        ...book,
        shortTitle: String(book.title || "未命名").slice(0, 8),
        readerCount: book.readerCount || 1,
        readerNames: this.readerNames(book),
        delay: index * 90
      }));
      this.setData({
        sharedCount: shared.length || ringBooks.length,
        sourceBooks: ringBooks,
        ringBooks: this.rotateItems(ringBooks, this.data.toyOffset),
        listBooks: ringBooks.slice(0, 5)
      });
    } catch (error) {
      wx.showToast({ title: "数据加载失败", icon: "none" });
    } finally {
      wx.hideNavigationBarLoading();
    }
  },

  readerNames(book) {
    const readers = Array.isArray(book.readers) ? book.readers : [];
    return readers.map((reader) => reader.name || reader.nickname).filter(Boolean).slice(0, 3).join(" / ") || "等待推荐人";
  },

  scatterRipple() {
    const toyOffset = this.data.toyOffset + 1;
    const ringBooks = this.rotateItems(this.data.sourceBooks, toyOffset);
    this.setData({
      toyOffset,
      burstClass: `burst-${toyOffset % 3}`,
      ringBooks,
      listBooks: ringBooks.slice(0, 5)
    });
  },

  rotateItems(items, offset) {
    if (!items.length) return items;
    const start = Math.abs(offset) % items.length;
    return items.slice(start).concat(items.slice(0, start));
  },

  openBook(event) {
    wx.navigateTo({
      url: `/pages/book/index?id=${encodeURIComponent(event.currentTarget.dataset.id)}`
    });
  },

  openMatch() {
    wx.navigateTo({ url: "/pages/match/index" });
  },

  getWindowInfo() {
    if (wx.getWindowInfo) return wx.getWindowInfo();
    return wx.getSystemInfoSync ? wx.getSystemInfoSync() : { statusBarHeight: 20 };
  }
});
