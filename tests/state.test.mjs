import test from 'node:test'
import assert from 'node:assert/strict'
import {cacheSet, cacheGet, cacheStats} from '../app/lib/metadata/cache.ts'

test('evict least recently used entries without extending TTL on access', t => {
  const clock = t.mock.method(Date, 'now', () => 0)
  for (let i = 0; i < 512; i++) cacheSet(String(i), {title:String(i)})
  clock.mock.mockImplementation(() => 100)
  assert.equal(cacheGet('0').title, '0')
  cacheSet('new', {title:'new'})
  assert.equal(cacheStats().size, 512)
  assert.equal(cacheGet('1'), null)
  assert.equal(cacheGet('0').title, '0')
  clock.mock.mockImplementation(() => 86400000)
  assert.equal(cacheGet('0'), null)
  assert.equal(cacheGet('new').title, 'new')
})
