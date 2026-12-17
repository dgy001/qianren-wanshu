const api = require("../../utils/api");

Page({
  data: {
    books: ["", "", ""],
    sameReaders: [],
    nearby: [],
    windowBooks: []
  },

  onBookInput(event) {
    const index = event.currentTarget.dataset.index;
    const books = this.data.books.slice();
    books[index] = event.detail.value;
    this.setData({ books });
  },

  addBook() {
    if (this.data.books.length >= 10) return;
    this.setData({ books: this.data.books.concat("") });
  },

  removeBook() {
    if (this.data.books.length <= 3) return;
    this.setData({ books: this.data.books.slice(0, -1) });
  },

  async submit() {
    const books = this.data.books.map((item) => item.trim()).filter(Boolean);
    if (books.length < 3) {
      wx.showToast({ title: "至少填写 3 本书", icon: "none" });
      return;
    }
    wx.showLoading({ title: "匹配中" });
    try {
      const matches = await api.match(books);
      const sameReaders = [];
      const nearby = [];
      const windowBooks = [];
      (matches || []).forEach((match) => {
        const reader = match.reader || {};
        const commonBook = match.commonBooks && match.commonBooks[0];
        if (commonBook) {
          sameReaders.push({
            id: reader.id,
            name: reader.name,
            meta: `共同读过《${commonBook.title}》`,
            text: (match.reasons || []).join(" / ")
          });
        }
        nearby.push({
          id: reader.id,
          name: reader.name,
          meta: (match.reasons || []).join(" / "),
          text: reader.bio || ""
        });
        (match.recommendedBooks || []).slice(0, 2).forEach((book) => {
          windowBooks.push({ ...book, source: reader.name });
        });
      });
      this.setData({
        sameReaders,
        nearby,
        windowBooks: windowBooks.slice(0, 8)
      });
      wx.pageScrollTo({ scrollTop: 420, duration: 220 });
    } catch (error) {
      wx.showToast({ title: "匹配失败", icon: "none" });
    } finally {
      wx.hideLoading();
    }
  },

  openReader(event) {
    wx.navigateTo({
      url: `/pages/reader/index?id=${encodeURIComponent(event.currentTarget.dataset.id)}`
    });
  },

  openBook(event) {
    wx.navigateTo({
      url: `/pages/book/index?id=${encodeURIComponent(event.currentTarget.dataset.id)}`
    });
  }
});
