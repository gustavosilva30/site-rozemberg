import test from 'node:test';
import assert from 'node:assert/strict';
import { PARTS_CATALOG, SERVICES } from '../data/catalog';
import {
  buildGeneralWhatsAppUrl,
  buildPartWhatsAppUrl,
  buildServiceWhatsAppUrl,
  filterParts,
  filterServicesByCategory,
} from './rozemberg';

test('filterServicesByCategory returns all or matching services', () => {
  assert.equal(filterServicesByCategory(SERVICES, 'Todos').length, 6);
  const aesthetics = filterServicesByCategory(SERVICES, 'Estética Automotiva');
  assert.equal(aesthetics.length, 2);
  assert.ok(aesthetics.every((s) => s.category === 'Estética Automotiva'));
});

test('filterParts matches accent- and hyphen-insensitive search queries and category', () => {
  const withoutHyphen = filterParts(PARTS_CATALOG, 'Todas', 'parabrisa');
  assert.ok(withoutHyphen.some((p) => p.id === 'para-brisa-laminado'));

  const bumper = filterParts(PARTS_CATALOG, 'Todas', 'parachoque');
  assert.ok(bumper.length >= 2);

  const illumination = filterParts(PARTS_CATALOG, 'Iluminação', 'farol');
  assert.equal(illumination.length, 2);
  assert.ok(illumination.every((p) => p.category === 'Iluminação'));
});

test('WhatsApp URL builders encode service and part messages cleanly', () => {
  const general = buildGeneralWhatsAppUrl('5567996010212');
  assert.ok(general.startsWith('https://wa.me/5567996010212?text='));

  const service = buildServiceWhatsAppUrl('5567996010212', 'Funilaria e Pintura');
  assert.ok(service.includes('Funilaria%20e%20Pintura'));

  const partSpecific = buildPartWhatsAppUrl('5567996010212', 'Para-brisa laminado');
  assert.ok(partSpecific.includes('Para-brisa%20laminado'));

  const partGeneral = buildPartWhatsAppUrl('5567996010212');
  assert.ok(partGeneral.includes('pe%C3%A7as%20automotivas'));
});
