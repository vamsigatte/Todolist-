let todolist=[
    // {task:"Meet the Prabas"},
    // {task:"Meet the Raviteja"},
    // {task:"Meet the Modi"},
    // {task:"Meet the CBN"},
    // {task:"Meet the Google"}
]

function display()
{
    let refElem = document.getElementById("ref")
    let trs="";
    for(let ind in todolist)
    {
        trs+=`
        <tr>
            <td class="fw-bold">${todolist[ind].task}</td>
            <td><button class="btn btn-danger" onclick="deletetask(${ind});">Delete</button></td>
            <td>
                <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal" onclick="edittask(${ind});">Edit</button>
            </td>
           <td><button class="btn btn-success" onclick="acceptTask(${ind});">Accepted</button></td>
<td><button class="btn btn-warning" onclick="rejectTask(${ind});">Rejected</button></td>


        </tr>
        `
    }
    let table= `
         <table class="table">
            ${trs}
        </table>
    `
    refElem.innerHTML=table;
}
display();

function deletetask(index)
{
    todolist.splice(index,1);
    console.log(todolist)
    display();

}

function addTask()
{
    let textboxEle = document.getElementById("textbox")
    let obj ={
        task:textboxEle.value
    }
    todolist.push(obj)
    display();
    textboxEle.value="";  
}
let ind=0;
function edittask(index)
{
    ind =index;
    let edittext = document.getElementById("edittextbox")
    edittext.value = todolist[index].task
    // console.log(todolist)
}
function save()
{
    let edittext = document.getElementById("edittextbox")
    let obj={
        task:edittext.value
    }
    todolist[ind]=obj;
    display();
    document.getElementById("edittextbox").value = "";
}



let Aprovedlist=[];
let Rejectedlist=[];

function acceptTask(index)
{
    Aprovedlist.push(todolist[index])
    todolist.splice(index,1)
    display();
}
function rejectTask(index)
{
    Rejectedlist.push(todolist[index])
    todolist.splice(index,1)
    display();
}

function showApproved() {
    let refElem = document.getElementById("ref");
    let trs = "";
    for (let task of Aprovedlist)
    {
        trs += `<tr><td class="fw-bold">${task.task}</td></tr>`;
    }
    refElem.innerHTML = `<table class="table">${trs}</table>`;
    
}

function showRejected() {
    let refElem = document.getElementById("ref");
    let trs = "";
    for (let task of Rejectedlist) {
        trs += `<tr><td class="fw-bold">${task.task}</td></tr>`;
    }
    refElem.innerHTML = `<table class="table">${trs}</table>`;
}
