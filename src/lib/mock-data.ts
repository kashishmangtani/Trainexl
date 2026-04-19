// Centralized mock data

export const dashboardData = {
  greeting: {
    name: 'Ricky',
    emoji: '👋',
  },

  quickActions: [
    { label: 'Course', icon: 'BookOpen', color: 'var(--color-primary)' },
    { label: 'Page', icon: 'FileText', color: 'var(--color-red)' },
    { label: 'Assignment', icon: 'ClipboardCheck', color: 'var(--color-primary-dark)' },
    { label: 'Quiz', icon: 'HelpCircle', color: 'var(--color-green)' },
    { label: 'Learning Path', icon: 'Route', color: 'var(--color-magenta)' },
  ],

  statCards: {
    mostIssued: {
      title: 'Most issued content',
      timeFilter: 'This week',
      contentType: 'Course',
      contentTypeColor: 'var(--color-primary)',
      statNumber: 16,
      statLabel: 'issues',
      subtitle: 'How to be great UI/UX desig...',
      trend: '+5 since last week',
      trendColor: 'var(--color-green)',
      sparklineData: [4, 7, 5, 10, 8, 12, 16],
      footerText: 'See all issued contents',
      footerLink: '/content',
    },
    assignment: {
      title: 'Assignment',
      statNumber: 80,
      statLabel: 'submitted',
      remaining: 100,
      remainingLabel: 'remaining',
      progressValue: 80,
      progressMax: 180,
      subLabel: '40 Assignment',
      footerText: 'See all assignment',
      footerLink: '/content',
    },
  },

  donutChart: {
    title: 'Learning Content',
    totalLabel: 'Contents',
    totalValue: 140,
    segments: [
      { label: 'Passed', value: 84, color: 'var(--color-green)' },
      { label: 'Failed', value: 4, color: 'var(--color-red)' },
      { label: 'Overdue', value: 4, color: 'var(--color-amber)' },
      { label: 'In Progress', value: 4, color: 'var(--color-primary)' },
      { label: 'Not Started', value: 4, color: 'var(--color-text-tertiary)' },
    ],
  },

  leaderboard: {
    title: 'Top Learner',
    entries: [
      { rank: 1, name: 'Arif Brata', subtitle: 'Jr. UI/UX Designer', points: 100, initials: 'AB', color: 'var(--color-primary)' },
      { rank: 2, name: 'Ardhi Irwandi', subtitle: 'Sr. UI/UX Designer', points: 80, initials: 'AI', color: 'var(--color-cyan)' },
      { rank: 3, name: 'Friza Dipa', subtitle: 'Jr. Animation', points: 100, initials: 'FD', color: 'var(--color-magenta)' },
    ],
  },

  ungradedQuiz: {
    title: 'Ungraded Quiz',
    columns: ['#', 'Quiz title', 'Questions', 'Learner', 'Action'],
    rows: [
      {
        id: 1,
        title: 'How to be great and good UI/UX designer',
        questions: '4 open ended',
        learnerName: 'Adit Irwan',
        learnerInitials: 'AI',
        learnerColor: 'var(--color-cyan)',
      },
      {
        id: 2,
        title: 'Applications, tools, and plugins to make yo...',
        questions: '10 open ended',
        learnerName: 'Arif Brata',
        learnerInitials: 'AB',
        learnerColor: 'var(--color-primary)',
      },
      {
        id: 3,
        title: 'Great designer must know the best for clie...',
        questions: '3 open ended',
        learnerName: 'Ardhi Irwandi',
        learnerInitials: 'AI',
        learnerColor: 'var(--color-magenta)',
      },
    ],
  },

  todoList: {
    title: 'To Do List',
    items: [
      {
        id: '1',
        title: 'Improve quiz for designers',
        description: 'Need to improve quiz for new designers',
        completed: false,
        priority: 'high',
        dueLabel: 'Tomorrow',
        dueColor: 'var(--color-red)',
      },
      {
        id: '2',
        title: 'Create new assignment for HR',
        description: 'New assignment for HR division',
        completed: false,
        priority: 'medium',
        dueLabel: null,
        dueColor: null,
      },
      {
        id: '3',
        title: 'Create new quiz',
        description: null,
        completed: false,
        priority: 'low',
        dueLabel: 'Today',
        dueColor: 'var(--color-green)',
      },
    ],
  },

  upgradeCard: {
    title: 'Upgrade to PRO',
    price: 140,
    priceUnit: '/month',
    features: [
      'Intelegent content',
      'Data-driven insight',
      'Advanced search',
      'And More',
    ],
    description: 'Upgrade plan for more features, enhancing your learning journey.',
  },
};

// --- Content Browse module ---

export const contentData = {
  workspace: {
    name: 'Learning Path',
    members: [
      { initials: 'AB', color: 'var(--color-primary)' },
      { initials: 'AI', color: 'var(--color-cyan)' },
      { initials: 'FD', color: 'var(--color-magenta)' },
    ],
  },

  tabs: ['Folder', 'Page', 'Course', 'Quiz', 'Assignment', 'Learning Path', 'Wiki'],

  filterChips: [
    { label: 'Company', active: true },
    { label: 'Prototyping', active: true },
    { label: 'Mid-Expert', active: true },
  ],

  contentItems: [
    {
      id: 'course-1',
      title: 'Mastering UI/UX Design for Impactful...',
      thumbnail: '/placeholder-thumb-1.jpg',
      thumbnailColor: 'var(--color-primary-light)',
      badge: { text: '21 Assigned', color: 'var(--color-green)' },
      tags: ['UI/UX', 'Not Urgent'],
      editedAgo: 'Edited 2h ago',
      progress: 50,
      assigneeCount: 3,
      type: 'Course',
    },
    {
      id: 'course-2',
      title: 'Mastering UI Design for Impactful...',
      thumbnail: '/placeholder-thumb-2.jpg',
      thumbnailColor: '#D1C4E9',
      badge: { text: '14 Assigned', color: 'var(--color-cyan)' },
      tags: ['Fundamental', 'Designer'],
      editedAgo: 'Edited 5h ago',
      progress: 72,
      assigneeCount: 2,
      type: 'Course',
    },
    {
      id: 'course-3',
      title: 'Where Innovation Meets Design...',
      thumbnail: '/placeholder-thumb-3.jpg',
      thumbnailColor: '#FFE0B2',
      badge: { text: '8 Assigned', color: 'var(--color-primary)' },
      tags: ['Advanced', 'Product'],
      editedAgo: 'Edited 1d ago',
      progress: 30,
      assigneeCount: 5,
      type: 'Page',
    },
  ],

  sidebarSections: {
    recents: ['Mastering UI/UX Design', 'Figma Basic Course'],
    shared: ['Design System v2', 'Brand Guidelines'],
    favorites: [
      { name: 'UI Fundamentals', color: 'var(--color-primary)' },
      { name: 'Prototyping 101', color: 'var(--color-green)' },
      { name: 'Design Research', color: 'var(--color-amber)' },
    ],
    projects: [
      { name: 'Fikri Studio', initials: 'FS', color: 'var(--color-primary)', count: 12 },
      { name: 'Web Launch', initials: 'WL', color: 'var(--color-magenta)', count: 5 },
    ],
  },

  contentTypes: [
    { icon: 'BookOpen', label: 'Course', description: 'Create educational content for learners.', color: 'var(--color-primary)' },
    { icon: 'FileText', label: 'Page', description: 'Create standalone pages containing educational content.', color: 'var(--color-red)' },
    { icon: 'HelpCircle', label: 'Quiz', description: 'Set assessments that help to evaluate learner comprehension.', color: 'var(--color-primary-dark)' },
    { icon: 'ClipboardCheck', label: 'Assignment', description: 'Create assignments or tasks to do to advance learning.', color: 'var(--color-green)' },
    { icon: 'Route', label: 'Learning Path', description: 'Create a structured and sequenced pathway for learners.', color: 'var(--color-magenta)' },
    { icon: 'Globe', label: 'Wiki', description: 'Create a knowledge base where learners can find resources.', color: 'var(--color-cyan)' },
  ],
};

