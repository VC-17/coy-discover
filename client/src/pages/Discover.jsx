
import { useEffect, useState } from "react";
import ProfileCard from "../components/ProfileCard";

function Discover() {
    const [profiles, setProfiles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [matchedProfile, setMatchedProfile] = useState(null);

    const fetchProfiles = async () => {
        try {
            const response = await fetch("http://localhost:5000/feed");

            if (!response.ok) throw new Error("Failed to fetch profiles");

            const data = await response.json();
            setProfiles(data.profiles);
        } catch (error) {
            console.error(error);
            setError("Could not load profiles.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfiles();
    }, []);

    const handleSwipe = async (action) => {
        const currentProfile = profiles[0];
        if (!currentProfile) return;

        try {
            const response = await fetch("http://localhost:5000/swipe", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    profileId: currentProfile.id,
                    action
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Swipe failed");
            }

            setProfiles((previous) => previous.slice(1));

            if (data.match) {
                setMatchedProfile(data.profile);
            }
        } catch (error) {
            console.error(error);
            alert(error.message);
        }
    };

    if (loading) return <h2>Loading profiles...</h2>;
    if (error) return <p>{error}</p>;

    return (
        <div className="discover-page">
            <h1>Discover</h1>

            {profiles.length > 0 ? (
                <>
                    <ProfileCard
                        profile={profiles[0]}
                        onSwipe={handleSwipe}
                    />

                    <div className="swipe-buttons">
                        <button onClick={() => handleSwipe("pass")}>
                            ❌ Pass
                        </button>

                        <button onClick={() => handleSwipe("like")}>
                            ❤️ Like
                        </button>
                    </div>
                </>
            ) : (
                <div className="empty-state">
                    <h2>You've seen everyone!</h2>
                    <p>Check back later for more profiles.</p>
                </div>
            )}

            {matchedProfile && (
                <div className="match-overlay">
                    <div className="match-modal">
                        <div className="match-heart">❤️</div>
                        <h2>It's a Match!</h2>
                        <p>You and {matchedProfile.name} liked each other.</p>
                        <button onClick={() => setMatchedProfile(null)}>
                            Continue Discovering
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Discover;
