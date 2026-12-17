(function () {
  "use strict";

  var MATCH_MIN = 3;
  var MATCH_MAX = 10;
  var SUBMISSION_COUNT = 10;
  var DRAFT_KEY = "qrws:submission-draft:v1";
  var BOOKMARK_TYPES = ["我也读过", "推荐语打动我", "想听你讲这本"];

  function byTag(tag, props, children) {
    var node = document.createElement(tag);
    props = props || {};
    Object.keys(props).forEach(function (key) {
      if (key === "className") node.className = props[key];
      else if (key === "text") node.textContent = props[key];
      else if (key === "html") node.innerHTML = props[key];
      else if (key.indexOf("on") === 0 && typeof props[key] === "function") {
        node.addEventListener(key.slice(2).toLowerCase(), props[key]);
      } else if (props[key] !== null && props[key] !== undefined) {
        node.setAttribute(key, props[key]);
      }
    });
    (children || []).forEach(function (child) {
      if (child === null || child === undefined) return;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return node;
  }

  function clear(container) {
    if (!container) throw new Error("QRWSParticipation: container is required.");
    container.innerHTML = "";
    container.classList.add("qrws-participation");
  }

  function escapeText(value) {
    return String(value == null ? "" : value).trim();
  }

  function parseTags(value) {
    return escapeText(value)
      .split(/[,\s，、]+/)
      .map(function (tag) {
        return tag.trim();
      })
      .filter(Boolean)
      .slice(0, 8);
  }

  function setStatus(target, message, tone) {
    target.textContent = message || "";
    target.className = "qrws-status" + (tone ? " is-" + tone : "");
    target.hidden = !message;
  }

  function postJSON(url, payload) {
    return fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      credentials: "same-origin"
    }).then(function (response) {
      return response.text().then(function (text) {
        var data = {};
        try {
          data = text ? JSON.parse(text) : {};
        } catch (error) {
          data = { message: text };
        }
        if (!response.ok) {
          var error = new Error(data.message || (data.error && data.error.message) || data.error || "提交失败，请稍后重试。");
          error.data = data;
          throw error;
        }
        return data && Object.prototype.hasOwnProperty.call(data, "data") ? data.data : data;
      });
    });
  }

  function makePanel(title, body, action) {
    var header = byTag("div", { className: "qrws-panel__header" }, [
      byTag("h3", { text: title })
    ]);
    if (action) header.appendChild(action);
    return byTag("section", { className: "qrws-panel" }, [header, body]);
  }

  function makeEmpty(message) {
    return byTag("div", { className: "qrws-empty", text: message });
  }

  function makePrivacyNote(text) {
    return byTag("p", {
      className: "qrws-privacy",
      text: text || "仅提交必要信息；公开展示前会隐藏联系方式和可识别个人身份的内容。"
    });
  }

  function makeBookRow(index, value, placeholder) {
    var input = byTag("input", {
      className: "qrws-input",
      type: "text",
      value: value || "",
      maxlength: "80",
      autocomplete: "off",
      inputmode: "text",
      placeholder: placeholder || "书名 / 作者"
    });
    var label = byTag("label", { className: "qrws-field qrws-book-row" }, [
      byTag("span", { className: "qrws-book-row__index", text: String(index + 1) }),
      input
    ]);
    label.input = input;
    return label;
  }

  function readBookInputs(inputs) {
    return inputs.map(function (input) {
      return escapeText(input.value);
    }).filter(Boolean);
  }

  function normalizeList(data, keys) {
    for (var i = 0; i < keys.length; i += 1) {
      if (Array.isArray(data && data[keys[i]])) return data[keys[i]];
    }
    return [];
  }

  function renderMatchResults(target, data) {
    target.innerHTML = "";
    var payload = Array.isArray(data) ? {
      sameReaders: data.filter(function (item) {
        return item.commonBooks && item.commonBooks.length;
      }),
      nearbyShelves: data,
      windowLists: data.reduce(function (books, item) {
        return books.concat((item.recommendedBooks || []).map(function (book) {
          return Object.assign({ source: item.reader && item.reader.name }, book);
        }));
      }, [])
    } : data;
    var sameReaders = normalizeList(payload, ["sameReaders", "sameBookReaders", "readers"]);
    var nearbyShelves = normalizeList(payload, ["nearbyShelves", "neighborShelves", "shelves"]);
    var windowLists = normalizeList(payload, ["windowLists", "openWindowLists", "recommendations"]);

    target.appendChild(renderCards("同书之人", sameReaders, function (item) {
      var reader = item.reader || item;
      var commonBook = item.commonBooks && item.commonBooks[0];
      return {
        title: reader.name || item.readerName || item.readerId || "匿名读者",
        meta: commonBook ? "共同读过《" + commonBook.title + "》" : item.sharedBook || item.book || item.reason || "与你有重合阅读",
        text: (item.reasons && item.reasons.join("；")) || item.note || item.recommendation || ""
      };
    }));

    target.appendChild(renderCards("邻近书格", nearbyShelves, function (item) {
      var reader = item.reader || item;
      return {
        title: reader.name || item.title || item.shelfName || item.readerName || "相近书格",
        meta: Array.isArray(item.reasons) ? item.reasons.join(" / ") : Array.isArray(item.books) ? item.books.slice(0, 3).join(" / ") : item.tags || item.reason || "",
        text: reader.bio || item.note || item.description || ""
      };
    }));

    target.appendChild(renderCards("开窗书单", windowLists, function (item) {
      return {
        title: item.title || item.book || "推荐书目",
        meta: item.author || item.source || item.reason || "",
        text: item.note || item.recommendation || item.description || ""
      };
    }));
  }

  function renderCards(title, items, mapItem) {
    var list = byTag("div", { className: "qrws-card-grid" });
    if (!items.length) {
      list.appendChild(makeEmpty("暂时没有匹配结果，换几本书再试试。"));
    } else {
      items.slice(0, 6).forEach(function (item) {
        var view = mapItem(item || {});
        list.appendChild(byTag("article", { className: "qrws-result-card" }, [
          byTag("h4", { text: view.title }),
          view.meta ? byTag("p", { className: "qrws-result-card__meta", text: view.meta }) : null,
          view.text ? byTag("p", { text: view.text }) : null
        ]));
      });
    }
    return makePanel(title, list);
  }

  function renderMatch(container) {
    clear(container);
    var inputs = [];
    var form = byTag("form", { className: "qrws-form", novalidate: "novalidate" });
    var bookList = byTag("div", { className: "qrws-book-list" });
    var result = byTag("div", { className: "qrws-results", "aria-live": "polite" });
    var status = byTag("p", { className: "qrws-status", hidden: "hidden" });

    function addRow(value) {
      if (inputs.length >= MATCH_MAX) return;
      var row = makeBookRow(inputs.length, value, "输入一本你读过或正在读的书");
      inputs.push(row.input);
      bookList.appendChild(row);
      updateControls();
    }

    function removeRow() {
      if (inputs.length <= MATCH_MIN) return;
      inputs.pop();
      bookList.removeChild(bookList.lastElementChild);
      updateControls();
    }

    var addButton = byTag("button", {
      className: "qrws-button qrws-button--ghost",
      type: "button",
      text: "加一本",
      onclick: function () {
        addRow("");
      }
    });
    var removeButton = byTag("button", { className: "qrws-button qrws-button--ghost", type: "button", text: "少一本", onclick: removeRow });
    var submit = byTag("button", { className: "qrws-button", type: "submit", text: "寻找阅读缘分" });

    function updateControls() {
      addButton.disabled = inputs.length >= MATCH_MAX;
      removeButton.disabled = inputs.length <= MATCH_MIN;
    }

    for (var i = 0; i < MATCH_MIN; i += 1) addRow("");

    form.appendChild(byTag("header", { className: "qrws-module-head" }, [
      byTag("h2", { text: "阅读缘分" }),
      byTag("p", { text: "输入 3-10 本书，系统会寻找同书之人、邻近书格和可继续打开的书单。" })
    ]));
    form.appendChild(bookList);
    form.appendChild(byTag("div", { className: "qrws-actions" }, [addButton, removeButton, submit]));
    form.appendChild(makePrivacyNote("只用书名做匹配，不会公开你的输入；结果中的读者信息由后端按隐私规则返回。"));
    form.appendChild(status);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var books = readBookInputs(inputs);
      if (books.length < MATCH_MIN) {
        setStatus(status, "至少需要填写 3 本书。", "error");
        return;
      }
      submit.disabled = true;
      setStatus(status, "正在寻找匹配...", "pending");
      postJSON("/api/match", { books: books }).then(function (data) {
        setStatus(status, "匹配完成。", "success");
        renderMatchResults(result, data || {});
      }).catch(function (error) {
        setStatus(status, error.message, "error");
        result.innerHTML = "";
        result.appendChild(makeEmpty("当前无法获取匹配结果。请保留书单，稍后再试。"));
      }).finally(function () {
        submit.disabled = false;
      });
    });

    container.appendChild(form);
    container.appendChild(result);
  }

  function renderBookmark(container, context) {
    clear(container);
    context = context || {};
    var status = byTag("p", { className: "qrws-status", hidden: "hidden" });
    var note = byTag("textarea", {
      className: "qrws-textarea",
      rows: "4",
      maxlength: "240",
      placeholder: "写一句轻量回应，可留空"
    });
    var selectedType = BOOKMARK_TYPES[0];
    var typeButtons = byTag("div", { className: "qrws-segmented", role: "radiogroup", "aria-label": "递书签类型" });

    BOOKMARK_TYPES.forEach(function (type) {
      var button = byTag("button", {
        className: "qrws-segmented__button" + (type === selectedType ? " is-active" : ""),
        type: "button",
        role: "radio",
        "aria-checked": type === selectedType ? "true" : "false",
        text: type,
        onclick: function () {
          selectedType = type;
          Array.prototype.forEach.call(typeButtons.children, function (child) {
            var active = child.textContent === selectedType;
            child.classList.toggle("is-active", active);
            child.setAttribute("aria-checked", active ? "true" : "false");
          });
        }
      });
      typeButtons.appendChild(button);
    });

    var form = byTag("form", { className: "qrws-form qrws-form--compact", novalidate: "novalidate" }, [
      byTag("header", { className: "qrws-module-head" }, [
        byTag("h2", { text: "递书签" }),
        byTag("p", { text: "围绕这位读者或这本书发送一次轻连接，不直接暴露联系方式。" })
      ]),
      byTag("div", { className: "qrws-context" }, [
        byTag("span", { text: context.readerName || context.readerId || "目标读者" }),
        byTag("span", { text: context.bookTitle || context.bookId || "相关书目" })
      ]),
      typeButtons,
      byTag("label", { className: "qrws-field" }, [
        byTag("span", { text: "补充一句" }),
        note
      ]),
      makePrivacyNote("书签会先进入系统记录；是否进一步互通由双方选择。"),
      byTag("div", { className: "qrws-actions" }, [
        byTag("button", { className: "qrws-button", type: "submit", text: "递出书签" })
      ]),
      status
    ]);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var button = form.querySelector("button[type=submit]");
      var payload = {
        readerId: context.readerId || "",
        bookId: context.bookId || "",
        type: selectedType,
        note: escapeText(note.value)
      };
      if (!payload.readerId && !payload.bookId) {
        setStatus(status, "缺少 readerId 或 bookId，无法递出书签。", "error");
        return;
      }
      button.disabled = true;
      setStatus(status, "正在递出...", "pending");
      postJSON("/api/bookmarks", payload).then(function () {
        note.value = "";
        setStatus(status, "书签已递出。", "success");
      }).catch(function (error) {
        setStatus(status, error.message, "error");
      }).finally(function () {
        button.disabled = false;
      });
    });

    container.appendChild(form);
  }

  function loadDraft() {
    try {
      return JSON.parse(localStorage.getItem(DRAFT_KEY) || "{}");
    } catch (error) {
      return {};
    }
  }

  function saveDraft(draft) {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  }

  function renderSubmission(container) {
    clear(container);
    var draft = loadDraft();
    var inputs = [];
    var status = byTag("p", { className: "qrws-status", hidden: "hidden" });
    var form = byTag("form", { className: "qrws-form", novalidate: "novalidate" });
    var bookList = byTag("div", { className: "qrws-book-list qrws-book-list--fixed" });
    var name = byTag("input", {
      className: "qrws-input",
      type: "text",
      maxlength: "40",
      placeholder: "你的昵称或书格名"
    });
    var location = byTag("input", {
      className: "qrws-input",
      type: "text",
      maxlength: "60",
      placeholder: "例如：杭州 良渚"
    });
    var recommendation = byTag("textarea", {
      className: "qrws-textarea",
      rows: "5",
      maxlength: "600",
      placeholder: "写给后来者的一段推荐语"
    });
    var tags = byTag("input", {
      className: "qrws-input",
      type: "text",
      maxlength: "120",
      placeholder: "例如：文学 女性写作 城市 漫游"
    });

    for (var i = 0; i < SUBMISSION_COUNT; i += 1) {
      var row = makeBookRow(i, draft.books && draft.books[i], i === 0 ? "第 1 本代表书" : "书名 / 作者");
      inputs.push(row.input);
      bookList.appendChild(row);
    }
    name.value = draft.name || "";
    location.value = draft.location || "";
    recommendation.value = draft.recommendation || "";
    tags.value = (draft.tags || []).join(" ");

    function snapshot() {
      return {
        name: escapeText(name.value),
        location: escapeText(location.value),
        books: inputs.map(function (input) {
          var title = escapeText(input.value);
          return { title: title, author: "", note: escapeText(recommendation.value) };
        }),
        recommendation: escapeText(recommendation.value),
        tags: parseTags(tags.value)
      };
    }

    function persistQuietly() {
      saveDraft(snapshot());
      setStatus(status, "草稿已保存到本机。", "success");
    }

    var saveButton = byTag("button", {
      className: "qrws-button qrws-button--ghost",
      type: "button",
      text: "保存草稿",
      onclick: persistQuietly
    });
    var clearButton = byTag("button", {
      className: "qrws-button qrws-button--ghost",
      type: "button",
      text: "清空草稿",
      onclick: function () {
        inputs.forEach(function (input) {
          input.value = "";
        });
        recommendation.value = "";
        tags.value = "";
        localStorage.removeItem(DRAFT_KEY);
        setStatus(status, "草稿已清空。", "success");
      }
    });
    var submit = byTag("button", { className: "qrws-button", type: "submit", text: "提交审核" });

    form.appendChild(byTag("header", { className: "qrws-module-head" }, [
      byTag("h2", { text: "我的书格" }),
      byTag("p", { text: "提交 10 本书、推荐语和标签，审核通过后进入公共书格。" })
    ]));
    form.appendChild(byTag("div", { className: "qrws-grid-2" }, [
      byTag("label", { className: "qrws-field" }, [
        byTag("span", { text: "书格名" }),
        name
      ]),
      byTag("label", { className: "qrws-field" }, [
        byTag("span", { text: "坐标" }),
        location
      ])
    ]));
    form.appendChild(makePanel("10 本书", bookList));
    form.appendChild(byTag("div", { className: "qrws-grid-2" }, [
      byTag("label", { className: "qrws-field" }, [
        byTag("span", { text: "推荐语" }),
        recommendation
      ]),
      byTag("label", { className: "qrws-field" }, [
        byTag("span", { text: "标签" }),
        tags
      ])
    ]));
    form.appendChild(makePrivacyNote("草稿只保存在当前浏览器；提交审核前请避免写入手机号、邮箱、住址等敏感信息。"));
    form.appendChild(byTag("div", { className: "qrws-actions" }, [saveButton, clearButton, submit]));
    form.appendChild(status);

    form.addEventListener("input", function () {
      saveDraft(snapshot());
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var payload = snapshot();
      var filledBooks = payload.books.filter(function (book) {
        return book.title;
      });
      if (!payload.name) {
        setStatus(status, "请填写书格名。", "error");
        return;
      }
      if (filledBooks.length !== SUBMISSION_COUNT) {
        setStatus(status, "请完整填写 10 本书。", "error");
        return;
      }
      if (!payload.recommendation) {
        setStatus(status, "请填写推荐语。", "error");
        return;
      }
      payload.books = filledBooks;
      submit.disabled = true;
      setStatus(status, "正在提交审核...", "pending");
      postJSON("/api/submissions", payload).then(function () {
        localStorage.removeItem(DRAFT_KEY);
        setStatus(status, "已提交审核，感谢递出你的书格。", "success");
      }).catch(function (error) {
        saveDraft(snapshot());
        setStatus(status, error.message, "error");
      }).finally(function () {
        submit.disabled = false;
      });
    });

    container.appendChild(form);
  }

  window.QRWSParticipation = {
    renderMatch: renderMatch,
    renderBookmark: renderBookmark,
    renderSubmission: renderSubmission
  };
})();
