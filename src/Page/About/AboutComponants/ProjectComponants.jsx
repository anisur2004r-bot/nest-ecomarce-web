import React, { useEffect, useState } from "react";

const ProgressBar = () => {
    const [percent, setPercent] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setPercent((prev) => {
                if (prev < 100) return prev + 1;
                else {
                    clearInterval(interval);
                    return 100;
                }
            });
        }, 50);
        return () => clearInterval(interval);
    }, []);

    return (
        <div data-aos="fade-up" className="py-10 px-4 sm:px-6 md:px-10">
            <div className="bg-[#667B71] text-white rounded-2xl container mx-auto py-10 sm:py-14 md:py-20 px-4 sm:px-8 md:px-12 flex flex-col sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:flex xl:flex-row items-center justify-center gap-8 sm:gap-10">
                
                {/* Card 1 */}
                <div className="flex flex-col items-center gap-2 text-center">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                        {percent >= 50 ? "12+" : `${percent}%`}
                    </h1>
                    <p className="text-lg sm:text-xl font-medium">Glorious Years</p>
                </div>

                {/* Card 2 */}
                <div className="flex flex-col items-center gap-2 text-center">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                        {percent >= 50 ? "36+" : `${percent}%`}
                    </h1>
                    <p className="text-lg sm:text-xl font-medium">Happy Clients</p>
                </div>

                {/* Card 3 */}
                <div className="flex flex-col items-center gap-2 text-center">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                        {percent >= 50 ? "57+" : `${percent}%`}
                    </h1>
                    <p className="text-lg sm:text-xl font-medium">Projects Completed</p>
                </div>

                {/* Card 4 */}
                <div className="flex flex-col items-center gap-2 text-center">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                        {percent >= 50 ? "24+" : `${percent}%`}
                    </h1>
                    <p className="text-lg sm:text-xl font-medium">Team Advisors</p>
                </div>

                {/* Card 5 */}
                <div className="flex flex-col items-center gap-2 text-center">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                        {percent >= 50 ? "26+" : `${percent}%`}
                    </h1>
                    <p className="text-lg sm:text-xl font-medium">Products Sold</p>
                </div>
            </div>
        </div>
    );
};

export default ProgressBar;
