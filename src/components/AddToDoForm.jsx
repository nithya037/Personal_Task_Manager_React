import { useState } from "react";

const priorities = [
    { value: "high", label: "High", dot: "bg-red-400" },
    { value: "medium", label: "Medium", dot: "bg-yellow-400" },
    { value: "low", label: "Low", dot: "bg-green-400" },
];

function AddToDoForm({ onAdd }) {
    const [input, setInput] = useState("");
    const [priority, setPriority] = useState("medium");

    const handleSubmit = (event) => {
        event.preventDefault();
        const text = input.trim();
        if (!text) return;
        onAdd(text, priority);
        setInput("");
    };

    return (
        <div className="bg-white rounded-2xl p-5">
            <h2 className="text-2xl font-medium">Add a task</h2>
            <p className="text-gray-500">What do you want to get done?</p>

            <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
                <input
                    value={input}
                    type="text"
                    maxLength={80}
                    className="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:border-[#232323]"
                    placeholder="Next activity..."
                    onChange={(e) => setInput(e.target.value)}
                />

                <div>
                    <p className="text-sm text-gray-500 mb-2">Priority</p>
                    <div className="flex gap-2 flex-wrap">
                        {priorities.map((p) => (
                            <button
                                key={p.value}
                                type="button"
                                onClick={() => setPriority(p.value)}
                                aria-pressed={priority === p.value}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm cursor-pointer transition-colors ${
                                    priority === p.value
                                        ? "bg-[#232323] text-white border-[#232323]"
                                        : "border-gray-300 hover:border-[#232323]"
                                }`}
                            >
                                <span className={`h-2.5 w-2.5 rounded-full ${p.dot}`} />
                                {p.label}
                            </button>
                        ))}
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={!input.trim()}
                    className="bg-[#232323] text-white font-medium p-3 rounded-lg cursor-pointer hover:bg-[#3a3a3a] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                    Add task
                </button>
            </form>
        </div>
    );
}

export default AddToDoForm;
