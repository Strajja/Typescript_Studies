"use strict";
function calculateAge(birth) {
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    if (today < new Date(today.getFullYear(), birth.getMonth(), birth.getDate())) {
        age--;
    }
    return age;
}
function formatSkills(array) {
    return array.join(', ');
}
var Position;
(function (Position) {
    Position["Front"] = "Fronted development";
    Position["Back"] = "Backend development";
})(Position || (Position = {}));
;
let _skills = ['C', 'C++', 'C#', 'Javascript', 'Java', 'PHP', 'Python', 'Kotlin', 'HTML5', 'SCSS', 'CSS'];
let employee = {
    id: 1,
    firstName: 'Strahinja',
    lastName: 'Stefanovic',
    birthDate: (date) => {
        return date.toLocaleDateString('rs-RS');
    },
    position: Position.Back,
    userName: 'Strajja',
    skills: formatSkills(_skills)
};
const birthday = new Date(2003, 11, 16);
console.log('Id: ' + employee.id, '\nFirst name: ' + employee.firstName, '\nLast name: ' + employee.lastName, '\nPosition: ' + employee.position, '\nBirth date: ' + employee.birthDate(birthday), 'and she/he is ' + calculateAge(birthday) + ' years old.', `\nUsername: ${employee.userName ?? 'no username'}`, '\nSkills: ' + employee.skills);
