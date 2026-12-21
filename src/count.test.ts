import {test} from 'node:test'
import assert from 'node:assert/strict'
import {count, countCaseInsensitive} from './count.ts'

test('empty', () => assert.equal(count([]), 0))

test('counts duplicate strings once', () => {
  assert.equal(count(['a', 'a', 'b']), 2)
})

test('is case-sensitive', () => {
  assert.equal(count(['a', 'A']), 2)
})

test('does not modify the input array', () => {
  const items = ['a', 'a', 'b']
  assert.equal(count(items), 2)
  assert.deepEqual(items, ['a', 'a', 'b'])
})

test('countCaseInsensitive counts distinct strings ignoring case', () => {
  assert.equal(countCaseInsensitive(['a', 'A', 'b']), 2)
})

test('countCaseInsensitive returns 0 for an empty list', () => {
  assert.equal(countCaseInsensitive([]), 0)
})

test('countCaseInsensitive does not modify the input array', () => {
  const items = ['a', 'A', 'b']
  assert.equal(countCaseInsensitive(items), 2)
  assert.deepEqual(items, ['a', 'A', 'b'])
})