// --- Course Detail module ---

export const courseDetailData = {
  breadcrumb: [
    { label: 'Projects', href: '/content' },
    { label: 'Fikri studio', href: '/content' },
    { label: 'General Knowledge & Methodology', href: null },
  ],

  course: {
    title: 'General Knowledge & Methodology',
    status: 'Published',
    statusColor: 'var(--color-primary)',
    author: 'Ricky Bai',
    createdDate: '14 Jun 2023',
    editedDate: '02 Aug 2023',
    thumbnailColor: 'var(--color-primary-light)',
    description:
      'Discover the foundations of User Interface and User Experience design, equipping yourself with essential knowledge, tools, and methodologies to create seamless and user-friendly digital experiences. This comprehensive course details... Read more',
  },

  metaStats: {
    sections: 3,
    chapters: 5,
    duration: '60 Minutes',
    completions: 5,
    totalCompletions: 10,
    noDueDate: true,
  },

  trainers: [
    { name: 'Magus Fikri', role: 'Design manager and project lead for design system', initials: 'MF', color: 'var(--color-primary)' },
    { name: 'Rachun Fikri', role: 'Design manager and project lead', initials: 'RF', color: 'var(--color-magenta)' },
  ],

  pageContent: [
    {
      id: 'sec-1',
      title: 'Design Introduction',
      sections: 2,
      chapters: 4,
      expanded: true,
      items: [
        { id: 'ch-1', title: 'Component of Design', chapters: 2 },
        { id: 'ch-2', title: 'History & Validity of system nature', chapters: 3 },
        { id: 'ch-3', title: 'Conducting a heuristic evaluation', chapters: 1 },
      ],
    },
    {
      id: 'sec-2',
      title: 'Final Thought on UI Heuristics',
      sections: 1,
      chapters: 2,
      expanded: false,
      items: [],
    },
  ],

  chartData: [20, 35, 28, 45, 40, 55, 50, 62, 58, 70],

  reportIssues: [
    {
      id: '1',
      author: 'Adit Irwan',
      authorInitials: 'AI',
      authorColor: 'var(--color-cyan)',
      text: 'Lack of clarity in navigating to modern methodologies requires additional knowledge to match skills',
      status: 'Open',
    },
    {
      id: '2',
      author: 'Arif Brata',
      authorInitials: 'AB',
      authorColor: 'var(--color-primary)',
      text: 'A Final Thought on UI Heuristic: Actually, Matters on another design. Product B is an extra point',
      status: 'Resolved',
    },
  ],

  discussions: [
    {
      id: '1',
      author: 'Ricky Bai',
      authorInitials: 'RB',
      authorColor: 'var(--color-amber)',
      text: 'General sentences are confusing',
      timestamp: '2 days ago',
      replies: 3,
      tag: 'Assigned',
    },
    {
      id: '2',
      author: 'Magus Fikri',
      authorInitials: 'MF',
      authorColor: 'var(--color-primary)',
      text: 'Remember, not ideas',
      timestamp: '3 days ago',
      replies: 1,
      tag: null,
    },
    {
      id: '3',
      author: 'Rachun Fikri',
      authorInitials: 'RF',
      authorColor: 'var(--color-magenta)',
      text: "on mainboard page, let's add content on \"Interaction Design\"",
      timestamp: '5 days ago',
      replies: 0,
      tag: null,
    },
    {
      id: '4',
      author: 'Adit Irwan',
      authorInitials: 'AI',
      authorColor: 'var(--color-cyan)',
      text: "I'll given a video explanation on the image",
      timestamp: '1 week ago',
      replies: 2,
      tag: null,
    },
  ],

  assignees: [
    { name: 'All Assignees', count: 21 },
    { name: 'In Progress', count: 8 },
    { name: 'Completed', count: 10 },
    { name: 'Not Started', count: 3 },
  ],
};

// --- Course Editor module ---

export const courseEditorData = {
  header: {
    editedDate: 'Edited 21 Juni 2023',
    breadcrumb: 'General Knowledge... / ',
    docTitle: 'To be a Excellent Design',
    collaborators: [
      { initials: 'AB', color: 'var(--color-primary)' },
      { initials: 'AI', color: 'var(--color-cyan)' },
      { initials: 'FD', color: 'var(--color-magenta)' },
    ],
  },

  pages: [
    {
      id: 'page-1',
      title: 'Design Introduction',
      chapters: 2,
      active: false,
      children: [
        { id: 'ch-1', title: 'Component of Design', active: false },
        { id: 'ch-2', title: 'Style Directions Samples', active: true },
      ],
    },
  ],

  thumbnailColor: 'var(--color-primary-light)',

  content: {
    title: 'Style Directions Samples',
    subtitle: 'Recap style direction according to standard execution',
    paragraphs: [
      'Crafting a style direction is an essential aspect of design and branding that demands careful consideration and meticulous planning. At its core, this directive should be a mirror reflecting the aspirations and objectives of your brand or application. It encapsulates the very essence of your entity, conveying its purpose, identity, and values to your audience.',
      'A successful style direction goes beyond mere self-expression; it must harmonize with the needs and preferences of your users. In a user-centric digital landscape, understanding your audience is paramount. By taking into account their tastes, behaviors, and expectations, you can tailor the aesthetics and functionality of your interface to cater to their desires effectively.',
      'Moreover, the art of blending aesthetics with functionality is central to a style direction\'s success. A visually appealing interface that lacks usability can deter users, while an overly functional but visually unappealing one may fail to capture their attention.',
    ],
  },

  aiMenuItems: [
    { group: 'Write with AI', items: ['Continue writing', 'Improve writing', 'Fix Spelling and grammar', 'Make shorter', 'Make longer', 'Change tone'] },
    { group: null, items: ['Simplify'] },
    { group: 'Generate selection', items: ['Summarize', 'Translate'] },
  ],

  blockTypes: {
    media: [
      { icon: 'Image', label: 'Image' },
      { icon: 'Video', label: 'Video' },
      { icon: 'File', label: 'File' },
      { icon: 'Figma', label: 'Figma' },
      { icon: 'HardDrive', label: 'Google Drive' },
      { icon: 'FileText', label: 'Google Doc' },
      { icon: 'Code', label: 'Embed' },
    ],
    text: [
      { icon: 'Heading1', label: 'Heading 1' },
      { icon: 'Heading2', label: 'Heading 2' },
      { icon: 'Heading3', label: 'Heading 3' },
      { icon: 'Heading4', label: 'Heading 4' },
      { icon: 'Heading5', label: 'Heading 5' },
      { icon: 'List', label: 'Bulleted List' },
      { icon: 'ListOrdered', label: 'Number List' },
      { icon: 'Quote', label: 'Quote' },
      { icon: 'Video', label: 'Video' },
    ],
  },

  versionHistory: {
    entries: [
      { author: 'Pargi', initials: 'P', color: 'var(--color-amber)', action: 'Edited', title: 'Style Directions Sa...', time: '12:09 PM', description: 'Recap style direction according to standard execution.' },
      { author: 'Bogus', initials: 'B', color: 'var(--color-magenta)', action: 'Edited', title: 'Style Directions S...', time: '11:14 AM', description: 'This style direction should reflect your brand or application\'s goals, while...' },
      { author: 'Peyoto', initials: 'PY', color: 'var(--color-cyan)', action: 'Edited', title: 'Style Directions S...', time: '10:45 PM', description: 'The style direction for a UI/UX (User Interface/ User Experience) designer is crucial to creat...' },
      { author: 'Raihan', initials: 'R', color: 'var(--color-green)', action: 'Edited', title: 'Style Directions...', time: '10:12 AM', description: null },
    ],
    historyVersions: 3,
  },
};

