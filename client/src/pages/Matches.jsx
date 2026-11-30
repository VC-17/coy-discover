
import { useEffect, useState } from "react";
import ProfileCard from "../components/ProfileCard";

function Matches() {
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchMatches = async () => {
            try {
                const response = await fetch("http://localhost:5000/matches");

                if (!response.ok) {
                    throw new Error("Failed to fetch matches");
                }

                const data = await response.json();
                setMatches(data.matches);
            } catch (error) {
                console.error(error);
                setError("Could not load matches.");
            } finally {
                setLoading(false);
            }
        };

        fetchMatches();
    }, []);

    if (loading) return <h2>Loading matches...</h2>;
    if (error) return <p>{error}</p>;

    return (
        <div className="matches-page">
            <h1>Your Matches ❤️</h1>

            {matches.length > 0 ? (
                <div className="matches-list">
                    {matches.map((profile) => (
                        <ProfileCard
                            key={profile.id}
                            profile={profile}
                        />
                    ))}
                </div>
            ) : (
                <h2>No matches yet. Keep discovering!</h2>
            )}
        </div>
    );
}

export default Matches;
