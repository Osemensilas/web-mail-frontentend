import ForgetPasswordComponent from "@/components/auth/ForgetPasswordComponent";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Forget Password",
    description: "Enter your email address"
};

const ForgetPassword = () => {
    return ( 
        <>
        <ForgetPasswordComponent />
        </>
     );
}
 
export default ForgetPassword;