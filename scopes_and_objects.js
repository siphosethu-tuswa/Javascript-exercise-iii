let globalCount = 0;


function demonstrateScope() {
  let localCount = 10;                                   
  console.log("Inside: localCount =", localCount);
  console.log("Inside: globalCount =", globalCount);     
}
demonstrateScope();

try {
  console.log(localCount);                              
} catch (error) {
  console.log("Outside:", error.message);
}

 
function modifyBoth() {
  let localCount = 0;
  localCount = localCount + 1;
  globalCount = globalCount + 1;
  console.log("Inside: localCount =", localCount, "| globalCount =", globalCount);
}
modifyBoth();
modifyBoth();
console.log("Outside: globalCount =", globalCount);


function Student(name, age, grade) {
  this.name = name;
  this.age = age;
  this.grade = grade;
  this.introduce = function () {
    return `Hi, I'm ${this.name}, I'm ${this.age} and I'm in grade ${this.grade}.`;
  };
}


const student1 = new Student("Thandi", 16, 10);
const student2 = new Student("Liam", 15, 9);
const student3 = new Student("Aisha", 17, 11);
console.log(student1.introduce());
console.log(student2.name, student3.grade);


const school = {
  name: "Life Choice Academy",
  address: {
    street: "12 Example Street",
    city: "Johannesburg",
    country: "South Africa"
  },
  principal: {
    firstName: "Sipho",
    lastName: "Tuswa"
  },
  subjects: ["Maths", "English", "Science"]
};
console.log(school.address.city);        
console.log(school.principal.firstName);
console.log(school.subjects[0]);        