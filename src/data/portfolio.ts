export const portfolio = {
  name: 'ClaireBenjamin',
  intro: 'Computer Science student at GIFT University who builds web apps and is growing into a software engineer.',
  email: 'atikachaudhry7@gmail.com',
  github: 'https://github.com/ClaireBenjamin',
  projects: [
    { title: 'NutriCraft Cafe System', slug: 'nutricraft-cafe-management', description: 'Orders, billing, kitchen workflow, inventory and sales in one browser app.', problem: 'A cafe has many daily tasks to track.', builtWith: 'HTML, CSS, JavaScript.', next: 'Add a real database.' },
    { title: 'GPA Planner', slug: 'gpa-planner', description: 'Turns course credit hours and grades into a GPA.', problem: 'Working out GPA by hand is slow.', builtWith: 'HTML, CSS, JavaScript.', next: 'Target CGPA calculator.' },
  ],
  skills: [
    { title: 'Languages', items: 'C, C++, Python, JavaScript' },
    { title: 'Web and tools', items: 'HTML, CSS, Git, GitHub, GitHub Pages' },
    { title: 'Computer science core', items: 'Programming Fundamentals, Software Engineering, Digital Logic, Discrete Structures. Now studying OOP, Database Systems and Bash.' },
    { title: 'Development practices', items: 'Version control, deployment with GitHub Pages, project documentation' },
  ],
  journey: [
    { date: 'Fall 2025', detail: 'Started BS Computer Science at GIFT University.' },
    { date: 'Spring 2026', detail: 'Studied Programming Fundamentals, Digital Logic and Software Engineering.' },
    { date: 'Fall 2026', detail: 'Studying OOP and Database Systems, and publishing web projects on GitHub.' },
  ],
  approach: [
    { title: 'Understand', detail: 'Start with the problem and who has it.' },
    { title: 'Build', detail: 'Make a small working version first.' },
    { title: 'Improve', detail: 'Test it, fix it and add one thing at a time.' },
  ],
} as const

export type GithubRepo = { name: string; html_url: string; language: string | null; updated_at: string }
