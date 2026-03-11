import Daemon from '../js/Daemon.js';

test('Daemon 1', () => {
    const ch = new Daemon('Villian');
    expect(ch).toEqual({name: 'Villian', type: 'Daemon', health: 100, level: 1, attack: 25, defence: 25, stoned: false});
});

test('Daemon full attack', () => {
    const ch = new Daemon('Villian');
    ch.attack = 100;
    const cellToTarget = 1;
    expect(ch.getAttack(cellToTarget)).toEqual(100);
});

test('Daemon distant attack', () => {
    const ch = new Daemon('Villian');
    ch.attack = 100;
    const cellToTarget = 2;
    expect(ch.getAttack(cellToTarget)).toEqual(90);
});

test('Daemon distant stoned attack', () => {
    const ch = new Daemon('Villian');
    ch.attack = 100;
    ch.stoned = true;
    const cellToTarget = 2;
    expect(ch.getAttack(cellToTarget)).toEqual(85);
});

test('Daemon too close attack', () => {
    const ch = new Daemon('Villian');
    ch.attack = 100;
    ch.stoned = true;
    const cellToTarget = 0;
    expect(ch.getAttack(cellToTarget)).toEqual(100);
});

test('Daemon too weak attack', () => {
    const ch = new Daemon('Villian');
    ch.attack = 100;
    ch.stoned = true;
    const cellToTarget = 15;
    expect(ch.getAttack(cellToTarget)).toEqual(0);
});
