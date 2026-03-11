import Character from './Character';

export default class Daemon extends Character {
    constructor(name){
        super(name, 'Daemon');
        this.attack = 25;
        this.defence = 25;
    }
    getAttack(cellsToTarget) {
        if (cellsToTarget < 1) {
            cellsToTarget = 1;
        }
        let attackPercent = 100 - ((cellsToTarget - 1) * 10);
        if (attackPercent < 0 ) {
            attackPercent = 0;
        }
        let attack = Math.ceil(this.attack * attackPercent / 100);
        if (this.stoned) {
            attack = Math.ceil(attack - Math.log2(cellsToTarget) * 5);
        }
        return attack > 0 ? attack : 0;
    }
}
