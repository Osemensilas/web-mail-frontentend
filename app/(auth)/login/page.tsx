import LoginComponent from "@/components/auth/LoginComponent";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Login",
    description: "Login to your account"
};

const Login = () => {
    return ( 
        <>
        <LoginComponent />
        </>
     );
}
 
export default Login;