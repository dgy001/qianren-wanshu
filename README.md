# 千人万书 · Qianren Wanshu

A small social library organized around readers. Explore a shelf, follow a book to another reader, then compare where the two shelves overlap.

## 用一本书找下一位读者

使用 Node.js 18 或更新版本，进入仓库目录后运行

```sh
node server.js
```

打开 [127.0.0.1:3000](http://127.0.0.1:3000/)，选择「开始连接」进入书格，再通过「看共读」找到其他读过同一本书的人。网页原型只依赖 Node.js 内置模块。

## Data and checks

- [Seed catalog](data/seed.json) is the read-only starting point. The first bookmark or submission creates `data/local.json`. Later writes replace only that local file.
- Move `data/local.json` aside with the server stopped to return to the seed. Keep private contributions outside Git.
- [Web client](public/) and [WeChat Mini Program](miniprogram/) are separate clients. The browser needs no WeChat setup.
- Run `node --test tests/*.test.cjs` to check reader and book endpoints, invalid requests and persistence in an isolated temporary directory.

The server is intended for local experiments. Do not expose an unauthenticated prototype to real reader data.