// --- Learning Path Wizard module ---

export const learningPathData = {
  steps: [
    { number: 1, title: 'Learning Path Overview', next: 'Add Content' },
    { number: 2, title: 'Add Content', next: 'Assign Learners' },
    { number: 3, title: 'Assign Learners', next: 'Completion' },
    { number: 4, title: 'Completion', next: null },
  ],

  overview: {
    thumbnailColor: 'var(--color-amber)',
    fields: [
      { icon: 'Layers', label: 'Category', value: 'Empty' },
      { icon: 'Clock', label: 'Estimate duration', value: 'Empty' },
      { icon: 'User', label: 'Trainer', value: 'Empty' },
      { icon: 'Globe', label: 'Language', value: 'Empty' },
    ],
  },

  thumbnailGallery: [
    { id: 'tg1', color: 'linear-gradient(135deg, #6466E9, #CA48A5)' },
    { id: 'tg2', color: 'linear-gradient(135deg, #F3B33E, #DC4838)' },
    { id: 'tg3', color: 'linear-gradient(135deg, #64D990, #57A9DC)' },
    { id: 'tg4', color: 'linear-gradient(135deg, #CA48A5, #6466E9)' },
    { id: 'tg5', color: 'linear-gradient(135deg, #57A9DC, #6466E9)' },
    { id: 'tg6', color: 'linear-gradient(135deg, #DC4838, #F3B33E)' },
    { id: 'tg7', color: 'linear-gradient(135deg, #FFE600, #64D990)' },
    { id: 'tg8', color: 'linear-gradient(135deg, #6466E9, #57A9DC)' },
  ],

  contentLibrary: [
    {
      id: 'folder-1', name: 'Share with me', type: 'folder' as const,
      children: [
        { id: 'lib-1', name: 'UX Research Fundamentals', type: 'content' as const, description: 'Learn the basics of user experience research methods', status: 'Published' as const, chapters: '3 Chapters', date: 'updated 12 Sep 2023', color: 'var(--color-cyan)' },
        { id: 'lib-2', name: 'Wireframing Essentials', type: 'content' as const, description: 'Master wireframing tools and techniques', status: 'Draft' as const, chapters: '2 Chapters', date: 'updated 05 Sep 2023', color: 'var(--color-amber)' },
      ],
    },
    {
      id: 'folder-2', name: 'Figma Basic', type: 'folder' as const,
      children: [
        { id: 'lib-3', name: 'Figma Components & Variants', type: 'content' as const, description: 'Build reusable component systems in Figma', status: 'Published' as const, chapters: '5 Chapters', date: 'updated 28 Aug 2023', color: 'var(--color-primary)' },
        { id: 'lib-4', name: 'Auto Layout Mastery', type: 'content' as const, description: 'Responsive designs with auto layout in Figma', status: 'Published' as const, chapters: '4 Chapters', date: 'updated 20 Aug 2023', color: 'var(--color-green)' },
      ],
    },
    {
      id: 'folder-3', name: 'Fikri Studio', type: 'folder' as const,
      children: [
        { id: 'lib-5', name: 'Design Systems at Scale', type: 'content' as const, description: 'Building and maintaining enterprise design systems', status: 'Published' as const, chapters: '6 Chapters', date: 'updated 15 Aug 2023', color: 'var(--color-magenta)' },
        { id: 'lib-6', name: 'Motion Design Principles', type: 'content' as const, description: 'Create meaningful animations for digital products', status: 'Draft' as const, chapters: '3 Chapters', date: 'updated 01 Aug 2023', color: 'var(--color-red)' },
      ],
    },
    {
      id: 'folder-4', name: 'Folder LMS', type: 'folder' as const,
      children: [
        { id: 'lib-7', name: 'Accessibility Guidelines', type: 'content' as const, description: 'WCAG compliance and accessible design patterns', status: 'Published' as const, chapters: '4 Chapters', date: 'updated 25 Jul 2023', color: 'var(--color-cyan)' },
      ],
    },
  ],

  contentStages: [
    {
      id: 'stage-junior',
      name: 'Junior',
      items: [
        { id: 'c1', title: 'Comprehensibility Margin and padding', description: 'Enhance button accessibility for improved user interface', status: 'Published', chapters: '4 Chapters', date: 'updated 21 Aug 2023', color: 'var(--color-red)' },
        { id: 'c2', title: 'Good Space to design element card', description: 'Learn how to create visually appealing element cards', status: 'Draft', chapters: '3 Chapters', date: 'updated 18 Aug 2023', color: 'var(--color-amber)' },
        { id: 'c3', title: 'Creating More Attractive Designs', description: 'In this course, you will learn the principles and techniques behind creating more attractive designs', status: 'Published', chapters: '2 Chapters', date: 'updated 15 Aug 2023', color: 'var(--color-primary)' },
        { id: 'c4', title: 'How to branding clean design', description: 'Not all understanding of building a design and the illustrated plan is clear', status: 'Draft', chapters: '5 Chapters', date: 'updated 10 Aug 2023', color: 'var(--color-green)' },
      ],
    },
    {
      id: 'stage-intermediate',
      name: 'Intermediate',
      items: [
        { id: 'c5', title: 'How to branding clean design', description: 'Test your understanding of System design principles and terminology in this interactive quiz for the course', status: 'Published', chapters: '3 Chapters', date: 'updated 05 Sep 2023', color: 'var(--color-cyan)' },
        { id: 'c6', title: 'Understand the Basics of Layout and Spacing', description: 'In this course, you\'ll delve into the fundamental principles of layout and spacing in design', status: 'Published', chapters: '4 Chapters', date: 'updated 01 Sep 2023', color: 'var(--color-magenta)' },
        { id: 'c7', title: 'Mobile & Desktop Directions', description: 'Learn responsive design patterns for mobile and desktop platforms', status: 'Draft', chapters: '3 Chapters', date: 'updated 28 Aug 2023', color: 'var(--color-amber)' },
        { id: 'c8', title: 'Design Screen Pattern', description: 'Master common screen patterns used in modern applications', status: 'Published', chapters: '2 Chapters', date: 'updated 25 Aug 2023', color: 'var(--color-red)' },
      ],
    },
  ],

  learners: [
    { id: 'l1', name: 'Annette Black', initials: 'AB', color: 'var(--color-primary)' },
    { id: 'l2', name: 'Cameron Williamson', initials: 'CW', color: 'var(--color-amber)' },
    { id: 'l3', name: 'Brooklyn Simmons', initials: 'BS', color: 'var(--color-magenta)' },
    { id: 'l4', name: 'Leslie Alexander', initials: 'LA', color: 'var(--color-cyan)' },
    { id: 'l5', name: 'Aron Ronald', initials: 'AR', color: 'var(--color-red)' },
    { id: 'l6', name: 'Savanna Nguyen', initials: 'SN', color: 'var(--color-green)' },
    { id: 'l7', name: 'Kathryn Murphy', initials: 'KM', color: 'var(--color-primary)' },
    { id: 'l8', name: 'Eleanor Pena', initials: 'EP', color: 'var(--color-amber)' },
    { id: 'l9', name: 'Darrell Steward', initials: 'DS', color: 'var(--color-magenta)' },
    { id: 'l10', name: 'Marvin Mckn', initials: 'MM', color: 'var(--color-cyan)' },
    { id: 'l11', name: 'Courtney Henry', initials: 'CH', color: 'var(--color-red)' },
    { id: 'l12', name: 'Floyd Miles', initials: 'FM', color: 'var(--color-green)' },
    { id: 'l13', name: 'Devon Ellis', initials: 'DE', color: 'var(--color-primary)' },
    { id: 'l14', name: 'Toby Franklin', initials: 'TF', color: 'var(--color-amber)' },
    { id: 'l15', name: 'Maisy Head', initials: 'MH', color: 'var(--color-magenta)' },
    { id: 'l16', name: 'Steven Ellis', initials: 'SE', color: 'var(--color-cyan)' },
    { id: 'l17', name: 'Robyn Trench', initials: 'RT', color: 'var(--color-red)' },
    { id: 'l18', name: 'Clarke Gate', initials: 'CG', color: 'var(--color-green)' },
  ],

  completionCards: [
    { id: 'certificate', icon: 'Award', title: 'Certificate', description: 'Certificates validate learning completion and achievements.', expandable: true },
    { id: 're-enrollment', icon: 'RefreshCw', title: 'Re-Enrollment', description: 'Automate user reassignment for smoother learning management.', expandable: true },
    { id: 'gamification', icon: 'Trophy', title: 'Gamification', description: 'Provide incentive points for active participation, increasing learner.', expandable: true },
    { id: 'review', icon: 'MessageCircle', title: 'Learning Path Review', description: 'Empower learners to review and give learning content feedback.', expandable: false },
  ],

  certificateFields: [
    { label: 'Reference Number', placeholder: 'Enter reference' },
    { label: 'Validity Period (Days)', placeholder: 'Period Number' },
    { label: 'Approved By', placeholder: 'Select approver' },
    { label: 'Button File', placeholder: 'Choose file for certificate' },
  ],
};

