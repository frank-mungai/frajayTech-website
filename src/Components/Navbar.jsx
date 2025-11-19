import React from "react";
import "../index.css";
import { NavbarMenu } from "../mockData/data";
import { CiSearch } from "react-icons/ci";
import { IoCartOutline } from "react-icons/io5";
import { CiDumbbell } from "react-icons/ci";
import { IoMdMenu } from "react-icons/io";
import { FaLaptopCode } from "react-icons/fa6";
import ResponsiveMenu from "./ResponsiveMenu";

const Navbar = () => {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-100 bg-white shadow-md">
        <div className="container flex justify-between items-center py-4 md:py-6">
          {/* logo */}
          <div className="text-2xl flex items-center gap-2 font-bold px-3">
            <FaLaptopCode />
            <p>
              frajay<span className="text-secondary">Tech</span>
            </p>
          </div>

          {/* menu */}
          <div className="hidden md:block">
            <ul className="flex items-center gap-6 text-gray-600">
              {NavbarMenu.map((item) => {
                return (
                  <li key={item.id}>
                    <a
                      href={item.link}
                      className="inline-block py-1 px-3 hover:text-primary font-semibold"
                    >
                      {item.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* icons */}
          <div className="flex items-center gap-4">
            {/* Commenting out the icons for now */}
            {/* <button className="text-2xl hover:bg-primary hover:text-white rounded-full p-2 duration-200">
              <CiSearch />
            </button>

            <button className="text-2xl hover:bg-primary hover:text-white rounded-full p-2 duration-200">
              <IoCartOutline />
            </button> */}

            <button className="hover:bg-primary text-primary font-semibold hover:text-white rounded-md border-2 border-primary mr-10 px-6 py-2 duration-200 hidden md:block">
              Login
            </button>
          </div>

          {/* mobile hamburger */}
          <div
            className="md:hidden mr-10"
            onClick={() => setOpen(!open)}
          >
            <IoMdMenu className="text-4xl" />
          </div>
        </div>
      </nav>

      {/* mobile sidebar */}
      <ResponsiveMenu open={open} />
    </>
  );
};

export default Navbar;
