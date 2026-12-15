import { Ban, Lock, Mail, ShieldLock } from "lucide-react";
import Image from "next/image";

const Hero = () => {
    return ( 
        <>
        <section className="h-max sm:h-screen py-10 sm:py-0 w-full flex flex-col sm:flex-row px-4 sm:px-10">
            <div className="h-full w-full sm:w-1/2 mb-10 sm:mb-0 flex items-center">
                <div className="h-max w-full flex flex-col gap-4">
                    <h1 className="text-base sm:text-2xl font-bold text-primary">IRUAP STUDIO</h1>
                    <h2 className="text-3xl sm:text-5xl font-bold text-text">Free email for <span className="text-primary">you</span>. Professional email for <span className="text-primary">your business</span>.</h2>
                    <p className="text-gray-600">Choose a free @iruap.com address in under a minute, or get email on your own domain. Both are private, ad-free and reliable.</p>
                    <div className="">
                        <button className="bg-primary text-text px-4 py-2 rounded cursor-pointer">Get Started</button>
                    </div>
                </div>
            </div>
            <div className="h-full w-full sm:w-1/2 flex items-center justify-center">
                <div className="relative h-100 w-150">
                    <Image className="object-fit absolute rounded-xl" src="/images/hero-image.png" fill alt="hero" />
                    <div className="absolute flex items-center gap-1 top-full bg-primary/25 rounded px-2 py-1 text-text text-sm">
                        <Mail className="text-primary" />
                        <p className="font-bold text-sm text-primary">yourname@iruap.com</p>
                    </div>
                    <div className="absolute flex items-center gap-1 top-0 sm:top-full right-0 bg-primary/25 rounded px-2 py-1 text-text text-sm">
                        <Mail className="text-primary" />
                        <p className="font-bold text-sm text-primary">username@yourbusiness.com</p>
                    </div>
                    <div className="absolute top-0 h-10 w-10 bg-primary/25 rounded-full flex items-center justify-center">
                        <Lock className="text-primary" />
                    </div>
                    <div className="absolute top-15 h-10 w-10 bg-primary/25 rounded-full flex items-center justify-center">
                        <Ban className="text-primary" />
                    </div>
                    <div className="absolute top-30 h-10 w-10 bg-primary/25 rounded-full flex items-center justify-center">
                        <ShieldLock className="text-primary" />
                    </div>
                </div>
            </div>
        </section>
        </>
     );
}
 
export default Hero;