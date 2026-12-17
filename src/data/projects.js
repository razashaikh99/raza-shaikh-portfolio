export const github = 'https://github.com/razashaikh99'
export const site = 'https://raza-shaikh.vercel.app'
export const name = 'Muhammad Raza Shaikh'
export const homeTitle = name + ' | Frontend Developer'
export const homeSummary = 'Frontend Developer in Karachi, Pakistan. Explore my work with React, TypeScript and Redux Toolkit, my experience at DigiTrends and WH Developers, and personal projects.'

export const projects = [
  {
    slug: 'react-quiz', title: 'React Quiz App',
    summary: 'A timed multiple-choice quiz with a results screen and a question-by-question answer review.',
    tech: ['React', 'JavaScript', 'Tailwind CSS'],
    demo: 'https://react-quiz-app-kohl.vercel.app/', repo: 'React-Quiz-App',
    study: [
      ['Moving between questions', 'A quiz needs to preserve earlier selections when someone goes back. The interface keeps the current question index separate from an array of responses, with one slot per question. A blank slot disables the forward action until an option is selected.'],
      ['Keeping time', 'The countdown runs on an interval inside a React effect. The effect clears the interval on cleanup so leaving the quiz does not leave a timer running.'],
      ['Reviewing the attempt', 'On submission the quiz writes the answers to local storage and navigates to the result page. The breakdown reads those answers back and matches them to the original questions by index.'],
    ],
  },
  {
    slug: 'ticket-crud', title: 'Ticket CRUD App',
    summary: 'A ticket management exercise with a booking form, searchable records and editing through a simulated API.',
    tech: ['React', 'Bootstrap', 'Axios', 'MockAPI'],
    demo: 'https://mockapi-ticket-grand-assignment.vercel.app/', repo: 'Mockapi-Ticket-Grand-Assignment',
    study: [
      ['From form to record', 'The booking form groups passenger information, itinerary and travel preferences in a React interface. The exercise uses MockAPI as a simulated backend for creating, reading, updating and deleting records.'],
      ['Finding a ticket', 'The listing filters passenger names using a case-insensitive text match. An alphabetical sort uses localeCompare to order the names in either direction.'],
      ['Reflecting changes in the list', 'An edit sends an Axios PUT request for the selected record. The list maps over the records to update the matching ID. After a successful deletion, a filter removes that ID from the displayed records.'],
    ],
  },
  {
    slug: 'albayt', title: 'AlBayt E-Commerce',
    summary: 'A storefront with product listings, product details and shopping cart controls.',
    tech: ['React', 'Tailwind CSS', 'JavaScript'], demo: 'https://al-bayt-mart.vercel.app/',
  },
  {
    slug: 'sigma-element', title: 'Sigma Element UI',
    summary: 'A responsive landing page built with reusable components and scroll animations.',
    tech: ['React', 'Tailwind CSS', 'AOS'], demo: 'https://tailwind-element-sigma-ui.vercel.app/', repo: 'tailwind-element-sigma-ui',
  },
  {
    slug: 'new-home', title: 'New Home Real Estate',
    summary: 'A responsive real estate interface for presenting property listings.',
    tech: ['React', 'Tailwind CSS', 'AOS'], demo: 'https://new-home-ui-tailwind.vercel.app/', repo: 'New-Home-UI-Tailwind',
  },
  {
    slug: 'olx-replica', title: 'OLX Replica',
    summary: 'A frontend practice project recreating the layout of the OLX marketplace.',
    tech: ['React', 'Tailwind CSS'], demo: 'https://react-tailwind-olx-replica.vercel.app/', repo: 'React-Tailwind-OLX-Replica',
  },
]

export const projectPath = project => '/projects/' + project.slug
export const projectTitle = project => project.title + ' | ' + name
