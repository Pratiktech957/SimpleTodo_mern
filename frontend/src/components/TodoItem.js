// src/components/TodoItem.js
import React from "react";

const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <li className="todo-item">
      <span
        className={todo.completed ? "completed" : ""}
        onClick={() => onToggle(todo._id, todo.completed)}
      >
        {todo.text}
      </span>
      <button className="delete-btn" onClick={() => onDelete(todo._id)}>
        ❌
      </button>
    </li>
  );
};

export default TodoItem;
