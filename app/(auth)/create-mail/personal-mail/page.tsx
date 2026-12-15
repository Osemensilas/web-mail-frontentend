import PersonalMailComponent from "@/components/auth/PersonalMailComponent";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Create Personal Email",
    description: "Create your personal email account"
};

const PersonalMail = () => {
    return ( 
        <>
        <PersonalMailComponent />
        </>
     );
}
 
export default PersonalMail;