export  class Person {

    #birthday;

    constructor(firstName, lastName, birthday) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.#birthday = birthday;
    }

    get birthday() {
        return this.#birthday;
    }

    getFullName() {
        return `${this.firstName} ${this.lastName}`;
    }

    getAge() {
        const [mm, dd, yyyy] = this.birthday.split('-').map(Number);
        const birthDate = new Date(yyyy, mm - 1, dd);
        const today = new Date();

        if (birthDate.getMonth() + 1 !== mm || birthDate.getDate() !== dd) {
            return null;
        }
        if (birthDate > today) {
            return null;
        }

        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    }


    getAgeLabel() {
        const age = this.getAge();
        if (age === null) return null;

        const lastTwo = age % 100;
        const lastOne = age % 10;

        if (lastTwo >= 11 && lastTwo <= 14) return `${age} лет`;

        switch (lastOne) {
            case 1: return `${age} год`;
            case 2:
            case 3:
            case 4: return `${age} года`;
            default: return `${age} лет`;
        }
    }

}




