function Card({ bgColor, title, subtitle, icon, children }) {
    return (
        <div
            style={{ backgroundColor: bgColor }}
            className="grow basis-60 rounded-2xl px-6 py-5 text-[#232323] transition-shadow duration-300 hover:shadow-lg"
        >
            <div className="flex items-center justify-between">
                <p className="text-sm font-medium opacity-70">{subtitle}</p>
                {icon && <i className={`${icon} text-lg opacity-60`}></i>}
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold">{title}</h2>
            {children}
        </div>
    );
}

export default Card;
