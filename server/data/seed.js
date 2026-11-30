import db from "./db.js";

const profiles = [
    ["Aarav", 23, "https://i.pravatar.cc/300?img=12", "Coffee, code and conversations.", "Delhi", "Music,Travel,Coding"],
    ["Ananya", 22, "https://i.pravatar.cc/300?img=32", "Book lover and weekend explorer.", "Lucknow", "Books,Art,Travel"],
    ["Rohan", 24, "https://i.pravatar.cc/300?img=13", "Fitness enthusiast and foodie.", "Mumbai", "Fitness,Food,Movies"],
    ["Priya", 21, "https://i.pravatar.cc/300?img=47", "Living life one playlist at a time.", "Pune", "Music,Dance,Photography"],
    ["Kabir", 25, "https://i.pravatar.cc/300?img=14", "Always up for an adventure.", "Bengaluru", "Travel,Hiking,Tech"],
    ["Meera", 23, "https://i.pravatar.cc/300?img=44", "Artist who loves sunsets.", "Jaipur", "Art,Photography,Coffee"],
    ["Ishaan", 22, "https://i.pravatar.cc/300?img=15", "Gaming and late-night coding.", "Hyderabad", "Gaming,Coding,Anime"],
    ["Sana", 24, "https://i.pravatar.cc/300?img=49", "Dancing through life.", "Delhi", "Dance,Music,Fashion"],
    ["Dev", 26, "https://i.pravatar.cc/300?img=16", "Startup enthusiast.", "Gurugram", "Business,Tech,Reading"],
    ["Aisha", 22, "https://i.pravatar.cc/300?img=48", "Food is my love language.", "Lucknow", "Food,Travel,Cooking"],
    ["Arjun", 23, "https://i.pravatar.cc/300?img=17", "Cricket, chai and good vibes.", "Chandigarh", "Cricket,Music,Travel"],
    ["Nisha", 21, "https://i.pravatar.cc/300?img=45", "Dreamer with a camera.", "Kolkata", "Photography,Art,Movies"],
    ["Aditya", 24, "https://i.pravatar.cc/300?img=18", "Exploring the world.", "Chennai", "Travel,Sports,Food"],
    ["Tanya", 23, "https://i.pravatar.cc/300?img=46", "Dancing is my therapy.", "Mumbai", "Dance,Fitness,Music"],
    ["Vihaan", 22, "https://i.pravatar.cc/300?img=19", "Tech geek by day.", "Noida", "Technology,Gaming,Movies"],
    ["Riya", 25, "https://i.pravatar.cc/300?img=50", "Nature and coffee lover.", "Dehradun", "Nature,Books,Travel"],
    ["Kunal", 24, "https://i.pravatar.cc/300?img=20", "Football fanatic.", "Pune", "Football,Fitness,Gaming"],
    ["Simran", 22, "https://i.pravatar.cc/300?img=51", "Making memories everywhere.", "Delhi", "Travel,Food,Photography"],
    ["Reyansh", 23, "https://i.pravatar.cc/300?img=21", "Music producer and dreamer.", "Bengaluru", "Music,Technology,Art"],
    ["Ira", 21, "https://i.pravatar.cc/300?img=52", "Minimalist and plant parent.", "Jaipur", "Plants,Reading,Art"],
    ["Manav", 25, "https://i.pravatar.cc/300?img=22", "Adventure seeker.", "Rishikesh", "Hiking,Travel,Sports"],
    ["Kavya", 23, "https://i.pravatar.cc/300?img=53", "Writing stories and poetry.", "Lucknow", "Writing,Books,Music"],
    ["Yash", 24, "https://i.pravatar.cc/300?img=23", "Car enthusiast.", "Gurugram", "Cars,Technology,Travel"],
    ["Diya", 22, "https://i.pravatar.cc/300?img=54", "Baking makes me happy.", "Mumbai", "Cooking,Art,Movies"],
    ["Atharv", 21, "https://i.pravatar.cc/300?img=24", "Basketball and books.", "Hyderabad", "Basketball,Reading,Fitness"],
    ["Zoya", 24, "https://i.pravatar.cc/300?img=55", "Fashion, art and coffee.", "Delhi", "Fashion,Art,Photography"],
    ["Neil", 23, "https://i.pravatar.cc/300?img=25", "Curious about everything.", "Pune", "Science,Travel,Technology"],
    ["Pihu", 22, "https://i.pravatar.cc/300?img=56", "A little bit of everything.", "Kolkata", "Dance,Books,Food"],
    ["Dhruv", 26, "https://i.pravatar.cc/300?img=26", "Weekend trekker.", "Dehradun", "Hiking,Nature,Photography"],
    ["Myra", 23, "https://i.pravatar.cc/300?img=57", "Collecting moments, not things.", "Bengaluru", "Travel,Music,Reading"]
];

// Insert profiles only if the table is empty
const count = db.prepare("SELECT COUNT(*) AS total FROM profiles").get();

if (count.total === 0) {
    const insert = db.prepare(`
        INSERT INTO profiles (name, age, photo, bio, city, interests)
        VALUES (?, ?, ?, ?, ?, ?)
    `);

    const seedProfiles = db.transaction(() => {
        for (const profile of profiles) {
            insert.run(...profile);
        }
    });

    seedProfiles();

    console.log(`${profiles.length} profiles inserted successfully.`);
} else {
    console.log("Profiles already exist. Skipping seed.");
}
// Mark some profiles as having already liked the logged-in user
db.prepare(`
    UPDATE profiles
    SET liked_user = CASE
        WHEN id IN (2, 5, 8, 11, 14) THEN 1
        ELSE 0
    END
`).run();

console.log("Demo likes configured successfully.");