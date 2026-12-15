'use client';

import { Inbox, SquarePen, Star, AlarmClock, Send, Trash, OctagonAlert, Plus, Calendar, Contact } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NavBarComponent = () => {

    const pathname = usePathname();
    const [openNav, setOpenNav] = useState(false);

    useEffect(() => {
        const toggle = () => {
            setOpenNav(true);
        };

        window.addEventListener("toggle-nav", toggle);
        return () => window.removeEventListener("toggle-nav", toggle);
    }, []);

    useEffect(() => {
        console.log("openNav is now:", openNav);
    }, [openNav]);

    const hideNav = () => {
        setOpenNav(false);
    }
    
    return ( 
        <>
        <div className={`h-max flex
            ${openNav ? "fixed top-0 left-0 w-full z-50" : "w-2/10"}
            ${pathname === "/" || pathname === "/login" || pathname === "/create-mail" || pathname === "/create-mail/personal-mail" || pathname === "/create-mail/business-mail" ? "hidden" : ""}
            `}>
            <div className={`px-4 py-5 sm:flex flex-col gap-5
                ${openNav ? "bg-background h-screen w-3/4" : "h-max w-full hidden"} 
                `}>
                <div className={`h-max flex mb-5 sm:mb-0 flex-col gap-5
                    ${openNav ? "" : "w-full"}    
                    `}>
                    <div className="h-max w-full flex items-center gap-5">
                        <div className="relative h-7 w-10.5">
                            <Image src="/images/logo.png" alt="IruMail Logo" fill className="object-fill" />
                        </div>
                        <h3 className="text-3xl font-bold">IruMail</h3>
                    </div>
                    <button className="h-max w-full flex items-center text-sm justify-between bg-primary/20 cursor-pointer text-text px-10 py-2 rounded-2xl">
                        <SquarePen size={20} className="text-text" />
                        Compose Message
                    </button>
                </div>
                <div className="h-max w-full flex flex-col gap-2">
                    <button className={`h-max w-full flex items-center text-sm justify-between cursor-pointer text-text px-10 py-2 rounded-2xl
                        ${pathname === "/mail/inbox" ? "bg-primary/30" : "hover:bg-grey/20"}
                        `}>
                        <div className="h-max w-full flex items-center gap-5">
                            <Inbox size={20} className="text-text" />
                            <p className="text-sm">Inbox</p>
                        </div>
                        <p className="text-sm text-grey">{(2016).toLocaleString()}</p>
                    </button>
                    <button className={`h-max w-full flex items-center text-sm justify-between cursor-pointer text-text px-10 py-2 rounded-2xl
                        ${pathname === "/mail/starred" ? "bg-primary/30" : "hover:bg-grey/20"}
                        `}>
                        <div className="h-max w-full flex items-center gap-5">
                            <Star size={20} className="text-text" />
                            <p className="text-sm">Starred</p>
                        </div>
                        <p className="text-sm text-grey">{(2016).toLocaleString()}</p>
                    </button>
                    <button className={`h-max w-full flex items-center duration-300 text-sm justify-between cursor-pointer text-text px-10 py-2 rounded-2xl
                        ${pathname === "/mail/snoozed" ? "bg-primary/30" : "hover:bg-grey/20"}
                        `}>
                        <div className="h-max w-full flex items-center gap-5">
                            <AlarmClock size={20} className="text-text" />
                            <p className="text-sm">Snoozed</p>
                        </div>
                        <p className="text-sm text-grey">{(2016).toLocaleString()}</p>
                    </button>
                    <button className={`h-max w-full flex items-center duration-300 text-sm justify-between cursor-pointer text-text px-10 py-2 rounded-2xl
                        ${pathname === "/mail/sent" ? "bg-primary/30" : "hover:bg-grey/20"}
                        `}>
                        <div className="h-max w-full flex items-center gap-5">
                            <Send size={20} className="text-text" />
                            <p className="text-sm">Sent</p>
                        </div>
                        <p className="text-sm text-grey">{(2016).toLocaleString()}</p>
                    </button>
                    <button className={`h-max w-full flex items-center duration-300 text-sm justify-between cursor-pointer text-text px-10 py-2 rounded-2xl
                        ${pathname === "/mail/drafts" ? "bg-primary/30" : "hover:bg-grey/20"}
                        `}>
                        <div className="h-max w-full flex items-center gap-5">
                            <SquarePen size={20} className="text-text" />
                            <p className="text-sm">Drafts</p>
                        </div>
                        <p className="text-sm text-grey">{(2016).toLocaleString()}</p>
                    </button>
                    <button className={`h-max w-full flex items-center duration-300 text-sm justify-between cursor-pointer text-text px-10 py-2 rounded-2xl
                        ${pathname === "/mail/spam" ? "bg-primary/30" : "hover:bg-grey/20"}
                        `}>
                        <div className="h-max w-full flex items-center gap-5">
                            <OctagonAlert size={20} className="text-text" />
                            <p className="text-sm">Spam</p>
                        </div>
                        <p className="text-sm text-grey">{(2016).toLocaleString()}</p>
                    </button>
                    <button className={`h-max w-full flex items-center duration-300 text-sm justify-between cursor-pointer text-text px-10 py-2 rounded-2xl
                        ${pathname === "/mail/trash" ? "bg-primary/30" : "hover:bg-grey/20"}
                        `}>
                        <div className="h-max w-full flex items-center gap-5">
                            <Trash size={20} className="text-text" />
                            <p className="text-sm">Trash</p>
                        </div>
                        <p className="text-sm text-grey">{(2016).toLocaleString()}</p>
                    </button>
                    <button className={`h-max w-full flex items-center duration-300 text-sm justify-between cursor-pointer text-text px-10 py-2 rounded-2xl`}>
                        <div className="h-max w-full flex items-center gap-5">
                            <Plus size={20} className="text-text" />
                            <p className="text-sm">Create New</p>
                        </div>
                        <p className="text-sm text-grey"></p>
                    </button>
                </div>
                <div className="mt-5 w-full flex sm:hidden flex-col gap-2">
                    <button className={`h-max w-full flex items-center duration-300 text-sm justify-between cursor-pointer text-text px-10 py-2 rounded-2xl`}>
                        <div className="h-max w-full flex items-center gap-5">
                            <Calendar size={20} className="text-text" />
                            <p className="text-sm">Calender</p>
                        </div>
                        <p className="text-sm text-grey"></p>
                    </button>
                    <button className={`h-max w-full flex items-center duration-300 text-sm justify-between cursor-pointer text-text px-10 py-2 rounded-2xl`}>
                        <div className="h-max w-full flex items-center gap-5">
                            <Contact size={20} className="text-text" />
                            <p className="text-sm">Contact</p>
                        </div>
                        <p className="text-sm text-grey"></p>
                    </button>
                </div>
            </div>
            <div onClick={hideNav} className={`flex flex-col gap-2
                    ${openNav ? "h-screen w-1/4 bg-background/60" : "h-max hidden"}
                    `}></div>
        </div>
        </>
     );
}
 
export default NavBarComponent;