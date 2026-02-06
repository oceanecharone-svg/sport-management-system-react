import React from "react";
import { athletes } from "../Utils/helpers";
import AthleteCard from "./AthleteCard";

const AthleteList = () => {
    const [SearchTerms, SetSearchTerms] = React.useState('');

    const filteredAthletes = athletes.filter(athlete =>
        athlete.name.toLowerCase().includes(SearchTerms.toLowerCase())
    );

    return (
        <div className="dashboard">
            <header className="searche-container">
                <h1>Ahtlete List</h1>
                <div className="search-box">
                    <input
                        type="text"
                        placeholder="Search Athletes..."
                        value={SearchTerms}
                        onChange={(e) => SetSearchTerms(e.target.value)}
                    />
                    </div>

            </header>
            <div className="athlete-grid">
                {filteredAthletes.map(athlete => (
                    <AthleteCard key={athlete.id} athlete={athlete} />
                ))}
            </div>
        </div>
    )
};
export default AthleteList;
