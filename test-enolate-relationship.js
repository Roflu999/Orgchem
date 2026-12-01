/* Compare real serialized RDKit records in both the sorter and stereo service. */
'use strict';
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { existsSync } = require('node:fs');
const { join } = require('node:path');
const { relationship } = require('./isomer-types.js');
const { validate } = require('./molecule-record.js');
const resonance = 'Enolate resonance contributors';
const stereoMismatch = 'Enolate connectivity; stereochemistry differs or is unspecified';
const o = 'C=C([O-])C', c = '[CH2-]C(=O)C';
const pairs = [
  [o, c, resonance],
  ['[O-:5][C:8]([CH3:11])=[CH2:2]', '[H]C([H])([H])C([CH2-])=O', resonance],
  ['[13CH2]=C([O-])C', '[13CH2-]C(=O)C', resonance],
  ['[O-]C1=CCCC1', 'O=C1CCC[CH-]1', resonance],
  ['C/C=C/C([O-])=C', 'C/C=C/C(=O)[CH2-]', resonance],
  ['C=C([O-])[13CH3]', '[13CH2-]C(=O)C', 'Positional / connectivity isomer'],
  ['C=C([O-])[C@H](F)C', '[CH2-]C(=O)[C@H](F)C', resonance],
  ['C=C([O-])[C@@H](F)C', '[CH2-]C(=O)[C@H](F)C', stereoMismatch, stereoMismatch.toLowerCase()],
  ['C=C([O-])[C@@H](F)C', 'C=C([O-])[C@H](F)C', 'Enantiomers', 'enantiomers'],
  ['C/C=C(/[O-])C', 'C/C=C(\\[O-])C', 'Diastereomers', 'diastereomers'],
  ['C/C=C(/[O-])C', 'C[CH-]C(=O)C', stereoMismatch, stereoMismatch.toLowerCase()],
  ['C=C([O-])CC', 'CC=C([O-])C', 'Positional / connectivity isomer'],
  ['C=C([O-])CC', 'C[CH-]C(=O)C', 'Positional / connectivity isomer'],
  ['C=C([O-])CCC', 'C=C([O-])C(C)C', 'Chain / skeletal isomer'],
  [c, 'C=C(O)[CH2-]', 'Functional-group isomer'], // Proton moved: charged tautomers.
  [c, '[CH2]C(=O)C', 'Different formula / charge'],
  [c, '[13CH2-]C(=O)C', 'Different formula / charge'],
  [o, o, 'Reference structure', 'identical'],
];
const python = process.env.PYTHON || join(__dirname, '.venv', process.platform === 'win32' ? 'Scripts/python.exe' : 'bin/python');
if (!process.env.PYTHON && !existsSync(python) && !process.argv.includes('--rdkit')) {
  console.log('Enolate cross-runtime tests skipped; install the project .venv or set PYTHON.');
  process.exit(0);
}
const run = spawnSync(python, ['-c', `
import json, sys
from backend import chemistry_service as s
pairs = json.load(sys.stdin)
records = {key: s.parse({'text': key})['molecules'][0] for pair in pairs for key in pair[:2]}
relations = [s.relationship({'molecules': [records[a], records[b]]})['relationship'] for a, b, *_ in pairs]
# Old JSON and even stale comparison metadata must be recomputed from the molblock.
a, b = (records[x] for x in pairs[0][:2])
for record in (a,b):
    legacy = dict(record)
    del legacy['enolateCounterparts']
    for raw in (legacy, dict(legacy, enolateCounterparts=['stale'])):
        saved = s.export({'molecule':raw, 'outputFormat':'json'})['text']
        restored = s.parse({'format':'json','text':saved})['molecules'][0]
        for key in ('id','stereoisomerId','connectivityId','notation','charges','bonds','enolateCounterparts'):
            assert restored[key] == record[key], key
    reparsed = s.parse({'text':json.dumps(legacy), 'format':'json'})['molecules'][0]
    assert reparsed['enolateCounterparts'] == record['enolateCounterparts']
# The stereo endpoint revalidates pairs instead of trusting user-supplied evidence.
x = dict(records['C=C([O-])CC'], enolateCounterparts=records['CC=C([O-])C']['enolateCounterparts'])
y = records['C[CH-]C(=O)C']
assert s.relationship({'molecules':[x,y]})['relationship'] == 'different connectivity'
# Retain full records so the client exercises normal v3 shapes after JSON transport.
print(json.dumps([records, relations]))
`], { cwd: __dirname, input: JSON.stringify(pairs), encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 });
if (run.error) throw run.error;
assert.equal(run.status, 0, run.stderr);
const [records, relations] = JSON.parse(run.stdout);
pairs.forEach(([a,b,expected,endpoint], i) => {
  const left = validate(records[a]), right = validate(records[b]);
  assert.equal(relationship(left, right), expected, `${a} vs ${b}`);
  assert.equal(relationship(right, left), expected, `${b} vs ${a}`);
  assert.equal(relations[i], endpoint || (expected === resonance ? 'enolate resonance contributors' : 'different connectivity'), `${a} vs ${b} (service)`);
});
const legacy = { ...records[o] };
delete legacy.enolateCounterparts;
assert.equal(relationship(validate(legacy), records[c]), resonance);
assert.notEqual(records[o].connectivityId, records[c].connectivityId);
assert.notEqual(records[o].stereoisomerId, records[c].stereoisomerId);
console.log('Enolate comparisons: RDKit records, JSON round trips, sorter and stereo service passed.');
