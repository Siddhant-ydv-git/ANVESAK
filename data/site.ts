// ALL CONTENT LIVES HERE.
// EMBARGO: while manuscripts are in preparation the build is locked by default. Items passed through <Gate>/<Stat> in
// the components are hidden, and files in /private-assets are never copied to public/. `npm run dev:full` unlocks locally.
export const EMBARGO = process.env.NEXT_PUBLIC_EMBARGO !== "off";

type Secret = { siteStats: Record<string, Record<string, string>>; vaultStats: Record<string, Record<string, string>>; siteNotes: Record<string, string>; vaultNotes: Record<string, string> };
// Embargoed values live in data/embargoed.ts, which is NOT bundled unless NEXT_PUBLIC_EMBARGO=off (and is gitignored).
const SECRET: Secret = process.env.NEXT_PUBLIC_EMBARGO === "off" ? require("./embargoed").secret : { siteStats: {}, vaultStats: {}, siteNotes: {}, vaultNotes: {} };

export const ph = (n: string) => "/assets/photos/" + n + ".jpg";
export const em = (n: string) => "/assets/embargoed/" + n + ".jpg";

export const site = {
  url: "https://anvesak.vercel.app", // TODO real domain
  description: "ANVESAK is a student-built unmanned surface vehicle that maps lakes, reservoirs and rivers in Nepal with SONAR and LiDAR. Built at Pulchowk Campus, Tribhuvan University.",
  email: "hello@your-domain.example", // TODO
  portfolio: "https://siddhantyadav.vercel.app", blueRobotics: "https://bluerobotics.com",
};

export const applications = [
  { t: "Bathymetric mapping", d: "Depth maps of lakes, reservoirs and river sections.", s: "demo" },
  { t: "Reservoir monitoring", d: "Cross-sections and repeat surveys for hydropower reservoirs.", s: "demo" },
  { t: "Terrain mapping", d: "LiDAR scans of the shoreline and surroundings.", s: "design" },
  { t: "Sedimentation studies", d: "Repeat bathymetry to track how beds change.", s: "design" },
  { t: "Disaster risk reduction", d: "Better knowledge of rivers and lakes before floods strike.", s: "design" },
  { t: "Search and rescue", d: "Submerged object detection needs multibeam, side-scan or imaging sonar. Single-beam is not enough.", s: "next" },
];
export const statusLabel: Record<string, string> = { demo: "Demonstrated", design: "Designed for", next: "Needs next-gen sonar" };

export const specs: [string, string][] = [
  ["Type", "Pontoon catamaran USV"], ["Hull", "Fiberglass pontoons, 1.5 m long, 0.2 m diameter"], ["Design draft", "7.23 cm"],
  ["Propulsion", "2 × 5 kgf brushless DC thrusters with ESCs"], ["Controller", "Pixhawk 4 running ArduRover"],
  ["SONAR", "Blue Robotics Ping R2 echosounder (single beam)"], ["LiDAR", "Livox Mid-360: 360° horizontal FOV, 200,000 points/s"],
  ["Navigation", "GPS + IMU; MPU-6050 IMU backup localization with Kalman filtering"], ["Power", "LiPo packs (6S, 4000 mAh used at Kulekhani)"],
  ["Links", "RC transmitter + telemetry radio"], ["Software", "Mission Planner, Python, MATLAB, QGIS"],
  ["Effective cost", "about NPR 1.62 lakh (SONAR donated, LiDAR loaned)"],
];

