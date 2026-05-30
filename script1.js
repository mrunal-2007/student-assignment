let display = document.getElementById("display")
let parent =document.getElementById("parent")

let arr = []
let total = 0
function addAmount(){
    parent.innerHTML=" "
    for(i=0;i<arr.length;i++){
        let p = document.createElement("p")
        p.innerText=arr[i]
        parent.appendChild(p)
    }
}

function addTodo(){
    let value = Number(display.value)
    arr.push(value)
    total = total + value
    document.getElementById("total").innerHTML=total
    addAmount()
}
    