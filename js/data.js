/* ==========================================================================
   PORTFOLIO CONTENT: the only file you need to edit to grow the site.

   To add something, copy an existing { ... } block in the right list,
   paste it, change the text, save, refresh. Order = display order,
   so put newest items first.

   Anything that still starts with "TODO" shows up on the page with a
   dashed gold outline, so you can spot what's unfinished at a glance.
   ========================================================================== */

window.PORTFOLIO = {
  meta: {
    updated: "November 2026",
  },

  profile: {
    name: "Alex Palmieri",
    headline: "Mechanical Engineering Student",
    focus: "Robotics · CAD · Fabrication",
    tagline: "CAD, fabrication and project leadership, built on four years of competitive robotics.",
    school: "University of Pittsburgh",
    college: "Swanson School of Engineering",
    major: "B.S. Mechanical Engineering",
    gradDate: "May 2030",
    gpa: "", // leave blank until you want it shown
    location: "Pittsburgh, PA",
    email: "asp332@pitt.edu",
    seeking: "Open to summer 2027 mechanical engineering internships, co-ops and undergraduate research.",
    // Links with an empty url are hidden automatically.
    links: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/alexander-palmieri-bb5010300/" },
      { label: "GitHub", url: "https://github.com/Freshy5740" },
    ],
    resumePdf: "assets/Alex_Palmieri_Resume.pdf", // leave blank to hide the button. Never upload one with your phone number.
  },

  about: [
    "I'm a first-year mechanical engineering student at Pitt's Swanson School of Engineering. Most of what I know about building things comes from FIRST Robotics Team 5740, where I modeled full competition robots in Onshape, documented every part, and fabricated them in the machine shop.",
    "I'm most interested in robotics and engineering management: getting a design, a budget and a team to line up. Outside of class I work the grill at Hello Bistro and build Runway, a budgeting app for students.",
  ],

  education: [
    {
      school: "University of Pittsburgh, Swanson School of Engineering",
      detail: "B.S. Mechanical Engineering",
      when: "Expected May 2030",
    },
    {
      school: "North Catholic High School",
      detail: "Diploma · Dean's List & Honor Roll · AP Physics 1, Chemistry, U.S. History, World History",
      when: "2026",
    },
  ],

  // Drives the 8-semester progress bar at the top of the page.
  journey: {
    start: "2026-08-24",
    end: "2030-05-01",
    milestones: [ // oldest first: shown left to right
      { when: "2022", title: "Joined FIRST Robotics Team 5740", detail: "Four years of design, fabrication, outreach and team leadership." },
      { when: "2026", title: "Graduated North Catholic High School", detail: "Dean's List & Honor Roll." },
      { when: "Aug 2026", title: "Started at Pitt Swanson", detail: "Mechanical engineering, Class of 2030. Started as a grill cook at Hello Bistro the same month." },
      { when: "Fall 2026", title: "Completed an XProject", detail: "Costed out a $110 robotic follower arm so students in a course can afford to build one." },
    ],
  },

  /* ---------- Projects & CAD ----------
     role    : what YOU did (the portfolio rubric asks for this on every project)
     phases  : how the project progressed, step by step
     images  : screenshots/photos in assets/img; click to enlarge, thumbnails if more than one
     model   : path to an .stl export → interactive 3D viewer
     embed   : public Onshape / Sketchfab / Fusion 360 embed URL
     links   : [{ label, url }] buttons under the card
     placeholder: "code" shows a code icon instead of the CAD wireframe when there's no image
     mediaBg : backdrop color behind the images (default is Onshape's dark gray) */
  projects: [
    {
      title: "Smart Self-Sorting Trash Can: BinSight",
      tool: "Low-fidelity prototype",
      when: "Fall 2026",
      context: "ENGR 0011 · Introduction to Engineering Analysis",
      role: "One of three team members: helped generate and develop ideas as a group, and documented our design process from first sketch to final prototype.",
      summary: "Our challenge was to make organizations at Pitt more sustainable. We focused on recycling: students often aren't sure which bin an item belongs in. Our answer was a trash can that sorts items itself, with a window so people can watch where each item goes and learn the right choice for next time.",
      phases: [
        { label: "Brainstorm", text: "Generated ideas for making recycling at Pitt easier and more appealing." },
        { label: "Concept sketches", text: "Sketched our strongest ideas to compare how each would work." },
        { label: "Compare & combine", text: "Weighed the designs against each other and merged the best features into one concept." },
        { label: "User feedback", text: "Surveyed people on the concept and used their answers to find what to improve." },
        { label: "Revise & prototype", text: "Changed the design based on the feedback and built a low-fidelity prototype from modeling materials." },
      ],
      details: [
        "Met all of the project requirements",
        "The prototype shows the full user experience at small scale: drop an item in and watch it get sorted",
      ],
      images: [
        { src: "assets/img/binsight-final-front.jpg", caption: "Final prototype: viewing window onto the recycling, compost and trash bins" },
        { src: "assets/img/binsight-final-side.jpg", caption: "Final prototype: hand crank and side levers" },
        { src: "assets/img/binsight-final-top.jpg", caption: "Final prototype from above, looking through the window at the conveyor belt" },
        { src: "assets/img/binsight-final-inside.jpg", caption: "Inside the prototype: conveyor belt, sorting paddles and bins" },
        { src: "assets/img/trash-can-concept-sketch.jpg", caption: "Concept sketch: self-sorting trash can with a viewing window (9 × 5 × 5 in)" },
        { src: "assets/img/trash-can-idea-gamified-app.jpg", caption: "Other idea: a recycling app where you scan items, earn points and climb a leaderboard" },
        { src: "assets/img/trash-can-idea-leaderboard-currency.jpg", caption: "Other ideas: a club recycling leaderboard and \"Pitt Buck\" reward currency" },
      ],
      model: "",
      embed: "",
      links: [],
      tags: ["Design process", "User surveys", "Prototyping", "Sustainability", "Teamwork"],
    },
    {
      title: "Low-Cost Robotic Follower Arm",
      tool: "Research · BOM",
      when: "Fall 2026",
      context: "XProject · Swanson School of Engineering",
      role: "One of eight team members: built the bill of materials, researched parts, edited the design, and wrote the documentation and assembly instructions.",
      summary: "XProject is a student-run series where teams take on a real client's objective. Our client, a Pitt engineering professor, wanted a robotic arm that students in a course could afford to build. We priced out every part, landed on a final cost of $110, and documented how to put it together.",
      phases: [
        { label: "Scope", text: "Met the client and set our own goals and deadlines as a team." },
        { label: "Research", text: "Dug through part documentation to find components that met the arm's requirements." },
        { label: "Cost", text: "Built a full bill of materials and edited the design where cheaper parts could work." },
        { label: "Document", text: "Wrote a report for the professor and step-by-step assembly instructions for students." },
      ],
      details: ["Final cost: $110 for the complete follower arm"],
      images: [
        { src: "assets/img/xproject-follower-arm.png", caption: "Finished follower arm: front, side and rear views" },
      ],
      mediaBg: "#ffffff",
      model: "",
      embed: "",
      links: [],
      tags: ["Bill of materials", "Cost analysis", "Technical writing", "Client work"],
    },
    {
      title: "FRC Competition Robots",
      tool: "Onshape",
      when: "2022 – 2026",
      context: "FIRST Robotics Team 5740",
      role: "Modeled full robots in Onshape, wrote the machining lists and bills of materials, fabricated parts in the shop, and assembled the robot.",
      summary: "Full-size competition robots modeled in Onshape as moving, fully constrained assemblies, then built from our own machining lists and bills of materials during an intensive 2-month build season.",
      phases: [
        { label: "Design", text: "Modeled mechanisms and the full robot as constrained, moving assemblies in Onshape." },
        { label: "Document", text: "Produced machining lists and a complete bill of materials for every part." },
        { label: "Fabricate", text: "Cut and machined parts on the waterjet, mill, CNC router, bandsaw, cold-cut saw and drill press, plus 3D printing." },
        { label: "Assemble", text: "Assembled every part of a full-size robot and got it ready for competition." },
      ],
      details: [],
      images: [
        { src: "assets/img/frc-robot-elevator.webp", caption: "Elevator robot, full Onshape assembly" },
        { src: "assets/img/frc-robot-shooter.webp", caption: "Shooter robot, full Onshape assembly" },
      ],
      model: "",
      embed: "",
      links: [],
      tags: ["Assemblies", "Mates & motion", "Machining lists", "BOM", "CNC / CAM"],
    },
    {
      title: "Runway: Student Budgeting App",
      tool: "TypeScript · React",
      when: "2026 – Present",
      context: "Personal project",
      role: "Solo developer: planning, design and code.",
      summary: "A free budgeting app for students that grows with them, from college to a first paycheck to long-term goals. Works offline and installs like an app.",
      phases: [],
      details: [],
      images: [],
      placeholder: "code",
      model: "",
      embed: "",
      links: [
        { label: "Try it", url: "https://runway-life-budgeting.vercel.app" },
        { label: "Code on GitHub", url: "https://github.com/Freshy5740/Runway-Life-Budgeting" },
      ],
      tags: ["TypeScript", "React", "PWA"],
    },
  ],

  /* ---------- Coursework ----------
     status: "in-progress" | "completed" | "planned"                         */
  coursework: [
    {
      term: "Fall 2026",
      status: "in-progress",
      courses: [
        { code: "ENGR 0011", name: "Introduction to Engineering Analysis", credits: 3, note: "Semester design project. Write-up coming soon." },
        { code: "MATH 0220", name: "Analytic Geometry & Calculus 1", credits: 4, note: "" },
        { code: "PHYS 0174", name: "Basic Physics for Science & Engineering 1", credits: 4, note: "" },
        { code: "ENGCMP 0210", name: "Seminar in Composition: Engineering", credits: 3, note: "" },
      ],
    },
  ],

  skills: {
    technical: [
      { group: "CAD & Design", items: ["Onshape (certified)", "Autodesk Inventor", "Assemblies & mates", "Bills of materials", "Machining lists"] },
      { group: "Fabrication", items: ["Waterjet", "Mill", "CNC router", "CAM software", "Bandsaw", "Cold-cut saw", "Drill press", "3D printing", "Full robot assembly"] },
      { group: "Software", items: ["TypeScript", "React", "Git & GitHub"] },
    ],
    // The "Shows up in" line is built automatically from any experience
    // whose `skills` list uses the same name.
    soft: [
      { name: "Leadership", evidence: "Taught CAD to 25+ underclassmen, ran freshman trainings and recruiting meetings for my robotics team, and founded my high school's first blood drive." },
      { name: "Communication", evidence: "Taught people how to advocate and get involved in their communities at PACT, met with 12 state representatives about STEM education, and hosted 2 sessions at the Three Rivers Educational Technology Conference." },
      { name: "Project Management", evidence: "Managed a $42,000 robotics budget, scheduled the speakers for a 60+ attendee advocacy conference, and kept builds on track with BOMs and machining lists." },
      { name: "Teamwork", evidence: "Built a full robot with a student team in a 2-month season, and delivered a client project as an XProject team." },
      { name: "Self-Management", evidence: "On XProject, our team set its own goals and I taught myself what the work needed: parts research, design edits and documentation." },
      { name: "Working Under Pressure", evidence: "Cooking on a busy grill line at Hello Bistro while carrying a full first-year engineering course load." },
    ],
  },

  /* ---------- Experience ----------
     type: "engineering" | "work" | "leadership" | "volunteer" | "activities"
     Use `skills` to connect each entry to your soft skills above. */
  experience: [
    {
      role: "Grill Cook",
      org: "Hello Bistro",
      when: "Aug 2026 – Present",
      type: "work",
      bullets: ["Cook orders on the grill line in a fast-paced restaurant while taking a full engineering course load."],
      skills: ["Working Under Pressure", "Teamwork"],
    },
    {
      role: "Team Member, Low-Cost Robotic Follower Arm",
      org: "XProject, Swanson School of Engineering",
      when: "Fall 2026",
      type: "engineering",
      bullets: [
        "Worked on an 8-person team to cost out a robotic follower arm for a Pitt engineering professor, landing on a final cost of $110 so students in a course can afford to build their own",
        "Built the bill of materials, researched parts through manufacturer documentation, and edited the design",
        "Wrote documentation for the professor and assembly instructions for students",
      ],
      skills: ["Self-Management", "Teamwork", "Project Management"],
    },
    {
      role: "Director of Outreach & Advocacy · CAD Teacher · Mechanical Member",
      org: "FIRST Robotics Competition Team 5740, The Trojanators",
      when: "2022 – 2026",
      type: "engineering",
      bullets: [
        "Joined as a business, social media and mechanical member (2022 – 2024), then became Director of Outreach & Advocacy, social media coordinator and CAD teacher (2024 – 2026)",
        "Fabricated and helped design a full-size competition robot each season during an intensive 2-month build, using CNC machine shop tools and CAM software",
        "Modeled robots in Onshape as moving, constrained assemblies with complete machining lists and bills of materials",
        "Taught 25+ underclassmen in after-school CAD workshops covering Onshape and Autodesk Inventor",
        "Managed a $42,000 team budget by maintaining sponsor relationships, bringing in new sponsors, and planning finances",
        "Wrote the team's winning Sustainability Award essay and led efforts to track workshop waste and cut wasted power",
        "Coordinated the team's toy adaptation program, modifying toys for medically fragile children, and widened the range of items we could build by partnering with TOM",
        "Grew the team by planning recruiting meetings for prospective members and leading freshman trainings",
        "Planned STEM outreach events reaching thousands of people, and met with 12 state representatives to advocate for STEM education legislation",
      ],
      skills: ["Leadership", "Communication", "Project Management", "Teamwork"],
    },
    {
      role: "Founder & Conference Coordinator",
      org: "PACT, Pennsylvania Advocacy Conference of Technology",
      when: "2023 – 2025",
      type: "leadership",
      bullets: [
        "Started PACT for FRC Team 5740 and coordinated it as a volunteer with the Student Association for STEM Advocacy (SASA)",
        "Brought educators, students and state representatives together in Harrisburg to work toward better funding for STEM programs, with 60+ attendees over 2 years",
        "Scheduled the conference's speakers",
        "Taught attendees how to be advocates and get involved in their communities",
      ],
      skills: ["Leadership", "Communication", "Project Management"],
    },
    {
      role: "Summer Camp Counselor",
      org: "FRC Team 5740 STEM Camps",
      when: "Summers, 2023 – 2025",
      type: "volunteer",
      bullets: [
        "Taught children the basics of design, block coding and fabrication with LEGO SPIKE kits in a simulated FIRST LEGO League competition, across 2 week-long camps",
      ],
      skills: ["Communication", "Leadership"],
    },
    {
      role: "Blood Drive Manager & Book Club President",
      org: "North Catholic High School (blood drive with Vitalant)",
      when: "2024 – 2026",
      type: "leadership",
      bullets: [
        "Started, planned and managed the school's annual blood drive: worked with administration on advertising and with Vitalant's regional manager on day-of needs",
        "Recruited a team of qualified volunteers and directed them during drive-day operations",
        "Beat our collection projections for a school our size, with 100+ units collected across 4 drives (Vitalant Blood Drive Scholarship)",
        "Founded the book club and served as president: led discussions, coordinated meetings, and ran its advertising and social media",
      ],
      skills: ["Leadership", "Communication", "Project Management"],
    },
    {
      role: "Food Server & Community Volunteer",
      org: "Providence Connections, Inc. & local senior centers",
      when: "2022 – Present",
      type: "volunteer",
      bullets: [
        "Prepare and serve food and set up stations at community events for underprivileged families in Brighton Heights",
        "Ran 2 internet-safety events for seniors at senior centers",
      ],
      skills: ["Communication", "Teamwork"],
    },
    {
      role: "Stage Crew Technical Member",
      org: "North Catholic High School",
      when: "2022 – 2024",
      type: "activities",
      bullets: [],
      skills: ["Teamwork"],
    },
  ],

  honors: [
    // An item can be plain text, or { name, detail } to add a short explanation underneath.
    {
      title: "Awards",
      items: [
        { name: "FIRST Dean's List Finalist", detail: "FIRST's individual student leadership award. Each FRC team nominates two sophomores or juniors, and finalists are selected at the district or regional level." },
        { name: "Team Sustainability Award (FRC)", detail: "Recognizes a team built to last: people, finances and planet. I wrote the award essay, led workshop waste tracking and power saving, managed the budget and sponsors, and ran recruiting and freshman training." },
        { name: "Rookie of the Year Award, Team 5740 (2023)", detail: "Team 5740's award for its hardest-working, most promising first-year member." },
        "Vitalant Blood Drive Scholarship",
        "North Catholic Dean's List & Honor Roll",
      ],
    },
    { title: "Certifications & Training", items: ["Onshape Fundamentals: CAD Certificate (2024)","FIRST Team 5740 Project Management Course", "FIRST Team 5740 Workshop Safety Training"] },
    { title: "Conferences & Events", items: ["Hosted 2 sessions, Three Rivers Educational Technology Conference", "Pittsburgh Robotics Network Discovery Day (2022, 2023, 2024)"] },
  ],
};
