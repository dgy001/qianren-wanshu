const app = getApp();

function unwrap(payload) {
  return payload && Object.prototype.hasOwnProperty.call(payload, "data") ? payload.data : payload;
}

function request(path, options = {}) {
  return new Promise((resolve, reject) => {
    wx.request({
      url: `${app.globalData.apiBase}${path}`,
      method: options.method || "GET",
      data: options.data || undefined,
      header: {
        "content-type": "application/json"
      },
      success(res) {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(unwrap(res.data));
          return;
        }
        reject(new Error((res.data && res.data.error && res.data.error.message) || "请求失败"));
      },
      fail(error) {
        reject(error);
      }
    });
  });
}

module.exports = {
  stats: () => request("/api/stats"),
  readers: (params = {}) => {
    const query = [];
    if (params.q) query.push(`q=${encodeURIComponent(params.q)}`);
    if (params.tag && params.tag !== "全部") query.push(`tag=${encodeURIComponent(params.tag)}`);
    return request(`/api/readers${query.length ? `?${query.join("&")}` : ""}`);
  },
  reader: (id) => request(`/api/readers/${encodeURIComponent(id)}`),
  books: (q = "") => request(`/api/books${q ? `?q=${encodeURIComponent(q)}` : ""}`),
  book: (id) => request(`/api/books/${encodeURIComponent(id)}`),
  match: (books) => request("/api/match", { method: "POST", data: { books } }),
  bookmark: (data) => request("/api/bookmarks", { method: "POST", data }),
  submit: (data) => request("/api/submissions", { method: "POST", data })
};
