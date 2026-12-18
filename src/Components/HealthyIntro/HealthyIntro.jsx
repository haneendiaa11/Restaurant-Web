
import leafImage from "../../assets/leaf.png";
import lemonImage from "../../assets/lemon.png";
import kiwiImage from "../../assets/kiwi.png";
import appleImage from "../../assets/apple.png";
import tomatoImage from "../../assets/tomato.png";
import { FaArrowRight } from "react-icons/fa";

const HealthySection = () => {
    const paragraph = (
        <>
            We know that <span className="text-[#e83667]">time</span> is
            the greatest value in the modern world. Our healthy meal plan
            delivery service Good Food in Miami is the answer for those
            who want to eat healthily, saving time for buying food and
            preparing delicious, healthy meals.
        </>
    );

    return (
        <section className="relative min-h-212.5 overflow-x-hidden px-8 max-sm:min-h-240">
            {/* Heading */}
            <div className="absolute top-0 left-0 flex w-full items-center justify-between">
                <img
                    src={leafImage}
                    alt="Leaf"
                    className="h-auto w-40 -translate-y-5 max-sm:-translate-x-15"
                />

                <h2 className="absolute left-1/2 z-40 -translate-x-1/2 whitespace-nowrap text-3xl font-semibold text-zinc-800 max-sm:text-[18px]">
                    Taste the Healthy Difference
                </h2>

                <img
                    src={lemonImage}
                    alt="Lemon"
                    className="h-auto w-50 translate-y-8 max-sm:translate-x-12"
                />
            </div>

            {/* First description */}
            <p className="absolute top-60 right-10 left-10 ml-8 font-semibold text-zinc-600 text-balance max-sm:right-2 max-sm:left-2 max-sm:text-sm">
                {paragraph}
            </p>

            {/* Second description */}
            <div className="absolute top-110 left-70 flex w-full items-center justify-center gap-10 max-[1424px]:left-0 max-sm:mt-10">
                <img
                    src={kiwiImage}
                    alt="Kiwi"
                    className="h-auto w-40 max-sm:absolute max-sm:bottom-16"
                />

                <p className="ml-10 translate-y-6 text-left font-semibold text-zinc-600 text-balance max-sm:translate-y-0 max-sm:text-sm">
                    {paragraph}
                </p>
            </div>

            {/* Bottom decoration and action */}
            <div className="absolute bottom-0 left-0 flex w-full items-center justify-between max-sm:bottom-50">
                <img
                    src={tomatoImage}
                    alt="Tomato"
                    className="w-45 -translate-y-7 sm:w-65 max-sm:absolute max-sm:left-0 max-[540px]:-translate-x-15"
                />

                <div className="group z-40 flex items-center max-sm:absolute max-sm:left-1/2 max-sm:-translate-x-1/2">
                    <button className="cursor-pointer whitespace-nowrap bg-[#e83667] p-1.5 text-md text-white">
                        Choose Your Meal Plan
                    </button>

                    <button className="-translate-x-0.5 cursor-pointer bg-[#BB2C51] p-2.5 text-md text-white duration-300 group-hover:translate-x-3">
                        <FaArrowRight />
                    </button>
                </div>

                <img
                    src={appleImage}
                    alt="Apple"
                    className="w-40 -translate-y-2 sm:w-50 max-sm:absolute max-sm:right-0 max-[540px]:translate-x-15"
                />
            </div>
        </section>
    );
};

export default HealthySection;
