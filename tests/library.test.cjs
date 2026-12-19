const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { once } = require('node:events');

test('catalog endpoints and local contributions', async t => {
  const root = fs.mkdtempSync(join(tmpdir(), 'library-test-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(join(root, 'data'));
  fs.copyFileSync('server.js', join(root, 'server.js'));
  const seed = join(root, 'data/seed.json');
  fs.copyFileSync('data/seed.json', seed);
  const before = fs.readFileSync(seed, 'utf8');
  const server = require(join(root, 'server.js'));
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => server.close());
  const request = (path, body) => fetch('http://127.0.0.1:' + server.address().port + '/api/' + path,
    body ? { method: 'POST', body: JSON.stringify(body), headers: {'content-type': 'application/json'} } : {});
  const get = async path => (await (await request(path)).json()).data;
  const stats = await get('stats');
  const readers = await get('readers');
  assert.equal(readers.length, stats.readerCount);
  assert.equal((await get('books')).length, stats.bookCount);
  assert.equal((await request('readers/does-not-exist')).status, 404);
  assert.equal((await request('bookmarks', {})).status, 400);
  assert.equal((await request('match', { books: 1 })).status, 400);
  assert.equal(fs.existsSync(join(root, 'data/local.json')), false);
  const replies = await Promise.all(['first', 'second'].map(note =>
    request('bookmarks', { readerId: readers[0].id, note })));
  assert.deepEqual(replies.map(r => r.status), [201, 201]);
  assert.equal((await get('stats')).bookmarkCount, stats.bookmarkCount + 2);
  assert.equal(fs.readFileSync(seed, 'utf8'), before);
  assert.ok(fs.existsSync(join(root, 'data/local.json')));
});
