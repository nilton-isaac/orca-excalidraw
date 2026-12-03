import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
test('modelo inicial é um arquivo Excalidraw válido e vazio', async () => {
 const scene = JSON.parse(await readFile('templates/quadro.excalidraw', 'utf8'));
 assert.equal(scene.type, 'excalidraw'); assert.equal(scene.version, 2);
 assert.deepEqual(scene.elements, []); assert.deepEqual(scene.files, {});
});