// --- Assignee Management module ---

export const assigneeData = {
  assignees: [
    { id: 'a1', name: 'Arif Brata', initials: 'AB', color: 'var(--color-primary)', startDate: '24 Aug 2023, 11:46 AM', dueDate: '16 Dec 2023, 09:00 AM', status: 'In Progress', statusColor: 'var(--color-primary)' },
    { id: 'a2', name: 'Ardhi Irwandi', initials: 'AI', color: 'var(--color-cyan)', startDate: '20 Sep 2023, 11:46 AM', dueDate: '16 Dec 2023, 09:00 AM', status: 'Completed', statusColor: 'var(--color-green)' },
    { id: 'a3', name: 'Aditya Putra', initials: 'AP', color: 'var(--color-magenta)', startDate: '01 Sep 2023, 11:46 AM', dueDate: '16 Oct 2023, 09:00 AM', status: 'Overdue', statusColor: 'var(--color-amber)' },
    { id: 'a4', name: 'Friza Dipa', initials: 'FD', color: 'var(--color-amber)', startDate: '15 Aug 2023, 11:46 AM', dueDate: '05 Nov 2023, 09:00 AM', status: 'In Progress', statusColor: 'var(--color-primary)' },
    { id: 'a5', name: 'Clara Rossell', initials: 'CR', color: 'var(--color-red)', startDate: '01 Oct 2023, 11:46 AM', dueDate: '10 Dec 2023, 09:00 AM', status: 'Not Started', statusColor: 'var(--color-text-tertiary)' },
    { id: 'a6', name: 'Darrell Howard', initials: 'DH', color: 'var(--color-green)', startDate: '17 Aug 2023, 11:46 AM', dueDate: '20 Sep 2023, 09:00 AM', status: 'Completed', statusColor: 'var(--color-green)' },
    { id: 'a7', name: 'Bayun Aji', initials: 'BA', color: 'var(--color-primary)', startDate: '03 Sep 2023, 11:46 AM', dueDate: '15 Nov 2023, 09:00 AM', status: 'In Progress', statusColor: 'var(--color-primary)' },
    { id: 'a8', name: 'Nassib Aji', initials: 'NA', color: 'var(--color-cyan)', startDate: '12 Oct 2023, 11:46 AM', dueDate: '22 Dec 2023, 09:00 AM', status: 'Not Started', statusColor: 'var(--color-text-tertiary)' },
  ],

  reminderMessage: 'The course instructor has assigned this course and asked you to have completed all the material learning.',
};

// --- Quiz Creator module ---

export const quizCreateData = {
  overview: {
    title: 'UI Design Fundamentals & Best Practice',
    thumbnailColor: 'var(--color-primary-light)',
    tags: ['Category', 'Fundamental', 'Design', 'Not logged'],
    questionCount: 'Common question',
    description: 'Unlock the secrets to crafting compelling and user-centric digital experiences with our "UI Design Fundamentals & Best Practice" quiz. This comprehensive quiz provides a comprehensive journey through the core principles and industry standards.',
  },

  settings: {
    questionMode: 'Randomize Question',
    score: 10,
    skipQuestions: false,
    externalLinks: false,
    threshold: 70,
    timerEnabled: false,
    timerMinutes: 30,
    reviewAfterActivity: true,
  },

  aiMethods: [
    { icon: 'FileText', label: 'Generate from text', description: 'Use AI to generate quiz questions and content based on textual input.' },
    { icon: 'Link2', label: 'Convert URL To quiz', description: 'Use AI to automatically convert content from a given URL into quiz questions.' },
    { icon: 'Upload', label: 'Upload a document', description: 'Upload a PDF or Word document that contains educational content for AI to generate.' },
  ],

  difficultyLevels: ['Beginner', 'Intermediate', 'Expert'],
};

