import React from "react";

const nav = () => {
  return (
    <div>
      <nav className=" flex items-center justify-between my-6">
        <div className=" text-3xl">
          <a href="#">Travel.co</a>
        </div>
        <ul className="flex gap-12 uppercase font-bold tracking-[2px] text-xs ">
          <li>
            <a className="hover:text-[#e6e6e6]" href="#">
              Home
            </a>
          </li>
          <li>
            <a className="hover:text-[#e6e6e6]" href="#">
              Blog
            </a>
          </li>
          <li>
            <a className="hover:text-[#e6e6e6]" href="#">
              Contacts
            </a>
          </li>
          <li>
            <a className="hover:text-[#e6e6e6]" href="#">
              Page 1
            </a>
          </li>
          <li>
            <a className="hover:text-[#e6e6e6]" href="#">
              Page 3
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default nav;
