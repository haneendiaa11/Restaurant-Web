
import { FaFacebook, FaGoogle } from "react-icons/fa";
import { HiMiniXMark } from "react-icons/hi2";

const LoginPopup = ({ Toggle: isVisible, popup: closePopup }) => {
    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/30 backdrop-blur-lg">
            <div className="relative z-50 w-[25%] rounded bg-white p-3 max-[1128px]:w-[35%] max-[800px]:w-[60%] max-[368px]:w-[85%]">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-neutral-800">
                        Login
                    </h2>

                    <button
                        type="button"
                        onClick={closePopup}
                        className="cursor-pointer text-2xl"
                        aria-label="Close login"
                    >
                        <HiMiniXMark />
                    </button>
                </div>

                <form onSubmit={(event) => event.preventDefault()}>
                    <input
                        type="email"
                        placeholder="Email..."
                        className="mt-4 w-[99%] rounded border border-gray-500 p-1 pl-3 max-[180px]:placeholder:text-[14px]"
                    />

                    <input
                        type="password"
                        placeholder="Enter Password..."
                        className="mt-4 w-[99%] rounded border border-gray-500 p-1 pl-3 max-[180px]:placeholder:text-[13px]"
                    />

                    <button
                        type="submit"
                        className="mt-5 w-[99%] cursor-pointer rounded bg-[#D52D5B] py-1.5 text-white hover:bg-[#aa294d]"
                    >
                        Login Now
                    </button>
                </form>

                <span className="mt-4 block text-center font-semibold">
                    or login with
                </span>

                <div className="mt-4 flex cursor-pointer items-center justify-center gap-3 text-3xl">
                    <span className="duration-300 hover:text-blue-500">
                        <FaFacebook />
                    </span>

                    <span className="duration-300 hover:text-[#D52D5B]">
                        <FaGoogle />
                    </span>
                </div>
            </div>
        </div>
    );
};

export default LoginPopup;
