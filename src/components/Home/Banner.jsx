import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import swiperImg from '../../assets/images/swiper-img.jpg'
import swiperImgTow from '../../assets/images/swiper-img-tow.jpg'
import swiperImgThree from '../../assets/images/swiper-img-three.jpg'

import 'swiper/css';
import 'swiper/css/pagination';

const Banner = () => {
  return (
    <div>
      <Swiper pagination={{ clickable: true }} modules={[Pagination]} className="mySwiper" loop={true} slidesPerView={1} >
        <SwiperSlide>
            <div className='w-full h-[70vh] bg-cover bg-center flex flex-col justify-center' style={{ backgroundImage: `linear-gradient(rgba(40,138,73,0.5), rgba(40,138,73,0.5)), url(${swiperImg})`}}>
                <div className='container'>
                    <h2 className='text-[30px] sm:text-[40px] md:text-[48px] lg:text-[60px] text-white font-bold'>Grow Your Green Sanctuary</h2>
                    <p className='text-[18px] md:text-[20px] text-white font-medium'>Explore, nurture, and bring home healthy indoor<br className='hidden sm:block'/> plants for a greener living space.</p>
                    <button className='py-[12px] px-[35px] bg-[#288A49] text-white font-semibold rounded-[8px] mt-[20px]'>Explore Plants</button>
                </div>
            </div>
        </SwiperSlide>
        <SwiperSlide>
            <div className='w-full h-[70vh] bg-cover bg-center flex flex-col justify-center' style={{ backgroundImage: `linear-gradient(rgba(40,138,73,0.5), rgba(40,138,73,0.5)), url(${swiperImgTow})`}}>
                <div className='container'>
                    <h2 className='text-[30px] sm:text-[40px] md:text-[48px] lg:text-[60px] text-white font-bold'>Bring Life to Your Home</h2>
                    <p className='text-[18px] md:text-[20px] text-white font-medium'>Discover vibrant indoor plants and expert tips<br className='hidden sm:block'/> to create a healthier, greener home.</p>
                    <button className='py-[12px] px-[35px] bg-[#288A49] text-white font-semibold rounded-[8px] mt-[20px]'>Explore Plants</button>
                </div>
            </div>
        </SwiperSlide>
        <SwiperSlide>
            <div className='w-full h-[70vh] bg-cover bg-center flex flex-col justify-center' style={{ backgroundImage: `linear-gradient(rgba(40,138,73,0.5), rgba(40,138,73,0.5)), url(${swiperImgThree})`}}>
                <div className='container'>
                    <h2 className='text-[30px] sm:text-[40px] md:text-[48px] lg:text-[60px] text-white font-bold'>Nurture Your Indoor Jungle</h2>
                    <p className='text-[18px] md:text-[20px] text-white font-medium'>From care guides to expert consultations, make<br className='hidden sm:block'/> your home a lush and lively space.</p>
                    <button className='py-[12px] px-[35px] bg-[#288A49] text-white font-semibold rounded-[8px] mt-[20px]'>Explore Plants</button>
                </div>
            </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Banner;
