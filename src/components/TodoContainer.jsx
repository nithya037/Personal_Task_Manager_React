import AddToDoForm from "./AddToDoForm";
import TodoList from "./TodoList";

// All task actions live here, so the child components stay simple.
function TodoContainer({ list, setList }) {

    const addTask = (activity, priority) => {
        setList([{ id: Date.now(), activity, done: false, priority }, ...list]);
    };

    const toggleTask = (id) => {
        setList(list.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
    };

    const editTask = (id, activity) => {
        setList(list.map((t) => (t.id === id ? { ...t, activity } : t)));
    };

    const deleteTask = (id) => {
        setList(list.filter((t) => t.id !== id));
    };

    const clearCompleted = () => {
        setList(list.filter((t) => !t.done));
    };

    return (
        <div className="my-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-start">
            <AddToDoForm onAdd={addTask} />
            <TodoList
                list={list}
                onToggle={toggleTask}
                onEdit={editTask}
                onDelete={deleteTask}
                onClearCompleted={clearCompleted}
            />
        </div>
    );
}

export default TodoContainer;
