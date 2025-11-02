

document.getElementById("name").addEventListener("blur", function (e) {
    const log = document.getElementById("nameError");
    const name = e.target.value.trim();
    if (name === "") {
        log.innerText = "name is required";
    } else {
        log.innerText = "";
    }
});

document.getElementById("age").addEventListener("blur", function (e) {
    const log = document.getElementById("ageError");
    const age = Number(e.target.value);
    if ( age < 25 || age > 60) {
        log.innerText = "age  between 25 and 60";
    } else {
        log.innerText = "";
    }
});

document.getElementById("salary").addEventListener("blur", function (e) {
    const log = document.getElementById("salaryError");
    const salary = e.target.value.trim();
    if (salary === "") {
        log.innerText = "salary is required";
    } else {
        log.innerText = "";
    }
});


document.getElementById("department").addEventListener("blur", function (e) {
    const log = document.getElementById("deptError");
    if (e.target.value === "choose department") {
        log.innerText = "Please select a department";
    } else {
        log.innerText = "";
    }
});

var EmployeeArray = [];

function getInputsData() {
    
    var Name = document.getElementById("name").value;
    var Age = document.getElementById("age").value;
    var Salary = document.getElementById("salary").value;
    var department = document.getElementById("department").value;
  
    var newEmployee = new Employee(Name, Number(Age), department);
    newEmployee.setSalary(Number(Salary));
    EmployeeArray.push(newEmployee);
    return newEmployee;
}


function Employee(name, age, department) {
    this.name = name;
    this.age = age;
    this.department = department;

    this.setSalary = function (salary) {
        this.salary = salary;
    };
}


function SortingEmployeeByName() {
    EmployeeArray.sort(function (a, b) {
        if (a.name < b.name)
            return -1;
        else if (a.name > b.name)
            return 1;
        else
            return 0;
    });
}

document.getElementById("sort").addEventListener("change", function () {
    var sortValue = this.value;

    if (sortValue == "1") {
        SortingEmployeeByName();
        displayEmployees(EmployeeArray);
    } else if (sortValue == "2") {
        SortingEmployeeByDepartment();
        displayEmployees(EmployeeArray);
    }
});

function SortingEmployeeByDepartment() {
    EmployeeArray.sort(function (a, b) {
        if (a.department < b.department)
            return -1;
        else if (a.department > b.department)
            return 1;
        else
            return 0;
    });
}

function createTblHeader() {
    var stdmoke = new Employee('', '', '', '');
    var tr = document.createElement("tr");
    for (var i in stdmoke) {
        var newTh = document.createElement("th");
        if (typeof stdmoke[i] != "function") {
            newTh.innerText = i;
            tr.append(newTh);
        }
    }

      var delTh = document.createElement("th");
    delTh.innerText = "Delete";
    tr.append(delTh);

    document.getElementById("_table").append(tr);

}
function displayEmployees(array) {
    document.getElementById("_table").innerHTML = "";
    createTblHeader();

    for (var i in array) {
        createNewTR(array[i]);
    }
}



document.getElementById("filter").addEventListener("change", function () {
    var filterValue = this.value;
    var filtered = [];

    
      if (filterValue === "greater") {
        filtered = EmployeeArray.filter(function (agegreat) {
            return agegreat.age > 50;
        });
    } else if (filterValue === "less") {
        filtered = EmployeeArray.filter(function (ageless) {
            return ageless.age <= 50;
        });
    } else {
        filtered = EmployeeArray;
    }

    displayEmployees(filtered);
});


    document.getElementById('add').addEventListener('click',function(){

LoadingData()
         var adding = getInputsData();
    if (adding) {


        if (EmployeeArray.length === 1) {
            createTblHeader(); 
        }
        displayEmployees(EmployeeArray);
    }
       
    })


    function createNewTR(_Object,index) {
    var newTr = document.createElement("tr");
    for (var i in _Object) {
        if (typeof _Object[i] != "function") {
            var newTD = document.createElement("td");
            newTD.innerText = _Object[i];
            newTr.append(newTD);
        }
    }


     var actionTD = document.createElement("td");
    var delBtn = document.createElement("button");
    delBtn.innerText = "Delete";


    delBtn.addEventListener("click", function () {
        EmployeeArray.splice(index, 1);  
        displayEmployees(EmployeeArray); 
    });

    actionTD.append(delBtn);
    newTr.append(actionTD);
    document.getElementById("_table").append(newTr);
}



function LoadingData() {

    var MyEmployeeArray = JSON.parse(localStorage.getItem("EmployeeArray"));

    for (var i in MyEmployeeArray) {
        createNewTR(MyEmployeeArray[i]);
    }}
