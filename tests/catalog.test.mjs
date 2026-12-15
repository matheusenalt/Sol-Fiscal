import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { classifyProduct } from '../.core-test/engine.js';

const read = (file) => JSON.parse(readFileSync(new URL(`../src/data/${file}.json`, import.meta.url), 'utf8'));
const fiscalCatalog = read('fiscal-catalog');
const ncm = read('ncm-bootstrap').items;
const context = { ncm, cest: read('cest-data'), classtrib: read('classtrib').items,
  rules: [], fiscalCatalog, baseVersions: { fiscalCatalog: fiscalCatalog.id } };

assert.equal(fiscalCatalog.id, 'sol-fiscal-demo-v1');
assert.deepEqual(fiscalCatalog.official, ncm.map((item) => item.codigo));
assert.equal(fiscalCatalog.official.length, 4);

const automatic = classifyProduct(context, { ncm: ncm[0].codigo });
assert.equal(automatic.status, 'validado');
assert.equal(automatic.resolved.cClassTrib.codigo, '991001');

const options = classifyProduct(context, { ncm: ncm[1].codigo });
assert.equal(options.status, 'revisão');
assert.equal(options.candidates.cClassTrib.length, 2);
const choice = options.candidates.cClassTrib[0];
assert.equal(classifyProduct(context, { ncm: ncm[1].codigo, cst: choice.data.cst,
  cClassTrib: choice.code, manualConfirmed: true }).status, 'validado');

const noRule = classifyProduct(context, { ncm: ncm[3].codigo });
assert.equal(noRule.status, 'revisão');
assert.equal(noRule.resolved.cClassTrib, null);

const imported = { ...context, ncm: [...context.ncm, { codigo: '99000005', descricao: 'Referência local de teste' }] };
const noRuleImported = classifyProduct(imported, { ncm: '99000005' });
assert.equal(noRuleImported.status, 'revisão');
assert.equal(noRuleImported.resolved.cClassTrib, null);
console.log('Catálogo fictício: classificação única, alternativas e ausência de regra conferidas.');
