const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || "127.0.0.1";
const ROOT = __dirname;
const SEED_FILE = path.join(ROOT, "data", "seed.json");
const DATA_FILE = path.join(ROOT, "data", "local.json");
const PUBLIC_DIR = path.join(ROOT, "public");
const JSON_LIMIT = 1024 * 1024;

const jsonHeaders = {
  "Content-Type": "application/json; charset=utf-8",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".webp": "image/webp"
};

function normalize(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function slugify(value) {
  const normalized = normalize(value);
  const ascii = normalized
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return ascii || `id-${Date.now().toString(36)}`;
}

function readData() {
  return JSON.parse(fs.readFileSync(fs.existsSync(DATA_FILE) ? DATA_FILE : SEED_FILE, "utf8"));
}

function writeData(data) {
  const pending = DATA_FILE + ".tmp";
  fs.writeFileSync(pending, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  fs.renameSync(pending, DATA_FILE);
}

function bookKey(book) {
  return `${normalize(book.title)}::${normalize(book.author)}`;
}

function createBookId(book, usedIds) {
  let base = slugify(`${book.title}-${book.author || "unknown"}`);
  let id = base;
  let index = 2;
  while (usedIds.has(id)) {
    id = `${base}-${index}`;
    index += 1;
  }
  usedIds.add(id);
  return id;
}

function buildIndex(data) {
  const usedIds = new Set();
  const booksByKey = new Map();
  const booksById = new Map();
  const readers = (data.readers || []).map((reader) => {
    const normalizedReader = {
      id: reader.id,
      name: reader.name,
      location: reader.location || "",
      tags: Array.isArray(reader.tags) ? reader.tags : [],
      bio: reader.bio || "",
      books: []
    };

    for (const rawBook of reader.books || []) {
      const cleanBook = {
        title: String(rawBook.title || "").trim(),
        author: String(rawBook.author || "").trim(),
        note: String(rawBook.note || "").trim()
      };
      if (!cleanBook.title) continue;

      const key = bookKey(cleanBook);
      if (!booksByKey.has(key)) {
        const id = createBookId(cleanBook, usedIds);
        const book = {
          id,
          title: cleanBook.title,
          author: cleanBook.author,
          readerIds: [],
          readers: [],
          notes: [],
          tags: []
        };
        booksByKey.set(key, book);
        booksById.set(id, book);
      }

      const indexedBook = booksByKey.get(key);
      if (!indexedBook.readerIds.includes(reader.id)) {
        indexedBook.readerIds.push(reader.id);
        indexedBook.readers.push({ id: reader.id, name: reader.name, note: cleanBook.note });
      }
      if (cleanBook.note) indexedBook.notes.push({ readerId: reader.id, note: cleanBook.note });
      indexedBook.tags = Array.from(new Set(indexedBook.tags.concat(normalizedReader.tags)));
      normalizedReader.books.push({
        id: indexedBook.id,
        title: indexedBook.title,
        author: indexedBook.author,
        note: cleanBook.note
      });
    }

    return normalizedReader;
  });

  const readersById = new Map(readers.map((reader) => [reader.id, reader]));
  const books = Array.from(booksById.values()).map((book) => {
    book.readerCount = book.readerIds.length;
    return book;
  });

  return { readers, readersById, books, booksById };
}

function sendJson(res, status, payload) {
  res.writeHead(status, jsonHeaders);
  res.end(JSON.stringify(payload));
}

function notFound(res, message = "Not found") {
  sendJson(res, 404, { error: { code: "not_found", message } });
}

function badRequest(res, message) {
  sendJson(res, 400, { error: { code: "bad_request", message } });
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > JSON_LIMIT) {
        reject(new Error("Request body is too large"));
        req.destroy();
      }
    });
    req.on("end", () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (error) {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

function compactReader(reader) {
  return {
    id: reader.id,
    name: reader.name,
    location: reader.location,
    tags: reader.tags,
    bio: reader.bio,
    bookCount: reader.books.length,
    books: reader.books
  };
}

function relatedReaders(reader, index) {
  const currentBookIds = new Set(reader.books.map((book) => book.id));
  return index.readers
    .filter((candidate) => candidate.id !== reader.id)
    .map((candidate) => {
      const commonBooks = candidate.books
        .filter((book) => currentBookIds.has(book.id))
        .map((book) => ({ id: book.id, title: book.title, author: book.author }));
      return {
        id: candidate.id,
        name: candidate.name,
        location: candidate.location,
        tags: candidate.tags,
        commonBooks,
        commonCount: commonBooks.length
      };
    })
    .filter((candidate) => candidate.commonCount > 0)
    .sort((a, b) => b.commonCount - a.commonCount || a.name.localeCompare(b.name, "zh-CN"));
}

function stats(data, index) {
  const tagCounts = new Map();
  const locationCounts = new Map();
  for (const reader of index.readers) {
    for (const tag of reader.tags) tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    locationCounts.set(reader.location, (locationCounts.get(reader.location) || 0) + 1);
  }

  return {
    readerCount: index.readers.length,
    bookCount: index.books.length,
    recommendationCount: index.readers.reduce((sum, reader) => sum + reader.books.length, 0),
    bookmarkCount: (data.bookmarks || []).length,
    submissionCount: (data.submissions || []).length,
    topTags: Array.from(tagCounts, ([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, "zh-CN")),
    locations: Array.from(locationCounts, ([location, count]) => ({ location, count })).sort((a, b) => b.count - a.count || a.location.localeCompare(b.location, "zh-CN")),
    popularBooks: index.books
      .slice()
      .sort((a, b) => b.readerCount - a.readerCount || a.title.localeCompare(b.title, "zh-CN"))
      .slice(0, 8)
      .map((book) => ({
        id: book.id,
        title: book.title,
        author: book.author,
        readerCount: book.readerCount,
        readers: book.readers
      }))
  };
}

function searchReaders(index, query, tag) {
  const q = normalize(query);
  const tagQuery = normalize(tag);
  return index.readers
    .filter((reader) => {
      const matchesTag = !tagQuery || reader.tags.some((readerTag) => normalize(readerTag) === tagQuery);
      const haystack = normalize([
        reader.name,
        reader.location,
        reader.bio,
        reader.tags.join(" "),
        reader.books.map((book) => `${book.title} ${book.author} ${book.note}`).join(" ")
      ].join(" "));
      return matchesTag && (!q || haystack.includes(q));
    })
    .map(compactReader);
}

function searchBooks(index, query) {
  const q = normalize(query);
  return index.books
    .filter((book) => {
      const haystack = normalize([
        book.title,
        book.author,
        book.tags.join(" "),
        book.notes.map((note) => note.note).join(" ")
      ].join(" "));
      return !q || haystack.includes(q);
    })
    .sort((a, b) => b.readerCount - a.readerCount || a.title.localeCompare(b.title, "zh-CN"))
    .map((book) => ({
      id: book.id,
      title: book.title,
      author: book.author,
      tags: book.tags,
      readerCount: book.readerCount,
      readers: book.readers
    }));
}

function matchReaders(index, inputBooks) {
  const terms = Array.from(new Set(inputBooks.map(normalize).filter(Boolean)));
  const matchedInputBookIds = new Set();
  const matchedInputTags = new Map();

  for (const term of terms) {
    for (const book of index.books) {
      const exact = normalize(book.id) === term || normalize(book.title) === term;
      const fuzzy = normalize(`${book.title} ${book.author}`).includes(term);
      if (exact || fuzzy) {
        matchedInputBookIds.add(book.id);
        for (const tag of book.tags) {
          matchedInputTags.set(normalize(tag), tag);
        }
      }
    }
  }

  return index.readers
    .map((reader) => {
      const commonBooks = reader.books
        .filter((book) => matchedInputBookIds.has(book.id))
        .map((book) => ({ id: book.id, title: book.title, author: book.author }));

      const keywordHits = [];
      for (const term of terms) {
        const haystack = normalize([
          reader.name,
          reader.location,
          reader.bio,
          reader.tags.join(" "),
          reader.books.map((book) => `${book.title} ${book.author} ${book.note}`).join(" ")
        ].join(" "));
        if (haystack.includes(term) && !commonBooks.some((book) => normalize(book.title) === term || normalize(book.id) === term)) {
          keywordHits.push(term);
        }
      }

      const tagHits = reader.tags.filter((tag) => matchedInputTags.has(normalize(tag)));
      const score = commonBooks.length * 100 + tagHits.length * 20 + keywordHits.length * 10;
      const inputIds = new Set(commonBooks.map((book) => book.id));
      const recommendedBooks = reader.books
        .filter((book) => !inputIds.has(book.id))
        .slice(0, 4)
        .map((book) => ({ id: book.id, title: book.title, author: book.author, note: book.note }));

      return {
        reader: compactReader(reader),
        score,
        commonBooks,
        tagHits,
        keywordHits,
        reasons: [
          commonBooks.length ? `共同书 ${commonBooks.length} 本` : "",
          tagHits.length ? `标签相近：${tagHits.join("、")}` : "",
          keywordHits.length ? `关键词命中：${keywordHits.join("、")}` : ""
        ].filter(Boolean),
        recommendedBooks
      };
    })
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score || a.reader.name.localeCompare(b.reader.name, "zh-CN"))
    .slice(0, 8);
}

function createSubmission(data, body) {
  const name = String(body.name || "").trim();
  if (!name) throw new Error("name is required");

  const books = Array.isArray(body.books) ? body.books : [];
  if (books.length === 0) throw new Error("books must include at least one item");

  const baseId = slugify(name);
  const existingIds = new Set((data.readers || []).map((reader) => reader.id));
  let id = baseId;
  let index = 2;
  while (existingIds.has(id)) {
    id = `${baseId}-${index}`;
    index += 1;
  }

  const reader = {
    id,
    name,
    location: String(body.location || "").trim(),
    tags: Array.isArray(body.tags) ? body.tags.map((tag) => String(tag).trim()).filter(Boolean) : [],
    bio: "来自用户提交的书单。",
    books: books
      .map((book) => ({
        title: typeof book === "string" ? book.trim() : String(book.title || "").trim(),
        author: typeof book === "string" ? "" : String(book.author || "").trim(),
        note: typeof book === "string" ? String(body.recommendation || "").trim() : String(book.note || "").trim()
      }))
      .filter((book) => book.title)
  };

  if (reader.books.length === 0) throw new Error("books must include valid titles");

  const submission = {
    id: `sub-${Date.now().toString(36)}`,
    createdAt: new Date().toISOString(),
    status: "pending",
    readerId: reader.id,
    name: reader.name,
    location: reader.location,
    tags: reader.tags,
    books: reader.books
  };

  data.submissions = data.submissions || [];
  data.submissions.push(submission);
  return { submission, reader };
}

async function handleApi(req, res, pathname, query) {
  const data = readData();
  const index = buildIndex(data);

  if (req.method === "GET" && pathname === "/api/stats") {
    return sendJson(res, 200, { data: stats(data, index) });
  }

  if (req.method === "GET" && pathname === "/api/readers") {
    return sendJson(res, 200, { data: searchReaders(index, query.q, query.tag) });
  }

  if (req.method === "GET" && pathname.startsWith("/api/readers/")) {
    const id = decodeURIComponent(pathname.split("/").pop());
    const reader = index.readersById.get(id);
    if (!reader) return notFound(res, "Reader not found");
    return sendJson(res, 200, { data: { ...reader, relatedReaders: relatedReaders(reader, index) } });
  }

  if (req.method === "GET" && pathname === "/api/books") {
    return sendJson(res, 200, { data: searchBooks(index, query.q) });
  }

  if (req.method === "GET" && pathname.startsWith("/api/books/")) {
    const id = decodeURIComponent(pathname.split("/").pop());
    const book = index.booksById.get(id);
    if (!book) return notFound(res, "Book not found");
    return sendJson(res, 200, { data: book });
  }

  if (req.method === "POST" && pathname === "/api/match") {
    try {
      const body = await readBody(req);
      if (!Array.isArray(body.books)) return badRequest(res, "books must be an array of strings");
      return sendJson(res, 200, { data: matchReaders(index, body.books) });
    } catch (error) {
      return badRequest(res, error.message);
    }
  }

  if (req.method === "POST" && pathname === "/api/bookmarks") {
    try {
      const body = await readBody(req);
      const bookmark = {
        id: `bm-${Date.now().toString(36)}`,
        createdAt: new Date().toISOString(),
        readerId: String(body.readerId || "").trim(),
        bookId: String(body.bookId || "").trim(),
        type: String(body.type || "save").trim(),
        note: String(body.note || "").trim()
      };
      if (!bookmark.readerId && !bookmark.bookId) return badRequest(res, "readerId or bookId is required");
      const current = readData();
      current.bookmarks = current.bookmarks || [];
      current.bookmarks.push(bookmark);
      writeData(current);
      return sendJson(res, 201, { data: bookmark });
    } catch (error) {
      return badRequest(res, error.message);
    }
  }

  if (req.method === "POST" && pathname === "/api/submissions") {
    try {
      const body = await readBody(req);
      const current = readData();
      const result = createSubmission(current, body);
      writeData(current);
      return sendJson(res, 201, { data: result });
    } catch (error) {
      return badRequest(res, error.message);
    }
  }

  return notFound(res);
}

function serveStatic(req, res, pathname) {
  let safePath = decodeURIComponent(pathname);
  if (safePath === "/") safePath = "/index.html";

  const requestedPath = path.normalize(path.join(PUBLIC_DIR, safePath));
  if (!requestedPath.startsWith(PUBLIC_DIR)) return notFound(res);

  const filePath = fs.existsSync(requestedPath) && fs.statSync(requestedPath).isDirectory()
    ? path.join(requestedPath, "index.html")
    : requestedPath;

  if (!fs.existsSync(filePath)) {
    const spaIndex = path.join(PUBLIC_DIR, "index.html");
    if (fs.existsSync(spaIndex)) {
      res.writeHead(200, { "Content-Type": mimeTypes[".html"], "Cache-Control": "no-store" });
      fs.createReadStream(spaIndex).pipe(res);
      return;
    }
    return notFound(res);
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    "Content-Type": mimeTypes[ext] || "application/octet-stream",
    "Cache-Control": "no-store"
  });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, jsonHeaders);
    res.end();
    return;
  }

  const parsed = new url.URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = parsed.pathname || "/";
  const query = Object.fromEntries(parsed.searchParams.entries());

  if (pathname.startsWith("/api/")) {
    handleApi(req, res, pathname, query).catch((error) => {
      sendJson(res, 500, { error: { code: "internal_error", message: error.message } });
    });
    return;
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    sendJson(res, 405, { error: { code: "method_not_allowed", message: "Method not allowed" } });
    return;
  }

  serveStatic(req, res, pathname);
});

if (require.main === module) {
  server.listen(PORT, HOST, () => {
    console.log(`千人万书 backend listening on http://${HOST}:${server.address().port}`);
  });
}
module.exports = server;
