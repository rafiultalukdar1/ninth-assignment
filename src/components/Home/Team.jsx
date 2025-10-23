import React from 'react';
import TeamCard from './TeamCard';

const Team = () => {
    return (
        <>
            <div className='py-[50px] md:py-[70px] bg-[#FBFBFA]'>
                <div className='container'>
                    <h2 className='text-[28px] sm:text-[32px] md:text-[40px] lg:text-[52px] font-bold text-center'>Meet Our Green Experts</h2>
                    <p className='text-[16px] md:text-[18px] text-[#5C8A6B] text-center font-medium'>Certified specialists ready to help you succeed with your plant journey</p>

                    <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-[20px] mt-[20px] md:mt-[40px]'>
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