import React from 'react';

const TeamCard = ({img, name, role}) => {
    return (
        <>
            <div className='p-[25px] border border-[#9a9c9a77] rounded-[8px] flex flex-col justify-center items-center bg-white gap-1.5'>
                <img className='h-[120px] w-[120px] rounded-full object-cover' src={img} alt={name} />
                <h4 className='text-[20px] text-[#141414] font-semibold mt-1.5'>{name}</h4>
                <h4 className='text-[#0F3D1F]'>{role}</h4>
            </div>
        </>
    );
};

export default TeamCard;