import { useParams, Link } from "react-router-dom";
import { FaArrowLeft, FaBookOpen, FaRegLightbulb } from "react-icons/fa";

const Bloginfo = () => {
    const { word } = useParams();

    const articleTitle = decodeURIComponent(word || "");

    return (
        <section className="min-h-screen bg-[#F7F8FC] px-5 py-24">

            <div className="max-w-4xl mx-auto">

                {/* Back Button */}
                <Link
                    to="/blog"
                    className="inline-flex items-center gap-3 text-gray-500 hover:text-indigo-600 font-semibold transition-colors mb-12"
                >
                    <FaArrowLeft />
                    Back to Blog
                </Link>

                {/* Article Header */}
                <div className="bg-gradient-to-br from-[#172554] via-[#1E3A8A] to-[#4338CA] rounded-[2rem] p-8 md:p-14 text-white relative overflow-hidden">

                    <div className="absolute w-72 h-72 rounded-full bg-white/10 blur-3xl -top-32 -right-20" />

                    <div className="relative z-10">

                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm">
                            <FaBookOpen />
                            Blog Article
                        </span>

                        <h1 className="text-4xl md:text-6xl font-extrabold mt-8 break-words capitalize">
                            {articleTitle}
                        </h1>

                        <p className="text-blue-100 mt-6 leading-8 max-w-xl">
                            Explore this topic and discover more information about it.
                        </p>

                    </div>
                </div>

                {/* Article Content */}
                <div className="bg-white rounded-3xl p-8 md:p-12 mt-8 border border-gray-100 shadow-sm">

                    <div className="flex items-center gap-3 text-indigo-600 mb-8">
                        <FaRegLightbulb className="text-xl" />
                        <h2 className="text-xl font-bold">
                            About This Topic
                        </h2>
                    </div>

                    <p className="text-gray-600 leading-9 text-lg break-words">
                        You are currently exploring the topic{" "}
                        <span className="font-bold text-indigo-600">
                            {articleTitle}
                        </span>
                        . This page is ready for you to add detailed content,
                        descriptions, images, and other information about this topic.
                    </p>

                    <div className="h-px bg-gray-100 my-10" />

                    <Link
                        to="/blog"
                        className="inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20"
                    >
                        <FaArrowLeft />
                        Explore More Articles
                    </Link>

                </div>

            </div>

        </section>
    );
};

export default Bloginfo;