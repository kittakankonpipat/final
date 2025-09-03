import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // ✅ ปรับเส้นทางให้ตรงกับ Router: '/', '/scripts', '/rules'
  // Discord ทำเป็นลิงก์ภายนอก
  const menuItems = [
    { name: "Home", link: "/" },
    { name: "Script", link: "/scripts" },   // << เดิม /Script  ➜  /scripts
    { name: "Rules", link: "/About" },      // << เดิม /about   ➜  /rules (ถ้ามี)
    { name: "Discord", link: "https://discord.gg/Syv58X6bpZ", external: true },
  ];

  const baseLinkClass =
    "relative text-lg font-semibold text-[#404756] transition-all duration-300 hover:text-[#7DC1D0] " +
    "after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] " +
    "after:bg-[#7DC1D0] after:transition-all after:duration-300 hover:after:w-full";

  const activeClass = " text-white after:w-full";

  const renderLink = (item, isMobile = false) => {
    const cls = isMobile ? `${baseLinkClass} block py-2` : baseLinkClass;

    if (item.external) {
      return (
        <a
          key={item.name}
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className={cls}
          onClick={() => setIsMenuOpen(false)}
        >
          {item.name}
        </a>
      );
    }

    return (
      <NavLink
        key={item.name}
        to={item.link}
        end={item.link === "/"} // ให้ Home active เฉพาะหน้า /
        className={({ isActive }) => cls + (isActive ? activeClass : "")}
        onClick={() => setIsMenuOpen(false)}
      >
        {item.name}
      </NavLink>
    );
  };

  return (
    <header className="bg-[#1A1D23] text-white p-1.5">
      <div className="container mx-auto py-2">
        <div className="flex items-center justify-start gap-100">
          <div className="flex items-center gap-7">
            <img
              src="https://i.postimg.cc/X7yh09Nz/2.png"
              alt="logo"
              className="inline-block mr-2 w-10"
            />
            <h1 className="text-2xl font-bold">CS Developer</h1>
          </div>

          {/* Hamburger */}
          <button
            className="block lg:hidden cursor-pointer ml-auto"
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <i className={`bi ${isMenuOpen ? "bi-x" : "bi-list"} text-3xl`} />
          </button>

          {/* Desktop */}
          <nav className="hidden lg:flex items-center space-x-8 ml-8">
            {menuItems.map((item) => renderLink(item))}
          </nav>

          {/* Mobile */}
          <nav
            className={`lg:hidden absolute left-0 top-0 w-2/3 bg-gray-900 text-white h-full ${
              isMenuOpen ? "block" : "hidden"
            } z-50`}
          >
            <div className="p-4 space-y-1">
              {menuItems.map((item) => renderLink(item, true))}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
