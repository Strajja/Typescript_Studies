"use strict";
function showMoney(money, currency) {
    return money + ' ' + currency.toUpperCase();
}
function eurTorsd(money) {
    if (typeof money === 'number') {
        return Number((money * 117.5).toFixed(2));
    }
    else {
        return Number((parseInt(money) * 117.5).toFixed(2));
    }
}
function rsdToeur(money) {
    if (typeof money === 'number') {
        return Number((money / 117.5).toFixed(2));
    }
    else {
        return Number((parseInt(money) / 117.5).toFixed(2));
    }
}
let bankInfo = {
    id: 2,
    name: 'Joe',
    balance: '5000',
    dateHire: (date) => {
        return date.toLocaleDateString('rs-RS');
    },
    job: 'Manager',
    salary: 90000
};
let dateH = new Date(2025, 5, 9);
console.log(`Id: ${bankInfo.id}
Name: ${bankInfo.name}
Job: ${bankInfo.job}
Date hire: ${bankInfo.dateHire(dateH)}
Salary: ${showMoney(rsdToeur(bankInfo.salary), 'eur')}
Balance: ${showMoney(eurTorsd(bankInfo.balance), 'rsd')}`);
