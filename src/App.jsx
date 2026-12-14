import { Route, Routes, BrowserRouter, Navigate } from "react-router-dom";
import "./index.css";

import useLocalStorage from "./hooks/useLocalStorage";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Landing from "./pages/Landing.jsx";

function App() {
    // Registered users (saved in the browser)
    const [users, setUsers] = useLocalStorage("users", [
        { id: 1, username: "nithya", password: "123" },
        { id: 2, username: "raju", password: "123" },
    ]);

    // Who is logged in right now (stays logged in after refresh)
    const [currentUser, setCurrentUser] = useLocalStorage("currentUser", null);

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={
                        currentUser
                            ? <Navigate to="/landing" replace />
                            : <Login users={users} setCurrentUser={setCurrentUser} />
                    }
                />
                <Route
                    path="/signup"
                    element={
                        currentUser
                            ? <Navigate to="/landing" replace />
                            : <Signup users={users} setUsers={setUsers} setCurrentUser={setCurrentUser} />
                    }
                />
                <Route
                    path="/landing"
                    element={
                        currentUser
                            ? <Landing user={currentUser} onLogout={() => setCurrentUser(null)} />
                            : <Navigate to="/" replace />
                    }
                />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