export const quizEditorData = {
  quizTitle: 'UI Design Fundamentals & Best Practice',
  collaborators: [
    { initials: 'AB', color: 'var(--color-primary)' },
    { initials: 'MF', color: 'var(--color-magenta)' },
  ],

  questions: [
    { id: 'q1', number: 1, type: 'Multiple choice', text: 'What does UI stand for in the context of design?' },
    { id: 'q2', number: 2, type: 'Multiple choice', text: 'What aspect of UI de...' },
    { id: 'q3', number: 3, type: 'Multiple choice', text: 'Which is a principle...' },
    { id: 'q4', number: 4, type: 'Multiple choice', text: 'How do expert\'s refe...' },
    { id: 'q5', number: 5, type: 'Multiple choice', text: 'What best refers to ...' },
    { id: 'q6', number: 6, type: 'Fill in the blank', text: 'Why is maintaining...' },
    { id: 'q7', number: 7, type: 'Multiple choice', text: 'What is Style Directi...' },
    { id: 'q8', number: 8, type: 'Description', text: 'Result Answer' },
  ],

  currentQuestion: {
    id: 'q1',
    number: 1,
    type: 'Multiple choice',
    points: 4,
    text: 'What does UI stand for in the context of design?',
    answerTabs: ['Multiple answer', 'Answer with image', 'Randomize order'],
    options: [
      { id: 'o1', text: 'User Interaction', correct: false },
      { id: 'o2', text: 'Unique Information Design', correct: false },
      { id: 'o3', text: 'Universal Design', correct: false },
      { id: 'o4', text: 'Information Design', correct: true },
    ],
  },

  questionTypes: [
    'Multiple Choice',
    'Multiple Choose',
    'Sorting',
    'Fill in the blank',
    'Description',
    'Responses',
  ],
};

// --- Reports module ---

export const reportsData = {
  sidebarNav: [
    { label: 'Learning content', active: true },
    { label: 'Learner insights', active: false },
    { label: 'Quiz insights', active: false },
    { label: 'Assignment insights', active: false },
    { label: 'Course insights', active: false },
  ],

  quizzes: [
    { id: 'quiz-1', title: 'UI Design Fundamentals & Best Practice', icon: 'var(--color-primary)', learners: 21, dots: ['green','green','red','green','amber','green','green','red','green','green'] },
    { id: 'quiz-2', title: 'Figma 101 - Tips for using frames & design...', icon: 'var(--color-magenta)', learners: 15, dots: ['green','red','green','green','green','amber','red','green','green','green'] },
    { id: 'quiz-3', title: 'UX Evaluation: Enhancing User Experience...', icon: 'var(--color-amber)', learners: 18, dots: ['green','green','green','red','green','green','green','green','amber','red'] },
    { id: 'quiz-4', title: 'Color and Typography in UI Design', icon: 'var(--color-green)', learners: 12, dots: ['green','green','green','green','red','green','green','green','green','green'] },
    { id: 'quiz-5', title: 'Navigation and Information Structure in...', icon: 'var(--color-cyan)', learners: 9, dots: ['amber','green','green','green','green','red','green','green','green','green'] },
    { id: 'quiz-6', title: 'Latest Trends in UI/UX Design', icon: 'var(--color-red)', learners: 22, dots: ['green','green','red','green','green','green','amber','green','red','green'] },
    { id: 'quiz-7', title: 'User Testing and Research in UI Design', icon: 'var(--color-primary)', learners: 14, dots: ['green','green','green','green','green','green','green','red','green','green'] },
    { id: 'quiz-8', title: 'Motion UI/UX: Challenges and Objectives...', icon: 'var(--color-magenta)', learners: 16, dots: ['green','red','green','amber','green','green','green','green','green','red'] },
  ],

  quizDetail: {
    title: 'UI Design Fundamentals & Best Practice',
    totalLearners: 21,
    totalQuestions: 20,
    stats: { score: 52, completion: 100, questions: 20, avgTime: '0h:25' },
    alert: '1 Question needs a review for Percentage scoring!',
  },

  questionBreakdown: [
    { id: 'bq1', number: 1, total: 20, text: 'What does UI stand for in the context of design?', options: [
      { text: 'User Interaction', pct: 15 },
      { text: 'Unique Information Design', pct: 10 },
      { text: 'Universal Design', pct: 5 },
      { text: 'Information Design', pct: 70, correct: true },
    ]},
  ],

  learnerMatrix: [
    { id: 'lm1', name: 'Arif Brata', initials: 'AB', color: 'var(--color-primary)', score: '85%', dots: ['green','green','green','red','green','green','green','green','green','green','green','red','green','green','green','green','green','green','green','green'] },
    { id: 'lm2', name: 'Baguio Full', initials: 'BF', color: 'var(--color-magenta)', score: '72%', dots: ['green','green','red','green','green','red','green','green','green','green','green','green','green','red','green','green','green','green','green','green'] },
    { id: 'lm3', name: 'Reymond', initials: 'RE', color: 'var(--color-amber)', score: '90%', dots: ['green','green','green','green','green','green','green','green','red','green','green','green','green','green','green','green','green','green','green','green'] },
    { id: 'lm4', name: 'Beni Kurniawan', initials: 'BK', color: 'var(--color-green)', score: '68%', dots: ['green','red','green','green','green','green','red','green','green','green','green','green','red','green','green','green','green','red','green','green'] },
    { id: 'lm5', name: 'Darrel Steward', initials: 'DS', color: 'var(--color-cyan)', score: '55%', dots: ['green','red','red','green','red','green','green','red','green','green','red','green','green','green','green','red','green','green','red','green'] },
    { id: 'lm6', name: 'Diego Prado', initials: 'DP', color: 'var(--color-red)', score: '78%', dots: ['green','green','green','green','red','green','green','green','green','green','green','green','green','red','green','green','green','green','green','green'] },
  ],

  aiReview: {
    title: 'Downvote 01',
    description: 'AI smart about the quiz items',
    suggestions: [
      'Suggested actions that users can get points...',
      'Review question #4 for ambiguity',
    ],
  },

  individualResult: {
    learnerName: 'Arif Brata',
    learnerInitials: 'AB',
    learnerColor: 'var(--color-primary)',
    quizTitle: 'UI Design Fundamentals & Best Practice',
    totalQuestions: 20,
    dots: ['green','green','green','red','green','green','green','green','green','green','green','red','green','green','green','green','green','green','green','green'],
    answers: [
      { number: 1, text: 'What does UI stand for in the context of design?', learnerAnswer: 'Information Design', correct: true },
      { number: 2, text: 'Which aspect of UI design involves choosing colors, typography, and creating the digital interfaces?', learnerAnswer: 'Visual Design', correct: true },
      { number: 3, text: 'What does UI stand for in the context of design?', learnerAnswer: 'User Interaction', correct: false },
    ],
  },
};

