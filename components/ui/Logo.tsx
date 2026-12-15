'use client';

import Image from "next/image";
import { useRouter } from "next/navigation";

const Logo = () => {

    const router = useRouter();

    const goHome = () => {
        router.push("/");
    }

    return ( 
        <>
        <div onClick={goHome} className="relative h-10 w-15 cursor-pointer">
            <Image className="object-fit absolute" src="/images/logo.png" fill alt="logo" />
        </div>
        </>
     );
}
 
export default Logo;