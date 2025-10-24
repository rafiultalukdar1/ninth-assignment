import React, { useEffect } from 'react';
import plantImg from '../../assets/images/plants.jpg'
import { FaAward } from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';

const WeekPlant = () => {

    // AOS
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
        AOS.refresh();
    }, []);

    return (
        <>
            <div className='bg-[#F4F6F1] py-[50px] md:py-[70px] lg:py-[90px]'>
                <div className='container'>
                    <div className='grid lg:grid-cols-2 items-center gap-[30px] gap-y-5'>
                        <div className='order-2 lg:order-1'>
                            <h4 data-aos="fade-up" className='flex items-center gap-1.5 text-[18px] md:text-[20px] text-[#288A49] uppercase font-semibold'><FaAward /><span>Plant of the Week</span></h4>
                            <h2 data-aos="fade-up" className='text-[28px] sm:text-[32px] md:text-[40px] lg:text-[40px] font-bold xl:text-[52px]'>A Lush Green Companion to Brighten Every Room</h2>
                            <p data-aos="fade-up" className='text-[16px] md:text-[18px] text-[#5C8A6B] font-medium'>With its luxurious, glossy leaves and captivating tropical charm, this plant not only adds greenery but also breathes life, serenity, and vibrant color into every corner of your home. Its elegant foliage instantly uplifts the ambiance, creating a calm and refreshing atmosphere while purifying the air. Perfect for plant enthusiasts of all levels, it serves as both a decorative piece and a natural companion that enhances well-being, making it an essential addition to any indoor garden or living space.</p>
                            <button data-aos="fade-up" className='py-3 px-[35px] bg-[#288A49] text-white font-semibold rounded-md mt-5'>Learn More</button>
                        </div>
                        <div data-aos="fade-up" className='order-1 lg:order-2'>
                            <img className='rounded-md w-full' src={plantImg} alt="" />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default WeekPlant;