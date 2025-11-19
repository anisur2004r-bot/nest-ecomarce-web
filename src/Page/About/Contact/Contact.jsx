import React from "react";
import EmailShopSection from "../../../Componants/Shared/EmailShopSection";
import SecondCategory from "../../Category/SecondCategory";
import Footer from "../../../Componants/Shared/Footer";

const Contact = () => {
    return (
        <>
            {/* ====== Top Section ====== */}
            <div className="flex flex-col lg:flex-row items-start justify-between container mx-auto gap-8 py-10 mt-10 px-4 sm:px-8 lg:px-20">
                <div className="flex flex-col gap-5 lg:w-1/2 text-center lg:text-left">
                    <h3 className="text-2xl sm:text-3xl font-semibold text-[#3BB77E]">How can we help you?</h3>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-700 leading-snug">
                        Let us know how <br className="hidden sm:block" /> we can help you
                    </h1>
                    <p className="text-gray-500 leading-relaxed">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
                    </p>
                    <p className="text-gray-500 leading-relaxed">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-6 lg:w-1/2">
                    <div>
                        <h3 className="text-lg sm:text-xl font-semibold text-gray-700">01. Visit Feedback</h3>
                        <p className="text-gray-500 leading-relaxed">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-lg sm:text-xl font-semibold text-gray-700">02. Employer Services</h3>
                        <p className="text-gray-500 leading-relaxed">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-lg sm:text-xl font-semibold text-[#29A56C]">03. Billing Inquiries</h3>
                        <p className="text-gray-500 leading-relaxed">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-lg sm:text-xl font-semibold text-gray-700">04. General Inquiries</h3>
                        <p className="text-gray-500 leading-relaxed">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
                        </p>
                    </div>
                </div>
            </div>

            {/* ====== Map Section ====== */}
            <div className="flex justify-center container mx-auto px-4 sm:px-8 lg:px-20">
                <img
                    className="w-full h-auto rounded-lg border border-gray-300 shadow-sm"
                    src="https://i.ibb.co.com/MrX86xy/Screenshot-2025-11-03-173653.png"
                    alt="map"
                />
            </div>

            {/* ====== Office Info Section ====== */}
            <div className="mt-14 container mx-auto px-4 sm:px-8 lg:px-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {["Office", "Studio", "Shop"].map((title, idx) => (
                    <div key={idx} className="flex flex-col gap-4 text-center sm:text-left">
                        <h3 className="text-2xl font-semibold text-[#3BB77E]">{title}</h3>
                        <p className="text-gray-600 leading-relaxed">
                            205 North Michigan Avenue, Suite 810 <br />
                            Chicago, 60601, USA <br />
                            Phone: (123) 456-7890 <br />
                            Email: contact@Evara.com
                        </p>
                        <div className="flex gap-2 bg-[#3BB77E] text-white w-fit mx-auto sm:mx-0 items-center justify-center py-3 px-5 rounded-md cursor-pointer hover:bg-[#2d9a63] transition-all duration-300">
                            <img
                                className="bg-white p-1 rounded-full w-6 h-6"
                                src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/icon-location.svg"
                                alt=""
                            />
                            <p>View map</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* ====== Contact Form Section ====== */}
            <div className="flex flex-col lg:flex-row items-center justify-between container mx-auto px-4 sm:px-8 lg:px-20 py-16 gap-10">
                {/* Form */}
                <div className="flex-1 flex flex-col gap-6 w-full">
                    <h3 className="text-xl font-semibold text-[#3BB77E]">Contact Form</h3>
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-700">Drop Us a Line</h2>
                    <p className="text-gray-500 text-sm sm:text-base">Your email address will not be published. Required fields are marked *</p>

                    <form className="flex flex-col gap-6">
                        {/* Input Rows */}
                        <div className="flex flex-col sm:flex-row gap-5">
                            <input className="border border-gray-300 rounded-md px-4 py-3 w-full" type="text" placeholder="First Name" />
                            <input className="border border-gray-300 rounded-md px-4 py-3 w-full" type="email" placeholder="Your Email" />
                        </div>

                        <div className="flex flex-col sm:flex-row gap-5">
                            <input className="border border-gray-300 rounded-md px-4 py-3 w-full" type="number" placeholder="Your Phone" />
                            <input className="border border-gray-300 rounded-md px-4 py-3 w-full" type="text" placeholder="Subject" />
                        </div>

                        <textarea
                            className="border border-gray-300 rounded-md px-4 py-3 h-40 resize-none"
                            placeholder="Message"
                        ></textarea>

                        <button
                            type="submit"
                            className="bg-[#253D4E] hover:bg-[#3BB77E] text-white font-semibold rounded-md py-3 sm:py-4 w-fit px-10 transition-all duration-300"
                        >
                            Send Message
                        </button>
                    </form>
                </div>

                {/* Image */}
                <div className="flex-1 w-full flex justify-center">
                    <img
                        className="w-full max-w-md rounded-xl"
                        src="https://nest-frontend-v6.vercel.app/assets/imgs/page/contact-2.png"
                        alt="contact"
                    />
                </div>
            </div>

            {/* ====== Reusable Sections ====== */}
            <EmailShopSection />
            <SecondCategory />
            <Footer />
        </>
    );
};

export default Contact;
