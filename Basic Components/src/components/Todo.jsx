import { useState } from "react";
export default function Todo() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleAddOrEdit = () => {
    if (input.trim === "") return;
    if (editIndex !== null) {
      //Edit exisiting todo
      const updatedTodos = todos.map((todo, index) =>
        index === editIndex ? input : todo,
      );
      setTodos(updatedTodos);
      setEditIndex(null);
    } else {
      //Add new todo
      setTodos([...todos, input]);
    }
    setInput("");
  };
  const handleDelete = (index) => {
    const updatedTodos = todos.filter((todo, i) => i !== index);
    setTodos(updatedTodos);
  };
  const handleEdit = (index) => {
    setInput(todos[index]);
    setEditIndex(index);
  };

  return (
    <>
      <div style={{ margin: "20px" }}>
        <h2>Todo List</h2>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a task"
          style={{
            marginLeft: "20px",
            marginRight: "20px",
            padding: "20px",
            borderRadius: "15px",
          }}
        />
        <button onClick={handleAddOrEdit}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
        <ul>
          {todos.map((todo, index) => (
            <li key={index} style={{ marginTop: "10px" }}>
              {todo}
              <button
                onClick={() => handleEdit(index)}
                style={{ marginLeft: "10px" }}
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(index)}
                style={{ marginLeft: "10px" }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
