window.METHODS_DATA = [
  {
    id: 'm1',
    title: 'Method title',
    summary:
      'Description of the method goes here. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    capability: 'Digital Strategy & Experience',
    tags: [
      { label: 'This is a tag', tone: 'blue' },
      { label: 'This is a tag', tone: 'green' },
      { label: 'This is a tag', tone: 'yellow' },
      { label: 'This is a tag', tone: 'pink' },
      { label: 'This is a tag', tone: 'blue' },
    ],
  },
  {
    id: 'm2',
    title: 'Method title',
    summary:
      'Description of the method goes here. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    capability: 'Architecture, Engineering & DevOps',
    tags: [
      { label: 'This is a tag', tone: 'blue' },
      { label: 'This is a tag', tone: 'green' },
      { label: 'This is a tag', tone: 'green' },
      { label: 'This is a tag', tone: 'yellow' },
      { label: 'This is a tag', tone: 'pink' },
    ],
  },
  {
    id: 'm3',
    title: 'Method title',
    summary:
      'Description of the method goes here. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    capability: 'Digital Trust & Cyber Security',
    tags: [
      { label: 'This is a tag', tone: 'blue' },
      { label: 'This is a tag', tone: 'green' },
      { label: 'This is a tag', tone: 'yellow' },
      { label: 'This is a tag', tone: 'yellow' },
      { label: 'This is a tag', tone: 'pink' },
    ],
  },
  {
    id: 'm4',
    title: 'Method title',
    summary:
      'Description of the method goes here. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    capability: 'Data Science',
    tags: [
      { label: 'This is a tag', tone: 'blue' },
      { label: 'This is a tag', tone: 'green' },
      { label: 'This is a tag', tone: 'yellow' },
      { label: 'This is a tag', tone: 'yellow' },
      { label: 'This is a tag', tone: 'pink' },
    ],
  },
  {
    id: 'm5',
    title: 'Method title',
    summary:
      'Description of the method goes here. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    capability: 'Artificial Intelligence',
    tags: [
      { label: 'This is a tag', tone: 'blue' },
      { label: 'This is a tag', tone: 'green' },
      { label: 'This is a tag', tone: 'yellow' },
      { label: 'This is a tag', tone: 'pink' },
      { label: 'This is a tag', tone: 'pink' },
    ],
  },
  {
    id: 'm6',
    title: 'Method title',
    summary:
      'Description of the method goes here. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    capability: 'Digital Strategy & Experience',
    tags: [
      { label: 'This is a tag', tone: 'blue' },
      { label: 'This is a tag', tone: 'green' },
      { label: 'This is a tag', tone: 'green' },
      { label: 'This is a tag', tone: 'yellow' },
      { label: 'This is a tag', tone: 'pink' },
    ],
  },
];

// Detailed method content for method pages
window.METHOD_DETAILS = {
  m1: {
    title: 'Discovery Workshop',
    tags: [
      { label: 'Workshop', tone: 'blue' },
      { label: 'Strategy', tone: 'green' },
      { label: 'Template', tone: 'yellow' },
    ],
    overview:
      'A collaborative session to align stakeholders on goals, users, constraints and success metrics, forming a shared understanding and direction.',
    longOverview:
      'Use this method to rapidly build shared context and prioritise opportunities. Through structured exercises you will surface assumptions, define key outcomes and identify next steps.',
    meta: [
      { label: 'Duration', value: '2–4 hours' },
      { label: 'Team', value: 'Facilitator + 4–10 attendees' },
      { label: 'Difficulty', value: 'Low' },
    ],
    steps: [
      { 
        title: 'Define objectives', 
        body: 'Clarify what we aim to achieve. Capture measurable outcomes and constraints.',
        resources: [
          { title: 'Agenda template', caption: 'Google Doc' },
          { title: 'Goal canvas', caption: 'Miro board' },
          { title: 'Example deck', caption: 'Slides' },
        ]
      },
      { 
        title: 'Map stakeholders', 
        body: 'List participants, their needs and decision rights to ensure the right voices are present.',
        table: {
          headers: ['Role', 'Need', 'Decision rights'],
          rows: [
            ['Sponsor', 'Clear outcomes', 'Budget approval'],
            ['Product', 'User value', 'Backlog priority'],
            ['Engineer', 'Feasible scope', 'Technical approach'],
          ]
        }
      },
      { 
        title: 'Run activities', 
        body: 'Use timeboxed canvases such as Hopes & Fears, Lightning Demos and Opportunity Mapping to explore the space.',
        gallery: [
          'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1200&auto=format&fit=crop'
        ]
      },
      { 
        title: 'Synthesis', 
        body: 'Cluster insights and converge on priorities. Agree ownership and next steps.',
        code: 'actions = insights\n  .filter(i => i.priority >= 3)\n  .map(i => `${i.owner}: ${i.nextStep}`)\n  .join("\n")'
      },
    ],
    outputs: 'A concise summary of insights, agreed outcomes, and a prioritised actions list with owners and timelines.',
    tips: [
      'Timebox ruthlessly and keep energy high.',
      'Prefer visible working on boards to long discussions.',
      'Write actions as verbs with clear owners and dates.',
    ],
    experts: [
      { name: 'Sam Lee', role: 'Senior Product Strategist' },
      { name: 'Ava Patel', role: 'Design Lead' },
      { name: 'Owen Harris', role: 'Delivery Manager' },
    ],
  },
  m2: {
    title: 'Technical Spike',
    tags: [ { label: 'Engineering', tone: 'green' }, { label: 'Prototype', tone: 'blue' } ],
    overview: 'A timeboxed investigation to de-risk a technical unknown by building the smallest useful experiment.',
    longOverview: 'Identify the riskiest assumption and validate it quickly with a narrow prototype. Document learnings and recommendations.',
    meta: [
      { label: 'Duration', value: '1–3 days' },
      { label: 'Team', value: '1–2 engineers' },
      { label: 'Difficulty', value: 'Medium' },
    ],
    steps: [
      { title: 'Frame the question', body: 'Define the exact unknown to answer and the success criteria.' },
      { title: 'Build the spike', body: 'Create the smallest possible prototype to gather the needed evidence.' },
      { title: 'Evaluate outcomes', body: 'Compare results to criteria and decide on the path forward.' },
    ],
    outputs: 'Spike summary with findings, code link if applicable, and a recommendation.',
    tips: [ 'Scope narrowly', 'Automate measurements where possible' ],
    experts: [ { name: 'Jamie Cole', role: 'Principal Engineer' } ],
  },
};

