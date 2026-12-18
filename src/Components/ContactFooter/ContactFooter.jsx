
import { SiGooglemaps } from "react-icons/si";
import { MdEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";

const contactDetails = [
    {
        id: "location",
        icon: <SiGooglemaps />,
        lines: [
            "#92, 3rd Main, Virgo Nagar, Post,",
            "Seegehalli, Bengaluru, Karnataka 560049"
        ]
    },
    {
        id: "email",
        icon: <MdEmail />,
        lines: [
            "hr@goodfood.com",
            "info@goodfood.com"
        ]
    },
    {
        id: "telephone",
        icon: <FaPhone />,
        lines: [
            "+91 9643224232 - Sales and Services",
            "+91 2345232445 - Whatsapp",
            "+91 9623423436 - Hiring Queries"
        ]
    }
];

const ContactCard = ({ details }) => {
    const isTelephone = details.id === "telephone";

    return (
        <div
            className={`flex flex-col items-center justify-center ${
                isTelephone
                    ? "max-[1120px]:mt-16"
                    : "max-[850px]:mt-12"
            }`}
        >
            <span
                className={`text-5xl ${
                    isTelephone ? "translate-y-4" : "pb-7"
                }`}
            >
                {details.icon}
            </span>

            <div
                className={`flex flex-col text-center text-gray-200 ${
                    isTelephone ? "pt-10" : ""
                }`}
            >
                {details.lines.map((line, index) => (
                    <span key={`${details.id}-${index}`}>
                        {line}
                    </span>
                ))}
            </div>
        </div>
    );
};

const SiteFooter = () => {
    return (
        <footer className="mx-15 rounded-tl-3xl rounded-tr-3xl bg-[#D52D5B] px-20 py-12 text-center font-['Poppins'] text-white max-[500px]:mx-3">
            <h2 className="flex items-center justify-center whitespace-nowrap text-3xl font-semibold max-[365px]:text-2xl">
                Contact Us
            </h2>

            <div className="flex items-center justify-around pt-8 pb-7 max-[1120px]:grid max-[1120px]:grid-cols-2 max-[850px]:grid-cols-1">
                {contactDetails.map((contact) => (
                    <ContactCard
                        key={contact.id}
                        details={contact}
                    />
                ))}
            </div>

            <hr className="w-full border-t-2 border-gray-200" />

            <div className="flex items-center justify-between px-4 pt-10 text-gray-200 max-sm:flex-col">
                <span className="max-sm:mb-4">
                    © Copyright 2023
                </span>

                <div className="flex gap-4 max-[850px]:flex-col">
                    <span>Privacy Policy</span>
                    <span>Terms & Conditions</span>
                </div>
            </div>
        </footer>
    );
};

export default SiteFooter;
