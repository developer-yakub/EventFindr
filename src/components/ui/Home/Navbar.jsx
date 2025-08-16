"use client";
import React, { useState } from "react";
import { Menu, X, Search } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full shadow-sm border-b">
      {/* Top Navbar */}
      <div className="flex items-center justify-between px-4 py-3 bg-white md:px-20">
        {/* Left: Logo + Search */}
        <div className="flex items-center gap-4 flex-1">
          <h1 className="text-xl font-bold text-red-500 whitespace-nowrap">
            Find<span className="text-black">my</span>Event
          </h1>

          {/* Search bar stays visible */}
          <div className="flex items-center border rounded-md px-3 py-1 w-full max-w-md">
            <Search className="h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search for Movies, Events, Plays, Sports and Activities"
              className="ml-2 outline-none w-full text-sm"
            />
          </div>
        </div>

        {/* Right: Desktop */}
        <div className="hidden md:flex items-center gap-4">
          <select className="text-sm border-none bg-transparent outline-none">
            <option>Hyderabad</option>
            <option>Mumbai</option>
            <option>Delhi</option>
          </select>
          <button className="bg-pink-500 text-white text-sm px-4 py-1 rounded">
            Sign in
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden ml-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Bottom Navbar (desktop) */}
      <div className="hidden md:flex justify-between px-20 py-2 text-sm text-gray-600 bg-gray-50">
        <div className="flex gap-6 font-medium">
          <a href="#" className="hover:text-black">
            Playgrounds
          </a>
          <a href="#" className="hover:text-black">
            Events
          </a>
          <a href="#" className="hover:text-black">
            Activities
          </a>
          <a href="#" className="hover:text-black">
            Convention Halls
          </a>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-gray-50 px-4 py-3 space-y-3 text-sm text-gray-600">
          <select className="w-full text-sm border rounded p-2">
            <option>Hyderabad</option>
            <option>Mumbai</option>
            <option>Delhi</option>
          </select>
          <button className="w-full bg-pink-500 text-white text-sm px-4 py-2 rounded">
            Sign in
          </button>
          <div className="flex flex-col gap-2 pt-2 font-medium">
            <a href="#" className="hover:text-black">
              Playgrounds
            </a>
            <a href="#" className="hover:text-black">
              Events
            </a>
            <a href="#" className="hover:text-black">
              Activities
            </a>
            <a href="#" className="hover:text-black">
              Convention Halls
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
