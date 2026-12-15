import PlanCards from "../ui/PlanCards";

const Plans = () => {
    return ( 
        <>
        <section className="h-max w-full py-10 px-4 sm:px-10 bg-bars">
            <header className="h-max w-full flex items-center justify-center flex-col gap-10 mb-20">
                <h2 className="text-3xl sm:text-5xl text-primary font-bold">Our Plans</h2>
                <span className="h-0.5 w-20 bg-primary"></span>
            </header>
            <div className="h-max w-full py-5">
                <PlanCards />
            </div>
        </section>
        </>
     );
}
 
export default Plans;