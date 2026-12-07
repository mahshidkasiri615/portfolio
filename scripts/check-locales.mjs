import assert from 'node:assert/strict';
import {readdir,readFile} from 'node:fs/promises';
const folder = new URL('../messages/',import.meta.url);
const expected = ['ar','de','en','es','fa','fr','ja','ru','tr','zh'].map(locale=>locale+'.json');
assert.deepEqual((await readdir(folder)).filter(file=>file.endsWith('.json')).sort(),expected);
const read = async file => JSON.parse(await readFile(new URL(file,folder),'utf8'));
const english = await read('en.json');
function leaves(value, path = '') {
  if (typeof value === 'string') {
    assert(value.trim(), path);
    return [path];
  }
  assert(value && typeof value === 'object' && Object.keys(value).length, path);
  return Object.entries(value).flatMap(([key, child]) => leaves(child, path ? `${path}.${key}` : key));
}
const keys = leaves(english).sort();
for(const file of expected) {
  const messages = await read(file);
  assert.deepEqual(leaves(messages).sort(),keys,file);
}
console.log(keys.length+' translation keys verified for '+expected.length+' locales.');