export const anatomy = [
  { id: "hull", t: "Hull", img: "pontoons-thrusters", d: "Two fiberglass pontoons in a catamaran layout, chosen for static stability, shallow draft and steady sensor readings at low speed. Built in-house by layering fiberglass, then split into modules so the whole boat can be transported in a car.", f: ["1.5 m long, 0.2 m diameter", "7.23 cm design draft", "Froude number about 0.26 to 0.39 at 1 to 1.5 m/s"] },
  { id: "thrust", t: "Propulsion", img: "pontoon-fab", d: "Two brushless DC thrusters, one per hull, driven through ESCs from the Pixhawk. Differential thrust steers the boat, which is how a catamaran turns without a rudder.", f: ["2 × 5 kgf thrust", "Design drag about 13 N", "Differential steering"] },
  { id: "sonar", t: "SONAR", img: "ping-sonar", d: "A Blue Robotics Ping R2 echosounder, donated by Blue Robotics, measures depth directly beneath the boat. Every reading is stamped with GPS position, then filtered and gridded into a map.", f: ["Single-beam echosounder", "Calibrated for the local speed of sound", "Depth only, not object detection"] },
  { id: "lidar", t: "LiDAR", img: "", d: "A Livox Mid-360, loaned by Asst. Prof. Biman Rimal, scans everything above the waterline. Combined with the SONAR data it lets us build one model covering both the underwater bed and the surrounding terrain.", f: ["360° horizontal field of view", "200,000 points per second", "Works best away from strong sunlight"] },
  { id: "brain", t: "Brain", img: "wiring", d: "A Pixhawk 4 running ArduRover logs every sensor onboard and can follow waypoints planned in Mission Planner. When GPS lock was unreliable, we built an IMU-based backup using an MPU-6050 and a Kalman filter.", f: ["Pixhawk 4 + ArduRover", "RC and autonomous modes", "Onboard data logging"] },
];

export const layers = [
  { t: "Platform", items: ["Fiberglass pontoons", "Twin thrusters", "Equipment deck"] },
  { t: "Sensors", items: ["Ping R2 SONAR", "Livox Mid-360 LiDAR", "GPS and IMU"] },
  { t: "Control and electronics", items: ["Pixhawk 4 / ArduRover", "ESCs", "RC and telemetry", "Power distribution"] },
  { t: "Data acquisition", items: ["Depth readings", "Point clouds", "GPS tracks", "Onboard logs"] },
  { t: "Processing", items: ["CSV extraction", "Filtering (MATLAB)", "Gridding and 3D", "Contours (QGIS)"] },
];
export const pipeline = ["Pixhawk log", "Extract to CSV", "Format and filter", "Sync with GPS", "3D surface (MATLAB)", "Contours (QGIS)", "Final 2D and 3D map"];
export const subsystems = [
  { k: "A", t: "Mechanical design", d: "Started as a deep-V catamaran inspired by the BlueBoat, then moved to pontoons inspired by WAM-V because low-speed survey work values stability over wave-piercing." },
  { k: "B", t: "SONAR", d: "Sound travels down, bounces off the bed and returns. Depth is half the echo time multiplied by the speed of sound, and that speed changes with temperature, salinity and depth." },
  { k: "C", t: "LiDAR", d: "Laser pulses measure distance to banks and structures, producing a dense point cloud of everything above the water." },
  { k: "D", t: "Navigation and control", d: "ArduRover handles manual and waypoint modes. In the field we learned that currents, wind and GPS lock decide how autonomous a USV really is." },
  { k: "E", t: "Electronics and logging", d: "GPS, IMU, ESCs, telemetry and sensors share one sealed enclosure. Heat in direct sun became our biggest electronics lesson." },
  { k: "F", t: "Data processing", d: "Raw readings are filtered, matched to GPS, thinned by spatial filtering and interpolated into contour maps and 3D surfaces." },
];

