import Magician from './js/Magician';
import Daemon from './js/Daemon';

const fighter1 = new Magician('Novak');
const fighter2 = new Daemon('Sole');

fighter1.attack = 100;
fighter1.stoned = true;
fighter2.attack = 100;

console.log(fighter1.getAttack(2));
console.log(fighter2.getAttack(2));
