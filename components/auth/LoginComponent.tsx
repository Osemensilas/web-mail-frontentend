'use client';

import { Headphones, Mail, ShieldCheck, LockIcon, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Logo from "../ui/Logo";

const LoginComponent = () => {

    interface UserData{
        email: string,
        password: string
    }

    const [error, setError] = useState("");
    const [passwordVisible, setPasswordVisible] = useState<boolean>(false);
    const [formData, setFormData] = useState<UserData>({
        email: "",
        password: "",
    });

    const handleChanged = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setFormData({...formData, [name]: value})
    }

    const showPassword = () => {
        setPasswordVisible(true);
    }

    const hidePassword = () => {
        setPasswordVisible(false);
    }

    const formSubmitted = () => {

        const emailVal = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        if (!formData.email || !formData.password){
            setError("All field required");
            return;
        }

        if (!emailVal.test(formData.email)){
            setError("Invalid email address");
            return;
        }

        setError("");
    }

    return ( 
        <>
        <section className="h-screen w-full flex">
            <div className="h-full w-1/2 hidden sm:flex items-center justify-center flex-col gap-10 bg-bars px-4 sm:px-10 py-5">
                <div className="h-full w-full flex flex-col gap-10 justify-center items-center">
                    <Logo />
                    <h2 className="text-accent text-5xl font-bold">IruMail</h2>
                    <p className="text-grey text-base">Sign in to access your personal or business email.</p>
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
                        <h2 className="text-center font-bold text-3xl mb-5">Sign In</h2>
                        <p className="text-center">Enter your details to continue.</p>
                    </header>
                    <div className={`w-full bg-danger py-2 text-center text-accent rounded text-sm
                        ${error ? "" : "hidden"}
                        `}>{error}</div>
                    <div className="h-max w-full flex flex-col gap-5">
                        <div className="relative h-max w-full flex flex-col">
                            <label htmlFor="email" className="text-grey font-sm hidden">Email</label>
                            <input type="email" name="email" value={formData.email} onChange={handleChanged} id="email" placeholder="Email Address" className="h-10 w-full border border-grey rounded px-10 outline-none" />
                            <Mail className="absolute left-2 top-2" />
                        </div>
                        <div className="relative h-max w-full flex flex-col">
                            <label htmlFor="password" className="text-grey font-sm hidden">Password</label>
                            <input type={passwordVisible ? "text" : "password"} name="password" value={formData.password} onChange={handleChanged} id="password" placeholder="Password" className="h-10 w-full border border-grey rounded px-10 outline-none" />
                            <LockIcon className="absolute left-2 top-2" />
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
                    </div>
                    <div className="h-max w-full flex items-center justify-between mt-5 mb-5">
                        <div className="h-max w-max flex items-center gap-2">
                            <input type="checkbox" name="remember" id="remember" className="text-text" />
                            <label htmlFor="remember" className="text-text">Remember Me</label>
                        </div>
                        <Link href="/forget-password" className="text-primary">Forgot Password?</Link>
                    </div>
                    <div className="h-max w-full mb-5">
                        <button onClick={formSubmitted} type="submit" className="w-full h-max cursor-pointer bg-primary text-text py-2 px-4 rounded">
                            Sign In
                        </button>
                    </div>
                    <div className="h-max w-full">
                        <p className="text-text">Don&apos;t have an account? <Link href="/create-mail" className="text-primary">Create Mail</Link></p>
                    </div>
                </form>
            </div>
        </section>
        </>
     );
}
 
export default LoginComponent;