export type Site = { id: string; name: string; lon: number; lat: number; approx?: boolean; kind: "build" | "apf"; when: string; photo: string; goal: string; story: string; stats: [string, string][] };
const rawSites = [
  { id: "pimbahal", name: "Pimbahal Pokhari", lon: 85.319, lat: 27.674, approx: true, kind: "build", when: "Two early test sessions", photo: "pond-test-2", goal: "First outdoor sonar and filtering workflow", story: "A city pond in Lalitpur where the sensors first met real water outside the lab and the data workflow took shape.", statLabels: ["Result"] },
  { id: "pool", name: "Hardik Fitness Club pool", lon: 85.335, lat: 27.695, approx: true, kind: "build", when: "Calibration and 3D mapping", photo: "pool-site", goal: "Calibration against known depths, then a controlled mapping test", story: "A swimming pool with measured dimensions: the one place where we knew the right answer in advance. Thanks to Sanu Bhai Poudel for access.", statLabels: ["SONAR accuracy", "Max deviation"] },
  { id: "taudaha", name: "Taudaha Lake", lon: 85.275, lat: 27.652, approx: true, kind: "build", when: "Final validation", photo: "taudaha-usv", goal: "Full-lake coverage in calm water", story: "Calm water and clear boundaries made Taudaha the right place for a full-lake survey. Four runs covered the shoreline and the middle, with the support of the local community committee.", statLabels: ["Runs", "Distance", "Raw readings", "After filtering"] },
  { id: "kulekhani", name: "Kulekhani Reservoir", lon: 85.150, lat: 27.617, kind: "build", when: "30 Falgun to 2 Chaitra, 2082 BS", photo: "kulekhani-usv", goal: "Deep, large-scale reservoir conditions", story: "Two sites: the Markhu south-east section and the dam and intake zone.", statLabels: ["Max depth, Markhu", "Max depth, dam and intake"] },
  { id: "trishuli", name: "Trishuli River, Kurintar", lon: 84.631, lat: 27.870, kind: "apf", when: "16 May 2026", photo: "trishuli-raft", goal: "Stability and data reliability in a fast river", story: "The river that started everything. Two of us rode an APF raft alongside to recover the USV if the current won, watch telemetry and keep radio contact.", statLabels: ["Survey area", "Depth points", "Max depth"] },
  { id: "narayani", name: "Narayani River, Devghat", lon: 84.424, lat: 27.737, kind: "apf", when: "17 May 2026", photo: "hero-narayani", goal: "Wide channel and long-range navigation", story: "All four of us rode the APF raft. The boat ran zig-zag transects along the flow until minor structural damage cut the survey short. A shorter mission, but still a lot of data.", statLabels: ["Survey area", "Depth points", "Max depth"] },
  { id: "phewa", name: "Phewa Lake, Tal Barahi", lon: 83.950, lat: 28.208, kind: "apf", when: "18 May 2026", photo: "phewa-lake", goal: "Open water among tourists", story: "We launched from a catamaran paddle boat with an APF motorboat on standby to keep tourists clear and recover the USV if needed.", statLabels: ["Survey area", "Depth points", "Max depth"] },
];
export const sites: Site[] = rawSites.map((r) => ({ ...r, kind: r.kind as "build" | "apf", story: r.story + (SECRET.siteNotes[r.id] ?? ""), stats: r.statLabels.map((l): [string, string] => [l, SECRET.siteStats[r.id]?.[l] ?? ""]) }));
export const route = [[85.32, 27.71], [84.631, 27.87], [84.424, 27.737], [83.95, 28.2], [85.32, 27.71]];
export const apfDays = [
  ["Day 1", "15 May", "Kathmandu to the APF training base at Kurintar."], ["Day 2", "16 May", "Trishuli River test, with an APF raft alongside."],
  ["Day 3", "17 May", "Early start to Chitwan for the Narayani test, then on to Pokhara."], ["Day 4", "18 May", "Full day on Phewa Lake."], ["Day 5", "19 May", "Back to Kathmandu."],
];

const rawVault = [
  { t: "SONAR calibration", note: "Teaching a US-made sonar the speed of sound in Nepali water.", imgs: [] as string[], statLabels: ["Flow lab accuracy", "Pool accuracy", "Max deviation"] },
  { t: "Pool: 2D and 3D", note: "A controlled test in a pool with known dimensions.", imgs: ["pool-3d", "pool-contour", "pool-lidar-2"], statLabels: ["Sensors fused"] },
  { t: "Kulekhani Reservoir", note: "Maps, 3D surfaces and cross-sections.", imgs: ["kulekhani-map", "kulekhani-3d", "kulekhani-xs"], statLabels: ["Max depth"] },
  { t: "Taudaha Lake", note: "The whole lake, contoured and in 3D.", imgs: ["taudaha-contour", "taudaha-3d"], statLabels: ["Final points", "Distance covered"] },
  { t: "Trishuli River", note: "A fast, muddy river section mapped from a moving boat.", imgs: ["trishuli-map"], statLabels: ["Max depth", "Depth points"] },
  { t: "Narayani River", note: "A wide channel surveyed in zig-zag transects.", imgs: ["narayani-map"], statLabels: ["Area", "Depth points"] },
  { t: "Phewa Lake", note: "A section of the lake around Tal Barahi.", imgs: ["phewa-map"], statLabels: ["Max depth", "Depth points"] },
];

