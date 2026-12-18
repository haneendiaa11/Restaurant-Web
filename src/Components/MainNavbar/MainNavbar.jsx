import { FaUser, FaCaretDown } from "react-icons/fa";
import { Link } from "react-router-dom";

const navigationLinks = [
    { id: "home", label: "Home", destination: "/" },
    { id: "about", label: "About", destination: "/about" },
    { id: "contact", label: "Contact", destination: "/contact" },
    { id: "categories", label: "Categories", destination: "/categories" }
];

const categoryLinks = [
    { id: "vegetables", label: "Vegetables" },
    { id: "fruits", label: "Fruits" },
    { id: "grains", label: "Grains" }
];

const SiteNavbar = ({ popup: openAccount }) => {
    return (
        <header className="relative z-50 flex items-center justify-between bg-white px-4 py-4 text-center shadow-xl sm:px-10 lg:px-50">
            <span className="text-3xl font-bold text-black">
                Logo
            </span>

            <div className="flex items-center gap-8">
                <nav className="hidden min-[824px]:flex">
                    <ul className="flex gap-12 px-4 py-3 text-xl font-semibold text-black">
                        {navigationLinks.map((link) => {
                            const hasDropdown = link.id === "categories";

                            return (
                                <li
                                    key={link.id}
                                    className={`relative ${hasDropdown ? "group" : ""}`}
                                >
                                    <Link
                                        to={link.destination}
                                        className="hover:text-[#e83667]"
                                    >
                                        {hasDropdown ? (
                                            <span className="flex items-center">
                                                {link.label}

                                                <FaCaretDown className="translate-y-px text-2xl transition-transform duration-300 group-hover:rotate-180" />
                                            </span>
                                        ) : (
                                            link.label
                                        )}
                                    </Link>

                                    {hasDropdown && (
                                        <ul className="invisible absolute top-full left-0 w-48 rounded-md bg-white py-2 text-left opacity-0 shadow-md duration-300 group-hover:visible group-hover:opacity-100">
                                            {categoryLinks.map((category) => (
                                                <li
                                                    key={category.id}
                                                    className="cursor-pointer px-6 py-2 hover:bg-pink-100"
                                                >
                                                    {category.label}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <button
                    type="button"
                    onClick={openAccount}
                    className="flex cursor-pointer items-center gap-2 whitespace-nowrap rounded bg-[#20D5B7] px-3 py-2 text-2xl text-white transition duration-300 hover:bg-[#1da894] sm:px-4"
                >
                    <FaUser />
                    My Account
                </button>
            </div>
        </header>
    );
};

export default SiteNavbar;
