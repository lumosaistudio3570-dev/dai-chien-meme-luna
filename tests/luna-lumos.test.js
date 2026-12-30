'use strict';
// node --test tests/luna-lumos.test.js
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { RoomSimulation, Characters } = require('../server/room_sim.js');
const AIController = require('../js/ai.js');

// Cho hai bên đều do máy điều khiển rồi chạy đến hết trận, không cần chờ thời gian thật
function match(teamA, teamB, diff) {
  let over = null;
  const sim = new RoomSimulation({ roomCode: 'TEST', p1: { name: 'A', team: teamA }, p2: { name: 'B', team: teamB }, p2Bot: { difficulty: diff }, onSnapshot() {}, onMatchOver(r) { over = r || true; } });
  const brain = new AIController(diff);
  const kinds = new Set();
  let ticks = 0;
  while (!over && sim.phase !== 'match_over' && ticks < 60 * 60 * 12) {
    if (sim.phase === 'fighting') {
      const i = brain.getInput(1 / 60, sim.p1, sim.p2);
      sim.setPlayerInput('p1', { left: i.left, right: i.right, block: i.block, jumpPressed: i.jumpPressed, dash: i.dash, skill: i.skill || undefined, skillDir: i.skillDir });
    }
    sim.step(1 / 60);
    sim.projectiles.forEach((p) => kinds.add(p.kind));
    sim.vfx.flush();
    ticks++;
  }
  sim.stop();
  return { wins: [sim.p1Wins, sim.p2Wins], ticks, kinds };
}
module.exports = { match };

test('LUNA và LUMOS có mặt, đủ hình và đủ chiêu', () => {
  assert.strictEqual(Characters.LIST.length, 15);
  for (const id of ['luna', 'lumos']) {
    const def = Characters.MAP[id];
    const sheet = def.getSheet();
    const png = fs.readFileSync(path.join(__dirname, '..', def.folder, sheet.image));
    assert.strictEqual(png.readUInt32BE(16), sheet.sheetWidth);
    assert.strictEqual(png.readUInt32BE(20), sheet.sheetHeight);
    for (const a of Object.values(def.anims)) assert.ok(sheet.animations[a], a);
    assert.strictEqual(def.skillList.length, 5);
  }
});

test('đấu hết trận với cả 13 tướng cũ mà không lỗi, đạn mới có bay', () => {
  const seen = new Set();
  for (const c of Characters.LIST) for (const me of ['luna', 'lumos']) {
    const r = match([me, me, me], [c.id, c.id, c.id], 'normal');
    assert.ok(Math.max(...r.wins) === 2, me + ' - ' + c.id + ' không kết thúc: ' + r.wins);
    r.kinds.forEach((k) => seen.add(k));
  }
  for (const k of ['moon', 'errwin', 'bug']) assert.ok(seen.has(k), k);
});

test('Ctrl+Z trả lại đúng số máu vừa mất, tối đa 120, không vượt máu tối đa', () => {
  const run = (loss, waitTicks) => {
    const sim = new RoomSimulation({ roomCode: 'T', p1: { name: 'A', team: ['luna', 'lumos', 'bean'] }, p2: { name: 'B', team: ['bean', 'duck', 'doge'] }, onSnapshot() {}, onMatchOver() {} });
    while (sim.phase !== 'fighting') sim.step(1 / 60);
    for (let i = 0; i < 20; i++) sim.step(1 / 60);
    sim.p1.hp -= loss;
    for (let i = 0; i < waitTicks; i++) sim.step(1 / 60);
    sim.p1.energy = 100;
    const before = sim.p1.hp;
    sim.setPlayerInput('p1', { skill: 'skill3', skillDir: 1 });
    for (let i = 0; i < 40; i++) sim.step(1 / 60);
    sim.stop();
    return sim.p1.hp - before;
  };
  assert.strictEqual(run(80, 5), 80);
  assert.strictEqual(run(400, 5), 120);
  assert.strictEqual(run(80, 60 * 4), 0, 'mất máu quá 3 giây trước thì không hoàn tác được');
});
