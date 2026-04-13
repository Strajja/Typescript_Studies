type Currency='rsd'|'eur';

function showMoney(money:number|string,currency:Currency):string{
    return money+' '+currency.toUpperCase();
}

function eurTorsd(money:string|number):number{
    if(typeof money==='number'){
        return Number((money*117.5).toFixed(2));
    }else{
        return Number((parseInt(money)*117.5).toFixed(2));
    }
}

function rsdToeur(money:string|number):number{
    if(typeof money==='number'){
        return Number((money/117.5).toFixed(2));
    }else{
        return Number((parseInt(money)/117.5).toFixed(2));
    }
}

type Person={
    id:number,
    name:string,
    balance:string,
    job?:string
}

type _Employee={
    dateHire:(date:Date)=>string,
    salary:number
}

type Bank=Person&_Employee;

let bankInfo:Bank={
    id:2,
    name:'Joe',
    balance:'5000',
    dateHire:(date:Date)=>{
        return date.toLocaleDateString('rs-RS');
    },
    job:'Manager',
    salary:90000
}

let dateH=new Date(2025,5,9);

console.log(
`Id: ${bankInfo.id}
Name: ${bankInfo.name}
Job: ${bankInfo.job}
Date hire: ${bankInfo.dateHire(dateH)}
Salary: ${showMoney(rsdToeur(bankInfo.salary),'eur')}
Balance: ${showMoney(eurTorsd(bankInfo.balance),'rsd')}`
);
