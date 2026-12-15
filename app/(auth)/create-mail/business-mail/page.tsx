import BusinessMailComponent from '@/components/auth/BusinessMailComponent';
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Create Business Email",
    description: "Create your business email account"
};

const BusinessMail = () => {
    return (
        <>
        <BusinessMailComponent />
        </>
    )
}

export default BusinessMail;