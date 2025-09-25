import React from 'react';

const TodoInput = ({ onAdd }) => {
  // Demo के लिए, हम एक fixed text जोड़ेंगे जब तक आप input field नहीं जोड़ते
  const handleAdd = () => {
      const newText = prompt("Enter new todo item:");
      if (newText) {
          onAdd(newText);
      }
  };

  return (
    <button className="btn-add-todo" onClick={handleAdd}>
      + Add a todo
    </button>
  );
};
export default TodoInput;