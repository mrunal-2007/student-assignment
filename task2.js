let arr = [];

function addUser() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let phonenumber = document.getElementById("phone").value;
  let address = document.getElementById("address").value;
  arr.push({
    name,
    email,
    phonenumber,
    address,
  });
  display();
}

function display() {
  let show = document.getElementById("show");
  show.innerHTML = null;
  for (let i = 0; i < arr.length; i++) {
    let val = arr[i];
    let div = document.createElement("div");
    div.style.border = "1px solid black";
    div.style.width = "45%";
    let p1 = document.createComment("p");
    p1.innerText = val.name;
    let p2 = document.createElement("p");
    p2.innerText = val.email;
    let p3 = document.createElement("p");
    p3.innerText = val.phonenumber;
    let p4 = document.createElement("p");
    p4.innerText = val.address;
    div.appendChild(p1);
    div.appendChild(p2);
    div.appendChild(p3);
    div.appendChild(p4);
    show.appendChild(div);
  }
}
