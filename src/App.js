import React, { useState } from 'react';
import Header from './components/Header';
import TodoList from './components/TodoList';
import TodoInput from './components/TodoInput';
import './App.css'; // Global Styling

// Mock data जैसा इमेज में दिखाया गया है
const initialTodos = [
  { id: 1, text: "Clean my computer", done: false },
  { id: 2, text: "Buy a keyboard", done: false },
  { id: 3, text: "Write an article about @xstate/test", done: true },
];

function App() {
  const [todos, setTodos] = useState(initialTodos);

  // Todo को Toggle (Done/Not Done) करने का फंक्शन
  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  // नया Todo जोड़ने का फंक्शन
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(), // Unique ID के लिए
      text,
      done: false,
    };
    setTodos([...todos, newTodo]);
  };
    
  // Todos को फ़िल्टर करें (Done और Not Done)
  const thingsTodo = todos.filter(todo => !todo.done);
  const thingsDone = todos.filter(todo => todo.done);

  return (
    <div className="App">
      <Header />
      <div className="main-content-xtodo">
        <div className="title-bar">
          <h1 className="main-title">Things to get done</h1>
          <button className="btn-refresh">Refresh</button>
        </div>

        <h2 className="section-title">Things to do</h2>
        <TodoList todos={thingsTodo} onToggle={toggleTodo} />
        <TodoInput onAdd={addTodo} />
        
        <h2 className="section-title done-title">Things done</h2>
        <TodoList todos={thingsDone} onToggle={toggleTodo} />
      </div>
    </div>
  );
}

export default App;