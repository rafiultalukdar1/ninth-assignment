import React, { useEffect } from 'react';
import TeamCard from './TeamCard';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Team = () => {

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
            <div className='py-[50px] md:py-[70px] bg-[#FBFBFA]'>
                <div className='container'>
                    <h2 data-aos="fade-up" className='text-[28px] sm:text-[32px] md:text-[40px] lg:text-[52px] font-bold text-center'>Meet Our Green Experts</h2>
                    <p data-aos="fade-up" className='text-[16px] md:text-[18px] text-[#5C8A6B] text-center font-medium'>Certified specialists ready to help you succeed with your plant journey</p>
                    <div data-aos="fade-up" className='grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-5 md:mt-10'>
                        <TeamCard img='https://i.ibb.co.com/4gRSvjYg/team-img-1.jpg' name='Dr. Emily Green' role='Tropical Plants Expert'></TeamCard>
                        <TeamCard img='https://i.ibb.co.com/GQqtnWtw/team-img-2.jpg' name='James Wilson' role='Indoor Air Quality Specialist'></TeamCard>
                        <TeamCard img='https://i.ibb.co.com/5hkdqCDv/team-img-3.jpg' name='Sarah Martinez' role='Plant Care Consultant'></TeamCard>
                        <TeamCard img='https://i.ibb.co.com/dJH4BJmZ/team-img-4.jpg' name='Michael Chen' role='Succulent & Cacti Expert'></TeamCard>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Team;