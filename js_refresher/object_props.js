const person = {
  name: "John",
  age: 30,
  hobbies: ["reading", "gaming"],
  greet() {
    console.log(`Hi, I'm ${this.name}`);
  },
};

const hobbies = ["reading", "gaming", "coding"];

// for (const hobby of hobbies) {
//   console.log(hobby);
// }

// hobbies.forEach((hobby) => {
//   console.log(hobby);
// });

// console.log(hobbies.map((hobby) => `Hobby: ${hobby}`));
// console.log(hobbies);

// hobbies.unshift("cooking");
// console.log(hobbies);

// const newHobbies = [...hobbies, "cooking"];
// console.log(newHobbies);
// console.log(hobbies);

// const toArray = (arg1, arg2, arg3, ...rest) => {
//   return [arg1, arg2, arg3, ...rest];
// };

// console.log(toArray(1, 2, 3, 4, 5, 6));

// const printName = ({ name }) => {
//   console.log(name);
// };

// printName(person);

const [firstHobby, secondHobby, ...otherHobbies] = hobbies;
console.log(firstHobby, secondHobby, otherHobbies);
