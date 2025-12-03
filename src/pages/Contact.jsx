import React, { useEffect } from 'react';
import { FiMapPin, FiPhoneCall } from 'react-icons/fi';
import { MdEmail } from 'react-icons/md';
import { toast } from 'react-toastify';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Contact = () => {

    const handleSubmit = (e) => {
        e.preventDefault();
        toast.success("Form submitted!");
    };

    // AOS
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
        AOS.refresh();
    }, []);

    return (
        <div className='py-[50px] md:py-[75px]'>
            <div className='container'>
                <h2 data-aos="fade-up" className='text-center text-[#141414] text-[30px] sm:text-[36px] md:text-[40px] lg:text-[48px] font-bold'>Contact Us</h2>
                <p data-aos="fade-up" className='text-center text-[#5C8A6B] text-[18px] md:text-[20px]'>Have a question or want to reach out? Fill out the form below and we'll get back to you. </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-8 lg:mt-12">
                    <div className="">
                        <div data-aos="fade-up" className="bg-white border border-[#E1E7EF] rounded-2xl px-6 py-4 flex flex-col items-center gap-1 shadow-sm hover:shadow-md transition transform mb-5">
                            <div className="bg-[#E7F8F2]  w-15 h-15 rounded-full flex items-center justify-center">
                                <MdEmail className="text-[#219E64]" size={28} />
                            </div>
                            <h4 className="text-[16px] sm:text-[18px] font-semibold text-[#141414] text-center"> Email </h4>
                            <p className="text-[15px] text-[#65758B] text-center"> info@greennest.com </p>
                        </div>
                        <div data-aos="fade-up" className="bg-white border border-[#E1E7EF] rounded-2xl px-6 py-4 flex flex-col items-center gap-1 shadow-sm hover:shadow-md transition transform mb-5">
                            <div className="bg-[#E7F8F2]  w-15 h-15 rounded-full flex items-center justify-center">
                                <FiPhoneCall className="text-[#219E64]" size={28} />
                            </div>
                            <h4 className="text-[16px] sm:text-[18px] font-semibold text-[#141414] text-center"> Call </h4>
                            <p className="text-[15px] text-[#65758B] text-center"> +880 1XXX-XXXXXX </p>
                        </div>
                        <div data-aos="fade-up" className="bg-white border border-[#E1E7EF] rounded-2xl px-6 py-4 flex flex-col items-center gap-1 shadow-sm hover:shadow-md transition transform mb-5">
                            <div className="bg-[#E7F8F2] w-15 h-15 rounded-full flex items-center justify-center">
                                <FiMapPin className="text-[#219E64]" size={28} />
                            </div>
                            <h4 className="text-[16px] sm:text-[18px] font-semibold text-[#141414] text-center"> Location </h4>
                            <p className="text-[15px] text-[#65758B] text-center"> Dhaka, Bangladesh </p>
                        </div>
                    </div>
                    <div data-aos="fade-up">
                        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-md flex flex-col gap-4.5">
                            <div>
                                <label className="form-label" htmlFor="name">Name</label>
                                <input type="text" id="name" name="name" placeholder="Your Name" className="form-input" />
                            </div>
                            <div>
                                <label className="form-label" htmlFor="email">Email</label>
                                <input type="email" id="email" name="email" placeholder="Your Email" className="form-input" />
                            </div>
                            <div>
                                <label className="form-label" htmlFor="message">Message</label>
                                <textarea id="message" name="message" placeholder="Your Message" rows={5} className="form-input" />
                            </div>
                            <button type="submit" className="mt-2 py-2.5 w-full bg-[#219E64] hover:bg-[#0c7e49] text-white font-medium rounded-lg transition cursor-pointer text-center"> Send Message </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;