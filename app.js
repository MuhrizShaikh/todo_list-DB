

const firebaseConfig = {
  apiKey: "AIzaSyBzUOncNNyhWbi9DnGT4xeJnxK-avpuQQI",
  authDomain: "todoapp-79319.firebaseapp.com",
  projectId: "todoapp-79319",
  storageBucket: "todoapp-79319.firebasestorage.app",
  messagingSenderId: "929125722823",
  appId: "1:929125722823:web:4a9ebae11b32ef0b716ce2",
  measurementId: "G-BLDLGCJLEP"
};

 var app = firebase.initializeApp(firebaseConfig);


 
firebase.database().ref("todos").on("child_added", function (data) {
  console.log(data.val());

  var liElement = document.createElement("li");

     var ulElement = document.getElementById("items_data");


  var liText = document.createTextNode(data.val().todo_value);

      liElement.appendChild(liText);

  
  var DelbtnElement = document.createElement("button");

  DelbtnElement.innerText = "DELETE";

  DelbtnElement.setAttribute("onclick", "deleteSingleTodo(this)");
      DelbtnElement.setAttribute("id", data.val().id);

  DelbtnElement.setAttribute("class", "deletebtn");
  liElement.appendChild(DelbtnElement);

               // Edit button
  var EditbtnElement = document.createElement("button");
   EditbtnElement.innerText = "EDIT";

  EditbtnElement.setAttribute("onclick", "EditSingleTodo(this)");

  EditbtnElement.setAttribute("id", data.val().id); 
  
  EditbtnElement.setAttribute("class", "Editbtn");

  liElement.appendChild(EditbtnElement);

  ulElement.appendChild(liElement);
});

// Add todo
function addTodo() {
  var todoInput = document.getElementById("todoInput");
  if (todoInput.value.trim() === "") return;

  var id = firebase.database().ref("todos").push().key;
  var obj = {
    todo_value: todoInput.value,
    id: id,
  };

  firebase.database().ref(`todos/${id}`).set(obj);
  todoInput.value = "";
}

// delete one todos
function deleteAllTodos() {
  document.getElementById("items_data").innerHTML = "";
  firebase.database().ref("todos").remove();
}

// delete 1 todo
function deleteSingleTodo(e) {
  e.parentNode.remove();
  firebase.database().ref(`todos/${e.id}`).remove();
}

// Edit todo
function EditSingleTodo(e) {
  var userInput = prompt("Enter Updated value");
  if (!userInput) return;

  e.parentNode.firstChild.nodeValue = userInput;

  var obj = {
    todo_value: userInput,
    id: e.id,
  };

  firebase.database().ref(`todos/${e.id}`).set(obj);
}