// --- Learner Home module ---

export const learnerHomeData = {
  greeting: {
    name: 'Adit',
    emoji: '😊',
    subtitle: 'Welcome to Trenning, check your priority learning.',
  },

  featureBanner: {
    badge: 'NEW',
    title: 'Feature Discovery',
    description: 'We\'ve added a new feature in "Feature Discovery" tool to explore this material problem clue.',
    ctaText: 'Set up',
  },

  inProgress: [
    { id: 'lc1', title: 'Mastering UI/UX Design: A Guide...', thumbnailColor: 'var(--color-primary-light)', progress: 65, tag: 'UI/UX', editedAgo: 'Edited 2h ago' },
    { id: 'lc2', title: 'Creating Engaging, Impactful Jour...', thumbnailColor: '#D1C4E9', progress: 40, tag: 'Design', editedAgo: 'Edited 5h ago' },
    { id: 'lc3', title: 'Design System Fundamentals', thumbnailColor: '#FFE0B2', progress: 20, tag: 'System', editedAgo: 'Edited 1d ago' },
  ],

  newEnrollment: [
    { id: 'ne1', title: 'Trenning Learning Engagement Through Thoughtful UI/UX', thumbnailColor: '#C8E6C9', tag: 'UI/UX', certification: true },
    { id: 'ne2', title: 'UX 101 - for Beginner to be great and good Designer', thumbnailColor: '#B3E5FC', tag: 'Beginner', certification: true },
    { id: 'ne3', title: 'UI Design for Impactful Experiences', thumbnailColor: '#F8BBD0', tag: 'Design', certification: false },
    { id: 'ne4', title: 'Advanced Prototyping Techniques', thumbnailColor: '#FFE0B2', tag: 'Advanced', certification: true },
  ],
};

// --- Learner Course module ---

export const learnerCourseData = {
  detail: {
    breadcrumb: [
      { label: 'My Learning', href: '/learner' },
      { label: 'How to Become a Great UI/UX Designer', href: null },
    ],
    title: 'Heuristics: 10 Usability Principles To improve UI Design',
    category: 'UI/UX Design',
    categoryColor: 'var(--color-primary)',
    author: 'Robiya Fikri',
    authorInitials: 'RF',
    authorColor: 'var(--color-magenta)',
    date: 'Last Updated Sep 2023',
    thumbnailColor: 'var(--color-primary-light)',
    description: 'Discover the foundations of User Interface and User Experience design, equipping yourself with essential knowledge, tools, and methodologies to create seamless and user-friendly digital experiences.',
    chapters: [
      { id: 'lch-1', title: 'Step by Step Usability Principles', sections: 3, expanded: true, items: [
        { id: 'lci-1', title: 'Introduction to Heuristics', chapters: 1 },
        { id: 'lci-2', title: 'Visibility of System Status', chapters: 2 },
        { id: 'lci-3', title: 'Match Between System and Real World', chapters: 1 },
      ]},
    ],
    stats: { duration: '2h 30min', chapters: 10, learners: 245 },
  },

  viewer: {
    courseTitle: 'Heuristics: 10 Usability Principles To improve UI Design',
    currentSection: 'Section 1',
    currentChapter: 'Chapter 1 of 5',
    lessonTitle: 'Create UserFlow and sitemap',
    lessonContent: [
      'UserFlows and Sitemaps are just type of Information Architecture, which is very commonly used in the area.',
      'What is a UserFlow?',
      'A userflow refers to a diagram that shows the step-by-step journey of a user through a website, application, or digital product. It visualizes the path a user takes from their entry point to achieve a specific goal or complete a task.',
      'There is a typical example of a user flow: map/list we created. userflows illustrate the paths, interactions, and decisions that users encounter. They help designers and developers understand how users will navigate through a product, making it easier to identify potential pain points and optimize the user journey.',
    ],
  },

  aiPrompts: [
    'Explain the key concepts in this lesson',
    'Summarize this chapter in bullet points',
    'What are the practical applications?',
    'Give me quiz questions about this topic',
    'Compare this with industry best practices',
  ],

  chatMessages: [
    { id: 'm1', role: 'assistant' as const, text: 'Hi! Ripon, your humble AI assistant. I can help you understand the course material. What would you like to know?' },
    { id: 'm2', role: 'user' as const, text: 'What are the key principles of creating a good user flow?' },
    { id: 'm3', role: 'assistant' as const, text: 'Great question! The key principles of creating a good user flow include:\n\n1. **Clear Entry Points** - Users should easily understand where to start\n2. **Logical Progression** - Steps should follow a natural order\n3. **Minimal Friction** - Remove unnecessary steps\n4. **Error Prevention** - Guide users away from mistakes\n5. **Feedback** - Confirm actions and progress' },
  ],

  reportIssueTypes: [
    'Incorrect Content',
    'Typographical and Language Issues',
    'Software Issues',
    'Other',
  ],

  completion: {
    courseName: 'Heuristics: 10 Usability Principles for UI Design',
    certificateFile: 'E-Certificate_Aditya_Irawan.pdf',
    certificateSize: '3.2mb',
  },
};

// --- Learner Quiz module ---

