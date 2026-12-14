import { useState } from "react";

const priorityDot = {
    high: "bg-red-400",
    medium: "bg-yellow-400",
    low: "bg-green-400",
};

function ToDoItems({ item, onToggle, onEdit, onDelete }) {
    const [editing, setEditing] = useState(false);
    const [text, setText] = useState(item.activity);

    const save = () => {
        const trimmed = text.trim();
        if (trimmed) onEdit(item.id, trimmed);
        else setText(item.activity);
        setEditing(false);
    };

    const cancel = () => {
        setText(item.activity);
        setEditing(false);
    };

    return (
        <li className="px-4 py-2.5 flex items-center gap-3 bg-[#232323] text-[#EFEFEF] rounded-3xl">

            {/* Tick circle */}
            <button
                onClick={() => onToggle(item.id)}
                aria-label={item.done ? "Mark as not done" : "Mark as done"}
                className={`h-6 w-6 shrink-0 rounded-full border-2 flex items-center justify-center cursor-pointer transition-colors ${
                    item.done ? "bg-[#B6E4EC] border-[#B6E4EC] text-[#232323]" : "border-gray-500 hover:border-[#B6E4EC]"
                }`}
            >
                {item.done && <i className="fa-solid fa-check text-xs"></i>}
            </button>

            <span
                className={`h-2.5 w-2.5 shrink-0 rounded-full ${priorityDot[item.priority] || priorityDot.medium}`}
                title={`${item.priority} priority`}
            />

            {/* Text or edit box */}
            {editing ? (
                <input
                    autoFocus
                    value={text}
                    maxLength={80}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") save();
                        if (e.key === "Escape") cancel();
                    }}
                    onBlur={save}
                    className="grow bg-transparent border-b border-gray-500 focus:outline-none focus:border-[#B6E4EC]"
                />
            ) : (
                <span
                    onDoubleClick={() => setEditing(true)}
                    className={`grow wrap-break-word ${item.done ? "line-through text-gray-500" : ""}`}
                >
                    {item.activity}
                </span>
            )}

            {/* Actions */}
            {!editing && (
                <button
                    onClick={() => setEditing(true)}
                    aria-label="Edit task"
                    className="text-gray-400 hover:text-[#B6E4EC] cursor-pointer transition-colors"
                >
                    <i className="fa-solid fa-pen text-sm"></i>
                </button>
            )}
            <button
                onClick={() => onDelete(item.id)}
                aria-label="Delete task"
                className="text-gray-400 hover:text-[#ffaa00] cursor-pointer transition-colors"
            >
                <i className="fa-regular fa-trash-can"></i>
            </button>
        </li>
    );
}

export default ToDoItems;