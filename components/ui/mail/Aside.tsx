import { Calendar, Contact, Plus } from "lucide-react";
import { BiTask } from "react-icons/bi";

const Aside = () => {
    return ( 
        <>
        <div className="h-max w-full hidden sm:flex flex-col justify-center items-center py-10 gap-4">
            <button className="relative cursor-pointer h-10 w-10 rounded-full group hover:bg-primary/20 flex items-center justify-center duration-300 transition-all">
                <Calendar size={20} className="opacity-50" />
                <p className="absolute right-11 hidden group-hover:block duration-300 transition-all px-2 py-0.5 bg-grey rounded text-sm">Calender</p>
            </button>
            <button className="relative cursor-pointer h-10 w-10 rounded-full group hover:bg-primary/20 flex items-center justify-center duration-300 transition-all">
                <BiTask size={20} className="opacity-50" />
                <p className="absolute right-11 hidden group-hover:block duration-300 transition-all px-2 py-0.5 bg-grey rounded text-sm">Tasks</p>
            </button>
            <button className="relative cursor-pointer h-10 w-10 rounded-full group hover:bg-primary/20 flex items-center justify-center duration-300 transition-all">
                <Contact size={20} className="opacity-50" />
                <p className="absolute right-11 hidden group-hover:block duration-300 transition-all px-2 py-0.5 bg-grey rounded text-sm">Contact</p>
            </button>
            <button className="relative cursor-pointer h-10 w-10 rounded-full group hover:bg-primary/20 flex items-center justify-center duration-300 transition-all">
                <Plus size={20} className="opacity-50" />
                <p className="absolute right-11 hidden group-hover:block duration-300 transition-all px-2 py-0.5 bg-grey rounded text-sm">New</p>
            </button>
        </div>
        </>
     );
}
 
export default Aside;