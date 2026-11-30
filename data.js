// ============================================================
//  EDIT THIS FILE to change what your portfolio shows.
//  Keep the quotes and commas. Save, upload to GitHub, done.
// ============================================================
window.PORTFOLIO = {
  name: "FRANCIS DUNCAN",
  tagline: "Computer Engineering student",         // shown under your name
  roles: ["Web Developer", "Computer Engineering Student"],
  city: "Kumasi, Ghana",
  availableForWork: true,                          // true / false
  photo: "photo.jpg",                              // put your picture in this folder with this name (optional)

  summary: "I build clean, responsive web apps and I’m learning something new with every project.",
  about: [
    "I’m a Computer Engineering student who enjoys turning everyday problems into simple, useful web apps.",
    "My first big project is spendGud, a spending tracker with login, live syncing and insights. I’m building more projects and adding new skills all the time."
  ],
  education: { school: "KNUST", degree: "BSc. Computer Engineering", note: "2030" },
  cvUrl: "",                                        // paste a link or file name (e.g. "cv.pdf") to show a Download CV button

  skills: [
    { group: "Languages", items: ["HTML", "CSS", "JavaScript"] },
    { group: "Tools & Platforms", items: ["GitHub", "Vercel", "Supabase"] }
    // Add a new group any time, for example:
    // { group: "Learning next", items: ["React", "Node.js"] }
  ],

  projects: [
    {
      title: "spendGud",
      category: "Web App",
      description: "A spending tracker with login and Google sign-in, a calendar view, monthly budget, insights and live sync across devices.",
      tags: ["HTML", "CSS", "JavaScript", "Supabase", "Vercel"],
      live: "https://spendgud.vercel.app",     // paste your spendGud link here
      code: "",     // paste your GitHub repository link here
      image: "spendgud.png"     // optional screenshot, e.g. "spendgud.png" (put the file in this folder)
    }
    // To add a project, copy the block above, add a comma after it, and change the details.
  ],

  contact: { email: "francisduncan111@gmail.com", github: "", linkedin: "", whatsapp: "233533919076" }   // fill only the ones you want shown (whatsapp: number with country code, e.g. 233XXXXXXXXX)
};