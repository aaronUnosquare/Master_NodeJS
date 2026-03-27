var name = "Max";
var age = 29;
const hasHobbies = true;

const summarizeUser = (userName, userAge, userHasHobby) => {
  return `Name is ${userName}, age is ${userAge}, and the user has hobbies: ${userHasHobby}`;
};

const add = (a, b) => a + b;
console.log(add(2, 3));

console.log(summarizeUser(name, age, hasHobbies));