export const learnerQuizData = {
  quizTitle: 'Design Mastery Hub: Unleashing the Power of UI/UX',
  totalQuestions: 20,

  questions: [
    {
      id: 'tq1', number: 1, type: 'mcq-text',
      text: 'What does UI stand for in the context of design?',
      options: [
        { id: 'a1', text: 'User Interaction', selected: false },
        { id: 'a2', text: 'Universal Interface', selected: false },
        { id: 'a3', text: 'User Interface', selected: false },
        { id: 'a4', text: 'Unified Integration', selected: false },
      ],
    },
    {
      id: 'tq2', number: 2, type: 'mcq-text',
      text: 'Which principle emphasizes consistency in UI design?',
      options: [
        { id: 'b1', text: 'Flexibility and efficiency', selected: false },
        { id: 'b2', text: 'Consistency and standards', selected: false },
        { id: 'b3', text: 'Error prevention', selected: false },
        { id: 'b4', text: 'Recognition over recall', selected: false },
      ],
    },
    {
      id: 'tq3', number: 3, type: 'mcq-text',
      text: 'What is the primary goal of usability testing?',
      options: [
        { id: 'c1', text: 'To find visual bugs', selected: false },
        { id: 'c2', text: 'To evaluate user experience', selected: false },
        { id: 'c3', text: 'To test server performance', selected: false },
        { id: 'c4', text: 'To validate code quality', selected: false },
      ],
    },
    {
      id: 'tq4', number: 4, type: 'mcq-image',
      text: 'Which of the following is included in serif typefaces?',
      options: [
        { id: 'd1', text: 'Playfair Display', color: 'var(--color-text-primary)', selected: false },
        { id: 'd2', text: 'DM Serif Display', color: 'var(--color-text-primary)', selected: false },
        { id: 'd3', text: 'Sweetie Sans', color: 'var(--color-text-primary)', selected: false },
        { id: 'd4', text: 'Red Hat Display', color: 'var(--color-text-primary)', selected: false },
        { id: 'd5', text: 'Spartan/metro', color: 'var(--color-text-primary)', selected: false },
        { id: 'd6', text: 'Abril Fatface', color: 'var(--color-text-primary)', selected: false },
      ],
    },
    {
      id: 'tq5', number: 5, type: 'mcq-text',
      text: 'Why is maintaining consistency important in UI design?',
      options: [
        { id: 'e1', text: 'It makes the design more complex', selected: false },
        { id: 'e2', text: 'Consistency enhances usability consistently', selected: false },
        { id: 'e3', text: 'Consistency is unnecessary', selected: false },
        { id: 'e4', text: 'It slows down development', selected: false },
      ],
    },
  ],

  progressDots: [
    'answered','answered','answered','current','unanswered','unanswered','unanswered','unanswered','unanswered','unanswered',
    'unanswered','unanswered','unanswered','unanswered','unanswered','unanswered','unanswered','unanswered','unanswered','unanswered',
  ],

  navigation: {
    allQuestions: 20,
    answered: 3,
    notAnswered: 16,
    notSure: 1,
  },

  submitSummary: {
    answered: 15,
    skipped: 6,
    notSure: 5,
    donutSegments: [
      { label: 'Answered', value: 15, color: 'var(--color-primary)' },
      { label: 'Skipped', value: 6, color: 'var(--color-amber)' },
      { label: 'Not Sure', value: 5, color: 'var(--color-text-tertiary)' },
    ],
  },

  result: {
    passed: true,
    correctCount: 15,
    totalQuestions: 20,
    totalScore: 140,
    scoreUnit: 'Points',
    time: '19m 45s',
    accuracy: 75,
    quizTitle: 'UI Design Fundamentals & Best Practice',
  },

  review: {
    quizTitle: 'UI Design Fundamentals & Best Practice',
    totalQuestions: 20,
    score: 140,
    accuracy: 85,
    betterThan: 85,
    answerTypes: [
      { type: 'Multiple', icon: '●', correct: 10, wrong: 3, total: 13 },
      { type: 'Drag and drop', icon: '⟷', correct: 3, wrong: 1, total: 4 },
      { type: 'Fill in the blank', icon: '▢', correct: 2, wrong: 1, total: 3 },
    ],
    answers: [
      { number: 1, text: 'What does UI stand for in the context of design?', userAnswer: 'User Interface', correct: true, type: 'Multiple' },
      { number: 2, text: 'Which principle emphasizes consistency in UI design?', userAnswer: 'Consistency and standards', correct: true, type: 'Multiple' },
      { number: 3, text: 'What is the primary goal of usability testing?', userAnswer: 'To find visual bugs', correct: false, correctAnswer: 'To evaluate user experience', type: 'Multiple' },
      { number: 4, text: 'Which of the following is included in serif typefaces?', userAnswer: 'Playfair Display', correct: true, type: 'Multiple' },
      { number: 5, text: 'Why is maintaining consistency important in UI design?', userAnswer: 'Consistency enhances usability consistently', correct: true, type: 'Multiple' },
    ],
  },
};

// --- Search AI module ---

export const searchAIData = {
  filters: ['Sort by', 'All contents', 'Community', 'Date'],

  results: [
    { id: 'sr1', title: 'Crafting Experiences: The UI/UX Designer\'s Toolkit', type: 'Quiz', typeColor: 'var(--color-primary-dark)', description: 'Comprehensive toolkit covering essential design methodologies and frameworks.' },
    { id: 'sr2', title: 'The Blueprint: UI/UX Design Knowledge', type: 'Course', typeColor: 'var(--color-primary)', description: 'A structured learning path for understanding core UI/UX principles.' },
    { id: 'sr3', title: 'Beyond Aesthetics: Navigating UI/UX Principles', type: 'Course', typeColor: 'var(--color-primary)', description: 'Exploring deeper principles beyond surface-level design decisions.' },
    { id: 'sr4', title: 'The Design Nexus: A Comprehensive UI/UX...', type: 'Course', typeColor: 'var(--color-primary)', description: 'Comprehensive course covering the full spectrum of design.' },
    { id: 'sr5', title: 'Personalization in E-Learning: Tailoring UI/UX Experiences with LMS', type: 'Page', typeColor: 'var(--color-red)', description: 'Learn how to personalize learning management interfaces.' },
    { id: 'sr6', title: 'Intervention House: UI/UX Navigator\'s Knowledge Repository', type: 'Wiki', typeColor: 'var(--color-cyan)', description: 'A knowledge base for navigating complex design challenges.' },
    { id: 'sr7', title: 'Enhancing Learning Engagement Through Thoughtful UI/UX in LMS', type: 'Page', typeColor: 'var(--color-red)', description: 'Strategies for improving learner engagement through design.' },
  ],

  suggestions: [
    { id: 'sug1', title: 'Answers are based on learning', thumbnailColor: 'var(--color-primary-light)' },
    { id: 'sug2', title: 'It is an overall body document...', thumbnailColor: '#D1C4E9' },
    { id: 'sug3', title: 'You can\'t updates sharing info...', thumbnailColor: '#FFE0B2' },
  ],

  ragResponse: {
    text: 'An User Interface (UI) and User Experience (UX) design are crucial elements in the development of digital products and services. Here are some key aspects:\n\n1. **User Satisfaction**: Well designed UI/UX leads to higher user satisfaction, as users can easily navigate and interact with digital products.\n\n2. **Usability**: The usability aspect focuses on making products intuitive and efficient to use.\n\n3. **Accessibility**: Ensuring that digital products are accessible to all users, including those with disabilities.\n\n4. **Visual Hierarchy**: Creating a clear visual hierarchy helps users understand the importance and relationship of elements.\n\n5. **Competitive Advantage**: Superior UI/UX can set your product apart from competitors in an increasingly saturated digital market.',
    source: {
      title: 'Heuristics: 10 Usability Principles to improve UI Design',
      type: 'Course',
      typeColor: 'var(--color-primary)',
    },
  },
};

// --- Projects module ---

