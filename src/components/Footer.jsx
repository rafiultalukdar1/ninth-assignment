import React from 'react';
import { FaFacebookSquare, FaInstagram, FaPhoneVolume, FaPinterestSquare } from 'react-icons/fa';
import { IoIosMail } from 'react-icons/io';
import { IoLocation } from 'react-icons/io5';
import { LuLeaf } from 'react-icons/lu';

const Footer = () => {
    return (
        <>
           <div className='bg-[#F8F8F8] border border-[#E0DAD1]'>
                <div className='container'>
                    <div className='py-[35px] grid grid-cols-12 gap-[20px] gap-y-[30px] border-b border-[#288a49ef]'>
                        <div className='col-span-12 sm:col-span-6 lg:col-span-4'>
                            <button className='flex items-center gap-2 text-[34px] font-bold text-[#141414]'><LuLeaf className='text-[#288A49]' size={34} /><span>GreenNest</span></button>
                            <p className='font-[18px] text-[#5C8A6B] pt-[20px]'>Bringing life, color, and calmness<br /> to every corner of your home.</p>
                        </div>
                        <div className='col-span-12 sm:col-span-6 lg:col-span-3'>
                            <h4 className='text-[21px] text-[#141414] font-semibold pb-[15px]'>Quick Links</h4>
                            <ul className='flex flex-col gap-[12px]'>
                                <li className='text-[18px] text-[#0F3D1F] font-medium'>About</li>
                                <li className='text-[18px] text-[#0F3D1F] font-medium'>Contact</li>
                                <li className='text-[18px] text-[#0F3D1F] font-medium'>Privacy Policy</li>
                            </ul>
                        </div>
                        <div className='col-span-12 sm:col-span-6 lg:col-span-3'>
                            <h4 className='text-[21px] text-[#141414] font-semibold pb-[15px]'>Contact Us</h4>
                            <ul className='flex flex-col gap-[12px]'>
                                <li className='text-[18px] text-[#0F3D1F] font-medium flex items-center gap-[7px]'><IoIosMail /><span>support@plants.com</span></li>
                                <li className='text-[18px] text-[#0F3D1F] font-medium flex items-center gap-[7px]'><FaPhoneVolume /><span>+1 (416) xxx xxxx</span></li>
                                <li className='text-[18px] text-[#0F3D1F] font-medium flex items-center gap-[7px]'><IoLocation /><span>Toronto, ON, Canada</span></li>
                            </ul>
                        </div>
                        <div className='col-span-12 sm:col-span-6 lg:col-span-2'>
                            <h4 className='text-[21px] text-[#141414] font-semibold pb-[15px]'>Follow Us</h4>
                            <ul className='flex items-center gap-[12px]'>
                                <li className='text-[#5C8A6B] hover:text-[#288A49] duration-300 cursor-pointer'><FaInstagram size={30} /></li>
                                <li className='text-[#5C8A6B] hover:text-[#288A49] duration-300 cursor-pointer'><FaFacebookSquare size={30} /></li>
                                <li className='text-[#5C8A6B] hover:text-[#288A49] duration-300 cursor-pointer'><FaPinterestSquare size={30} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className='py-[28px] text-center'>
                        <p className='text-[#0F3D1F] text-[16px]'>© 2025 GreenNest. All rights reserved.</p>
                    </div>
                </div>
           </div>
        </>
    );
};

export default Footer;