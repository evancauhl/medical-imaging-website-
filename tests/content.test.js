import test from 'node:test';
import assert from 'node:assert/strict';
import { domains, topicCount, filterDomains } from '../src/content.js';

test('all ten agenda fields and all 64 named subjects are represented', () => {
  assert.deepEqual(domains.map((domain) => domain.id), ['basics', 'physics', 'chemistry', 'biology', 'medicine', 'electronics', 'computing', 'mechanical-engineering', 'additional-engineering', 'organizations']);
  assert.equal(topicCount, 64);
  for (const domain of domains) {
    assert.ok(domain.intro.length > 50);
    for (const topic of domain.topics) {
      assert.ok(topic.title);
      assert.ok(topic.description.length > 50, topic.title);
      assert.ok(topic.connection.length > 50, topic.title);
    }
  }
});

test('each related field resolves to a different existing field', () => {
  const ids = new Set(domains.map((domain) => domain.id));
  assert.equal(ids.size, domains.length);
  for (const domain of domains) for (const id of domain.related) {
    assert.ok(ids.has(id), `${domain.id} links to missing ${id}`);
    assert.notEqual(id, domain.id);
  }
});

test('search finds nested topics, ignores case and combines with filters', () => {
  assert.deepEqual(filterDomains('  NIfTI  ').map((domain) => domain.id), ['computing']);
  assert.deepEqual(filterDomains('radiochemistry').map((domain) => domain.id), ['chemistry']);
  assert.deepEqual(filterDomains('', 'Science').map((domain) => domain.id), ['physics', 'chemistry', 'biology']);
  assert.equal(filterDomains('NIfTI', 'Clinical').length, 0);
  assert.equal(filterDomains('unfindablesubject').length, 0);
});

test('the seven professional organizations link to HTTPS official sites', () => {
  const organizations = domains.find((domain) => domain.id === 'organizations');
  assert.equal(organizations.topics.length, 7);
  const hosts = ['www.aapm.org', 'www.iaea.org', 'www.nibib.nih.gov', 'www.rsna.org', 'www.myesr.org', 'spie.org', 'www.ieee.org'];
  assert.deepEqual(organizations.topics.map((topic) => new URL(topic.url).hostname), hosts);
  for (const topic of organizations.topics) assert.equal(new URL(topic.url).protocol, 'https:');
});
