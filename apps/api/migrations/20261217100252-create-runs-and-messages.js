'use strict';

const {readFile} = require('node:fs/promises');
const {join} = require('node:path');

async function runSql(db, direction) {
  const file = join(__dirname, 'sqls', `20261217100252-create-runs-and-messages-${direction}.sql`);
  await db.runSql(await readFile(file, 'utf8'));
}

exports.up = db => runSql(db, 'up');
exports.down = db => runSql(db, 'down');
exports._meta = {version: 1};
