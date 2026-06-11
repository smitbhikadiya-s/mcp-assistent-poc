import type {
  Goal,
  Task,
  ProgressEntry,
  LearningPath,
  MCPTool,
  MCPResource,
  MCPToolExecution,
} from "@/types";

// ─── Goals ────────────────────────────────────────────────────────────────────

export const MOCK_GOALS: Goal[] = [
  {
    id: "g1",
    title: "Master System Design",
    description:
      "Develop deep expertise in distributed systems, scalability patterns, and architecture decision records.",
    category: "career",
    status: "in_progress",
    priority: "high",
    progress: 68,
    targetDate: "2026-09-30",
    createdAt: "2026-01-15",
    updatedAt: "2026-06-08",
    tags: ["engineering", "architecture", "backend"],
    milestones: [
      { id: "m1", title: "Complete 50 LeetCode design questions", completed: true, dueDate: "2026-03-01" },
      { id: "m2", title: "Read Designing Data-Intensive Applications", completed: true, dueDate: "2026-04-15" },
      { id: "m3", title: "Build a distributed cache prototype", completed: false, dueDate: "2026-07-01" },
      { id: "m4", title: "Lead 2 system design reviews at work", completed: false, dueDate: "2026-09-01" },
    ],
  },
  {
    id: "g2",
    title: "Learn TypeScript & React Ecosystem",
    description:
      "Achieve senior-level proficiency in TypeScript, Next.js, and modern React patterns including Server Components.",
    category: "learning",
    status: "in_progress",
    priority: "high",
    progress: 82,
    targetDate: "2026-07-31",
    createdAt: "2026-01-10",
    updatedAt: "2026-06-09",
    tags: ["frontend", "typescript", "react", "nextjs"],
    milestones: [
      { id: "m5", title: "TypeScript handbook deep dive", completed: true, dueDate: "2026-02-15" },
      { id: "m6", title: "Build 3 full-stack Next.js projects", completed: true, dueDate: "2026-04-30" },
      { id: "m7", title: "Contribute to open source React library", completed: false, dueDate: "2026-07-15" },
    ],
  },
  {
    id: "g3",
    title: "Run a Half Marathon",
    description:
      "Train consistently to complete a 21km half marathon in under 2 hours 15 minutes.",
    category: "health",
    status: "in_progress",
    priority: "medium",
    progress: 45,
    targetDate: "2026-10-15",
    createdAt: "2026-02-01",
    updatedAt: "2026-06-07",
    tags: ["fitness", "running", "endurance"],
    milestones: [
      { id: "m8", title: "Run 5km consistently", completed: true, dueDate: "2026-03-15" },
      { id: "m9", title: "Complete 10km race", completed: true, dueDate: "2026-05-01" },
      { id: "m10", title: "Run 15km training run", completed: false, dueDate: "2026-08-01" },
      { id: "m11", title: "Complete half marathon", completed: false, dueDate: "2026-10-15" },
    ],
  },
  {
    id: "g4",
    title: "Build Emergency Fund",
    description:
      "Save 6 months of living expenses as a financial safety net in a high-yield savings account.",
    category: "finance",
    status: "in_progress",
    priority: "high",
    progress: 55,
    targetDate: "2026-12-31",
    createdAt: "2026-01-01",
    updatedAt: "2026-06-01",
    tags: ["savings", "finance", "security"],
    milestones: [
      { id: "m12", title: "Save first month of expenses", completed: true, dueDate: "2026-02-28" },
      { id: "m13", title: "Reach 3-month milestone", completed: false, dueDate: "2026-07-31" },
      { id: "m14", title: "Complete 6-month fund", completed: false, dueDate: "2026-12-31" },
    ],
  },
  {
    id: "g5",
    title: "Learn Spanish (B2 Level)",
    description:
      "Achieve conversational fluency in Spanish to B2 CEFR level through daily practice and immersion.",
    category: "personal",
    status: "in_progress",
    priority: "medium",
    progress: 30,
    targetDate: "2027-03-31",
    createdAt: "2026-03-01",
    updatedAt: "2026-06-05",
    tags: ["language", "spanish", "communication"],
    milestones: [
      { id: "m15", title: "Complete A1 course", completed: true, dueDate: "2026-05-31" },
      { id: "m16", title: "Complete A2 course", completed: false, dueDate: "2026-09-30" },
      { id: "m17", title: "Pass B1 exam", completed: false, dueDate: "2027-01-31" },
    ],
  },
  {
    id: "g6",
    title: "Publish Technical Blog",
    description:
      "Launch a technical blog and consistently publish high-quality posts about software engineering.",
    category: "career",
    status: "not_started",
    priority: "low",
    progress: 5,
    targetDate: "2026-08-31",
    createdAt: "2026-05-01",
    updatedAt: "2026-05-01",
    tags: ["writing", "blog", "personal-brand"],
    milestones: [
      { id: "m18", title: "Set up blog infrastructure", completed: false, dueDate: "2026-06-30" },
      { id: "m19", title: "Publish first 5 articles", completed: false, dueDate: "2026-08-31" },
    ],
  },
];

