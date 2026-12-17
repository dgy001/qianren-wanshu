const api = require("../../utils/api");

Page({
  data: {
    book: {
      tags: [],
      notes: [],
      readers: []
    }
  },

  onLoad(options) {
    this.id = decodeURIComponent(options.id || "");
    this.load();
  },

  async load() {
    try {
      const book = await api.book(this.id);
      this.setData({ book });
      wx.setNavigationBarTitle({ title: book.title || "书籍交汇" });
    } catch (error) {
      wx.showToast({ title: "书籍不存在", icon: "none" });
    }
  },

  openReader(event) {
    wx.navigateTo({
      url: `/pages/reader/index?id=${encodeURIComponent(event.currentTarget.dataset.id)}`
    });
  }
});
