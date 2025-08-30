import { useEffect, useState } from "react";
import { Link } from "react-scroll";
import LOGO from "../assets/images/logo.png";
import { MENU_LINKS } from "../utils/data.js";

const NavBar = () => {
    const [isOpen, setIsOpen] = useState(true);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    }

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setIsOpen(true);//luôn mở khi màn hình lớn
            } else {
                setIsOpen(false);//ẩn 
            }
        };

        handleResize();//set trạng thái ban đầu

        window.addEventListener("resize", handleResize);// lắng nghe khi resize

        return () => {
            window.removeEventListener("resize", handleResize);//cleanup
        }
    }, [])

    return (
        <>
            <nav className="container mx-auto sticky top-5 z-10 ">
                <div className="flex items-center justify-between rounded-full bg-white/25 border border-[#fee6cc]   
                                backdrop-blur-[10px] m-5 p-3 md:p-0">
                    {/* logo */}
                    <img className="h-7 ml-6 -mb-1" src={LOGO} alt="logo" />

                    <button className="block md:hidden text-[#333] mr-6 focus:outline-none cursor-pointer"
                        onClick={toggleMenu}
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            {isOpen ? (
                                // icon X
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M6 18L18 6M6 6l12 12"
                                />
                                // icon hamburger
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M6 6h12 M9 12h16 M6 18h12"
                                />
                            )}
                        </svg>
                    </button>

                    {/* Navigation link */}
                    <ul className={`${isOpen ? "flex" : "hidden"} menu-wrapper`}>
                        {MENU_LINKS.map((item) => (
                            <li key={item.id}>
                                <Link
                                    activeClass="active"
                                    to={item.to}
                                    smooth
                                    spy
                                    offset={item.offset}
                                    className="menu-item"
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* hire me button */}
                    <button className="hidden md:block h-12 text-[15px] font-medium text-white bg-(image:--gradient-primary)
                                        rounded-full px-9 transition-transform duration-300 ease-in-out hover:scale-x-110
                    ">
                        Hire Me
                    </button>
                </div>
            </nav>
        </>
    )
}

export default NavBar;