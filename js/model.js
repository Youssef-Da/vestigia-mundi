'use strict';

// The vocabulary of the atlas and the rules of its timeline: no page and no map, so it can be tested alone.

const FIRST_YEAR = 1979;
const THIS_YEAR = 2026;

const STATUSES = {
  'in-danger': 'In danger',
  watched: 'Under watch',
  'at-risk': 'At risk',
  damaged: 'Damaged',
  restored: 'Restored',
  recovered: 'Recovered',
  delisted: 'Delisted',
};
// What each status means, for the tooltips of the legend.
const MEANING = {
  'in-danger': 'On the UNESCO List of World Heritage in Danger',
  watched: 'World Heritage for which the danger list has been formally raised, but not decided',
  'at-risk': 'Under a documented threat, without a formal warning of the danger list',
  damaged: 'Damaged or destroyed by a documented event',
  restored: 'Damaged or destroyed, then repaired, rebuilt or reopened',
  recovered: 'Taken off the danger list',
  delisted: 'Removed from the World Heritage List',
};
const REGIONS = {
  all: 'All', europe: 'Europe', mediterranean: 'Mediterranean', 'middle-east': 'Middle East',
  africa: 'Africa', 'asia-pacific': 'Asia & Pacific', americas: 'Americas',
};
const THREATS = {
  conflict: 'Armed conflict', looting: 'Looting & vandalism', development: 'Development',
  climate: 'Climate & weather', earthquake: 'Earthquake', fire: 'Fire', neglect: 'Neglect', tourism: 'Tourism',
  poaching: 'Poaching', extraction: 'Mining, oil & dams',
};

const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fold = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// A site's status in a given year, or null if nothing had happened to it yet.
function statusIn(site, year) {
  const start = site.endangered ?? site.watched ?? site.risk ?? site.damaged ?? site.removed;
  if (year < start) return null;
  if (site.restored) return year >= site.restored ? 'restored' : 'damaged';
  if (site.removed) return year >= site.removed ? site.status : 'in-danger';
  return site.status;
}

// The year a site took the status it has in the given year.
function since(site, year) {
  const status = statusIn(site, year);
  if (status === 'restored') return site.restored;
  if (site.removed && year >= site.removed) return site.removed;
  return site.endangered ?? site.watched ?? site.risk ?? site.damaged;
}

if (typeof module !== 'undefined') module.exports = { FIRST_YEAR, THIS_YEAR, STATUSES, REGIONS, THREATS, esc, fold, statusIn, since };
