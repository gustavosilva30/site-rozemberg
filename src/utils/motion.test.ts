import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyElasticDrag,
  clamp,
  computeCardTilt,
  computeParallaxOffset,
  computeScrollProgress,
  resolveActiveSection,
} from './motion';

test('clamp constrains values and handles NaN safely', () => {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(-3, 0, 10), 0);
  assert.equal(clamp(12, 0, 10), 10);
  assert.equal(clamp(Number.NaN, 2, 10), 2);
});

test('computeScrollProgress returns normalized 0..1 progress', () => {
  assert.equal(computeScrollProgress(0, 2000, 1000), 0);
  assert.equal(computeScrollProgress(500, 2000, 1000), 0.5);
  assert.equal(computeScrollProgress(1200, 2000, 1000), 1);
  assert.equal(computeScrollProgress(0, 800, 1000), 0);
});

test('computeCardTilt maps center to flat and corners to symmetric max angles', () => {
  const center = computeCardTilt(150, 100, 300, 200, 3);
  assert.deepEqual(center, { rotateX: 0, rotateY: 0, spotX: 50, spotY: 50 });

  const topLeft = computeCardTilt(0, 0, 300, 200, 3);
  assert.equal(topLeft.rotateX, 3);
  assert.equal(topLeft.rotateY, -3);
  assert.equal(topLeft.spotX, 0);
  assert.equal(topLeft.spotY, 0);

  const bottomRight = computeCardTilt(300, 200, 300, 200, 3);
  assert.equal(bottomRight.rotateX, -3);
  assert.equal(bottomRight.rotateY, 3);
  assert.equal(bottomRight.spotX, 100);
  assert.equal(bottomRight.spotY, 100);
});

test('computeParallaxOffset scales cleanly across viewport travel', () => {
  assert.equal(computeParallaxOffset(1000, 200, 1000, 20), -20);
  assert.equal(computeParallaxOffset(400, 200, 1000, 20), 0);
  assert.equal(computeParallaxOffset(-200, 200, 1000, 20), 20);
});

test('applyElasticDrag passes inside limit and damps overflow smoothly', () => {
  assert.equal(applyElasticDrag(40, 60, 0.25), 40);
  assert.equal(applyElasticDrag(-40, 60, 0.25), -40);
  assert.equal(applyElasticDrag(100, 60, 0.25), 70);
  assert.equal(applyElasticDrag(-100, 60, 0.25), -70);
});

test('resolveActiveSection picks the last section above threshold', () => {
  const sections = [
    { id: 'servicos', top: -200 },
    { id: 'pecas', top: 90 },
    { id: 'localizacao', top: 650 },
  ];
  assert.equal(resolveActiveSection(sections, 140), 'pecas');
  assert.equal(
    resolveActiveSection(
      [
        { id: 'servicos', top: 400 },
        { id: 'pecas', top: 900 },
      ],
      140
    ),
    'servicos'
  );
});
