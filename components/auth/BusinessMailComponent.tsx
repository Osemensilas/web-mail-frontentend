'use client';

import { Headphones, Mail, ShieldCheck, LockIcon, Eye, EyeOff, User, Phone, Globe, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Logo from "../ui/Logo";

const BusinessMailComponent = () => {

    const [error, setError] = useState("");
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [confirmVisible, setConfirmVisible] = useState(false);
    const [formData, setFormData] = useState({
        firstname: "",
        lastname: "",
        domain: "",
        country: "nigeria",
        code: "",
        phone: "",
        username: "",
        password: "",
        confirmPassword: ""
    });

    const handleChanged = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const showPassword = () => {
        setPasswordVisible(true);
    }

    const hidePassword = () => {
        setPasswordVisible(false);
    }

    const seeConfirm = () => {
        setConfirmVisible(true);
    }

    const hideConfirm = () => {
        setConfirmVisible(false);
    }

    const formSubmitted = () => {

        if (!formData.username || !formData.password){
            setError("All field required");
            return;
        }

        if (!formData.username){
            setError("Invalid email address");
            return;
        }

        setError("");

        console.log(formData);
    }

    return(
        <>
        <section className="h-screen w-full flex">
            <div className="h-full w-1/2 hidden sm:flex items-center justify-center flex-col gap-10 bg-bars px-4 sm:px-10 py-5">
                <div className="h-full w-full flex flex-col gap-10 justify-center items-center">
                    <Logo />
                    <h2 className="text-accent text-5xl font-bold">IruMail</h2>
                    <p className="text-grey text-base">Sign up personal email address with IRUAP STUDIO.</p>
                    <div className="h-max w-max">
                        <div className="h-max w-max flex items-center gap-4 mb-5">
                            <div className="h-10 w-10 flex justify-center items-center bg-primary/20 rounded-full">
                                <Mail className="text-primary" />
                            </div>
                            <p className="text-grey">Fast & Reliable Email</p>
                        </div>
                        <div className="h-max w-max flex items-center gap-4 mb-5">
                            <div className="h-10 w-10 flex justify-center items-center bg-primary/20 rounded-full">
                                <ShieldCheck className="text-primary" />
                            </div>
                            <p className="text-grey">Advanced Security</p>
                        </div>
                        <div className="h-max w-max flex items-center gap-4 mb-5">
                            <div className="h-10 w-10 flex justify-center items-center bg-primary/20 rounded-full">
                                <Headphones className="text-primary" />
                            </div>
                            <p className="text-grey">24/7 Support</p>
                        </div>
                    </div>
                </div>
                <div className="h-max w-max flex flex-col gap-2 items-start justify-center pl-5 border-l border-primary">
                    <p className="text-grey">Stay connected, work smarter.</p>
                    <p className="text-primary">With IruMail</p>
                </div>
            </div>
            <div className="h-full w-full sm:w-1/2 flex items-center justify-center flex-col gap-5 px-4 sm:px-10 py-5">
                <div className="block sm:hidden">
                    <Logo />
                </div>
                <form onSubmit={(e) => e.preventDefault()} className="h-max w-full flex flex-col gap-2 px-0 sm:p-10">
                    <header className="h-max w-full mb-5">
                        <h2 className="text-center font-bold text-3xl mb-5">Create a Business Email Address</h2>
                        <p className="text-center">Enter your domain name to continue. <span><Link href="/business-email" className="text-primary hover:underline">Learn more</Link></span></p>
                    </header>
                    <div className={`w-full bg-danger py-2 text-center text-accent rounded text-sm
                        ${error ? "" : "hidden"}
                        `}>{error}</div>
                    <div className="h-max w-full flex flex-col gap-2">
                        <div className="h-max w-full relative">
                            <label htmlFor="domain" className="hidden text-grey">Domain Name:</label>
                            <input type="text" name="domain" id="domain" placeholder="yourdomain.com" className="h-10 w-full text-sm border border-grey rounded px-10 outline-none" />
                            <Globe size={20} className="absolute top-2.5 left-0.5 sm:left-2.5" />
                        </div>
                        <div className="h-max w-full flex flex-col gap-2">
                            <div className="h-max w-full flex gap-2">
                                <div className="h-max w-1/2 relative">
                                    <label htmlFor="firstname" className="hidden text-grey">First Name:</label>
                                    <input type="text" name="firstname" id="firstname" value={formData.firstname} onChange={handleChanged} className="h-10 w-full text-sm border border-grey rounded px-10 outline-none" placeholder="First Name" />
                                    <User size={20} className="absolute top-2.5 left-2.5" />
                                </div>
                                <div className="h-max w-1/2 relative">
                                    <label htmlFor="lastname" className="hidden text-grey">Last Name</label>
                                    <input type="text" name="lastname" id="lastname" value={formData.lastname} onChange={handleChanged} className="h-10 w-full text-sm border border-grey rounded px-10 outline-none" placeholder="Last Name" />
                                    <User size={20} className="absolute top-2.5 left-2.5" />
                                </div>
                            </div>
                        </div>
                        <div className="h-max w-full flex gap-2">
                            <div className="h-max w-1/2 flex relative gap-2">
                                <div className="w-1/2 h-max relative">
                                    <label htmlFor="country" className="hidden text-grey">Country:</label>
                                    <select name="country" id="country" value={formData.country} onChange={handleChanged} className="h-10 w-full text-sm border border-grey rounded px-5 sm:px-10 outline-none">
                                        <option value="ghana">Ghana</option>
                                        <option value="Kenya">Kenya</option>
                                        <option value="nigeria">Nigeria</option>
                                    </select>
                                    <Globe size={20} className="absolute top-2.5 left-0.5 sm:left-2.5" />
                                </div>
                                <div className="w-1/2 h-max relative">
                                    <label htmlFor="code" className="hidden text-grey">Country Code:</label>
                                    <input type="text" name="code" id="code" value={formData.code} onChange={handleChanged} className="h-10 w-full text-sm border border-grey rounded px-5 sm:px-10 outline-none" placeholder="Code" />
                                    <Plus size={20} className="absolute top-2.5 left-0.5 sm:left-2.5" />
                                </div>
                            </div>
                            <div className="h-max w-1/2 relative">
                                <label htmlFor="phone" className="hidden text-grey">Phone Number</label>
                                <input type="text" name="phone" id="phone" value={formData.phone} onChange={handleChanged} className="h-10 w-full text-sm border border-grey rounded px-10 outline-none" placeholder="Phone Number" />
                                <Phone size={20} className="absolute top-2.5 left-2.5" />
                            </div>
                        </div>
                        <div className="h-max w-full relative flex">
                            <label htmlFor="username" className="hidden text-grey">Username:</label>
                            <input type="text" name="username" id="username" value={formData.username} onChange={handleChanged} className="h-10 w-3/5 text-sm border border-grey rounded-l px-10 outline-none" placeholder="Username" />
                            <div className="h-10 w-2/5 text-sm border border-grey rounded-r px-4 outline-none flex items-center bg-grey/50">@{formData.domain}</div>
                            <Mail size={20} className="absolute top-2.5 left-2.5" />
                        </div>
                        <div className="h-max w-full flex gap-2">
                            <div className="relative h-max w-1/2 flex flex-col">
                                <label htmlFor="password" className="text-grey font-sm hidden">Password</label>
                                <input type={passwordVisible ? "text" : "password"} name="password" value={formData.password} onChange={handleChanged} id="password" placeholder="Password" className="h-10 w-full border border-grey rounded px-10 outline-none" />
                                <LockIcon className="absolute left-2.5 top-2.5" />
                                <button type="button" onClick={showPassword} className={`absolute top-2.5 right-2.5 h-max w-max cursor-pointer
                                        ${passwordVisible ? "hidden" : ""}
                                        `}>
                                    <Eye className="h-5 w-5 text-grey" />
                                </button>
                                <button type="button" onClick={hidePassword} className={`absolute top-2.5 right-2.5 h-max w-max cursor-pointer
                                        ${passwordVisible ? "" : "hidden"}
                                        `}>
                                    <EyeOff className="h-5 w-5 text-grey" />
                                </button>
                            </div>
                            <div className="relative h-max w-1/2 flex flex-col">
                                <label htmlFor="confirmPassword" className="text-grey font-sm hidden">Confirm Password</label>
                                <input type={confirmVisible ? "text" : "password"} name="confirmPassword" value={formData.confirmPassword} onChange={handleChanged} id="confirmPassword" placeholder="Confirm Password" className="h-10 w-full border border-grey rounded px-10 outline-none" />
                                <LockIcon className="absolute left-2.5 top-2.5" />
                                <button type="button" onClick={seeConfirm} className={`absolute top-2.5 right-2.5 h-max w-max cursor-pointer
                                    ${confirmVisible ? "hidden" : ""}
                                    `}>
                                    <Eye className="h-5 w-5 text-grey" />
                                </button>
                                <button type="button" onClick={hideConfirm} className={`absolute top-2.5 right-2.5 h-max w-max cursor-pointer
                                    ${confirmVisible ? "" : "hidden"}
                                    `}>
                                    <EyeOff className="h-5 w-5 text-grey" />
                                </button>
                            </div>
                        </div>
                        <div className="h-max w-full flex items-center justify-between mt-5 mb-5">
                            <div className="h-max w-max flex items-center gap-2">
                                <input type="checkbox" name="remember" id="remember" className="text-text" />
                                <label htmlFor="remember" className="text-text text-sm">Agree to <Link href="/" className="text-primary">Privacy Policy</Link> and <Link href="/" className="text-primary">Terms and Conditions</Link>.</label>
                            </div>
                        </div>
                        <div className="h-max w-full mb-5">
                            <button onClick={formSubmitted} type="submit" className="w-full h-max cursor-pointer bg-primary text-text py-2 px-4 rounded">
                                Create Account
                            </button>
                        </div>
                        <div className="h-max w-full">
                            <p className="text-text">Already have an account? <Link href="/login" className="text-primary">Sign In</Link></p>
                        </div>
                    </div>
                </form>
            </div>
        </section>
        </>
    )
}

export default BusinessMailComponent;