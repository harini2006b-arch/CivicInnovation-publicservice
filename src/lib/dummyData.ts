export type IssueType =
  | "Pothole"
  | "Garbage Overflow"
  | "Streetlight"
  | "Water Leakage"
  | "Drain Blockage"
  | "Fallen Tree"
  | "Traffic Signal"
  | "Illegal Dumping";

export type IssueStatus = "Reported" | "Verified" | "Assigned" | "In Progress" | "Resolved";

export type Priority = "Low" | "Medium" | "High" | "Critical";

export interface Issue {
  id: string;
  type: IssueType;
  title: string;
  description: string;
  status: IssueStatus;
  priority: Priority;
  severity: number;
  confidence: number;
  department: string;
  reporter: string;
  reporterAvatar: string;
  location: string;
  lat: number;
  lng: number;
  date: string;
  eta: string;
  confirmations: number;
  photos: string[];
  worker?: string;
  progress: number;
}

export const departments = [
  { name: "Road Maintenance", icon: "🛣️", color: "#f59e0b" },
  { name: "Sanitation", icon: "🧹", color: "#10b981" },
  { name: "Electricity", icon: "💡", color: "#f97316" },
  { name: "Water Supply", icon: "💧", color: "#0ea5e9" },
  { name: "Traffic", icon: "🚦", color: "#ef4444" },
  { name: "Forest", icon: "🌳", color: "#22c55e" },
  { name: "Emergency", icon: "🚨", color: "#dc2626" },
];

const first = ["Aditi", "Rohan", "Sneha", "Kabir", "Meera", "Arjun", "Priya", "Vikram", "Anaya", "Rahul"];
const last = ["Sharma", "Patel", "Kumar", "Iyer", "Verma", "Singh", "Gupta", "Nair", "Reddy", "Das"];
const areas = ["Sector 12", "MG Road", "Green Park", "Baner", "Andheri West", "Koramangala", "Salt Lake", "Banjara Hills", "Malviya Nagar", "Powai"];
const types: IssueType[] = ["Pothole", "Garbage Overflow", "Streetlight", "Water Leakage", "Drain Blockage", "Fallen Tree", "Traffic Signal", "Illegal Dumping"];
const statuses: IssueStatus[] = ["Reported", "Verified", "Assigned", "In Progress", "Resolved"];
const priorities: Priority[] = ["Low", "Medium", "High", "Critical"];

const typeToDept: Record<IssueType, string> = {
  "Pothole": "Road Maintenance",
  "Garbage Overflow": "Sanitation",
  "Streetlight": "Electricity",
  "Water Leakage": "Water Supply",
  "Drain Blockage": "Sanitation",
  "Fallen Tree": "Forest",
  "Traffic Signal": "Traffic",
  "Illegal Dumping": "Sanitation",
};

const photoPool = [
  "https://images.unsplash.com/photo-1516575334481-f85287c2c82d?w=800",
  "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800",
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
  "https://images.unsplash.com/photo-1583912267550-d44c9c3f9d3d?w=800",
  "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800",
  "https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=800",
];

function rand<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }

