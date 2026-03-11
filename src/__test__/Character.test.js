import Character from '../js/Character.js';

test('Character 1', () => {
    const ch = new Character('Villian', 'Swordsman');
    expect(ch).toEqual({name: 'Villian', type: 'Swordsman', health: 100, level: 1, attack: 0, defence: 0, stoned: false});
});

test('Character failed 1', () => {
    expect(() => {new Character('1', 'Swordsman');} ).toThrow();
});

test('Character failed 2', () => {
    expect(() => {new Character('Zade', 'Fistfighter');} ).toThrow();
});
