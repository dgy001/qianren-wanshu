const api = require("../../utils/api");

Page({
  data: {
    reader: {
      books: [],
      tags: []
    },
    related: []
  },

  onLoad(options) {
    this.id = decodeURIComponent(options.id || "");
    this.load();
  },

  async load() {
    try {
      const reader = await api.reader(this.id);
      this.setData({
        reader,
        related: reader.relatedReaders || []
      });
      wx.setNavigationBarTitle({ title: reader.name || "书单主人" });
    } catch (error) {
      wx.showToast({ title: "书格不存在", icon: "none" });
    }
  },

  openBook(event) {
    wx.navigateTo({
      url: `/pages/book/index?id=${encodeURIComponent(event.currentTarget.dataset.id)}`
    });
  },

  openReader(event) {
    wx.navigateTo({
      url: `/pages/reader/index?id=${encodeURIComponent(event.currentTarget.dataset.id)}`
    });
  },

  async sendBookmark() {
    const reader = this.data.reader;
    const firstBook = reader && reader.books && reader.books[0];
    try {
      await api.bookmark({
        readerId: reader.id,
        bookId: firstBook ? firstBook.id : "",
        type: "想听你讲这本",
        note: ""
      });
      wx.showToast({ title: "书签已递出", icon: "success" });
    } catch (error) {
      wx.showToast({ title: "暂时无法递出", icon: "none" });
    }
  }
});