// ─── Tasks ────────────────────────────────────────────────────────────────────

export const MOCK_TASKS: Task[] = [
  {
    id: "t1",
    goalId: "g1",
    title: "Study consistent hashing algorithm",
    description: "Read and implement consistent hashing for distributed cache routing",
    status: "in_progress",
    priority: "high",
    dueDate: "2026-06-15",
    estimatedHours: 4,
    createdAt: "2026-06-08",
  },
  {
    id: "t2",
    goalId: "g1",
    title: "Design event-driven microservices diagram",
    description: "Create architecture diagram for a sample e-commerce event-driven system",
    status: "todo",
    priority: "medium",
    dueDate: "2026-06-20",
    estimatedHours: 6,
    createdAt: "2026-06-08",
  },
  {
    id: "t3",
    goalId: "g2",
    title: "Implement custom React hooks library",
    description: "Build and document a set of reusable custom hooks for common patterns",
    status: "done",
    priority: "high",
    dueDate: "2026-06-05",
    estimatedHours: 8,
    completedAt: "2026-06-04",
    createdAt: "2026-05-25",
  },
  {
    id: "t4",
    goalId: "g2",
    title: "Explore Next.js Server Actions",
    description: "Build a form-heavy feature using Server Actions and Zod validation",
    status: "in_progress",
    priority: "high",
    dueDate: "2026-06-18",
    estimatedHours: 5,
    createdAt: "2026-06-07",
  },
  {
    id: "t5",
    goalId: "g3",
    title: "Week 18 long run: 12km",
    description: "Steady pace long run, target 6:30/km",
    status: "todo",
    priority: "medium",
    dueDate: "2026-06-14",
    estimatedHours: 1,
    createdAt: "2026-06-10",
  },
  {
    id: "t6",
    goalId: "g4",
    title: "Set up automatic monthly transfer",
    description: "Configure auto-transfer of $500/month to high-yield savings",
    status: "done",
    priority: "high",
    dueDate: "2026-06-01",
    estimatedHours: 1,
    completedAt: "2026-05-31",
    createdAt: "2026-05-28",
  },
  {
    id: "t7",
    goalId: "g5",
    title: "Duolingo streak: 30 days",
    description: "Maintain daily Duolingo practice for 30 consecutive days",
    status: "in_progress",
    priority: "low",
    dueDate: "2026-06-30",
    estimatedHours: 15,
    createdAt: "2026-06-01",
  },
  {
    id: "t8",
    goalId: "g6",
    title: "Choose blog platform and domain",
    description: "Research and choose between Hashnode, Medium, and self-hosted Ghost",
    status: "todo",
    priority: "low",
    dueDate: "2026-06-25",
    estimatedHours: 2,
    createdAt: "2026-06-10",
  },
];

// ─── Progress History ─────────────────────────────────────────────────────────

export const MOCK_PROGRESS: ProgressEntry[] = [
  { goalId: "g1", date: "2026-01-31", progress: 10, notes: "Started with basics, read first 3 chapters of DDIA" },
  { goalId: "g1", date: "2026-02-28", progress: 22, notes: "Completed LeetCode design set 1, studied CAP theorem" },
  { goalId: "g1", date: "2026-03-31", progress: 35, notes: "Finished milestone 1, deep-dived into database indexing" },
  { goalId: "g1", date: "2026-04-30", progress: 48, notes: "Completed DDIA book, started microservices patterns" },
  { goalId: "g1", date: "2026-05-31", progress: 60, notes: "Led first design review, great feedback from team" },
  { goalId: "g1", date: "2026-06-08", progress: 68, notes: "Studying consensus algorithms and Raft protocol" },
  { goalId: "g2", date: "2026-01-31", progress: 30, notes: "TypeScript fundamentals complete, basic generics" },
  { goalId: "g2", date: "2026-02-28", progress: 45, notes: "Advanced TypeScript done, started Next.js 14" },
  { goalId: "g2", date: "2026-03-31", progress: 58, notes: "Built two Next.js projects, Server Components explored" },
  { goalId: "g2", date: "2026-04-30", progress: 70, notes: "3 projects done, explored TanStack Query and Zustand" },
  { goalId: "g2", date: "2026-05-31", progress: 78, notes: "Deep dive into performance optimization, React Server" },
  { goalId: "g2", date: "2026-06-09", progress: 82, notes: "Working on custom hooks library and open source contrib" },
  { goalId: "g3", date: "2026-02-28", progress: 10, notes: "First 5km run completed, starting C25K program" },
  { goalId: "g3", date: "2026-03-31", progress: 22, notes: "Running 3x/week consistently, 5km in 32 min" },
  { goalId: "g3", date: "2026-04-30", progress: 33, notes: "Completed 10km race in 58 minutes, great result" },
  { goalId: "g3", date: "2026-05-31", progress: 40, notes: "Building weekly mileage, added interval training" },
  { goalId: "g3", date: "2026-06-07", progress: 45, notes: "11km training run completed, feeling stronger" },
];

