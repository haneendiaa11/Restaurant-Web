import waveImage from "../../assets/vector-wave.png";
import backgroundShape from "../../assets/polygon.png";
import { FaUser } from "react-icons/fa";

const AboutSection = ({ popup: openAccount }) => {
    const description = `Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga
    doloribus blanditiis culpa ipsa autem! Quas in ut cumque quo,
    eum ab ea inventore voluptatum at dignissimos repellat placeat
    quaerat veniam fugit? Quasi quidem, saepe tenetur quam nihil
    velit nobis eum ad hic odio mollitia itaque consectetur eaque unde
    cumque possimus reprehenderit quas beatae praesentium consequatur?
    Eum magni doloremque repudiandae obcaecati necessitatibus soluta
    doloribus quos temporibus aperiam, at harum earum, commodi, eligendi
    omnis fugiat error exercitationem ullam labore culpa aliquam possimus
    pariatur? Atque repudiandae beatae animi ducimus voluptate minima temporibus
    neque libero dolore ipsam, accusamus omnis ullam id aspernatur, quas fuga esse.`;

    return (
        <section className="relative">
            <img
                src={waveImage}
                alt="Decorative wave"
                className="relative z-40 w-full pointer-events-none"
            />

            <img
                src={backgroundShape}
                alt=""
                className="absolute z-0 -top-20 w-full h-[120%] pointer-events-none max-sm:w-[160%] max-sm:max-w-none max-[500px]:w-[300%]"
            />

            <div className="relative mt-20 px-20 max-[700px]:px-10 max-[400px]:px-2.5">
                <h2 className="block -translate-y-22 text-center text-4xl font-semibold text-white whitespace-nowrap pointer-events-none">
                    About Us
                </h2>

                <div className="flex -translate-y-10 flex-col items-center justify-center bg-white/75 px-10 py-8">
                    <p className="text-pretty font-semibold text-gray-600 pointer-events-none">
                        {description}
                    </p>

                    <button
                        type="button"
                        onClick={openAccount}
                        className="mt-15 flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded bg-[#e83667] px-2 py-2 text-white transition-colors duration-300 hover:bg-[#c7305b]"
                    >
                        <FaUser className="shrink-0" />
                        My Account
                    </button>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
