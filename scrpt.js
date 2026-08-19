fetch("https://jsonplaceholder.typicode.com/todos")
.then((result) =>{
    return result.json()
}).then((data)=>{
    console.log(data)
    showdata(data)
}).catch((error)=>{
    console.log("sumthing wrong")
})


function showdata(data){
    let table = document.querySelector(".tabledata");
     data.forEach(student => {

        let row = document.createElement("tr");

        let id = document.createElement("td");
        id.textContent= student.id;

        let username = document.createElement("td");
        username.textContent=student.title;

        let action = document.createElement("td");
        action.textContent=student.completed;


        row.appendChild(id);
        row.appendChild(username);
        row.appendChild(action);

        table.appendChild(row)
        
     });
}