'use client';

import { Archive, ChevronLeft, ChevronRight, FolderInput, MailOpen, OctagonAlert, RefreshCcw, Star, Trash } from "lucide-react";
import Aside from "../ui/mail/Aside";
import HeaderComponent from "../ui/mail/HeaderComponent";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

const inboxes = [
    {
        sender: "Bamboo",
        heading: "Your Sell order failed",
        text: "Hello, Osemen Oseobonoite, Your sell order today was successful and the funds has been released into your account."
    },
    {
        sender: "IruHost",
        heading: "Service Expiration Notice",
        text: "Hello, Osemen Oseobonoite, Your sell order today was successful and the funds has been released into your account."
    },
    {
        sender: "Alison Courses",
        heading: "Career Certification Right - Check Them Out",
        text: "Hello, Osemen Oseobonoite, Your sell order today was successful and the funds has been released into your account."
    },
    {
        sender: "Bamboo",
        heading: "Your Sell order failed",
        text: "Hello, Osemen Oseobonoite, Your sell order today was successful and the funds has been released into your account."
    },
    {
        sender: "IruHost",
        heading: "Service Expiration Notice",
        text: "Hello, Osemen Oseobonoite, Your sell order today was successful and the funds has been released into your account."
    },
    {
        sender: "Alison Courses",
        heading: "Career Certification Right - Check Them Out",
        text: "Hello, Osemen Oseobonoite, Your sell order today was successful and the funds has been released into your account."
    },
    {
        sender: "Bamboo",
        heading: "Your Sell order failed",
        text: "Hello, Osemen Oseobonoite, Your sell order today was successful and the funds has been released into your account."
    },
    {
        sender: "IruHost",
        heading: "Service Expiration Notice",
        text: "Hello, Osemen Oseobonoite, Your sell order today was successful and the funds has been released into your account."
    },
    {
        sender: "Alison Courses",
        heading: "Career Certification Right - Check Them Out",
        text: "Hello, Osemen Oseobonoite, Your sell order today was successful and the funds has been released into your account."
    },
    {
        sender: "Bamboo",
        heading: "Your Sell order failed",
        text: "Hello, Osemen Oseobonoite, Your sell order today was successful and the funds has been released into your account."
    },
];

const getPreview = (heading: string, text: string, max = 60) => {
    if (heading.length >= max) {
        return { head: heading.slice(0, max) + "...", body: "" };
    }
    const remaining = max - heading.length;
    return {
        head: heading,
        body: text.slice(0, remaining) + (text.length > remaining ? "..." : ""),
    };
};