export const vault = rawVault.map((v) => ({ ...v, note: v.note + (SECRET.vaultNotes[v.t] ?? ""), stats: v.statLabels.map((l): [string, string] => [l, SECRET.vaultStats[v.t]?.[l] ?? ""]) }));

export const lessons = [
  ["Battery endurance", "Long surveys needed battery swaps.", "Bigger packs, smarter power management, maybe solar assist."],
  ["Heat in the enclosure", "A sealed box in direct afternoon sun gets dangerously hot.", "Heat sinks, small waterproof fans, reflective covers."],
  ["Autonomy in real rivers", "Waypoint following worked, but currents, wind and uneven thrust limited accuracy.", "Better tuning, sensor fusion, obstacle detection."],
  ["Rivers are rough", "Debris, shallows and strong currents damaged the boat at Narayani.", "Stronger structure and propulsion."],
  ["Single-beam sonar", "It sees only what is directly below, so no object detection and no search-and-rescue on its own.", "Side-scan, multibeam or imaging sonar."],
  ["GPS lock", "Unreliable lock in the field.", "IMU-based backup localization, already prototyped."],
];
export const future = ["Fully autonomous navigation with adaptive path planning", "Multibeam, side-scan or imaging sonar for object detection", "Longer endurance: bigger batteries, solar-assisted charging",
  "Thermal management: ventilation, heat sinks, reflective coatings", "Real-time mapping over wireless links", "Disaster response: floods, dam inspections, post-disaster surveys", "AI-based feature detection and sedimentation prediction"];


/* ======================= v3 structure ======================= */
export const nav = [["Home", "/"], ["Journey", "/journey"], ["Engineering", "/engineering"], ["Field tests", "/field-tests"], ["Gallery", "/gallery"], ["Team", "/team"], ["Coverage", "/coverage"], ["What's next", "/whats-next"]];

export const lead = {
  name: "Siddhant Yadav", role: "Team lead", photo: "/assets/people/siddhant.jpg",
  paras: [
    "It began on a rainy July night in 2024. I fell asleep to the sound of the monsoon, and woke up to news that two buses had been swept into the Trishuli River. Nobody could find them. That morning, a question started following me: what if we could see beneath the river's surface?",
    "The question became an idea, and the idea became meetings. We talked to representatives of the people and organizations who could help, we formed a team, and we worked out how to find the resources we needed. Then the team worked tirelessly for the whole year.",
    "Within that one year ANVESAK was not just built, it was tested in major water bodies across Nepal: from a swimming pool to Kulekhani, Taudaha, the Trishuli, the Narayani and Phewa Lake.",
    "Welcome to the ANVESAK site. Keep your paddle ready and flow with the ANVESAK journey.",
  ],
};
export const story = [
  { t: "The rain", d: "A monsoon night in Thapagaun, Kathmandu. I was running a SEDS-Pulchowk meeting, and the talk kept drifting to the rain. My window was open on purpose: a cool breeze, small splashes, the sound of rainfall. I slept peacefully." },
  { t: "The morning after", d: "Two public buses carrying more than 65 people had been swept into the Trishuli River overnight. Nepal's security forces and rescue agencies searched extensively. The buses could not be located." },
  { t: "The question", d: "What if we could see beneath the river's surface? What if an accessible platform could map underwater terrain, find submerged objects and give rescuers useful geography?", hot: true },
  { t: "The beginning", d: "An unmanned surface vehicle with SONAR for what is below and LiDAR for what is around. That idea became ANVESAK, built by four Mechanical Engineering students at Pulchowk Campus." },
];
export const problems = [
  { t: "We can't see underwater", d: "Information about the underwater terrain of Nepal's water bodies is limited. Traditional surveys are dangerous, slow, expensive and often impractical in deep or muddy water." },
  { t: "Rescue works blind", d: "Vehicles have repeatedly fallen into the Trishuli during accidents, floods and landslides. Searchers rely on visual searches and simple tools, with no map of the riverbed." },
  { t: "The data isn't there", d: "Disaster risk reduction, sedimentation studies, reservoir monitoring and infrastructure planning all need bathymetry that most water bodies simply don't have." },
];
export const objectives = ["Design and fabricate a USV.", "Integrate SONAR, LiDAR and a control system onto it.", "Test it in real-world conditions and collect data.", "Post-process the data into 2D and 3D maps."];

