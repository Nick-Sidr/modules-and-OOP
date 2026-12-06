import {Worker} from "./templates/worker.js";

const ivan = new Worker('Иван', 'Петров', '05-15-1990', 'Разработчик');
const anna = new Worker('Анна', 'Иванова', '03-10-1995', 'Дизайнер');
const petr = new Worker('Пётр', 'Сидоров', '12-20-1985', 'Менеджер');
const oleg = new Worker('Олег', 'Смирнов', '07-01-1988', 'Тестировщик');
const maria = new Worker('Мария', 'Кузнецова', '12-01-2000', 'Аналитик');


ivan.rate = 1200;
anna.rate = 1500;
petr.rate = 2000;
oleg.rate = 800;
maria.rate = 1100;

ivan.addDays(5);
ivan.addDays(-2);
ivan.addDays(10);
anna.addDays(3);
anna.addDays(0);
anna.addDays(50);
petr.addDays(2);
petr.addDays(4);
petr.addDays(1);
oleg.addDays(-2);
oleg.addDays(1.5);
oleg.addDays(5);
maria.addDays(8);
maria.addDays('3');
maria.addDays(10);

console.log(ivan.getFullName() + '-' + ivan.getSalary() + ' рублей')
console.log(anna.getFullName() + '-' + anna.getSalary() + ' рублей')
console.log(petr.getFullName() + '-' + petr.getSalary() + ' рублей')
console.log(oleg.getFullName() + '-' + oleg.getSalary() + ' рублей')
console.log(maria.getFullName() + '-' + maria.getSalary() + ' рублей')

Worker.whoWorkedMore(ivan, anna, petr, oleg, maria);
Worker.whoIsYounger(ivan, anna, petr, oleg, maria);