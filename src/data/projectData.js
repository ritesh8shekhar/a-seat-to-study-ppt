export const PROJECT_META = {
  code: "P06",
  title: "A SEAT TO STUDY",
  appName: "StudySpot LPU",
  tagline: "Find the Right Seat, Silent or Social.",
  visionQuote: "Every student deserves a study environment that matches the way they learn.",
  closingTagline: "BETTER SPACES. BETTER FOCUS. BETTER COLLABORATION.",
  course: "INT335 – Design Thinking",
  institution: "Lovely Professional University (LPU)",
  mentor: "DR. Rakshit Bansal",
  prototypeUrl: "https://studyspotlpuu.netlify.app/",
  team: [
    { name: "Aadi Varkia", regNo: "12514190" },
    { name: "Janvi", regNo: "12515802" },
    { name: "Rishi Verma", regNo: "12517205" },
    { name: "Sneha Kumari", regNo: "12520090" },
  ],
};

export const SLIDES_META = [
  { id: 1, short: "Cover", title: "A Seat to Study — Final Showcase", notes: "Introduce P06 – A Seat to Study (StudySpot LPU) for INT335 Design Thinking under mentor DR. Rakshit Bansal." },
  { id: 2, short: "Vision", title: "The Vision", notes: "Highlight the core dual-mode insight: silent concentration vs. collaborative group learning." },
  { id: 3, short: "Problem", title: "The Problem We Identified", notes: "Show how unmarked study spaces cause acoustic friction for both solo and group learners." },
  { id: 4, short: "Research", title: "Empathy & CP2 Survey Evidence", notes: "Present our 16-response CP2 survey counts alongside field conversation documentation." },
  { id: 5, short: "Personas", title: "Composite User Personas", notes: "Contrast the Quiet-Focused Solo Studier and Collaborative Group Studier." },
  { id: 6, short: "Journey", title: "Student Journey & Friction Points", notes: "Walk through the 5-stage study-space arrival and selection journey." },
  { id: 7, short: "POV & HMW", title: "Point of View & How Might We", notes: "Present both POV statements and our central HMW design challenge." },
  { id: 8, short: "Ideation", title: "32 Ideas → Selected Concept", notes: "Show convergence from Brainstorming, Crazy 8s, and SCAMPER into Colour-Coded Zoning." },
  { id: 9, short: "Two Zones", title: "Blue Quiet & Green Collaborative Zones", notes: "Inspect our high-contrast entrance signage mockups for Blue and Green zones." },
  { id: 10, short: "Platform", title: "StudySpot LPU Platform Architecture", notes: "Showcase the complete StudySpot LPU ecosystem: Ask StudySpot, Find a spot, Live map, My seat pass QR, Rooms, Help tables, Squad, Seat alerts, Best time, Badges, Read aloud, and 4 role modes." },
  { id: 11, short: "Features", title: "Interactive Student Feature Suite", notes: "Test every StudySpot LPU feature live inside the presentation deck." },
  { id: 12, short: "Roles", title: "Multi-Role Experience (4 Modes)", notes: "Switch across Student, Staff, Caretaker, and Entrance Screen modes." },
  { id: 13, short: "Iteration", title: "Before & After Signage Iteration", notes: "Drag the interactive slider to compare rough v1 signage with high-clarity v2 signage." },
  { id: 14, short: "Testing", title: "User Review & Feedback Loop", notes: "Summarize qualitative student reviews (~10–15 students) and follow-up re-testing." },
  { id: 15, short: "Live Demo", title: "Live StudySpot LPU Prototype", notes: "Interact directly with https://studyspotlpuu.netlify.app/ or launch full-screen." },
  { id: 16, short: "Closing", title: "Impact, Roadmap & Q&A", notes: "Summarize intended benefits, current scope, future steps, and open floor for Q&A." },
];

export const SURVEY_STATS = [
  { id: "availability", label: "Seat Availability Difficulty", count: 10, total: 16, desc: "10 of 16 respondents reported difficulty finding available seats.", color: "cobalt" },
  { id: "quiet", label: "Finding Quiet Environments", count: 10, total: 16, desc: "10 of 16 respondents faced challenges finding quiet study spaces.", color: "violet" },
  { id: "noise", label: "Noise Impacting Concentration", count: 10, total: 16, desc: "10 of 16 respondents reported noise disrupting their study.", color: "champagne" },
  { id: "group", label: "Group-Study Space Friction", count: 11, total: 16, desc: "11 of 16 respondents struggled to find suitable group-study seating.", color: "emerald" },
];

export const SURVEY_PHOTOS = [
  { src: "/images/field-survey-1.png", title: "Campus Peer Inquiry 01", caption: "Discussing solo vs. group study space friction with a student on campus." },
  { src: "/images/field-survey-2.png", title: "Campus Peer Inquiry 02", caption: "Gathering qualitative insights on acoustic expectations and seating availability." },
  { src: "/images/field-survey-3.png", title: "Indoor Study-Room Observation", caption: "Observing real-time noise dynamics and seating behavior inside a study hall." },
];

export const PROTOTYPE_FEATURES = [
  { id: "home", name: "Home & Ask StudySpot", tag: "Core AI Prompt", desc: "Personalized greeting ('Hello, Priya'), live occupancy overview ('Library 71% full • 185 seats free'), and natural-language 'Ask StudySpot' search bar." },
  { id: "find", name: "Find a Spot", tag: "Smart Discovery", desc: "Filter spaces by Quiet (Blue) or Social (Green) mode, power outlets, Wi-Fi, whiteboards, and accessible seating." },
  { id: "map", name: "Live Map", tag: "Spatial Wayfinding", desc: "Interactive floor map showing quiet wings, collaborative tables, and doorway signage locations." },
  { id: "seat", name: "My Seat Pass (QR)", tag: "Check-In Flow", desc: "Digital seat pass with 'Scan table QR' check-in/out simulation so students can manage active sessions." },
  { id: "rooms", name: "Rooms", tag: "Dedicated Bays", desc: "Browse solo focus pods and collaborative project rooms with instant demo request workflows." },
  { id: "help", name: "Help Tables", tag: "Peer & Staff Support", desc: "Locate study-hall Help Tables, browse Lost & Found logs, and report acoustic or facility issues." },
  { id: "squad", name: "Squad", tag: "Group Collaboration", desc: "Find study buddies, form project squads, and coordinate collaborative sessions in Green Zones." },
  { id: "alerts", name: "Seat Alerts", tag: "Smart Queue", desc: "Subscribe to simulated seat availability notifications when preferred quiet or group wings open up." },
  { id: "time", name: "Best Time", tag: "Pattern Insights", desc: "Visual hourly and weekly study-crowd guidance helping students plan distraction-free sessions." },
  { id: "badges", name: "Badges & Streaks", tag: "Motivation", desc: "Pomodoro focus milestones, daily study streaks, and achievement badges for consistent habits." },
  { id: "a11y", name: "Read Aloud & A/A+", tag: "Inclusive UX", desc: "Top-bar Read Aloud audio synthesis, instant A / A+ font scaling, and Notifications bell." },
  { id: "roles", name: "4-Role Switcher", tag: "Ecosystem", desc: "Seamless switching across Student, Staff, Caretaker, and Entrance Screen doorway signage views." },
];
