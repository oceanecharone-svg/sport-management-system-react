import React from "react";
import {Levels, specialities, sports} from "../utils/helper";

const AthleteCard = ({athlete}) => {
    const level = Levels.find(l => l.id === athlete.levelID);
    const speciality = specialities.find(s => s.id === athlete.specialityID);

    const enrolledSports = athlete.enrolledSports.map(sportID => {
        const sport = sports.find(s => s.id === sportID);
        return sport ? sport.name : 'Unknown Sport';
    }).join(', ');

    return (
        <div className="athlete-card">
            
            <h2>{athlete.name}</h2>
            <p><strong>Gender:</strong>{athlete.gender}</p>
            <p><strong>Age:</strong> {athlete.age}</p>
            <p><strong>Level:</strong> {level ? level.name : 'Unknown Level'}</p>
            <p><strong>Speciality:</strong> {speciality ? speciality.name : 'Unknown Speciality'}</p>
            <p><strong>Enrolled Sports:</strong> {enrolledSports}</p>
        </div>
    );
};
export default AthleteCard;