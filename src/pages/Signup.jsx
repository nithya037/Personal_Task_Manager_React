import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";

const inputClass =
    "w-full p-3 rounded-lg border border-gray-600 bg-transparent text-white placeholder-gray-500 focus:outline-none focus:border-[#F2F079] focus:ring-1 focus:ring-[#F2F079]";

function Signup({ users, setUsers, setCurrentUser }) {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    const addUser = (event) => {
        event.preventDefault();
        const name = username.trim();

        if (name.length < 3) return setError("Username needs at least 3 characters.");
        if (users.some((u) => u.username.toLowerCase() === name.toLowerCase()))
            return setError("That username is taken. Try another one.");
        if (password.length < 3) return setError("Password needs at least 3 characters.");
        if (password !== confirm) return setError("Passwords don't match.");

        const newUser = { id: Date.now(), username: name, password };
        setUsers([...users, newUser]);
        setCurrentUser(newUser.username); // log in straight away
        navigate("/landing", { replace: true });
    };

    const clearError = (setter) => (e) => { setter(e.target.value); setError(""); };

    return (
        <AuthLayout
            title="Get started"
            heading="Create your account"
            text="It takes a few seconds. Your tasks stay in this browser."
        >
            <form className="flex flex-col gap-4" onSubmit={addUser}>
                <input
                    type="text"
                    className={inputClass}
                    placeholder="Username"
                    value={username}
                    autoComplete="username"
                    onChange={clearError(setUsername)}
                    required
                />
                <input
                    type={showPassword ? "text" : "password"}
                    className={inputClass}
                    placeholder="Password"
                    value={password}
                    autoComplete="new-password"
                    onChange={clearError(setPassword)}
                    required
                />
                <input
                    type={showPassword ? "text" : "password"}
                    className={inputClass}
                    placeholder="Confirm password"
                    value={confirm}
                    autoComplete="new-password"
                    onChange={clearError(setConfirm)}
                    required
                />

                <label className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer select-none">
                    <input
                        type="checkbox"
                        checked={showPassword}
                        onChange={() => setShowPassword(!showPassword)}
                    />
                    Show passwords
                </label>

                {error && <p role="alert" className="text-red-400 text-sm">{error}</p>}

                <button
                    type="submit"
                    className="w-full py-3 rounded-lg bg-[#F2F079] hover:bg-[#e6e35f] text-[#16171D] font-semibold cursor-pointer transition-colors"
                >
                    Create account
                </button>

                <p className="text-gray-400 text-sm">
                    Already have an account?{" "}
                    <Link to="/" className="text-white underline underline-offset-4">Log in</Link>
                </p>
            </form>
        </AuthLayout>
    );
}

export default Signup;
