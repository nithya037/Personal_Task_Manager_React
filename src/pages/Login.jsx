import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";

const inputClass =
    "w-full p-3 rounded-lg border border-gray-600 bg-transparent text-white placeholder-gray-500 focus:outline-none focus:border-[#B379F2] focus:ring-1 focus:ring-[#B379F2]";

function Login({ users, setCurrentUser }) {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = (event) => {
        event.preventDefault();

        const foundUser = users.find(
            (u) =>
                u.username.toLowerCase() === username.trim().toLowerCase() &&
                u.password === password
        );

        if (!foundUser) {
            setError("Username or password is incorrect. Check both and try again.");
            return;
        }

        setCurrentUser(foundUser.username);
        navigate("/landing", { replace: true });
    };

    return (
        <AuthLayout
            title="Welcome back"
            heading="Log in"
            text="Pick up your tasks where you left off."
        >
            <form className="flex flex-col gap-4" onSubmit={handleLogin}>
                <input
                    type="text"
                    value={username}
                    className={inputClass}
                    placeholder="Username"
                    autoComplete="username"
                    onChange={(e) => { setUsername(e.target.value); setError(""); }}
                    required
                />

                <div className="relative">
                    <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        className={`${inputClass} pr-12`}
                        placeholder="Password"
                        autoComplete="current-password"
                        onChange={(e) => { setPassword(e.target.value); setError(""); }}
                        required
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white cursor-pointer"
                    >
                        <i className={`fa-regular ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
                    </button>
                </div>

                {error && (
                    <p role="alert" className="text-red-400 text-sm">{error}</p>
                )}

                <button
                    type="submit"
                    className="w-full py-3 rounded-lg bg-[#B379F2] hover:bg-[#a063e6] text-[#16171D] font-semibold cursor-pointer transition-colors"
                >
                    Log in
                </button>

                <p className="text-gray-400 text-sm">
                    New here?{" "}
                    <Link to="/signup" className="text-white underline underline-offset-4">
                        Create an account
                    </Link>
                </p>
            </form>
        </AuthLayout>
    );
}

export default Login;
