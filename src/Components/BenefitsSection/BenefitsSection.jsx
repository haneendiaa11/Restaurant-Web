
import { FaBusAlt } from "react-icons/fa";

const benefits = [
    {
        id: "delivery",
        description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
        icon: <FaBusAlt />
    },
    {
        id: "quality",
        description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
        icon: <FaBusAlt />
    },
    {
        id: "freshness",
        description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
        icon: <FaBusAlt />
    },
    {
        id: "service",
        description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
        icon: <FaBusAlt />
    }
];

const BenefitItem = ({ item, position }) => {
    const alternateLayout = position % 2 !== 0;
    const accent = alternateLayout ? "text-teal-400" : "text-[#e11d48]";

    return (
        <article
            className={`flex flex-col items-center justify-between ${
                alternateLayout
                    ? "max-sm:pt-4"
                    : "max-sm:pb-4 max-[340px]:flex-col-reverse"
            }`}
        >
            {alternateLayout ? (
                <>
                    <span className="text-4xl text-teal-400">
                        {item.icon}
                    </span>

                    <span className={`${accent} pb-3 pt-1 text-4xl font-semibold`}>
                        ⁞
                    </span>

                    <p className="text-center font-semibold text-gray-600 text-balance">
                        {item.description}
                    </p>
                </>
            ) : (
                <>
                    <p className="text-center font-semibold text-gray-600 text-balance">
                        {item.description}
                    </p>

                    <span className={`${accent} pb-3 pt-1 text-4xl font-semibold`}>
                        ⁞
                    </span>

                    <span className="text-4xl text-[#e11d48]">
                        {item.icon}
                    </span>
                </>
            )}
        </article>
    );
};

const BenefitsSection = () => {
    return (
        <section className="relative z-40 bg-gray-50 pt-30">
            <h2 className="text-center text-2xl font-semibold text-neutral-800">
                Why Choose Us
            </h2>

            <div className="flex items-center justify-center px-10 pt-15 pb-30 text-balance max-sm:grid max-sm:grid-cols-2 max-[340px]:grid-cols-1">
                {benefits.map((benefit, index) => (
                    <BenefitItem
                        key={benefit.id}
                        item={benefit}
                        position={index}
                    />
                ))}
            </div>
        </section>
    );
};

export default BenefitsSection;
