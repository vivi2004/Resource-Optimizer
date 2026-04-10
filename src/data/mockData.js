export const mockCompany = {
  name: "Acme Corp",
  annualBudget: 250000,
};

export const mockSubscriptions = [
  { id: "t1", name: "Figma", category: "Design", seats: 15, active: 10, costPerSeat: 15, logo: "🎨" },
  { id: "t2", name: "Slack", category: "Communication", seats: 100, active: 95, costPerSeat: 8, logo: "💬" },
  { id: "t3", name: "Notion", category: "Productivity", seats: 50, active: 20, costPerSeat: 10, logo: "📝" },
  { id: "t4", name: "Salesforce", category: "Sales", seats: 20, active: 18, costPerSeat: 150, logo: "☁️" },
  { id: "t5", name: "Zoom", category: "Communication", seats: 60, active: 30, costPerSeat: 15, logo: "📹" },
  { id: "t6", name: "AWS", category: "Infrastructure", seats: 1, active: 1, costPerSeat: 5000, logo: "☁️" },
  { id: "t7", name: "Linear", category: "Productivity", seats: 30, active: 28, costPerSeat: 8, logo: "🎯" },
  { id: "t8", name: "GitHub", category: "Development", seats: 40, active: 40, costPerSeat: 21, logo: "🐙" },
  { id: "t9", name: "Zendesk", category: "Support", seats: 15, active: 5, costPerSeat: 49, logo: "🎧" },
  { id: "t10", name: "Miro", category: "Design", seats: 25, active: 8, costPerSeat: 16, logo: "🗺️" },
  { id: "t11", name: "HubSpot", category: "Marketing", seats: 10, active: 2, costPerSeat: 800, logo: "📈" },
  { id: "t12", name: "Vercel", category: "Infrastructure", seats: 5, active: 5, costPerSeat: 20, logo: "🚀" },
];

export const mockRecommendations = [
  { id: "r1", toolId: "t3", toolName: "Notion", type: "downgrade", title: "Convert inactive users to free viewers", savings: 300, impact: "Medium" },
  { id: "r2", toolId: "t5", toolName: "Zoom", type: "cancel", title: "Cancel 30 unassigned Pro licenses", savings: 450, impact: "High" },
  { id: "r3", toolId: "t9", toolName: "Zendesk", type: "downgrade", title: "Switch 10 agents to light accounts", savings: 390, impact: "Medium" },
  { id: "r4", toolId: "t10", toolName: "Miro", type: "cancel", title: "Cancel 17 inactive licenses", savings: 272, impact: "Low" },
  { id: "r5", toolId: "t11", toolName: "HubSpot", type: "optimize", title: "Consolidate marketing seats", savings: 6400, impact: "High" },
  { id: "r6", toolId: "t1", toolName: "Figma", type: "downgrade", title: "Downgrade 5 editors to viewers", savings: 75, impact: "Low" },
];
