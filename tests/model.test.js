'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { statusIn, since, esc, fold } = require('../js/model.js');
const { sites } = require('../data/sites.json');

const site = (id) => sites.find((s) => s.id === id);
const life = (id, years) => years.map((y) => statusIn(site(id), y));

test('a site on the danger list appears the year it is listed', () => {
  assert.deepEqual(life('palmyra', [2012, 2013, 2026]), [null, 'in-danger', 'in-danger']);
});
test('a recovered site is in danger until it leaves the list', () => {
  assert.deepEqual(life('dubrovnik', [1990, 1991, 1997, 1998]), [null, 'in-danger', 'in-danger', 'recovered']);
});
test('a site delisted without a danger spell only appears then', () => {
  assert.deepEqual(life('oman-oryx', [2006, 2007]), [null, 'delisted']);
});
test('a restored site is damaged first', () => {
  assert.deepEqual(life('mostar', [1992, 1993, 2003, 2004]), [null, 'damaged', 'damaged', 'restored']);
  assert.equal(since(site('mostar'), 2000), 1993);
  assert.equal(since(site('mostar'), 2026), 2004);
});
test('every record has a status and a year today', () => {
  for (const s of sites) {
    assert.ok(statusIn(s, 2026), s.id);
    assert.ok(Number.isInteger(since(s, 2026)), s.id);
  }
});
test('text is escaped for HTML and folded for the search', () => {
  assert.equal(esc(`<b a="1">'&`), '&lt;b a=&quot;1&quot;&gt;&#39;&amp;');
  assert.equal(fold('Český Krumlov'), 'cesky krumlov');
});
