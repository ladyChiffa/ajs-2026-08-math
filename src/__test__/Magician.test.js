import Magician from '../js/Magician.js';

test('Magician 1', () => {
    const ch = new Magician('Villian');
    expect(ch).toEqual({name: 'Villian', type: 'Magician', health: 100, level: 1, attack: 10, defence: 40, stoned: false});
});

test('Magician full attack', () => {
    const ch = new Magician('Villian');
    ch.attack = 100;
    const cellToTarget = 1;
    expect(ch.getAttack(cellToTarget)).toEqual(100);
});

test('Magician distant attack', () => {
    const ch = new Magician('Villian');
    ch.attack = 100;
    const cellToTarget = 2;
    expect(ch.getAttack(cellToTarget)).toEqual(90);
});

test('Magician distant stoned attack', () => {
    const ch = new Magician('Villian');
    ch.attack = 100;
    ch.stoned = true;
    const cellToTarget = 2;
    expect(ch.getAttack(cellToTarget)).toEqual(85);
});

test('Magician too close attack', () => {
    const ch = new Magician('Villian');
    ch.attack = 100;
    ch.stoned = true;
    const cellToTarget = 0;
    expect(ch.getAttack(cellToTarget)).toEqual(100);
});

test('Magician too weak attack', () => {
    const ch = new Magician('Villian');
    ch.attack = 100;
    ch.stoned = true;
    const cellToTarget = 15;
    expect(ch.getAttack(cellToTarget)).toEqual(0);
});