// ─── Learning Paths ───────────────────────────────────────────────────────────

export const MOCK_LEARNING_PATHS: LearningPath[] = [
  {
    goalId: "g1",
    goalTitle: "Master System Design",
    phase: "Advanced Distributed Systems",
    estimatedWeeks: 8,
    recommendation:
      "Focus on consensus algorithms and real-world case studies from Big Tech engineering blogs. Practice drawing system diagrams under time pressure.",
    resources: [
      {
        id: "r1",
        title: "Designing Data-Intensive Applications",
        type: "book",
        url: "https://dataintensive.net",
        duration: "40 hours",
        difficulty: "advanced",
        tags: ["databases", "distributed", "streaming"],
        rating: 4.9,
      },
      {
        id: "r2",
        title: "System Design Interview – Alex Xu",
        type: "book",
        url: "https://www.amazon.com/dp/B08CMF2CQF",
        duration: "20 hours",
        difficulty: "intermediate",
        tags: ["interviews", "architecture", "scalability"],
        rating: 4.7,
      },
      {
        id: "r3",
        title: "MIT 6.824: Distributed Systems",
        type: "course",
        url: "https://pdos.csail.mit.edu/6.824/",
        duration: "80 hours",
        difficulty: "advanced",
        tags: ["raft", "mapreduce", "consensus"],
        rating: 4.8,
      },
    ],
  },
  {
    goalId: "g2",
    goalTitle: "TypeScript & React Ecosystem",
    phase: "Expert Patterns & Open Source",
    estimatedWeeks: 4,
    recommendation:
      "Dive into React internals, contribute to a library you use daily. Write about what you learn to solidify knowledge.",
    resources: [
      {
        id: "r4",
        title: "Total TypeScript by Matt Pocock",
        type: "course",
        url: "https://www.totaltypescript.com",
        duration: "30 hours",
        difficulty: "advanced",
        tags: ["typescript", "generics", "type-safety"],
        rating: 4.9,
      },
      {
        id: "r5",
        title: "React Server Components Deep Dive",
        type: "article",
        url: "https://nextjs.org/docs/app/building-your-application/rendering",
        duration: "3 hours",
        difficulty: "advanced",
        tags: ["react", "server-components", "nextjs"],
        rating: 4.6,
      },
    ],
  },
];

// ─── MCP Tool Definitions ─────────────────────────────────────────────────────

