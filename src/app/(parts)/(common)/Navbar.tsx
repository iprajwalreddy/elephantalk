"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  // Below lg the two nav groups drop down under the logo when the menu is open.
  const group = `${open ? "flex" : "hidden"} flex-col lg:flex lg:flex-row lg:gap-8`;
  const item = "py-2 lg:py-0";

  return (
    <>
      <nav className="fixed top-0 w-full max-h-dvh overflow-y-auto z-50 bg-white">
        <div className="p-4 text-xl lg:p-8 lg:flex lg:justify-around">
          <div className="lg:flex lg:gap-8">
            <div className="flex items-center justify-between font-semibold">
              <span className="flex gap-4">
                <Image
                  src="/logo.svg"
                  alt="People using Elephantalk"
                  width={30}
                  height={30}
                />
                <p>elephantalk</p>
              </span>
              <button
                type="button"
                className="-my-2 -mr-2 p-2.5 lg:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="nav-pages nav-account"
                onClick={() => setOpen(!open)}
              >
                {open ? <X aria-hidden /> : <Menu aria-hidden />}
              </button>
            </div>
            <div id="nav-pages" className={`${group} pt-4 lg:pt-0`}>
              <div className={item}>Products</div>
              <div className={item}>Solutions</div>
              <div className={item}>Blog</div>
              <div className={item}>Connect</div>
            </div>
          </div>
          <div id="nav-account" className={group}>
            <Link href={"/"} className={item} onClick={() => setOpen(false)}>
              Log in
            </Link>
            <Link href={"/"} className={item} onClick={() => setOpen(false)}>
              Sign up
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
