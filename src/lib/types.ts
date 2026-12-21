export type SkillSection = {
  id: string;
  title: string;
  items: string[];
};

export type ProfileContactItem = {
  id: string;
  label: string;
  value: string;
};

export type ResumeSection = {
  id: string;
  title: string;
  content: string;
};

export type Profile = {
  name: string;
  band: string;
  totalExperienceYears: number;
  collinsExperienceYears: number;
  role: string;
  summary: string;
  contactItems: ProfileContactItem[];
  topSkills: string[];
  skillSections: SkillSection[];
  growthAreas: string[];
  resumeSections: ResumeSection[];
};

export type SettingsData = {
  password: string;
  githubLink: string;
  companies: string[];
};

export type GoalTaskProgress = 25 | 50 | 75 | 100;

export type GoalTask = {
  id: string;
  title: string;
  progress: GoalTaskProgress;
};

export type GoalItem = {
  id: string;
  title: string;
  company: string;
  description: string;
  tasks: GoalTask[];
  createdAt: string;
};

export type AchievementItem = {
  id: string;
  company: string;
  note: string;
  certificate: string;
  createdAt: string;
};

export type LearningItem = {
  id: string;
  company: string;
  title: string;
  progress: GoalTaskProgress;
  createdAt: string;
};

export type WorkspaceRecordType =
  | "goal"
  | "goal-task"
  | "achievement"
  | "certificate"
  | "learning-record"
  | "project"
  | "recognition"
  | "document";

export type WorkspaceRecord = {
  id: string;
  type: WorkspaceRecordType;
  moduleSlug: string;
  title: string;
  description: string;
  status: string;
  tags: string[];
  createdAt: string;
};

export type SearchResult = {
  id: string;
  title: string;
  description: string;
  href: string;
  kind: "module" | "profile" | "record";
};

export type ActionState = {
  status: "idle" | "success" | "error";
  message: string;
};
