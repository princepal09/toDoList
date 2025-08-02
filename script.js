
const inputElem = document.getElementById('inputValue')
const btn = document.querySelector('.btn')
const mainTodoElem = document.querySelector('.todo-lists-elem')

let localTodoLists = getTodoListFromLocal() || [] ;

function getTodoListFromLocal (){
  return JSON.parse(localStorage.getItem('todoList'));
} 

const addTodoListLocalStorage = (localTodoLists) =>{
  return localStorag1e.setItem('todoList',JSON.stringify(localTodoLists))
}


const addTodoDynamicElement = (currElem) =>{
   const newElem = document.createElement('div');
  newElem.classList.add('main_todo_div');
  newElem.innerHTML = `<li>${currElem}</li>
  <button class="deleteBtn"> Delete </button>
  ` 
  mainTodoElem.append(newElem);
  // console.log(localTodoLists)
}


const addTodoList = () =>{
 
  let inputValue = inputElem.value.trim();

  if ( inputValue !== "" && !localTodoLists.includes(inputValue)) { 
    
  localTodoLists.push(inputValue);
  localTodoLists = [... new Set(localTodoLists)];
  // console.log(localTodoLists)
  localStorage.setItem('todoList',JSON.stringify(localTodoLists))

  addTodoDynamicElement(inputValue);
  }
 
}

const showTodoList = () =>{
  console.log(localTodoLists)

  localTodoLists.forEach( (currElem) =>{
      addTodoDynamicElement(currElem);
      
  } )
}

showTodoList();


// remove the data

const removeTodoElem = (e) =>{
  const todoToRemove = e.target
  let todoListContent = todoToRemove.previousElementSibling.innerText ;
  let parentElem = todoToRemove.parentElement;

  // console.log(todoListContent)

 localTodoLists = localTodoLists.filter( (currTodo)=>{
  // console.log(currTodo)
     return currTodo.toLowerCase() !== todoListContent.toLowerCase();
  } )

  addTodoListLocalStorage(localTodoLists);
  parentElem.remove();
  console.log(localTodoLists)
  
  
}

mainTodoElem.addEventListener('click',((e)=>{
    e.preventDefault();
    if(e.target.classList.contains('deleteBtn')){
    removeTodoElem(e);
    }
} ))

btn.addEventListener('click', (e) => {
   e.preventDefault();

   addTodoList();
   inputElem.value = ""
})