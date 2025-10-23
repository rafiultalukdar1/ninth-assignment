import React from 'react';
import { SiUnacademy } from 'react-icons/si';

const EssentialCard = ({icon: Icon, title, paragraph}) => {
    return (
        <>
            <div className='py-[25px] px-[40px] bg-white rounded-[8px] shadow-xl flex flex-col justify-between items-center gap-3'>
                <div className='bg-[#E9F3EC] h-[60px] w-[60px] flex items-center justify-center rounded-full'>
                        {Icon && <Icon className='text-[#2A8B4B]' size={30} />}
                </div>
                <h2 className='text-[20px] text-[#2A8B4B] font-semibold'>{title}</h2>
                <p className='text-center text-[16px] text-[#5C8A6B]'>{paragraph}</p>
            </div>
        </>
    );
};

export default EssentialCard;