export const issues: Issue[] = Array.from({ length: 42 }).map((_, i) => {
  const type = rand(types);
  const reporter = `${rand(first)} ${rand(last)}`;
  return {
    id: `CIV-${1000 + i}`,
    type,
    title: `${type} reported near ${rand(areas)}`,
    description: "Detected via AI camera analysis. Awaiting community verification and department action.",
    status: rand(statuses),
    priority: rand(priorities),
    severity: Math.floor(Math.random() * 4) + 6,
    confidence: 82 + Math.floor(Math.random() * 17),
    department: typeToDept[type],
    reporter,
    reporterAvatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${reporter}`,
    location: `${rand(areas)}, Block ${Math.ceil(Math.random() * 9)}`,
    lat: 18.5 + Math.random() * 0.4,
    lng: 73.7 + Math.random() * 0.4,
    date: `${Math.ceil(Math.random() * 28)} hrs ago`,
    eta: `${Math.ceil(Math.random() * 4)} days`,
    confirmations: Math.floor(Math.random() * 40),
    photos: [rand(photoPool), rand(photoPool)],
    worker: Math.random() > 0.4 ? `${rand(first)} ${rand(last)}` : undefined,
    progress: Math.floor(Math.random() * 100),
  };
});

export const stats = {
  totalReports: 12847,
  resolved: 9612,
  pending: 2384,
  workers: 428,
  citizens: 84921,
  departments: 7,
  cityHealth: 78,
  monthlyGrowth: 18.4,
};

export const notifications = [
  { id: 1, type: "success", title: "Pothole on MG Road resolved", desc: "Road Maintenance completed repair.", time: "10 min ago", icon: "✅" },
  { id: 2, type: "info", title: "Report CIV-1023 verified", desc: "3 nearby citizens confirmed your report.", time: "1 hr ago", icon: "👥" },
  { id: 3, type: "warning", title: "Emergency: Flood alert", desc: "Heavy rainfall predicted in Sector 12.", time: "3 hrs ago", icon: "⚠️" },
  { id: 4, type: "info", title: "You earned Silver Reporter", desc: "+150 XP added to your profile.", time: "1 day ago", icon: "🏅" },
  { id: 5, type: "info", title: "Department update", desc: "Sanitation dept replied to your report.", time: "2 days ago", icon: "💬" },
];

export const achievements = [
  { name: "First Report", desc: "Submit your first civic report", icon: "🎯", earned: true },
  { name: "Silver Reporter", desc: "Submit 10 verified reports", icon: "🥈", earned: true },
  { name: "Gold Reporter", desc: "Submit 50 verified reports", icon: "🥇", earned: false },
  { name: "Community Hero", desc: "Get 100 confirmations", icon: "🦸", earned: true },
  { name: "Neighborhood Watch", desc: "Report in 5 areas", icon: "👁️", earned: true },
  { name: "Green Warrior", desc: "10 sanitation reports", icon: "🌱", earned: false },
];

export const leaderboard = Array.from({ length: 10 }).map((_, i) => ({
  rank: i + 1,
  name: `${rand(first)} ${rand(last)}`,
  xp: 5000 - i * 320 + Math.floor(Math.random() * 100),
  reports: 80 - i * 5,
  area: rand(areas),
  avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=leader${i}`,
}));

export const weeklyActivity = [
  { day: "Mon", reports: 12, resolved: 9 },
  { day: "Tue", reports: 19, resolved: 14 },
  { day: "Wed", reports: 8, resolved: 7 },
  { day: "Thu", reports: 22, resolved: 18 },
  { day: "Fri", reports: 27, resolved: 20 },
  { day: "Sat", reports: 15, resolved: 12 },
  { day: "Sun", reports: 11, resolved: 10 },
];

export const monthlyTrend = Array.from({ length: 12 }).map((_, i) => ({
  month: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i],
  reports: 400 + Math.floor(Math.random() * 600),
  resolved: 300 + Math.floor(Math.random() * 500),
}));

export const categoryDistribution = [
  { name: "Pothole", value: 28, color: "#f59e0b" },
  { name: "Garbage", value: 22, color: "#10b981" },
  { name: "Streetlight", value: 15, color: "#f97316" },
  { name: "Water", value: 12, color: "#0ea5e9" },
  { name: "Drainage", value: 10, color: "#8b5cf6" },
  { name: "Traffic", value: 8, color: "#ef4444" },
  { name: "Other", value: 5, color: "#64748b" },
];

export const areaHealth = [
  { area: "MG Road", road: 82, clean: 74, water: 90, light: 88, drain: 70, safety: 85 },
  { area: "Sector 12", road: 65, clean: 60, water: 78, light: 72, drain: 55, safety: 70 },
  { area: "Green Park", road: 90, clean: 92, water: 88, light: 94, drain: 85, safety: 91 },
  { area: "Baner", road: 74, clean: 80, water: 82, light: 78, drain: 68, safety: 76 },
];

export const emergencyAlerts = [
  { id: 1, type: "Flood Risk", area: "Sector 12", severity: "High", time: "20 min ago", icon: "🌊" },
  { id: 2, type: "Road Closure", area: "MG Road Bridge", severity: "Medium", time: "1 hr ago", icon: "🚧" },
  { id: 3, type: "Water Leakage", area: "Green Park", severity: "High", time: "2 hrs ago", icon: "💧" },
];

export const news = [
  { title: "Smart City Initiative Phase 3 launches", desc: "5 new AI cameras deployed for civic monitoring.", date: "Today", tag: "Announcement" },
  { title: "Monsoon preparation drive begins", desc: "Drain cleaning across 24 wards scheduled.", date: "Yesterday", tag: "Maintenance" },
  { title: "Citizen appreciation week", desc: "Top 100 reporters to receive city awards.", date: "3 days ago", tag: "Community" },
];
