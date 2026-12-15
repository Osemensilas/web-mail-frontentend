'use client';

import { HeadphonesIcon, Settings, User, Search } from "lucide-react";
import { GiHamburgerMenu } from "react-icons/gi";

const HeaderComponent = () => {

    return ( 
        <>    
        <header className="h-20 w-full flex items-center justify-between px-4 sm:px-10">
            <button type="button" onClick={() => window.dispatchEvent(new Event("toggle-nav"))} className="h-10 w-10 flex sm:hidden justify-center items-center mr-4">
                <GiHamburgerMenu size={30} className="text-text opacity-80" />
            </button>
            <form className="h-max w-120 relative">
                <input type="text" placeholder="Search Mail" className="h-10 w-full border border-grey rounded px-10" />
                <Search size={18} className="absolute top-2.5 left-2.5 opacity-50" />
            </form>
            <div className="h-max w-max flex items-center pl-4 sm:pl-10 gap-2 sm:gap-10">
                <div className="relative">
                    <button className="cursor-pointer">
                        <HeadphonesIcon size={20} className="" />
                    </button>
                </div>
                <div className="relative">
                    <button className="cursor-pointer">
                        <Settings size={20} className="" />
                    </button>
                </div>
                <div className="relative">
                    <button className="cursor-pointer">
                        <User size={20} className="" />
                    </button>
                </div>
            </div>
        </header>
        </>
     );
}
 
export default HeaderComponent;