
function calculateAge(birth:Date):number{
    const today=new Date();
    let age=today.getFullYear()-birth.getFullYear();
    if(today<new Date(today.getFullYear(),birth.getMonth(),birth.getDate())){
        age--;
    }
    return age;
}

function formatSkills(array:string[]):string{
    return array.join(', ');
}

enum Position{Front='Fronted development',Back='Backend development'};
let _skills:string[]=['C','C++','C#','Javascript','Java','PHP','Python','Kotlin','HTML5','SCSS','CSS'];

type Employee={
    readonly id:number,
    firstName:string,
    lastName:string,
    birthDate:(date:Date)=>string,
    position:Position,
    userName?:string,
    skills:string
}

let employee:Employee={
    id:1,
    firstName:'Strahinja',
    lastName:'Stefanovic',
    birthDate:(date:Date)=>{
        return date.toLocaleDateString('rs-RS');
    },
    position:Position.Back,
    userName:'Strajja',
    skills:formatSkills(_skills)
}

const birthday=new Date(2003,11,16);

console.log(
'Id: '+employee.id,
'\nFirst name: '+employee.firstName,
'\nLast name: '+employee.lastName,
'\nPosition: '+employee.position,
'\nBirth date: '+employee.birthDate(birthday),
'and she/he is '+calculateAge(birthday)+' years old.',
`\nUsername: ${employee.userName ?? 'no username'}`,
'\nSkills: '+employee.skills
);
