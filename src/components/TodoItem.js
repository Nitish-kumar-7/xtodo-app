import React from 'react';

const TodoItem = ({ todo, onToggle }) => {
  return (
    <div className={`todo-item ${todo.done ? 'done' : ''}`}>
      <input 
        type="checkbox" 
        checked={todo.done} 
        onChange={() => onToggle(todo.id)} 
        className="todo-checkbox"
      />
      <span className="todo-text">{todo.text}</span>
    </div>
  );
};
export default TodoItem;