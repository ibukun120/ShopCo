"use client";
import React, { useState } from "react";
import { IoMdSearch } from "react-icons/io";
import { LuShoppingCart } from "react-icons/lu";
import { FaRegCircleUser } from "react-icons/fa6";
import { IoMenu, IoClose } from "react-icons/io5";
import Link from "next/link";

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white w-full shadow-md text-black p-4 md:px-10 md:py-5 fixed top-0 left-0 z-50">
      <div className="flex justify-between items-center w-full max-w-7xl mx-auto">
        {/* Logo and Menu Button */}
        <div className="flex items-center gap-3">
          <button
            className="text-3xl md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <IoClose /> : <IoMenu />}
          </button>
          <h1 className="text-2xl font-extrabold tracking-tight">SHOP.CO</h1>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-4 font-medium">
          <li>
            <Link
              href="/carts"
              className="hover:text-gray-700 px-3 py-1 rounded-lg hover:bg-gray-200 transition duration-300"
            >
              Shop
            </Link>
          </li>
          <li>
            <Link
              href="/Category"
              className="hover:text-gray-700 px-3 py-1 rounded-lg hover:bg-gray-200 transition duration-300"
            >
              On Sale
            </Link>
          </li>
          <li>
            <Link
              href="/product"
              className="hover:text-gray-700 px-3 py-1 rounded-lg hover:bg-gray-200 transition duration-300"
            >
              New Arrivals
            </Link>
          </li>
          <li>
            <Link
              href="/"
              className="hover:text-gray-700 px-3 py-1 rounded-lg hover:bg-gray-200 transition duration-300"
            >
              Brands
            </Link>
          </li>
        </ul>

        {/* Search Bar (Desktop Only) */}
        <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2 w-1/3">
          <IoMdSearch className="text-gray-500 text-xl mr-2" />
          <input
            type="text"
            placeholder="Search for products..."
            className="bg-transparent w-full outline-none text-sm"
          />
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4">
          <button className="md:hidden text-2xl">
            <IoMdSearch />
          </button>
          <button className="text-2xl hover:text-gray-600 transition">
            <LuShoppingCart />
          </button>
          <button className="text-2xl hover:text-gray-600 transition">
            <FaRegCircleUser />
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 bg-white border-t border-gray-200 shadow-sm rounded-lg">
          <ul className="flex flex-col items-start space-y-4 p-4 font-medium">
            <li>
              <Link
                href="/carts"
                onClick={() => setMenuOpen(false)}
                className="block w-full hover:text-gray-600"
              >
                Shop
              </Link>
            </li>
            <li>
              <Link
                href="/Category"
                onClick={() => setMenuOpen(false)}
                className="block w-full hover:text-gray-600"
              >
                On Sale
              </Link>
            </li>
            <li>
              <Link
                href="/product"
                onClick={() => setMenuOpen(false)}
                className="block w-full hover:text-gray-600"
              >
                New Arrivals
              </Link>
            </li>
            <li>
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="block w-full hover:text-gray-600"
              >
                Brands
              </Link>
            </li>
            {/* Mobile Search */}
            <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 w-full">
              <IoMdSearch className="text-gray-500 text-xl mr-2" />
              <input
                type="text"
                placeholder="Search for products..."
                className="bg-transparent w-full outline-none text-sm"
              />
            </div>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Nav;
