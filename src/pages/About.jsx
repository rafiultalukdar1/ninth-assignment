import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';


const About = () => {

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
                <div className='text-center max-w-[600px] mx-auto space-y-3 mb-10'>
                    <h2 data-aos="fade-up" className='text-center text-[#141414] text-[30px] sm:text-[36px] md:text-[40px] lg:text-[48px] font-bold'>
                        About US
                    </h2>
                    <p data-aos="fade-up" className='text-center text-[#5C8A6B] text-[18px] md:text-[20px]'>
                        Your trusted destination for indoor plant care, inspiration, and home greenery solutions. 
                        At GreenNest, we aim to make plant care simple, joyful, and accessible for every home.
                    </p>
                </div>
                <div className='grid md:grid-cols-2 gap-6'>
                    <div className='flex flex-col gap-5'>
                        <div data-aos="fade-up" className='bg-white p-6 rounded-xl shadow-sm '>
                            <h3 className='text-xl font-bold text-green-700 mb-3'>Our Mission</h3>
                            <p className='text-gray-700 leading-relaxed'>
                                We are committed to bringing nature closer to people by offering carefully selected 
                                indoor plants along with easy, reliable care guidance. Our mission is to help individuals 
                                create peaceful, refreshing living spaces where plants thrive effortlessly.
                            </p>
                        </div>
                        <div data-aos="fade-up" className='bg-white p-6 rounded-xl shadow-sm '>
                            <h3 className='text-xl font-bold text-green-700 mb-3'>Our Vision</h3>
                            <p className='text-gray-700 leading-relaxed'>
                                To become the most trusted indoor plant care platform where anyone beginner or expert 
                                can explore, learn, and maintain their indoor jungle with confidence. We envision a world 
                                where every home feels alive, vibrant, and connected to nature.
                            </p>
                        </div>
                    </div>
                    <div data-aos="fade-up" className='bg-white p-6 rounded-xl shadow-sm'>
                        <h3 className='text-xl lg:text-[32px] font-bold text-green-700 mb-3'>Why Choose GreenNest?</h3>
                        <ul className='text-gray-700 space-y-3 list-disc pl-4'>
                            <li>Curated indoor plants selected for all lifestyle needs</li>
                            <li>Simple and clear plant care instructions</li>
                            <li>Nature-inspired, minimal and refreshing UI/UX</li>
                            <li>Expert consultation for plant care and troubleshooting</li>
                            <li>Reliable guidance to help your plants grow healthier</li>
                            <li>A peaceful and smooth browsing experience</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
