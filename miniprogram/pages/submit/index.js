const api = require("../../utils/api");

const DRAFT_KEY = "qrws-submission-draft";

Page({
  data: {
    name: "",
    location: "",
    tagsText: "",
    note: "",
    books: Array.from({ length: 10 }, () => ""),
    filledCount: 0
  },

  onLoad() {
    const draft = wx.getStorageSync(DRAFT_KEY);
    if (draft) {
      this.setData(draft);
      this.updateFilledCount();
    }
  },

  onFieldInput(event) {
    this.setData({ [event.currentTarget.dataset.field]: event.detail.value });
    this.autoSave();
  },

  onBookInput(event) {
    const index = event.currentTarget.dataset.index;
    const books = this.data.books.slice();
    books[index] = event.detail.value;
    this.setData({ books });
    this.updateFilledCount();
    this.autoSave();
  },

  updateFilledCount() {
    this.setData({
      filledCount: this.data.books.filter((item) => item.trim()).length
    });
  },

  snapshot() {
    return {
      name: this.data.name,
      location: this.data.location,
      tagsText: this.data.tagsText,
      note: this.data.note,
      books: this.data.books,
      filledCount: this.data.filledCount
    };
  },

  autoSave() {
    wx.setStorageSync(DRAFT_KEY, this.snapshot());
  },

  saveDraft() {
    this.autoSave();
    wx.showToast({ title: "草稿已保存", icon: "success" });
  },

  async submit() {
    const books = this.data.books.map((item) => item.trim()).filter(Boolean);
    if (!this.data.name.trim()) {
      wx.showToast({ title: "请填写书格名", icon: "none" });
      return;
    }
    if (books.length !== 10) {
      wx.showToast({ title: "请完整填写 10 本书", icon: "none" });
      return;
    }
    if (!this.data.note.trim()) {
      wx.showToast({ title: "请填写推荐语", icon: "none" });
      return;
    }
    wx.showLoading({ title: "提交中" });
    try {
      await api.submit({
        name: this.data.name.trim(),
        location: this.data.location.trim(),
        tags: this.data.tagsText.split(/[，,、\s]+/).map((tag) => tag.trim()).filter(Boolean),
        recommendation: this.data.note.trim(),
        books: books.map((title) => ({ title, author: "", note: this.data.note.trim() }))
      });
      wx.removeStorageSync(DRAFT_KEY);
      this.setData({
        name: "",
        location: "",
        tagsText: "",
        note: "",
        books: Array.from({ length: 10 }, () => ""),
        filledCount: 0
      });
      wx.showToast({ title: "已提交审核", icon: "success" });
    } catch (error) {
      wx.showToast({ title: "提交失败", icon: "none" });
    } finally {
      wx.hideLoading();
    }
  }
});
