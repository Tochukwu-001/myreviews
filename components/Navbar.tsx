"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Colors } from "./Colors";
import { IoIosMenu, IoIosClose } from "react-icons/io";

export default function Navbar () {

    const [navOpen, setNavOpen] = useState(false)
    
    const navItems = [
        {
            label: "Home",
            url: "/"
        },
        {
            label: "About Us",
            url: "/about"
        },
        {
            label: "Reach Out",
            url: "/contact"
        },
        {
            label: "Reviews",
            url: "/reviews"
        },
    ]
    
    return (
        <nav className="flex items-center justify-between shadow-md sticky top-0 px-5 py-2">
            <Link href={"/"} className="flex items-center gap-1 z-50">
                <Image
                    src={"/logo.png"}
                    alt="logo"
                    width={500}
                    height={500}
                    className="w-10 h-10"
                />
                <p style={{color: Colors.primary}} className="text-lg font-semibold">myreviews</p>
            </Link>

            <div className="flex items-center gap-5 text-lg max-lg:hidden">
                {
                    navItems.map((item, index)=> (
                        <Link key={index} href={item.url}>{item.label}</Link>
                    ))
                }
            </div>

            <div className="flex items-center gap-5 text-lg max-lg:hidden"> 
                <Link href={"/"}>Add Review</Link>
                <Link style={{backgroundColor: Colors.primary}} className="text-white rounded-full px-5 py-2" href={"/"}>Get Started</Link>
            </div>
            
            <button onClick={()=> setNavOpen(!navOpen)} className="text-2xl lg:hidden z-50">
                {
                    navOpen ? <IoIosClose /> : <IoIosMenu />
                }                
            </button>

            {/* mobile and tablet navbar */}
            <div className={`h-dvh w-full bg-white lg:hidden absolute top-0 left-0 flex-col pt-20 items-center gap-7 ${navOpen ? "flex" : "hidden"}`}>
                {
                    navItems.map((item, index)=> (
                        <Link key={index} href={item.url}>{item.label}</Link>
                    ))
                }

                <div className="flex flex-col items-center gap-5 text-lg"> 
                    <Link href={"/"}>Add Review</Link>
                    <Link style={{backgroundColor: Colors.primary}} className="text-white rounded-full px-5 py-2" href={"/"}>Get Started</Link>
                </div>
            </div>
        </nav>
    )
}