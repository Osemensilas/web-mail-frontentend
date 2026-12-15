import PlanCards from "@/components/ui/PlanCards";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Create Email",
    description: "Create your email account"
};

const CreateMail = () => {
    return ( 
        <>
        <section className="h-max w-full py-10 px-4 sm:px-10 bg-bars">
            <PlanCards />
        </section>
        </>
     );
}
 
export default CreateMail;