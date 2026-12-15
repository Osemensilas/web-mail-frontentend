'use client';

import { Check, Eye, EyeOff, Headphones, LockIcon, Mail, RefreshCcw, ShieldCheck, Zap } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import Logo from "../ui/Logo";

const ForgetPasswordComponent = () => {

    const [error, setError] = useState("");
    const [showResetForm, setShowResetForm] = useState<boolean>(false);
    const [showVerifyForm, setShowVerifyForm] = useState<boolean>(false);
    const [showNewPassword, setShowNewPassword] = useState<boolean>(true);
    const [passwordVisible, setPasswordVisible] = useState<boolean>(false);
    const [confirmVisible, setConfirmVisible] = useState<boolean>(false);
    const [formData, setFormData] = useState({
        password: "",
        confirmPassword: "",
    });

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

    const handleChanged = (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement>) => {
        const { name, value } = e.target;

        setFormData({...formData, [name]: value})
    }

    return ( 
        <>
        <section className="h-screen w-full flex">
            <div className="h-full w-1/2 hidden sm:flex items-center justify-center flex-col gap-10 bg-bars px-4 sm:px-10 py-5">
                <div className="h-full w-full flex flex-col gap-10 justify-center items-center">
                    <Logo />
                    <h2 className="text-accent text-5xl font-bold">Forget Your <span className="text-primary">Password?</span></h2>
                    <p className="text-grey text-base">Enter your password and we will send you a reset code.</p>
                    <div className="h-max w-max">
                        <div className="h-max w-max flex items-center gap-4 mb-5">
                            <div className="h-10 w-10 flex justify-center items-center bg-primary/20 rounded-full">
                                <Zap className="text-primary" />
                            </div>
                            <p className="text-grey">Fast & Secure</p>
                        </div>
                        <div className="h-max w-max flex items-center gap-4 mb-5">
                            <div className="h-10 w-10 flex justify-center items-center bg-primary/20 rounded-full">
                                <ShieldCheck className="text-primary" />
                            </div>
                            <p className="text-grey">Your Privacy. Our Priority</p>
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
                <div className="h-max w-full flex items-start">
                    <Link href="/login" className="text-primary cursor-pointer">Back to Sign In</Link>
                </div>
                <div className="block sm:hidden">
                    <Logo />
                </div>
                <form onSubmit={(e) => e.preventDefault()} className="h-max w-full flex flex-col gap-2 px-0 sm:p-10">
                    <div className={`w-full bg-danger py-2 text-center text-accent rounded text-sm
                        ${error ? "" : "hidden"}
                        `}>{error}</div>
                    <div className={`reset h-max w-full flex flex-col gap-5
                        ${showResetForm ? "" : "hidden"}
                        `}>
                        <header className="h-max w-full mb-5">
                            <h2 className="text-center font-bold text-3xl mb-5">Rest Your Password</h2>
                            <p className="text-center">Enter your email address and we will send a six digit code to the phone number associated with the email address.</p>
                        </header>
                        <div className="h-max w-full relative">
                            <label htmlFor="email" className="hidden">Email Address:</label>
                            <input type="text" id="email" name="email" placeholder="Email address" className="h-10 w-full border border-grey rounded px-10 outline-none" />
                            <Mail className="absolute top-2.5 left-2.5" />
                        </div>
                        <div className="h-max w-full mb-5">
                            <button type="submit" className="w-full h-max cursor-pointer bg-primary text-text py-2 px-4 rounded">
                                Send Code
                            </button>
                        </div>
                    </div>
                    <div className={`verify h-max w-full flex flex-col gap-5
                        ${showVerifyForm ? "" : "hidden"}
                        `}>
                        <header className="h-max w-full mb-5">
                            <h2 className="text-center font-bold text-3xl mb-5">Enter Verification Code</h2>
                            <p className="text-center">We&apos;ve sent a 6-digit code to <br></br><span className="font-bold">+2348181527679</span></p>
                        </header>
                        <div className="h-max w-full relative">
                            <div className="w-full h-max flex justify-center items-center gap-4">
                                <input type="text" id="code1" name="code1" className="h-10 w-10 border border-grey rounded px-2.5 font-bold text-text outline-none" />
                                <input type="text" id="code2" name="code2" className="h-10 w-10 border border-grey rounded px-2.5 font-bold text-text outline-none" />
                                <input type="text" id="code3" name="code3" className="h-10 w-10 border border-grey rounded px-2.5 font-bold text-text outline-none" />
                                <input type="text" id="code4" name="code4" className="h-10 w-10 border border-grey rounded px-2.5 font-bold text-text outline-none" />
                                <input type="text" id="code5" name="code5" className="h-10 w-10 border border-grey rounded px-2.5 font-bold text-text outline-none" />
                                <input type="text" id="code6" name="code6" className="h-10 w-10 border border-grey rounded px-2.5 font-bold text-text outline-none" />
                            </div>
                        </div>
                        <div className="h-max w-full flex items-center justify-center">
                            <button className="cursor-pointer my-5 flex items-center gap-2"><RefreshCcw size={15} className="text-base" /> Resend Code</button>
                        </div>
                        <div className="h-max w-full mb-5">
                            <button type="submit" className="w-full h-max cursor-pointer bg-primary text-text py-2 px-4 rounded">
                                Verify Code
                            </button>
                        </div>
                    </div>
                    <div className={`setPassword h-max w-full flex flex-col gap-2
                        ${showNewPassword ? "" : "hidden"}
                        `}>
                        <header className="h-max w-full mb-3">
                            <h2 className="text-center font-bold text-3xl mb-5">Set New Password</h2>
                            <p className="text-center">Your new password must be strong and secure.</p>
                        </header>
                        <div className="h-max w-full flex flex-col gap-3">
                            <div className="relative h-max w-full flex flex-col">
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
                            <div className="relative h-max w-full flex flex-col">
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
                        <div className="h-max w-full">
                            <ul className="h-max w-full flex flex-col gap-1 bg-green-600/10 px-5 py-2 rounded-2xl">
                                <li className="h-max w-full flex items-center gap-2">
                                    <div className="h-5 w-5 flex items-center justify-center bg-green-600/20 rounded-full">
                                        <Check size={10} className="text-green-600" />
                                    </div>
                                    <p className="text-sm text-green-600">At least 8 characters</p>
                                </li>
                                <li className="h-max w-full flex items-center gap-2">
                                    <div className="h-5 w-5 flex items-center justify-center bg-green-600/20 rounded-full">
                                        <Check size={10} className="text-green-600" />
                                    </div>
                                    <p className="text-sm text-green-600">Include a number</p>
                                </li>
                                <li className="h-max w-full flex items-center gap-2">
                                    <div className="h-5 w-5 flex items-center justify-center bg-green-600/20 rounded-full">
                                        <Check size={10} className="text-green-600" />
                                    </div>
                                    <p className="text-sm text-green-600">Include an uppercase</p>
                                </li>
                                <li className="h-max w-full flex items-center gap-2">
                                    <div className="h-5 w-5 flex items-center justify-center bg-green-600/20 rounded-full">
                                        <Check size={10} className="text-green-600" />
                                    </div>
                                    <p className="text-sm text-green-600">Include a lowercase</p>
                                </li>
                                <li className="h-max w-full flex items-center gap-2">
                                    <div className="h-5 w-5 flex items-center justify-center bg-green-600/20 rounded-full">
                                        <Check size={10} className="text-green-600" />
                                    </div>
                                    <p className="text-sm text-green-600">Include a special character (e.g # ! @ $ %)</p>
                                </li>
                            </ul>
                        </div>
                        <div className="h-max w-full mb-5">
                            <button type="submit" className="w-full h-max cursor-pointer bg-primary text-text py-2 px-4 rounded">
                                Update Password
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </section>
        </>
     );
}
 
export default ForgetPasswordComponent;