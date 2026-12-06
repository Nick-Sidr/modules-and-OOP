import {Person}  from './person.js';

export class Worker extends Person {
    #rate = 1000;
    #days = 0;


    constructor(firstName, lastName, birthday, position) {
        super(firstName, lastName, birthday);
        this.position = position;
    }

    get rate() {
        return this.#rate;
    }

    set rate(value) {
        if (value >= 1000) {
            this.#rate = value;
        } else {
            console.error('Ставка не может быть меньше 1000 рублей за день'); // ✅ ошибка

        }
    }


    addDays(d) {
        if (!Number.isInteger(d) || d <= 0) {
            console.error('Количество дней должно быть целым числом больше 0');
            return;
        }

        const now = new Date();
        const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();

        if (this.#days + d > daysInMonth) {
            console.error(`Столько дней в месяце быть не может`);
            return;
        }

        this.#days += d;
    }

    getSalary() {
        const salary = this.#days * this.#rate;
        const bonus = salary / 10;

        const now = new Date();
        const [mm] = this.birthday.split('-').map(Number);

        if (now.getMonth() + 1 === mm) {
            return salary + bonus;
        }
        return salary;
    }

    static whoWorkedMore(...workers) {
        if (workers.length === 0) {
            console.error('Не передано ни одного работника');
            return;
        }

        const validWorkers = workers.filter(w => w instanceof Worker);
        if (validWorkers.length === 0) {
            console.error('Среди аргументов нет ни одного работника');
            return;
        }

        let maxDays = 0;
        for (const w of validWorkers) {
            if (w.#days > maxDays) maxDays = w.#days;
        }

        const leaders = validWorkers.filter(w => w.#days === maxDays);

        for (const w of leaders) {
            console.log(
                `Больше всех отработал ${w.getFullName()}. Количество рабочих дней - ${maxDays}`
            );
        }
    }

    static whoIsYounger(...workers) {
        if (workers.length === 0) {
            console.error('Не передано ни одного работника');
            return;
        }

        const validWorkers = workers.filter(w => w instanceof Worker);
        if (validWorkers.length === 0) {
            console.error('Среди аргументов нет ни одного работника');
            return;
        }

        const withAge = validWorkers.filter(w => w.getAge() !== null);
        if (withAge.length === 0) {
            console.error('Нет работников с корректной датой рождения');
            return;
        }

        let minYears = Infinity;
        for (const w of withAge) {
            if (w.getAge() < minYears) minYears = w.getAge();
        }

        for (const w of withAge) {
            if (w.getAge() === minYears) {
                console.log(`${w.getFullName()} ${w.getAgeLabel()}`);
            }
        }


    }
}