export const projectsData = {
  projects: [
    {
      id: 'proj-1',
      name: 'UI/UX Design Fundamentals',
      description: 'Comprehensive design training program covering UI/UX principles, tools, and methodologies for the product team.',
      thumbnailColor: 'linear-gradient(135deg, #6466E9, #CA48A5)',
      status: 'Active' as const,
      memberCount: 24,
      lastUpdated: '2 hours ago',
      progress: 72,
      moduleCounts: { courses: 8, docs: 12, assessments: 5, mentors: 2, peerReviews: 3, simulations: 1 },
      recentActivity: [
        { action: 'Course published', item: 'Advanced Figma Prototyping', time: '2h ago', user: 'Ricky F.' },
        { action: 'Assessment completed', item: 'Design Principles Quiz', time: '5h ago', user: 'Annette B.' },
      ],
    },
    {
      id: 'proj-2',
      name: 'Sales Onboarding Q1 2024',
      description: 'New hire onboarding program for the sales department including product knowledge, CRM training, and pitch workshops.',
      thumbnailColor: 'linear-gradient(135deg, #F3B33E, #DC4838)',
      status: 'Active' as const,
      memberCount: 42,
      lastUpdated: '1 day ago',
      progress: 45,
      moduleCounts: { courses: 12, docs: 8, assessments: 10, mentors: 3, peerReviews: 6, simulations: 4 },
      recentActivity: [
        { action: 'New learner enrolled', item: 'Devon Ellis', time: '1d ago', user: 'System' },
        { action: 'Peer review scheduled', item: 'Sales Pitch Review', time: '2d ago', user: 'Kathryn M.' },
      ],
    },
    {
      id: 'proj-3',
      name: 'Engineering Best Practices',
      description: 'Code quality, architecture patterns, and development workflow training for the engineering organization.',
      thumbnailColor: 'linear-gradient(135deg, #64D990, #57A9DC)',
      status: 'Active' as const,
      memberCount: 56,
      lastUpdated: '3 days ago',
      progress: 88,
      moduleCounts: { courses: 15, docs: 25, assessments: 8, mentors: 4, peerReviews: 2, simulations: 6 },
      recentActivity: [
        { action: 'Document uploaded', item: 'API Design Guidelines v3', time: '3d ago', user: 'Floyd M.' },
      ],
    },
    {
      id: 'proj-4',
      name: 'Compliance & Safety Training',
      description: 'Mandatory compliance training covering data privacy, workplace safety, and regulatory requirements.',
      thumbnailColor: 'linear-gradient(135deg, #DC4838, #CA48A5)',
      status: 'Draft' as const,
      memberCount: 0,
      lastUpdated: '1 week ago',
      progress: 15,
      moduleCounts: { courses: 3, docs: 5, assessments: 2, mentors: 0, peerReviews: 0, simulations: 0 },
      recentActivity: [],
    },
    {
      id: 'proj-5',
      name: 'Leadership Development Program',
      description: 'Executive leadership skills development including communication, strategy, and team management.',
      thumbnailColor: 'linear-gradient(135deg, #57A9DC, #6466E9)',
      status: 'Archived' as const,
      memberCount: 18,
      lastUpdated: '2 months ago',
      progress: 100,
      moduleCounts: { courses: 6, docs: 4, assessments: 3, mentors: 1, peerReviews: 4, simulations: 2 },
      recentActivity: [],
    },
  ],

  collaborators: [
    { id: 'collab-1', name: 'Ricky Fischer', initials: 'RF', color: 'var(--color-yellow)', email: 'ricky@trenning.com', role: 'Owner' as const },
    { id: 'collab-2', name: 'Annette Black', initials: 'AB', color: 'var(--color-primary)', email: 'annette@trenning.com', role: 'Admin' as const },
    { id: 'collab-3', name: 'Cameron Williamson', initials: 'CW', color: 'var(--color-amber)', email: 'cameron@trenning.com', role: 'Editor' as const },
    { id: 'collab-4', name: 'Brooklyn Simmons', initials: 'BS', color: 'var(--color-magenta)', email: 'brooklyn@trenning.com', role: 'Editor' as const },
    { id: 'collab-5', name: 'Leslie Alexander', initials: 'LA', color: 'var(--color-cyan)', email: 'leslie@trenning.com', role: 'Viewer' as const },
  ],

  moduleActivitySummary: {
    coursesInProgress: 12,
    assessmentsPending: 5,
    peerReviewsScheduled: 3,
    mentorSessionsActive: 2,
    simulationsDeployed: 4,
  },

  recentActivity: [
    { id: 'ra-1', action: 'published', type: 'Course', item: 'Advanced Figma Prototyping', project: 'UI/UX Design Fundamentals', user: 'Ricky F.', time: '2 hours ago', color: 'var(--color-green)' },
    { id: 'ra-2', action: 'completed', type: 'Assessment', item: 'Design Principles Quiz', project: 'UI/UX Design Fundamentals', user: 'Annette B.', time: '5 hours ago', color: 'var(--color-primary)' },
    { id: 'ra-3', action: 'enrolled', type: 'Learner', item: 'Devon Ellis', project: 'Sales Onboarding Q1 2024', user: 'System', time: '1 day ago', color: 'var(--color-amber)' },
    { id: 'ra-4', action: 'scheduled', type: 'Peer Review', item: 'Sales Pitch Review', project: 'Sales Onboarding Q1 2024', user: 'Kathryn M.', time: '2 days ago', color: 'var(--color-cyan)' },
    { id: 'ra-5', action: 'uploaded', type: 'Document', item: 'API Design Guidelines v3', project: 'Engineering Best Practices', user: 'Floyd M.', time: '3 days ago', color: 'var(--color-magenta)' },
    { id: 'ra-6', action: 'created', type: 'Simulation', item: 'Code Review Drill', project: 'Engineering Best Practices', user: 'Darrell S.', time: '4 days ago', color: 'var(--color-red)' },
  ],
};

// --- Profile & Account module ---

export const profileData = {
  user: {
    name: 'Ricky Fischer',
    email: 'ricky.fischer@trenning.com',
    initials: 'RF',
    color: 'var(--color-yellow)',
    role: 'Trainer / Admin',
    language: 'English',
    timezone: 'GMT +5:00 (Asia/Karachi)',
    joinedDate: 'Jan 15, 2023',
  },

  team: {
    name: 'Trenning Academy',
    members: [
      { id: 'tm-1', name: 'Ricky Fischer', initials: 'RF', color: 'var(--color-yellow)', email: 'ricky@trenning.com', role: 'Owner' as const, lastActive: '2 hours ago' },
      { id: 'tm-2', name: 'Annette Black', initials: 'AB', color: 'var(--color-primary)', email: 'annette@trenning.com', role: 'Admin' as const, lastActive: '1 day ago' },
      { id: 'tm-3', name: 'Cameron Williamson', initials: 'CW', color: 'var(--color-amber)', email: 'cameron@trenning.com', role: 'Member' as const, lastActive: '3 days ago' },
      { id: 'tm-4', name: 'Brooklyn Simmons', initials: 'BS', color: 'var(--color-magenta)', email: 'brooklyn@trenning.com', role: 'Member' as const, lastActive: '1 week ago' },
      { id: 'tm-5', name: 'Floyd Miles', initials: 'FM', color: 'var(--color-green)', email: 'floyd@trenning.com', role: 'Member' as const, lastActive: '2 weeks ago' },
    ],
  },

  subscription: {
    plan: 'Professional',
    price: '$140',
    period: 'month',
    renewalDate: 'Apr 15, 2024',
    aiCredits: { used: 2450, total: 5000 },
    features: ['Unlimited courses', 'AI-powered content', 'Advanced analytics', 'Custom branding', 'Priority support'],
  },

  notifications: {
    email: true,
    courseUpdates: true,
    assessmentResults: true,
    teamActivity: false,
    marketing: false,
  },
};
