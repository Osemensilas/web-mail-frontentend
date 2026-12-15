import { BoltIcon, Headphones, PiggyBank, ShieldCheck, TrendingUp, Users, Zap } from "lucide-react";
import Image from "next/image";

const Extra = [
    {
        header: "10k+",
        text: "Happy Users",
        icon: Users
    },
    {
        header: "99.9%",
        text: "Uptime Guarantee",
        icon: ShieldCheck
    },
    {
        header: "24/7",
        text: "Support",
        icon: Headphones
    }
];

const whys = [
    {
        header: "Lightning Fast",
        text: "Access your emails instantly, anywhere.",
        icon: Zap
    },
    {
        header: "Top-Notch Security",
        text: "Your data is always protected.",
        icon: ShieldCheck
    },
    {
        header: "Easy to Use",
        text: "Simple and intuitive interface.",
        icon: BoltIcon
    },
    {
        header: "24/7 Support",
        text: "We're here to help anytime.",
        icon: Headphones
    },
    {
        header: "Affordable Plans",
        text: "Get the best value for your money.",
        icon: PiggyBank
    },
    {
        header: "Scalable Solutions",
        text: "Grow without limits.",
        icon: TrendingUp
    }
];

const Why = () => {
    return ( 
        <>
        <section className="h-max w-full px-4 sm:px-10 py-10">
            <div className="h-max w-full flex bg-bars/10 rounded-xl">
                <div className="relative w-150 h-100 rounded-l-xl hidden sm:block">
                    <Image src="/images/why-image.jpg" className="-scale-x-100 rounded-r-xl object-cover" fill alt="why-image" />
                </div>
                <div className="w-full sm:w-3/5 h-max sm:h-100 flex items-center p-4 sm:p-10">
                    <div className="w-3/5 h-max flex flex-col gap-4">
                        <span className="text-sm bg-primary rounded-full w-max px-5 py-1 font-medium text-text">Trusted by Professionals</span>
                        <h2 className="text-2xl font-bold text-text">A Reliable Email Partner for Individual and Businesses</h2>
                        <p className="text-base font-light text-text">Join thousands of users who trust IruMail for secure, fast, and professional emil services.</p>
                    </div>
                    <div className="w-2/5 h-max ml-4 pl-4 flex flex-col gap-4 border-l border-grey">
                        {
                            Extra.map((extra, index) => (
                                <div key={index} className="h-max w-full flex flex-col sm:flex-row items-center gap-3">
                                    <extra.icon className="text-bars" />
                                    <div className="h-max w-w-full">
                                        <h3 className="font-bold text-center sm:text-start text-3xl text-text">{extra.header}</h3>
                                        <p className="text-base text-center sm:text-start font-light">{extra.text}</p>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
            <div className="h-max w-full mt-10 flex flex-col sm:flex-row">
                <div className="w-full sm:w-2/5 mb-10 sm:mb-0">
                    <div className="h-max w-full flex items-center gap-2 mb-5">
                        <span className="h-0.5 w-20 bg-primary"></span>
                        <h2 className="text-xl font-bold text-text">Why Choose IruMail?</h2>
                    </div>
                    <h2 className="text-3xl font-bold text-text">Built for Performance, Designed for You.</h2>
                    <p className="text-base font-light text-text mt-2">Experience the best in email services with features that keeps you productive and secure.</p>
                    <button className="bg-primary text-text py-2 px-6 rounded-full font-bold mt-5">Get Started</button>
                </div>
                <div className="w-full sm:w-3/5 grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {
                        whys.map((why, index) => (
                            <div className="w-full h-max py-2 px-4 flex flex-col sm:flex-row items-center sm:items-start gap-2" key={index}>
                                <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary/20">
                                    <why.icon className="text-primary" />
                                </div>
                                <div className="h-max w-[calc(100%-50px)]">
                                    <h3 className="text-base text-center sm:text-start font-bold text-text">{why.header}</h3>
                                    <p className="text-sm text-center sm:text-start font-light text-text">{why.text}</p>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </section>
        </>
     );
}
 
export default Why;