
import backgroundImage from "../../assets/heroBg.png";
import mealImage from "../../assets/hero.png";
import { FaArrowRight } from "react-icons/fa";

const HeroSection = () => {
    return (
        <section
            style={{ backgroundImage: `url(${backgroundImage})` }}
            className="flex h-160 flex-col-reverse items-center justify-center bg-cover bg-center bg-no-repeat max-sm:h-237.5 sm:flex-row"
        >
            <div className="flex w-full translate-y-10 flex-col items-center justify-center sm:w-1/2">
                <div className="ml-10 text-left min-[1200px]:ml-20">
                    <h1 className="pb-11 text-4xl min-[1200px]:text-5xl">
                        Fresh & Healthy Meal Plan
                        <br />
                        <span className="font-['Ephesis',cursive] text-7xl text-teal-400">
                            Delivery
                        </span>{" "}
                        in Miami
                    </h1>

                    <p className="text-lg">
                        Delicious Meals Delivered to Your Door From $132.95 per
                        <br />
                        week
                    </p>

                    <div className="group mt-7 flex items-center">
                        <button className="cursor-pointer bg-[#e83667] p-1.5 text-md text-white">
                            Choose Your Meal Plan
                        </button>

                        <button className="cursor-pointer bg-[#BB2C51] p-2.5 text-md text-white duration-300 group-hover:translate-x-3">
                            <FaArrowRight />
                        </button>
                    </div>
                </div>
            </div>

            <div className="w-full max-sm:-translate-y-20 sm:w-1/2">
                <img
                    src={mealImage}
                    alt="Healthy meal delivery"
                    className="h-auto w-[95%] translate-y-20"
                />
            </div>
        </section>
    );
};

export default HeroSection;
