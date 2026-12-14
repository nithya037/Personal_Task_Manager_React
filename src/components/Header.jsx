function Header({ name, greeting }) {
    return (
        <div className="text-[#232323] py-2">
            <h1 className="text-3xl sm:text-4xl font-medium">
                {greeting}, <span className="font-bold capitalize">{name}</span>
            </h1>
            <p className="text-lg mt-1 text-gray-500">Here's what your day looks like.</p>
        </div>
    );
}

export default Header;
