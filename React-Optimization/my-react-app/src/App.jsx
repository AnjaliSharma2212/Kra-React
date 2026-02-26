import { memo, useCallback, useMemo, useRef, useState } from 'react'
import './App.css'

//-------------- Conditional Rendering
// Conditional Rendering is Showing / Hiding UI based on some condition
// In react we do not hide elements, we decide to render them.
function ConditionalRendering() {
  const [isloggedIn, setIsLoggedIn] = useState(true)

  // here passing a condition if the user is not logged in then show Login button else logout
  // this is conditional rendering, based on coondition component is rendered.
  return (
    <>
      {isloggedIn ? <p>Please log-In </p> : <p>You are LoggedIn</p>}

      <button onClick={() => setIsLoggedIn(!isloggedIn)}>
        {isloggedIn ? "Login" : "logout"}
      </button>
    </>
  )
}

// UseMemo
// Use memo is a react hook which is used to avoid the unnecessary calculation and function will reCalculate the expensive calculation even when no chnage in calcualtion variables.
const ExpensiveChild = memo(({ value, onIncrement }) => {
  console.log("expensive calculation.")

  return (
    <>
      <h2>Component (memoized)</h2>
      <h4>Valur from parent {value}</h4>
      <button onClick={onIncrement}>Increment from child</button>
    </>
  )
})


function App() {
  const [count, setCount] = useState(0)
  const [text, setText] = useState("")
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn UseMemo", completed: false },
    { id: 2, text: "Learn UseRef", completed: true },
    { id: 3, text: "Learn Nextjs", completed: false }
  ])
  const [showCompleted, setshowCompleted] = useState(false)

  // useref does not cause re-render
  // useref we use when we don't want Changes on UI
  const inputRef = useRef()
  const renderCount = useRef(0)
  renderCount.current += 1;

  // useMemo:- the expensive cal cached
  const expensiveCalculation = useMemo(() => {
    console.log("Expensive calculation running...")
    let total = 0
    for (let i = 0; i < 10000000; i++) {
      total += i * 2
    }
    return total
  }, [count])

  //useMemo - filter by conditional rendering
  const filterTodos = useMemo(() => {
    console.log("filtering todo")
    return showCompleted ?
      todos
      : todos.filter((todo) => !todo.completed)
  }, [todos, showCompleted])

  // useCallback - > react hook is used to avoid the uncessary re-creatation of fun

  const handleIncrement = useCallback(() => {
    setCount((prev) => prev + 1)
  }, [])

  const focusInput = () => {
    inputRef.current.focus()
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ?
        { ...todo, completed: !todo.completed } : todo
    ))
  }
  return (
    <>
      {/* Component rendered */}
      <section style={{ padding: "12px", margin: "13px" ,}}>
        <h2>React hooks</h2>
        <h4>Component rendered {renderCount.current}</h4>
      </section>

      {/* useref example */}
      <section style={{ padding: '10px', border: '1px solid yellow', margin: '10px 0'}}>
        <h2>Useref Example</h2>
        <input type='text'
        placeholder='Enter todo'
          ref={inputRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={focusInput}>Focus</button>
      </section>

      {/* UseMemo */}
      <section style={{ padding: '10px', border: '1px solid blue', margin: '10px 0'}}>
        <h2>UseMemo Example</h2>
        <p>Count: {count}</p>
        <p>Expensive calculation {expensiveCalculation}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
      </section>

      {/* UseCallback and lifting example */}
      <section style={{ padding: '10px', border: '1px solid violet', margin: '10px 0'}}>
        <h2>UseCallback & Lifting</h2>
        <ExpensiveChild value={count} onIncrement={handleIncrement} />
      </section>

      <section style={{ padding: '10px', border: '1px solid brown', margin: '10px 0'}}>
        <h2>Conditional Rendering</h2>
        <button onClick={()=> setshowCompleted(!showCompleted)}>
          {showCompleted? "Hide" : "Show"} Completed</button>
         {filterTodos.map(todo=>(
          <li key={todo.id} onClick={()=> toggleTodo(todo.id)}>
            {todo.completed ? "✅":"❌"}
            {todo.text}
              {todo.completed && <span style={{color:"green"}}> !DONE</span> }
              </li>
         ))}
       {todos.length===0 && <p>No todos added</p>}
        <ConditionalRendering />
      </section>

    </>
  )
}

export default App
