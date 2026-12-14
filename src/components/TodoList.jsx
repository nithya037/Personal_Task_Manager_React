import { useState } from "react";
import ToDoItems from "./ToDoItems";

const filters = [
    { value: "all", label: "All" },
    { value: "active", label: "To do" },
    { value: "done", label: "Done" },
];

const priorityOrder = { high: 0, medium: 1, low: 2 };

function TodoList({ list, onToggle, onEdit, onDelete, onClearCompleted }) {
    const [filter, setFilter] = useState("all");
    const [search, setSearch] = useState("");

    const visible = list
        .filter((t) => filter === "all" || (filter === "done" ? t.done : !t.done))
        .filter((t) => t.activity.toLowerCase().includes(search.toLowerCase()))
        // unfinished first, then by priority
        .sort((a, b) => a.done - b.done || priorityOrder[a.priority] - priorityOrder[b.priority]);

    const doneCount = list.filter((t) => t.done).length;

    let emptyMessage = "";
    if (list.length === 0) emptyMessage = "No tasks yet. Add your first one on the left.";
    else if (visible.length === 0) emptyMessage = "Nothing matches. Try another filter or search.";

    return (
        <div className="bg-gray-200 rounded-2xl p-5">
            <div className="flex justify-between items-start gap-3 flex-wrap">
                <div>
                    <h2 className="text-2xl font-medium">Today's activity</h2>
                    <p className="text-gray-500">Tick tasks off as you finish them.</p>
                </div>
                {doneCount > 0 && (
                    <button
                        onClick={onClearCompleted}
                        className="text-sm px-3 py-1.5 rounded-full bg-white hover:bg-red-100 hover:text-red-700 cursor-pointer transition-colors"
                    >
                        Clear {doneCount} done
                    </button>
                )}
            </div>

            <div className="mt-4 flex gap-3 flex-wrap items-center">
                <div className="flex bg-white rounded-full p-1">
                    {filters.map((f) => (
                        <button
                            key={f.value}
                            onClick={() => setFilter(f.value)}
                            aria-pressed={filter === f.value}
                            className={`px-4 py-1 rounded-full text-sm cursor-pointer transition-colors ${
                                filter === f.value ? "bg-[#232323] text-white" : "hover:bg-gray-100"
                            }`}
                        >
                            {f.label}
                        </button>
                    ))}
                </div>
                <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search tasks"
                    className="grow min-w-40 rounded-full bg-white px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#232323]"
                />
            </div>

            <ul className="mt-5 flex flex-col gap-2">
                {visible.map((item) => (
                    <ToDoItems
                        key={item.id}
                        item={item}
                        onToggle={onToggle}
                        onEdit={onEdit}
                        onDelete={onDelete}
                    />
                ))}
            </ul>

            {emptyMessage && (
                <p className="text-gray-500 text-center py-6">{emptyMessage}</p>
            )}
        </div>
    );
}

export default TodoList;