export const orgs = [
  { n: "Blue Robotics", logo: "bluerobotics", d: "Donated the Ping sonar" }, { n: "Armed Police Force, Nepal", logo: "apf", d: "Field testing campaign, May 2026" },
  { n: "Pulchowk Campus, IOE", logo: "pulchowk", d: "Home department" }, { n: "IIEC, Pulchowk Campus", logo: "iiec", d: "Workspace and facilities" },
  { n: "NAST – NCCKMC & KVDA", logo: "nast", d: "Partial research funding (Kathmandu Urban EbA project)" }, { n: "Nepal Electricity Authority", logo: "nea", d: "Support at Kulekhani" },
];
const pp = (n: string) => "/assets/people/" + n + ".jpg";
export const people = {
  lead: { n: "Siddhant Yadav", r: "Team lead", img: pp("siddhant") },
  members: [{ n: "Hemkala Awasthi", img: pp("hemkala") }, { n: "Regal Ghimire", img: pp("regal") }, { n: "Rudip Shrestha", img: pp("rudip") }],
  supervisors: [{ n: "Assoc. Prof. Dr. Shree Raj Shakya", r: "Supervisor · Director, Center for Energy Studies, IOE", img: pp("shakya") }, { n: "Asst. Prof. Kamal Darlami", r: "Supervisor · Dept. of Mechanical and Aerospace Engineering", img: pp("darlami") }],
  advisors: [{ n: "Asst. Prof. Dr. Sudip Bhattarai", r: "Head, Dept. of Mechanical and Aerospace Engineering", img: pp("bhattarai") }, { n: "Asst. Prof. Biman Rimal", r: "Provided the LiDAR sensor, with feedback and support", img: pp("rimal") }],
};

