import React, { useState, useEffect } from "react";
import "./App.css";

const App = () => {

  const [todo, setTodo] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todo));
  }, [todo]);

  const addTodo = () => {
    if (input.trim()) {
      setTodo([
        ...todo,
        {
          id: Date.now(),
          text: input,
          completed: false,
        },
      ]);

      setInput("");
    }
  };

  const toggleCompleted = (id) => {
    setTodo(
      todo.map((t) =>
        t.id === id
          ? { ...t, completed: !t.completed }
          : t
      )
    );
  };

  const deleteTodo = (id) => {
    setTodo(todo.filter((t) => t.id !== id));
  };

  const startEditing = (id, text) => {
    setEditingId(id);
    setEditingText(text);
  };

  const saveEdit = (id) => {
    if (editingText.trim()) {
      setTodo(
        todo.map((t) =>
          t.id === id
            ? { ...t, text: editingText }
            : t
        )
      );

      setEditingId(null);
      setEditingText("");
    }
  };

  return (
    <div className="container">

      <div className="todo-box">

        <h1 className="title">React Todo List</h1>

        <div className="input-section">

          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="text"
            placeholder="Add your task"
            className="task-input"
            onKeyDown={(e) =>
              e.key === "Enter" && addTodo()
            }
          />

          <button
            onClick={addTodo}
            className="add-btn"
          >
            Add
          </button>

        </div>

        <ul className="todo-list">

          {todo.map((item) => (

            <li key={item.id} className="todo-item">

              <input
                type="checkbox"
                checked={item.completed}
                onChange={() =>
                  toggleCompleted(item.id)
                }
                className="checkbox"
              />

              {editingId === item.id ? (
                <>
                  <input
                    value={editingText}
                    onChange={(e) =>
                      setEditingText(e.target.value)
                    }
                    onKeyDown={(e) =>
                      e.key === "Enter" &&
                      saveEdit(item.id)
                    }
                    className="edit-input"
                  />

                  <button
                    onClick={() =>
                      saveEdit(item.id)
                    }
                    className="save-btn"
                  >
                    Save
                  </button>
                </>
              ) : (
                <>
                  <span
                    className={
                      item.completed
                        ? "completed-text"
                        : "todo-text"
                    }
                  >
                    {item.text}
                  </span>

                  <button
                    onClick={() =>
                      startEditing(
                        item.id,
                        item.text
                      )
                    }
                    className="edit-btn"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      deleteTodo(item.id)
                    }
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </>
              )}

            </li>
          ))}

        </ul>

      </div>

    </div>
  );
};

export default App;