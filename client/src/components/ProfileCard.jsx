
import { useRef, useState } from "react";

function ProfileCard({ profile, onSwipe }) {
    const [offset, setOffset] = useState(0);
    const [dragging, setDragging] = useState(false);
    const startX = useRef(0);

    const handlePointerDown = (event) => {
        startX.current = event.clientX;
        setDragging(true);
        event.currentTarget.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (event) => {
        if (!dragging) return;

        setOffset(event.clientX - startX.current);
    };

    const handlePointerUp = () => {
        if (!dragging) return;

        setDragging(false);

        if (offset > 100) {
            onSwipe("like");
        } else if (offset < -100) {
            onSwipe("pass");
        }

        setOffset(0);
    };

    const handlePointerCancel = () => {
        setDragging(false);
        setOffset(0);
    };

    return (
        <div
            className="profile-card"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            style={{
                transform: `translateX(${offset}px) rotate(${offset * 0.04}deg)`,
                transition: dragging ? "none" : "transform 0.3s ease",
                cursor: dragging ? "grabbing" : "grab",
                touchAction: "pan-y"
            }}
        >
            <img
                src={profile.photo}
                alt={profile.name}
                className="profile-photo"
                draggable="false"
            />

            <div className="profile-info">
                <h2>
                    {profile.name}, {profile.age}
                </h2>

                <p className="profile-city">
                    📍 {profile.city}
                </p>

                <p className="profile-bio">
                    {profile.bio}
                </p>

                <div className="profile-interests">
                    {profile.interests.split(",").map((interest, index) => (
                        <span key={index} className="interest-tag">
                            {interest.trim()}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ProfileCard;
