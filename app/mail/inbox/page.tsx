import InboxComponent from "@/components/mail/InboxComponent";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Inbox",
    description: "View your inbox"
};

const Inbox = () => {
    return ( 
        <>
        <InboxComponent />
        </>
     );
}
 
export default Inbox;