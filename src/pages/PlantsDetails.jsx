import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import LeftAside from '../components/PlantsDetails/LeftAside';
import RightAside from '../components/PlantsDetails/RightAside';
import ErrorPage from './ErrorPage';

const PlantsDetails = () => {
    const data = useLoaderData();
    const { plantId } = useParams();

    const foundPlant = data.find(item => String(item.plantId) === String(plantId));

    if (!foundPlant) {
        return <ErrorPage></ErrorPage>;
    }

    return (
        <div className='py-[50px] md:py-[75px]'>
            <div className='container'>
                <div className='grid lg:grid-cols-2 gap-[30px] items-start'>
                    <LeftAside foundPlant={foundPlant} />
                    <RightAside foundPlant={foundPlant} />
                </div>
            </div>
        </div>
    );
};

export default PlantsDetails;
