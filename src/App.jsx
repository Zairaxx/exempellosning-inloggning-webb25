import { useEffect, useState } from 'react'
import './App.css'

function App() {
  //Inputs
  const [username,setUsername] = useState("")
  const [password,setPassword] = useState("")
  const [newTodo,setNewTodo] = useState("")

  const [loggedInUser, setLoggedInUser] = useState(JSON.parse(sessionStorage.getItem("loggedInUser")) || null);


  useEffect(() => {
    sessionStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));
  },[loggedInUser])

  const handleLogin = () => {
    //Hämta registrerade användare
  let registeredUsers = JSON.parse(localStorage.getItem("users")) || [];

  //Kolla igenom och hitta en match
  let loggedInUser = registeredUsers.find(user => user.username === username && user.password === password)
  
  //Uppdatera state
  if(loggedInUser){
      setLoggedInUser(loggedInUser);
  }
  }

  const handleRegister = () => {

    //Skapar ny användare
    let newUser = {
      username,
      password,
      todos: []
    }
    //Hämtar existerande användare, lägger in nya användaren och sparar i localStorage
    let users = JSON.parse(localStorage.getItem("users")) || [];
    localStorage.setItem("users", JSON.stringify([...users, newUser]))

  }

  const handleLogout = () => {
    sessionStorage.clear();
    setLoggedInUser(null);
  }

  const addTodo = () => {

    let updatedUser = {...loggedInUser};
    updatedUser.todos.push(newTodo);

    //Hitta användare i localStorage och uppdatera
    let users = JSON.parse(localStorage.getItem("users"));
    let index = users.findIndex(user => user.username === loggedInUser.username && user.password === loggedInUser.password)
    users[index] = updatedUser;


    localStorage.setItem("users", JSON.stringify(users));

    setLoggedInUser(updatedUser);
  }

  return (
    <>
     <h1>Inloggningssida</h1>
     { !loggedInUser ? <div>
        <input type="text" placeholder='Användarnamn' onChange={(e) => {setUsername(e.target.value)}}/>
        <input type="password" placeholder='Lösenord' onChange={(e) => {setPassword(e.target.value)}} />
        <div>
          <button onClick={handleLogin}>Logga in</button>
          <button onClick={handleRegister}>Registrera</button>
        </div>
      </div> : <div>

        <h2>Välkommen {loggedInUser.username} <button onClick={handleLogout}>Logga ut</button></h2>

        <input type="text" placeholder='Lägg till todo' onChange={(e) => setNewTodo(e.target.value)} />
        <button onClick={addTodo}>Lägg till</button>
        <ul id="todo-list">
          {loggedInUser.todos.map(todo => <li>{todo}</li>)}
        </ul>
      </div>
     }
    </>
  )
}

export default App
