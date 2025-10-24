import React, { useEffect } from 'react';
import { useLoaderData } from 'react-router';
import SinglePlants from '../components/SinglePlants';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Plants = () => {

    const data = useLoaderData();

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
            <div className='py-[50px] md:py-[75px]'>
                <div className='container'>
                    <h2 data-aos="fade-up" className='text-center text-[#141414] text-[30px] sm:text-[36px] md:text-[40px] lg:text-[48px] font-bold'>Our Featured Plants</h2>
                    <p data-aos="fade-up" className='text-center text-[#5C8A6B] text-[18px] md:text-[20px]'>A handpicked selection of our most loved and<br className='hidden sm:block' /> thriving plants made for every nature lover.</p>
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-[50px] gap-5 gap-y-[30px]'>
                        {
                            data.map(singlePlant => <SinglePlants key={singlePlant.plantId} singlePlant={singlePlant}></SinglePlants>)
                        }
                    </div>
                </div>
            </div>
        </>
    );
};

export default Plants;