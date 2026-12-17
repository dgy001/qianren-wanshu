const api = require("../../utils/api");

Page({
  data: {
    safeTop: 24,
    readerCount: 0,
    bookCount: 0,
    doorOpen: false
  },

  onLoad() {
    const windowInfo = this.getWindowInfo();
    this.setData({ safeTop: (windowInfo.statusBarHeight || 0) + 18 });
    this.loadStats();
  },

  async loadStats() {
    try {
      const stats = await api.stats();
      this.setData({
        readerCount: stats.readerCount || 0,
        bookCount: stats.bookCount || 0
      });
    } catch (error) {
      this.setData({ readerCount: 200, bookCount: 2000 });
    }
  },

  openGallery() {
    wx.switchTab({ url: "/pages/gallery/index" });
  },

  toggleDoor() {
    this.setData({ doorOpen: !this.data.doorOpen });
  },

  openRipple() {
    wx.switchTab({ url: "/pages/ripple/index" });
  },

  openSubmit() {
    wx.switchTab({ url: "/pages/submit/index" });
  },

  getWindowInfo() {
    if (wx.getWindowInfo) return wx.getWindowInfo();
    return wx.getSystemInfoSync ? wx.getSystemInfoSync() : { statusBarHeight: 20 };
  }
});
