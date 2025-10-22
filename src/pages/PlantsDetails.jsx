import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';

const PlantsDetails = () => {
    const data = useLoaderData();
    const { plantId } = useParams();
    const [foundPlant, setFoundPlant] = useState(null);

    useEffect(() => {
        const plant = data.find(item => item.id == plantId);
        setFoundPlant(plant);
    }, [plantId, data]);

    if (!foundPlant) {
        return <p>Loading plant details...</p>;
    }

    return (
        <div>
            <h2 className='text-5xl font-bold'>{foundPlant.plantName}</h2>
        </div>
    );
};

export default PlantsDetails;
