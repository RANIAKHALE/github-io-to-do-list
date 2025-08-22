function add(){

    let task_input=document.getElementById("task").value.trim()

    if (task_input==""){
       alert("missing value pls try again") 
      return
    }

    let li=  document.createElement("li");

    li.innerHTML=`<span>${task_input}</span> <button onclick="this.parentElement.remove()">Remove</button>`;

    document.getElementById("list").appendChild(li);

   document.getElementById("task").value="";
  
  
}