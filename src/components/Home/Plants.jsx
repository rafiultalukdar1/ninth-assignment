import React, { useEffect, useState } from 'react';
import Plant from './Plant';

const Plants = () => {

    const [plants, setPlants] = useState([]);

    useEffect(() => {
        fetch('plants.json')
            .then(res => res.json())
            .then(data => {
                setPlants(data);
            })
    }, []);

    return (
        <>
            <div className='py-[50px] md:py-[70px]'>
                <div className='container'>
                    <h2 className='text-center text-[#141414] text-[30px] sm:text-[36px] md:text-[40px] lg:text-[48px] font-bold'>Top Rated Indoor Plants</h2>
                    <p className='text-center text-[#5C8A6B] text-[18px] md:text-[20px]'>Handpicked collection of the most loved and easy-to-care-for plants</p>
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-[50px] gap-[20px] gap-y-[30px]'>
                        {
                            plants.slice(0, 6).map(plant => <Plant key={plant.plantId} plant={plant}></Plant>)
                        }
                    </div>
                </div>
            </div>
        </>
    );
};

export default Plants;