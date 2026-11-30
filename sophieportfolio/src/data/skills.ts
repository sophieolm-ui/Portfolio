export interface Skill {
  name: string
  tag: string
  description: string
  color: string
  short: string
}

export interface SkillCategory {
  id: string
  label: string
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'design',
    label: 'Design',
    skills: [
      { name: 'Figma', tag: 'Design tool', description: 'Interface & prototyping design', color: '#a259ff', short: 'Fg' },
      { name: 'Framer', tag: 'Prototyping', description: 'Interactive, code-backed prototypes', color: '#0055ff', short: 'Fr' },
      { name: 'SolidWorks', tag: 'CAD', description: '3D modeling for physical prototypes', color: '#cc0000', short: 'SW' },
    ],
  },
  {
    id: 'research',
    label: 'Research',
    skills: [
      { name: 'User Interviews', tag: 'Research method', description: 'Qualitative insight gathering', color: '#4f8a3a', short: 'Int' },
      { name: 'Usability Testing', tag: 'Research method', description: 'Task-based evaluation', color: '#3e7c9c', short: 'UT' },
      { name: 'Surveys', tag: 'Research method', description: 'Quantitative feedback at scale', color: '#f2617e', short: 'Sv' },
      { name: 'A/B Testing', tag: 'Research method', description: 'Comparative experiments', color: '#6f6d70', short: 'AB' },
      { name: 'f4', tag: 'Qualitative coding', description: 'Transcription & thematic coding of interviews', color: '#2a9d8f', short: 'f4' },
    ],
  },
  {
    id: 'behavior-science',
    label: 'Behavior Science',
    skills: [
      { name: 'Behavioral Design', tag: 'Psychology', description: 'Applying behavioral principles to interface decisions', color: '#9b5de5', short: 'BD' },
      { name: 'Cognitive Psychology', tag: 'Psychology', description: 'Mental models, heuristics & biases', color: '#f15bb5', short: 'Cg' },
      { name: 'Nudge Theory', tag: 'Psychology', description: 'Choice architecture & defaults', color: '#00bbf9', short: 'Nd' },
      { name: 'Habit Formation', tag: 'Psychology', description: 'Hooks, loops & behavior change', color: '#00c49a', short: 'Hb' },
    ],
  },
  {
    id: 'management',
    label: 'Management',
    skills: [
      { name: 'Roadmapping', tag: 'Strategy', description: 'Prioritization & planning', color: '#4f8a3a', short: 'Rd' },
      { name: 'Jira', tag: 'Project tool', description: 'Sprint & ticket tracking', color: '#0052cc', short: 'Ji' },
      { name: 'Stakeholder Comms', tag: 'Leadership', description: 'Cross-functional alignment', color: '#f2617e', short: 'Sh' },
      { name: 'OKRs', tag: 'Strategy', description: 'Goal-setting & measurement', color: '#3e7c9c', short: 'OK' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    skills: [
      { name: 'Miro', tag: 'Collaboration', description: 'Workshops & journey mapping', color: '#ffd02f', short: 'Mi' },
      { name: 'Notion', tag: 'Docs & planning', description: 'Specs, wikis & roadmaps', color: '#f5f4f2', short: 'No' },
      { name: 'Slack', tag: 'Collaboration', description: 'Team communication', color: '#e01e5a', short: 'Sl' },
      { name: 'GitHub', tag: 'Handoff', description: 'Design-to-dev collaboration', color: '#f5f4f2', short: 'Gh' },
    ],
  },
]

// Skills that only float in the draggable "Skill playground" canvas, without
// a home in any of the tabbed category grids above.
export const playgroundExtras: Skill[] = [
  { name: 'COM-B', tag: 'Behavior framework', description: 'Capability, Opportunity & Motivation model for behavior change', color: '#ff6b35', short: 'CB' },
  { name: 'ACT', tag: 'Behavior framework', description: 'Acceptance & commitment-based approach to behavior change', color: '#118ab2', short: 'AC' },
]
