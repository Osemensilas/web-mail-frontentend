import { Briefcase, Check, User } from "lucide-react";
import Link from "next/link";

const mailPlans = [
    {
        name: "Personal Mail",
        link: "/create-mail/personal-mail",
        icon: User,
        text: "Get a free, private email address for everyday life.",
        price: "Free forever"
    },
    {
        name: "Business Mail",
        link: "/create-mail/business-mail",
        icon:  Briefcase,
        text: "Look professional and trusted with a custom email address for your business.",
        price: "₦3,500"
    }
];

const PlanCards = () => {
    return ( 
        <>
        <div className="h-max w-full flex items-start flex-col sm:flex-row gap-4 justify-around">
            {
                mailPlans.map((plan, index) => (
                    <div key={index} className="h-max w-full sm:w-3/10 border border-primary rounded-xl px-4 sm:px-5 py-5">
                        <header className="h-max w-full border-b border-primary flex flex-col pb-5 mb-5 items-center justify-center gap-2">
                            <h2 className="text-white font-bold text-3xl ">{plan.name}</h2>
                            <div className="h-10 w-10 bg-primary/50 rounded-full flex justify-center items-center">
                                <plan.icon className="text-primary" />
                            </div>
                            <p className="text-sm text-white text-center">{plan.text}</p>
                            <h3 className="text-3xl text-center font-bold text-white">{plan.price}</h3>
                        </header>
                        <div className="h-max w-full">
                            <ul className="h-max w-full pb-5 flex flex-col gap-2">
                                <li className="h-max w-full flex items-center gap-2 text-sm">
                                    <Check className="text-primary font-light" />
                                    <span className="text-white">2GB Storage</span>
                                </li>
                                <li className="h-max w-full flex items-center gap-2 text-sm">
                                    <Check className="text-primary font-light" />
                                    <span className="text-white">Mobile apps - Webmail, iOS, and Android</span>
                                </li>
                                <li className="h-max w-full flex items-center gap-2 text-sm">
                                    <Check className="text-primary font-light" />
                                    <span className="text-white">Address Book</span>
                                </li>
                                <li className="h-max w-full flex items-center gap-2 text-sm">
                                    <Check className="text-primary font-light" />
                                    <span className="text-white">Calender</span>
                                </li>
                                <li className="h-max w-full flex items-center gap-2 text-sm">
                                    <Check className="text-primary font-light" />
                                    <span className="text-white">Advanced anti-spam and ant-virus</span>
                                </li>
                                <li className="h-max w-full flex items-center gap-2 text-sm">
                                    <Check className="text-primary font-light" />
                                    <span className="text-white">Email Forwarding</span>
                                </li>
                            </ul>
                        </div>
                        <div className="h-max w-full">
                            <Link href={plan.link} className="py-2 w-full bg-primary rounded flex items-center justify-center text-text font-bold text-base">Create Now</Link>
                        </div>
                    </div>
                ))
            }
        </div>
        </>
     );
}
 
export default PlanCards;