// Shared shell for Login and Signup so both pages look the same.
function AuthLayout({ title, heading, text, children }) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#232323] p-4">
            <div className="w-full max-w-4xl grid md:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl">

                {/* Left: colour panel using the app's card colours */}
                <div className="hidden md:flex flex-col justify-between bg-[#F2F079] p-10 text-[#232323]">
                    <div className="flex gap-2">
                        <span className="h-3 w-3 rounded-full bg-[#232323]" />
                        <span className="h-3 w-3 rounded-full bg-[#B379F2]" />
                        <span className="h-3 w-3 rounded-full bg-[#B6E4EC]" />
                    </div>
                    <div>
                        <h2 className="text-4xl font-bold leading-tight">Plan the day.<br />Finish the day.</h2>
                        <p className="mt-4 text-[#232323]/70">
                            Add tasks, set priorities, tick them off and watch your progress grow.
                        </p>
                    </div>
                </div>

                {/* Right: form */}
                <div className="bg-[#16171D] text-white p-8 sm:p-10">
                    <p className="text-sm text-gray-400">{title}</p>
                    <h1 className="text-3xl font-semibold mt-1">{heading}</h1>
                    <p className="text-gray-300 mt-2 mb-6">{text}</p>
                    {children}
                </div>
            </div>
        </div>
    );
}

export default AuthLayout;