// River journey. p = position along the river (0 = glacier, 1 = ocean). extra = interactive shown inside the milestone page.
export type Milestone = { id: string; t: string; date: string; p: number; photos: string[]; body: string[]; extra?: "hulls" | "sonar"; link?: [string, string]; quote?: string };
export const milestones: Milestone[] = [
  { id: "ideation", t: "Ideation: the question", date: "July 2024", p: 0.03, photos: [], quote: "What if we could see beneath the river's surface?", body: ["A monsoon night in Kathmandu, a bus tragedy on the Trishuli, and one question that wouldn't go away.", "We decided to try building a boat that could answer it."] },
  { id: "meetings", t: "Meeting the people who could help", date: "After the idea", p: 0.11, photos: ["blue-robotics-meeting"], body: ["We talked to representatives of the organizations that could help us, including an online meeting with a Blue Robotics application engineer about the Ping sonar."] },
  { id: "team", t: "Forming the team", date: "Early on", p: 0.19, photos: ["team-ku"], body: ["Four mechanical engineering students, supervised by Dr. Shree Raj Shakya and Kamal Darlami, with advice from Dr. Sudip Bhattarai and Biman Rimal."] },
  { id: "defense", t: "Project defense", date: "In the department", p: 0.27, photos: [], body: ["We presented the project to the Department of Mechanical and Aerospace Engineering at Pulchowk Campus."] },
  { id: "resources", t: "Getting resources", date: "Year one", p: 0.35, photos: ["ping-sonar"], body: ["Blue Robotics donated the Ping altimeter and echosounder. Asst. Prof. Biman Rimal provided the Livox LiDAR. IIEC gave us workspace and a flow lab. NAST (NCCKMC) and KVDA partly funded the work through the Kathmandu Urban EbA Project."] },
  { id: "prototypes", t: "First prototypes", date: "Phase I", p: 0.43, photos: ["prototype-1", "prototype-2", "pontoon-fab"], extra: "hulls", body: ["We began with a deep-V catamaran inspired by the BlueBoat, then moved to fiberglass pontoons inspired by WAM-V, because slow survey work values stability over wave-piercing.", "Drag the slider to compare the first and final designs."] },
  { id: "failed", t: "Rough tests and failed attempts", date: "Along the way", p: 0.5, photos: ["first-boat-test", "paddle-boat-test", "pond-test-1"], body: ["Before the real hull existed we tested sensors from a paddle boat and from makeshift floats. Plenty of those early rigs didn't work, and every failure fed the next design."] },
  { id: "calibration", t: "Calibration", date: "Phase II", p: 0.58, photos: ["flowlab-calibration", "pool-calibration"], extra: "sonar", body: ["Our sonar assumes the speed of sound in ocean-like water, but Nepal's lakes are fresh. We calibrated it in the IIEC flow lab, then in a swimming pool with known depths.", "Try the sonar simulator below: break the calibration, then fix it."] },
  { id: "control", t: "Control system and pond tests", date: "Phase III", p: 0.65, photos: ["pond-test-2", "pontoons-thrusters"], body: ["A Pixhawk 4 running ArduRover, two thrusters and a lot of tuning. Two test sessions at Pimbahal Pokhari proved the sensors and the data-filtering workflow."] },
  { id: "pool", t: "Pool testing", date: "Phase IV", p: 0.71, photos: ["pool-site"], body: ["A swimming pool with measured dimensions became our controlled testbed: the one place where we knew the right answer in advance. Thanks to Sanu Bhai Poudel and Hardik Fitness Club for access."] },
  { id: "kulekhani", t: "Kulekhani Reservoir", date: "30 Falgun to 2 Chaitra, 2082 BS", p: 0.77, photos: ["launch-kulekhani", "team-lake", "kulekhani-usv", "field-laptop"], body: ["Three days with Nepal Electricity Authority's permission. The boat was disassembled into labeled boxes, trucked up, reassembled and put to work in deep water."] },
  { id: "taudaha", t: "Taudaha Lake", date: "Final validation", p: 0.83, photos: ["taudaha-usv"], body: ["Four runs along the shoreline and through the middle, in autonomous and manual modes, with the support of the local community committee."] },
  { id: "sharing", t: "Sharing the work", date: "2026", p: 0.88, photos: ["nast-poster"], body: ["A poster at NAST Day and a paper at the University Scholar Conference at Kathmandu University. The final report followed in April 2026."] },
  { id: "apf", t: "Final testing: the APF expedition", date: "15 to 19 May 2026", p: 0.93, photos: ["trishuli-raft", "hero-narayani", "narayani-raft", "phewa-lake"], link: ["See the expedition and map", "/field-tests"], body: ["Five days, three big waters (Trishuli, Narayani, Phewa) and the Armed Police Force's help with boats, food and logistics. The river that started everything, mapped at last."] },
  { id: "sea", t: "Out to sea", date: "UKADR 2026 and beyond", p: 0.985, photos: [], link: ["See what's next", "/whats-next"], body: ["ANVESAK was presented at the 10th Annual UKADR Conference, Aston University, Birmingham, on 14 to 15 September 2026. Every river ends somewhere bigger. So does this project."] },
];

