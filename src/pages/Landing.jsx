import { useState, useEffect } from "react";
import Header from "../components/Header";
import Card from "../components/Card";
import TodoContainer from "../components/TodoContainer";
import useLocalStorage from "../hooks/useLocalStorage";

function getGreeting(date) {
    const hour = date.getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
}

function Landing({ user, onLogout }) {
    // Live clock
    const [now, setNow] = useState(new Date());
    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    // Each user gets their own saved task list
    const [list, setList] = useLocalStorage(`todos_${user}`, [
        { id: 1, activity: "Study hard", done: false, priority: "high" },
        { id: 2, activity: "Learn something new", done: false, priority: "medium" },
        { id: 3, activity: "Take a warm shower", done: true, priority: "low" },
    ]);

    const total = list.length;
    const done = list.filter((t) => t.done).length;
    const percent = total === 0 ? 0 : Math.round((done / total) * 100);

    return (
        <div className="min-h-screen bg-[#232323] p-3 sm:p-8 lg:p-16">
            <div className="bg-[#EFEFEF] p-5 sm:p-10 lg:p-14 rounded-2xl">

                <div className="flex justify-between items-start gap-4">
                    <Header name={user} greeting={getGreeting(now)} />
                    <button
                        onClick={onLogout}
                        className="shrink-0 px-4 py-2 rounded-lg bg-[#232323] hover:bg-red-600 text-white font-medium cursor-pointer transition-colors"
                    >
                        <i className="fa-solid fa-arrow-right-from-bracket mr-2"></i>
                        Log out
                    </button>
                </div>

                <div className="flex gap-5 flex-wrap mt-4">
                    <Card
                        bgColor="#B379F2"
                        icon="fa-regular fa-clock"
                        title={now.toLocaleTimeString("en-IN")}
                        subtitle={now.toLocaleDateString("en-IN", {
                            weekday: "long", day: "numeric", month: "long", year: "numeric",
                        })}
                    />
                    <Card
                        bgColor="#F2F079"
                        icon="fa-solid fa-list-check"
                        title={`${done} of ${total} done`}
                        subtitle="Today's tasks"
                    />
                    <Card
                        bgColor="#B6E4EC"
                        icon="fa-solid fa-chart-line"
                        title={`${percent}%`}
                        subtitle="Progress"
                    >
                        <div className="mt-3 h-2 w-full rounded-full bg-[#232323]/15">
                            <div
                                className="h-2 rounded-full bg-[#232323] transition-all duration-500"
                                style={{ width: `${percent}%` }}
                            />
                        </div>
                    </Card>
                </div>

                <TodoContainer list={list} setList={setList} />
            </div>
        </div>
    );
}

export default Landing;
