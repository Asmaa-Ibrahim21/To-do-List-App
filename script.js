

const btn=document.querySelector(".btn");
const inputOfTask=document.getElementById("input-task");
const TaskList=document.querySelector(".task-list")

function addTasK(){
    let copy=inputOfTask.value;
    if(copy === ""){
    alert("You must enter a task Value");
    }
    else{
    let li=document.createElement("li");
    let span=document.createElement("span");
    li.innerHTML=copy;
    TaskList.appendChild(li);
    span.innerHTML="&times";
    li.appendChild(span);
   }
    inputOfTask.value="";
    saveData();
}

btn.addEventListener("click",addTasK);
TaskList.addEventListener("click",(e) =>{
  if(e.target.tagName == "LI"){
    e.target.classList.toggle("checked");
    saveData();
  }
  
    else if(e.target.tagName=="SPAN"){
    e.target.parentElement.remove();
    saveData();
  }
  
});

inputOfTask.addEventListener("keydown",(e)=>{
    if(e.key=="Enter")
        addTasK();}
);

function saveData(){
    localStorage.setItem("List",TaskList.innerHTML);
}
function getData(){
    TaskList.innerHTML=localStorage.getItem("List");
}

getData();