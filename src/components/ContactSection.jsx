import React, { useState } from "react";
import { Loader2 } from "lucide-react";
import toast from "react-hot-toast";

export const ContactSection = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    access_key: "17067777-eb0c-4d4b-8039-e3b51331296e",
                    ...formData,
                }),
            });

            const result = await response.json();

            if (result.success) {
                toast.success("Message sent successfully!");
                setFormData({ name: "", email: "", message: "" });
            } else {
                toast.error("Failed to send message. Try again.");
            }
        } catch (error) {
            toast.error("Something went wrong!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section
            id="contact"
            className="px-4 md:px-16 lg:px-24 xl:px-32 w-full md:-mt-20"
        >
            <br />
            <br />
            <p className="text-center font-bold text-indigo-400 px-10 py-2 text-5xl rounded-full w-max mx-auto">
                Contact Us
            </p>

            <h3 className="text-3xl font-semibold text-white text-center mx-auto mt-4">
                Reach out to us
            </h3>

            <p className="text-slate-300 text-center mt-2 max-w-md mx-auto">
                Ready to grow your brand? Let’s connect and build something exceptional together.
            </p>

            <form
                onSubmit={handleSubmit}
                className="grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl mx-auto light:text-slate-300 mt-16 w-full"
            >
                {/* Your Name */}
                <div >
                    <p className="mb-2 font-medium text-white">Your name</p>
                    <div className="flex items-center pl-3 rounded-lg overflow-hidden border border-white focus-within:border-indigo-500">
                        <svg color="white"
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-user size-5"
                        >
                            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                            <circle cx="12" cy="7" r="4"></circle>
                        </svg>

                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                            className="w-full p-3 bg-transparent outline-none text-white placeholder-slate-300"
                            onChange={handleChange}
                            value={formData.name}
                            required
                        />

                    </div>
                </div>

                {/* Email */}
                <div>
                    <p className="mb-2 font-medium text-white">Email id</p>
                    <div className="flex items-center pl-3 rounded-lg overflow-hidden border border-white focus-within:border-indigo-500">
                        <svg
                            color="white"
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-mail size-5"
                        >
                            <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path>
                            <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                        </svg>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                          className="w-full p-3 bg-transparent outline-none text-white placeholder-slate-300"
                            onChange={handleChange}
                            value={formData.email}
                            required
                        />
                    </div>
                </div>

                {/* Message */}
                <div className="sm:col-span-2">
                    <p className="mb-2 font-medium text-white">Message</p>
                    <textarea
                        name="message"
                        rows="8"
                        placeholder="Enter your message"
                        className="focus:border-indigo-500 resize-none w-full p-3 bg-transparent placeholder-slate-300 text-white outline-none rounded-lg overflow-hidden border border-white"
                        onChange={handleChange}
                        value={formData.message}
                        required
                    ></textarea>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-max flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-3 rounded-full"
                >
                    {loading ? (
                        <Loader2 className="animate-spin h-5 w-5" />
                    ) : (
                        <>
                            Submit
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-arrow-right size-5"
                            >
                                <path d="M5 12h14"></path>
                                <path d="m12 5 7 7-7 7"></path>
                            </svg>
                        </>
                    )}
                </button>
                
            </form>
            <br /><br />
        </section>
    );
};
