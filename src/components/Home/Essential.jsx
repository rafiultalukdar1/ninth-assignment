import React from 'react';
import { SiUnacademy } from 'react-icons/si';
import EssentialCard from './EssentialCard';
import { IoIosWater } from 'react-icons/io';
import { PiSunLight } from 'react-icons/pi';
import { RiPlantLine } from 'react-icons/ri';

const Essential = () => {
    return (
        <>
           <div className='bg-[#F4F6F1] py-[50px] md:py-[70px] lg:py-[90px]'>
                <div className='container'>
                    <h2 className='text-[28px] sm:text-[32px] md:text-[40px] lg:text-[52px] font-bold text-center'>Essential Plant Care Tips</h2>
                    <p className='text-[16px] md:text-[18px] text-[#5C8A6B] text-center font-medium'>Master the basics to keep your plants thriving year-round</p>
                    <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-[30px] mt-[50px] gap-y-[20px]'>
                        <EssentialCard icon={IoIosWater} title='Watering' paragraph='Water when the top inch of soil feels dry. Overwatering is the #1 killer of houseplants'></EssentialCard>
                        <EssentialCard icon={PiSunLight} title='Sunlight' paragraph='Most indoor plants thrive in bright, indirect light. Avoid direct harsh sunlight.'></EssentialCard>
                        <EssentialCard icon={RiPlantLine} title='Fertilizing' paragraph='Feed your plants monthly during growing season with balanced fertilizer.'></EssentialCard>
                    </div>
                </div>
           </div>
        </>
    );
};

export default Essential;