export const albums = [
  { id: "build", t: "Building ANVESAK", d: "Prototypes, pontoons and thrusters", when: "2024-2025", photos: [["prototype-1", "First prototype hull"], ["prototype-2", "Second prototype"], ["pontoon-fab", "Fiberglass pontoons"], ["pontoons-thrusters", "Pontoons and thrusters"], ["pond-test-1", "Early pond test"], ["pond-test-2", "Pimbahal Pokhari"]] },
  { id: "calibration", t: "Calibration and early tests", d: "Flow lab, pool and first sonar tests", when: "2025", photos: [["pool-calibration", "Calibrating in the pool"], ["flowlab-calibration", "IIEC flow lab calibration"], ["ping-sonar", "Ping sonar"], ["first-boat-test", "First sonar tests from a boat"], ["paddle-boat-test", "Testing from a paddle boat"], ["pool-site", "Pool test site"]] },
  { id: "kulekhani", t: "Kulekhani and Taudaha", d: "Reservoir and lake trials", when: "2026", photos: [["launch-kulekhani", "Launching at Kulekhani"], ["team-lake", "Prepping at Kulekhani"], ["kulekhani-usv", "Kulekhani Reservoir"], ["field-laptop", "Checks before launch"], ["taudaha-usv", "Taudaha Lake"]] },
  { id: "apf", t: "APF expedition", d: "Trishuli, Narayani and Phewa", when: "May 2026", photos: [["hero-narayani", "Narayani River from above"], ["narayani-raft", "USV and raft, Narayani"], ["trishuli-raft", "Trishuli, with the APF raft"], ["phewa-lake", "Phewa Lake"]] },
  { id: "team", t: "Team and events", d: "Meetings, posters and conferences", when: "2024-2026", photos: [["team-ku", "Team at Kathmandu University"], ["nast-poster", "Poster at NAST Day"], ["blue-robotics-meeting", "Meeting Blue Robotics"], ["team-lake", "The team at Kulekhani"]] },
] as { id: string; t: string; d: string; when: string; photos: [string, string][] }[];
// Add videos here: src = mp4 path in public/ or a YouTube embed URL (https://www.youtube.com/embed/ID)
export const videos = [
  { t: "Launch day at Kulekhani", d: "The boat meets the reservoir.", src: "" }, { t: "The APF expedition", d: "Five days, three waters.", src: "" }, { t: "Sonar calibration", d: "Teaching a sonar about Nepali water.", src: "" },
];

export const boats = [
  { id: "anvesak", n: "ANVESAK", tag: "Rigid pontoon catamaran", c: "#F5614F" },
  { id: "wamv", n: "WAM-V", tag: "Wave-adaptive catamaran", c: "#0E9F8E" },
  { id: "blueboat", n: "BlueBoat", tag: "Deep-V twin hull", c: "#2B6CB0" },
];
export const compareRows: [string, string, string, string][] = [
  ["Hull", "Two rigid fiberglass pontoons on a frame", "Inflatable pontoons joined to the deck by an articulating suspension", "Twin deep-V hulls, wave-piercing"],
  ["In waves", "Follows the water; sensors rock with the boat", "Pontoons follow the waves while the deck stays steadier", "Slices through chop with low drag"],
  ["As a sensor platform", "Stable at low speed, rigidly mounted payload", "Best isolation from wave motion", "Ready-made payload bay"],
  ["Complexity and cost", "Simple, low-cost, built in-house", "More complex and costly", "Commercial, ready-built"],
  ["Transport", "Modular: pontoons split to fit in a car", "Modular, packs down small", "Carried as a complete boat"],
  ["Best for", "Calm lakes, reservoirs, slow river surveys", "Rougher open water", "General marine robotics"],
];

export const coverage = [
  { c: "Media", t: "TechPana coverage", d: "ANVESAK in the news.", href: "", img: "" },
  { c: "Conference", t: "10th Annual UKADR Conference", d: "Aston University, Birmingham, 14 to 15 September 2026.", href: "", img: "" },
  { c: "Conference", t: "University Scholar Conference", d: "Paper presentation at Kathmandu University.", href: "", img: "team-ku" },
  { c: "Poster", t: "NAST Day poster", d: "Poster presentation at NAST Day.", href: "", img: "nast-poster" },
  { c: "Report", t: "Final project report", d: "ANVESAK: A USV System for Bathymetry and Terrain Mapping, April 2026.", href: "", img: "" },
  { c: "Report", t: "Testing of Anvesak", d: "Field-testing report submitted to the Armed Police Force, June 2026.", href: "", img: "trishuli-raft" },
  { c: "Papers", t: "Research papers", d: "Two manuscripts in preparation.", href: "", img: "" },
  { c: "Code", t: "Code and data", d: "Planned release after publication.", href: "", img: "" },
];
export const coverageGroups = [["Media", "Media coverage"], ["Conference", "Conferences"], ["Poster", "Posters"], ["Report", "Reports"], ["Papers", "Research papers"], ["Code", "Code and data"]];
