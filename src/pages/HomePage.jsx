import React from 'react';
import Banner from '../components/Home/Banner';
import Plants from '../components/Home/Plants';
import Essential from '../components/Home/Essential';
import Team from '../components/Home/Team';
import WeekPlant from '../components/Home/WeekPlant';

const HomePage = () => {
    return (
        <>
            <Banner></Banner>
            <Plants></Plants>
            <Essential></Essential>
            <Team></Team>
            <WeekPlant></WeekPlant>
        </>
    );
};

export default HomePage;