export const MCP_TOOLS: MCPTool[] = [
  {
    name: "get_goals",
    description:
      "Fetches all goals or filters by category, status, or priority. Returns structured goal data with progress metrics.",
    inputSchema: {
      type: "object",
      properties: {
        category: { type: "string", enum: ["career", "health", "learning", "finance", "personal"] },
        status: { type: "string", enum: ["not_started", "in_progress", "completed", "paused"] },
        priority: { type: "string", enum: ["low", "medium", "high", "critical"] },
      },
    },
    category: "Goals",
    executionCount: 142,
    avgLatencyMs: 48,
  },
  {
    name: "get_goal_progress",
    description:
      "Retrieves the progress history for a specific goal, including timeline data and milestone completion status.",
    inputSchema: {
      type: "object",
      required: ["goalId"],
      properties: {
        goalId: { type: "string", description: "The unique identifier of the goal" },
        fromDate: { type: "string", format: "date", description: "Start date for history range" },
        toDate: { type: "string", format: "date", description: "End date for history range" },
      },
    },
    category: "Goals",
    executionCount: 98,
    avgLatencyMs: 35,
  },
  {
    name: "recommend_learning_path",
    description:
      "Generates a personalized learning path recommendation for a given goal based on current progress and skill level.",
    inputSchema: {
      type: "object",
      required: ["goalId"],
      properties: {
        goalId: { type: "string" },
        skillLevel: { type: "string", enum: ["beginner", "intermediate", "advanced"] },
        availableHoursPerWeek: { type: "number", minimum: 1, maximum: 40 },
      },
    },
    category: "Learning",
    executionCount: 67,
    avgLatencyMs: 112,
  },
  {
    name: "generate_weekly_plan",
    description:
      "Creates a structured weekly action plan with prioritized tasks across all active goals or a specific goal.",
    inputSchema: {
      type: "object",
      properties: {
        goalId: { type: "string", description: "Optional: scope plan to a specific goal" },
        weekStartDate: { type: "string", format: "date" },
        totalHours: { type: "number", minimum: 1, maximum: 40 },
      },
    },
    category: "Planning",
    executionCount: 54,
    avgLatencyMs: 89,
  },
  {
    name: "create_followup_task",
    description:
      "Creates a follow-up task for a goal based on AI recommendations or explicit user request with full metadata.",
    inputSchema: {
      type: "object",
      required: ["goalId", "title"],
      properties: {
        goalId: { type: "string" },
        title: { type: "string", maxLength: 200 },
        description: { type: "string" },
        priority: { type: "string", enum: ["low", "medium", "high", "critical"] },
        dueDate: { type: "string", format: "date" },
        estimatedHours: { type: "number", minimum: 0.5 },
      },
    },
    category: "Tasks",
    executionCount: 83,
    avgLatencyMs: 62,
  },
];

// ─── MCP Resources ────────────────────────────────────────────────────────────

export const MCP_RESOURCES: MCPResource[] = [
  {
    uri: "resource://goals",
    name: "Goals Store",
    description:
      "The primary goals data store containing all user goals with full metadata, milestones, and progress snapshots.",
    mimeType: "application/json",
    accessCount: 387,
  },
  {
    uri: "resource://learning-paths",
    name: "Learning Paths Library",
    description:
      "Curated learning paths and resource recommendations mapped to goal categories and proficiency levels.",
    mimeType: "application/json",
    accessCount: 124,
  },
  {
    uri: "resource://tasks",
    name: "Tasks Repository",
    description:
      "All tasks associated with goals, including status tracking, priority, estimates, and completion history.",
    mimeType: "application/json",
    accessCount: 256,
  },
];

// ─── Sample Tool Execution History ────────────────────────────────────────────

export const MOCK_TOOL_EXECUTIONS: MCPToolExecution[] = [
  {
    id: "ex1",
    toolName: "get_goals",
    input: { category: "career", status: "in_progress" },
    output: { goals: MOCK_GOALS.filter((g) => g.category === "career"), count: 2 },
    latencyMs: 42,
    status: "success",
    timestamp: "2026-06-10T08:30:00Z",
    userQuery: "Show me my career goals that are in progress",
  },
  {
    id: "ex2",
    toolName: "get_goal_progress",
    input: { goalId: "g1" },
    output: { progressHistory: MOCK_PROGRESS.filter((p) => p.goalId === "g1") },
    latencyMs: 38,
    status: "success",
    timestamp: "2026-06-10T08:31:00Z",
    userQuery: "What is my progress on system design goal?",
  },
  {
    id: "ex3",
    toolName: "recommend_learning_path",
    input: { goalId: "g2", skillLevel: "advanced", availableHoursPerWeek: 10 },
    output: MOCK_LEARNING_PATHS[1],
    latencyMs: 115,
    status: "success",
    timestamp: "2026-06-10T08:32:30Z",
    userQuery: "Recommend resources to level up my React skills",
  },
  {
    id: "ex4",
    toolName: "generate_weekly_plan",
    input: { totalHours: 15, weekStartDate: "2026-06-10" },
    output: {
      weekOf: "2026-06-10",
      tasks: MOCK_TASKS.filter((t) => t.status !== "done").slice(0, 4),
      totalEstimatedHours: 14,
    },
    latencyMs: 94,
    status: "success",
    timestamp: "2026-06-10T08:45:00Z",
    userQuery: "Create my weekly plan for 15 hours of work",
  },
  {
    id: "ex5",
    toolName: "create_followup_task",
    input: {
      goalId: "g1",
      title: "Read Raft consensus paper",
      priority: "high",
      estimatedHours: 3,
    },
    output: { task: { id: "t_new", goalId: "g1", title: "Read Raft consensus paper", status: "todo" } },
    latencyMs: 58,
    status: "success",
    timestamp: "2026-06-10T09:00:00Z",
    userQuery: "Create a task to study Raft consensus for my system design goal",
  },
];
