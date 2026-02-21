// Employee array
let employee = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" }
];


// 1. Print developers using map()
function PrintDeveloperbyMap() {
  employee.map(function(emp) {
    if (emp.profession === "developer") {
      console.log(emp);
    }
  });
}


// 2. Print developers using forEach()
function PrintDeveloperbyForEach() {
  employee.forEach(function(emp) {
    if (emp.profession === "developer") {
      console.log(emp);
    }
  });
}


// 3. Add new employee
function addData() {
  let newEmployee = {
    id: 4,
    name: "susan",
    age: "20",
    profession: "intern"
  };

  employee.push(newEmployee);

  console.log("After adding new employee:");
  console.log(employee);
}


// 4. Remove admin
function removeAdmin() {
  employee = employee.filter(function(emp) {
    return emp.profession !== "admin";
  });

  console.log("After removing admin:");
  console.log(employee);
}


// 5. Concatenate another array
function ConcatinateArray() {
  let newEmployees = [
    { id: 5, name: "mike", age: "21", profession: "tester" },
    { id: 6, name: "emma", age: "22", profession: "designer" },
    { id: 7, name: "alex", age: "23", profession: "manager" }
  ];

  let combinedArray = employee.concat(newEmployees);

  console.log("After concatenation:");
  console.log(combinedArray);
}



// Call all functions so output prints in console
PrintDeveloperbyMap();
PrintDeveloperbyForEach();
addData();
removeAdmin();
ConcatinateArray();