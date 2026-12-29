let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let error = document.getElementById("error");
let count = document.getElementById("count");
let taskList = document.getElementById("taskList");
function addTask(){
   if(taskInput.value.trim()===""){
    error.textContent ="Please enter a task!";
   }else{
    error.textContent="";
    let newli = document.createElement("li");
    let span = document.createElement("span");
    span.textContent=taskInput.value;
      newli.appendChild(span);
      taskInput.value=""
      let deleteBtn = document.createElement("button");
      newli.appendChild(deleteBtn);
      taskList.appendChild(newli);
            count.textContent = taskList.children.length;
      deleteBtn.textContent = "Delete"
      deleteBtn.addEventListener("click",function(){
        newli.remove();
        count.textContent = taskList.children.length;
      })
      span.addEventListener("click",function(){
        span.classList.toggle("completed")
      })
   }
}
addBtn.addEventListener("click",function(){
  addTask();
 
})
taskInput.addEventListener("keydown",function(event){
  if(event.key==="Enter"){
    addTask();
  }
});
