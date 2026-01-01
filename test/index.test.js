// PINWISE_CANARY_FX04_4afe75c666f4c686
import { test } from 'node:test';
import assert from 'node:assert';
import { fixture } from '../src/index.js';
test('fixture', () => assert.equal(fixture, 'FX-04'));
