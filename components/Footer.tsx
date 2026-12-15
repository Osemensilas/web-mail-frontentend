'use client';

import Image from "next/image";
import { FaFacebookF, FaInstagram, FaGithub, FaLinkedinIn, FaTwitter, FaWhatsapp } from "react-icons/fa";
import { usePathname } from "next/navigation";

const socials = [
    {
        icon: FaFacebookF,
        link: "https://web.facebook.com/profile.php?id=61579213176080"
    },
    {
        icon: FaInstagram,
        link: ""
    },
    {
        icon: FaGithub,
        link: ""
    },
    {
        icon: FaLinkedinIn,
        link: ""
    },
    {
        icon: FaTwitter,
        link: "https://x.com/iruapsudio"
    },
    {
        icon: FaWhatsapp,
        link: "https://wa.me/2348168318983"
    }
];

const Footer = () => {

    const pathname = usePathname();

    return ( 
        <>
        <footer className={`h-max w-full pt-10 pb-5 bg-bars px-4 sm:px-10
            ${pathname === "/" ? "" : "hidden"}
            `}>
            <div className="h-max w-full flex flex-col sm:flex-row justify-between items-center mb-10">
                <div className="h-max w-max flex items-start gap-2">
                    <div className="relative h-10 w-15">
                        <Image src={"/images/logo.png"} fill className="object-fill" alt="logo" />
                    </div>
                    <div className="">
                        <h2 className="text-xl font-bold text-accent">IRUAP TECH STUDIO</h2>
                        <p className="text-sm text-primary font-light">Web & App Development</p>
                    </div>
                </div>
                <div className="h-max w-max flex items-center gap-4 mb-5 mt-10 sm:mt-0">
                    {
                        socials.map((social, index) => (
                            <a href={social.link} key={index} target="__blank" className="h-10 w-10 bg-primary/20 rounded-full flex justify-center items-center text-primary">
                                <social.icon size={20} />
                            </a>
                        ))
                    }
                </div>
            </div>
            <div className="h-max w-full">
                <p className="text-sm text-white font-light text-center">&copy; 2026 Iruap Tech Studio Limited. All rights researved.</p>
            </div>
        </footer>
        </>
     );
}
 
export default Footer;