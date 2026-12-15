'use client';

import Link from "next/link";
import { Code, Globe, Grid3X3, Mail, ServerCog, Smartphone } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "./ui/Logo";

const service = [
    {
        title: "Email Hosting",
        description: "Professional email hosting for your domain",
        link: "/email-hosting",
        icon: Mail
    },
    {
        title: "Domain Registration",
        description: "Register and manage your domains with ease",
        link: "https://iruhost.com/domain",
        icon: Globe
    },
    {
        title: "CPanel Hosting",
        description: "Reliable and secure web hosting with CPanel",
        link: "https://iruhost.com/cpanel-hosting",
        icon: ServerCog
    },
    {
        title: "Website Development",
        description: "Build and launch your website with our expert team",
        link: "https://iruap.com",
        icon: Code
    },
    {
        title: "Mobile App Development",
        description: "Create custom mobile apps for iOS and Android",
        link: "https://iruap.com",
        icon: Smartphone
    },
];

const Header = () => {

    const pathname = usePathname();

    const [showServices, setShowServices] = useState(false);

    return ( 
        <>
        <header className={`h-20 w-full px-4 sm:px-10 flex items-center justify-between border-b border-grey
            ${pathname === "/" || pathname === "/create-mail" ? "" : "hidden"}
            ${pathname === "/create-mail" ? "bg-bars" : ""}
            `}>
            <Logo />
            <div className="h-max w-max flex items-center justify-between gap-4">
                <div className="h-max w-max relative">
                    <button onClick={() => setShowServices(!showServices)} className="h-10 w-10 cursor-pointer">
                        <Grid3X3 className={`h-full w-full fill-primary 
                            ${pathname === "/create-mail" ? "text-bars" : "text-[#e2e8f7]"}
                            `} />
                    </button>
                    <div className={`h-max w-max absolute z-10 right-0 top-15 grid-cols-1 md:grid-cols-2 sm:grid-cols-3 gap-2 bg-background p-4 rounded shadow-md
                        ${showServices ? "grid" : "hidden"}
                        `}>
                        {
                            service.map((item, index) => (
                                <a href={item.link} key={index} target="__blank" className="h-max w-full flex gap-2 items-start p-2 rounded hover:bg-lighterGrey">
                                    <div className="h-6 w-6">
                                        <item.icon className="h-max w-max text-primary" />
                                    </div>
                                    <div className="">
                                        <h4 className="text-base font-bold text-text">{item.title}</h4>
                                        <p className="text-sm text-text font-light">{item.description}</p>
                                    </div>
                                </a>
                            ))
                        }
                    </div>
                </div>
                <div className={`"h-max w-max flex items-center justify-between gap-2
                    ${pathname === "/create-mail" ? "hidden" : ""}
                    `}>
                    <Link href="/login" className="h-max w-max border border-primary rounded px-4 py-2 text-sm text-primary">Login</Link>
                    <Link href="/create-mail" className="h-max w-max bg-primary rounded px-4 py-2 text-sm text-text">Create</Link>
                </div>
            </div>
        </header>
        </>
     );
}
 
export default Header;