const InboxComponent = () => {

    const router = useRouter();

    const [generalOperation, setGeneralOperation] = useState<boolean>(false);
    const [rowChecked, setRowChecked] = useState<boolean>(false);

    const allCheck = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.checked){
            setGeneralOperation(true);
        }else{
            setGeneralOperation(false);
        }
    }

    const changeHandle = (e: React.ChangeEvent<HTMLInputElement>) => {

        if (e.target.checked){
            e.target.parentElement?.parentElement?.classList.add("border-l-3");
            e.target.parentElement?.parentElement?.classList.add("border-primary");
            e.target.parentElement?.parentElement?.classList.remove("hover:border-l");
            e.target.parentElement?.parentElement?.classList.remove("border-grey");
        }else{
            e.target.parentElement?.parentElement?.classList.remove("border-l-3");
            e.target.parentElement?.parentElement?.classList.remove("border-primary");
            e.target.parentElement?.parentElement?.classList.add("hover:border-l");
            e.target.parentElement?.parentElement?.classList.add("border-grey");
        }
    }

    return ( 
        <>
        <div className="h-max w-full sm:w-8/10 bg-grey/5">
            <HeaderComponent />
            <div className="h-max w-full flex px-4 sm:px-0">
                <div className="w-full sm:w-19/20 h-max min-h-110 bg-accent rounded">
                    <table className="h-max w-full">
                        <thead className="h-max w-full flex items-center justify-end sm:justify-between px-2 pt-2">
                            <tr className="h-max w-max sm:flex gap-5 items-center hidden">
                                <th className="">
                                    <input type="checkbox" onChange={allCheck} name="" id="" className="cursor-pointer outline-none" />
                                </th>
                                <th className={`h-max w-max flex items-center gap-2.5
                                    ${generalOperation ? "transition-all duration-300" : "hidden"}
                                    `}>
                                    <button type="button" className="cursor-pointer">
                                        <Archive size={16} className="opacity-50" />
                                    </button>
                                    <button type="button" className="cursor-pointer">
                                        <OctagonAlert size={16} className="opacity-50" />
                                    </button>
                                    <button type="button" className="cursor-pointer">
                                        <Trash size={16} className="opacity-50" />
                                    </button>
                                    <button type="button" className="cursor-pointer">
                                        <MailOpen size={16} className="opacity-50" />
                                    </button>
                                    <button type="button" className="cursor-pointer">
                                        <FolderInput size={16} className="opacity-50" />
                                    </button>
                                </th>
                                <th className="">
                                    <button className="h-max w-max cursor-pointer">
                                        <RefreshCcw size={16} className="opacity-50" />
                                    </button>
                                </th>
                            </tr>
                            <tr className="h-max w-max">
                                <th className="h-max w-max flex items-center gap-2">
                                    <p className="text-sm font-normal text-text opacity-80">1 - 10 of 1000</p>
                                    <button className="cursor-pointer">
                                        <ChevronLeft size={20} className="opacity-50" />
                                    </button>
                                    <button className="cursor-pointer">
                                        <ChevronRight size={20} className="opacity-50" />
                                    </button>
                                </th>
                            </tr>
                        </thead>
                        <tbody className="h-max w-full pb-2">
                            {
                            inboxes.length > 0 ?
                                inboxes.map((inbox, index) => {

                                    const { head, body } = getPreview(inbox.heading, inbox.text);

                                    return(
                                        <tr key={index} className="h-max sm:h-10 w-full pb-10 sm:mb-0">
                                            <Link href={"/"} className="h-full sm:h-10 w-full hover:border-l border-grey flex group hover:shadow items-center sm:justify-start justify-between py-2 px-2">
                                                <td className="h-full w-1/5 items-center gap-2  hidden sm:flex">
                                                    <input type="checkbox" name="" id="" onChange={changeHandle} onClick={(e) => e.stopPropagation()} className="cursor-pointer z-50 outline-none" />
                                                    <button onClick={(e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        // toggle star here
                                                    }} className="outline-none z-50 h-10 w-10 flex items-center justify-center hover:bg-grey/50 rounded-full transition-all duration-300 cursor-pointer">
                                                        <Star size={16} className="" />
                                                    </button>
                                                    <h3 className="font-semibold text-sm text-text">{inbox.sender}</h3>
                                                </td>
                                                <td className="h-10 w-10 sm:hidden flex items-center justify-center rounded-full border-primary bg-primary/20">
                                                    <h3>{inbox.sender.charAt(0).toUpperCase()}</h3>
                                                </td>
                                                <td className="h-full w-3/5 flex flex-col sm:flex-row items-start sm:items-center gap-0.5 sm:gap-2">
                                                    <h3 className="font-semibold text-sm text-text block sm:hidden">{inbox.sender}</h3>
                                                    <p className="h-max w-max px-1 py-0.5 bg-grey/50 rounded text-grey text-sm hidden sm:block">Inbox</p>
                                                    <h3 className="font-semibold text-sm text-text">{head}</h3>
                                                    <p className="font-normal text-sm text-text">{body}</p>
                                                </td>
                                                <td className="h-max w-max hidden group-hover:flex items-center gap-2.5">
                                                    <button type="button" onClick={(e) => {e.stopPropagation(); e.preventDefault();}} className="cursor-pointer z-50">
                                                        <Archive size={15} className="opacity-50" />
                                                    </button>
                                                    <button type="button" onClick={(e) => {e.stopPropagation(); e.preventDefault();}} className="cursor-pointer z-50">
                                                        <OctagonAlert size={15} className="opacity-50" />
                                                    </button>
                                                    <button type="button" onClick={(e) => {e.stopPropagation(); e.preventDefault();}} className="cursor-pointer z-50">
                                                        <Trash size={15} className="opacity-50" />
                                                    </button>
                                                    <button type="button" onClick={(e) => {e.stopPropagation(); e.preventDefault();}} className="cursor-pointer z-50">
                                                        <MailOpen size={15} className="opacity-50" />
                                                    </button>
                                                    <button type="button" onClick={(e) => {e.stopPropagation(); e.preventDefault();}} className="cursor-pointer z-50">
                                                        <FolderInput size={15} className="opacity-50" />
                                                    </button>
                                                </td>
                                                <td className="h-full w-1/5 flex justify-end">
                                                    <p className="text-sm font-normal text-text">13 Nov., 2026.</p>
                                                </td>
                                            </Link>
                                        </tr>
                                )}) : (
                                    <p>No messages yet!</p>
                                )
                            }
                        </tbody>
                    </table>
                </div>
                <div className="w-0 sm:w-1/20 h-max">
                    <Aside />
                </div>
            </div>
        </div>
        </>
     );
}
 
export default InboxComponent;