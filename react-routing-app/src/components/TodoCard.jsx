const TodoCard = ({ todo }) => {
  return (
    <div className="todo-card">
      <h4>{todo.title}</h4>
      <p>
        Status:{" "}
        <span className={todo.completed ? "done" : "pending"}>
          {todo.completed ? "Completed" : "Not Completed"}
        </span>
      </p>
    </div>
  );
};

export default TodoCard;
