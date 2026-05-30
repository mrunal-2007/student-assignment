let up = document.getElementById("up");
let ad = document.getElementById("ad");

up.style.display = "none";

let arr = [];
let editIndex = null;

function student() {
  let name = document.getElementById("name").value;
  let studentClass = document.getElementById("class").value;
  let rollno = document.getElementById("rollno").value;
  let maths = document.getElementById("maths").value;
  let english = document.getElementById("english").value;
  let hindi = document.getElementById("hindi").value;
  let science = document.getElementById("science").value;
  let sanskrit = document.getElementById("sanskrit").value;

  arr.push({
    name,
    studentClass,
    rollno,
    maths,
    english,
    hindi,
    science,
    sanskrit,
  });

  display();
}

function display() {
  let show = document.getElementById("show");
  show.innerHTML = "";

  for (let i = 0; i < arr.length; i++) {
    let val = arr[i];

    let div = document.createElement("div");

    let p1 = document.createElement("p");
    p1.innerText = val.name;

    let p2 = document.createElement("p");
    p2.innerText = val.studentClass;

    let p3 = document.createElement("p");
    p3.innerText = val.rollno;

    let p4 = document.createElement("p");
    p4.innerText = val.maths;

    let p5 = document.createElement("p");
    p5.innerText = val.english;

    let p6 = document.createElement("p");
    p6.innerText = val.hindi;

    let p7 = document.createElement("p");
    p7.innerText = val.science;

    let p8 = document.createElement("p");
    p8.innerText = val.sanskrit;

    let editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.onclick = function () {
      editTodo(i);
    };

    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.onclick = function () {
      deleteTodo(i);
    };

    div.appendChild(p1);
    div.appendChild(p2);
    div.appendChild(p3);
    div.appendChild(p4);
    div.appendChild(p5);
    div.appendChild(p6);
    div.appendChild(p7);
    div.appendChild(p8);

    div.appendChild(editBtn);
    div.appendChild(delBtn);

    show.appendChild(div);
  }
}

function deleteTodo(index) {
  arr.splice(index, 1);
  display();
}

function editTodo(index) {
  editIndex = index;

  document.getElementById("name").value = arr[index].name;
  document.getElementById("class").value = arr[index].studentClass;
  document.getElementById("rollno").value = arr[index].rollno;
  document.getElementById("maths").value = arr[index].maths;
  document.getElementById("english").value = arr[index].english;
  document.getElementById("hindi").value = arr[index].hindi;
  document.getElementById("science").value = arr[index].science;
  document.getElementById("sanskrit").value = arr[index].sanskrit;

  up.style.display = "inline";
  ad.style.display = "none";
}

function updateTodo() {
  let name = document.getElementById("name").value;
  let studentClass = document.getElementById("class").value;
  let rollno = document.getElementById("rollno").value;
  let maths = document.getElementById("maths").value;
  let english = document.getElementById("english").value;
  let hindi = document.getElementById("hindi").value;
  let science = document.getElementById("science").value;
  let sanskrit = document.getElementById("sanskrit").value;

  arr[editIndex] = {
    name,
    studentClass,
    rollno,
    maths,
    english,
    hindi,
    science,
    sanskrit,
  };

  up.style.display = "none";
  ad.style.display = "inline";

  display();
}