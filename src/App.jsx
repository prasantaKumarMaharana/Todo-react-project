import AppName from "./Comonent/AppName"
import AddTodo from "./Comonent/AddTodo"
import TodoItem1 from "./Comonent/TodoItem1"
import TodoItem2 from "./Comonent/TodoItem2"
import "./Style.css";

function App() {


  return (
    <div>
      <center className="container text-center">
        <AppName/>
        

          
          <div className="items-container">
          <AddTodo/>
          <TodoItem1/>
          <TodoItem2/>
          </div>
        
          

        
      </center>

    </div>
  )
}

export default App
