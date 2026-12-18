import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaBookOpen } from "react-icons/fa";

const Blog = () => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const controller = new AbortController();

        const fetchArticles = async () => {
            try {
                const response = await fetch(
                    "https://www.pickrandom.app/api/v1/word?count=20&utm_source=chatgpt.com",
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch articles");
                }

                const data = await response.json();
                setArticles(data.results.slice(0, 6));
            } catch (error) {
                if (error.name !== "AbortError") {
                    console.error(error);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchArticles();

        return () => controller.abort();
    }, []);

    return (
        <section className="min-h-screen bg-[#F7F8FC] px-5 py-24">

            <div className="max-w-7xl mx-auto">

                {/* Heading */}
                <div className="text-center max-w-2xl mx-auto mb-16">

                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-sm font-semibold">
                        <FaBookOpen />
                        Our Blog
                    </span>

                    <h1 className="text-4xl md:text-5xl font-extrabold text-[#172033] mt-6">
                        Explore Our Latest
                        <span className="text-indigo-600"> Articles</span>
                    </h1>

                    <p className="text-gray-500 mt-5 leading-7">
                        Discover interesting words and explore something new with every article.
                    </p>

                </div>

                {/* Loading */}
                {loading ? (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <div
                                key={item}
                                className="h-64 rounded-3xl bg-white animate-pulse shadow-sm"
                            />
                        ))}
                    </div>
                ) : articles.length > 0 ? (

                    /* Articles Grid */
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

                        {articles.map((article, index) => (
                            <article
                                key={`${article}-${index}`}
                                className="group bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                            >

                                <div className="flex items-center justify-between mb-8">

                                    <span className="text-sm font-bold text-indigo-600">
                                        ARTICLE {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <span className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                        <FaBookOpen />
                                    </span>

                                </div>

                                <h2 className="text-2xl font-bold text-[#172033] break-words capitalize group-hover:text-indigo-600 transition-colors">
                                    {article}
                                </h2>

                                <p className="text-gray-500 text-sm leading-7 mt-4">
                                    Discover more about this topic and explore its details.
                                </p>

                                <Link
                                    to={`/blog/${encodeURIComponent(article)}`}
                                    className="inline-flex items-center gap-3 mt-8 text-indigo-600 font-semibold text-sm"
                                >
                                    Read More
                                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                                </Link>

                            </article>
                        ))}

                    </div>

                ) : (
                    <div className="text-center py-20">
                        <h2 className="text-2xl font-bold text-gray-700">
                            No Articles Found
                        </h2>
                        <p className="text-gray-500 mt-3">
                            Please try again later.
                        </p>
                    </div>
                )}

            </div>
        </section>
    );
};

export default Blog;