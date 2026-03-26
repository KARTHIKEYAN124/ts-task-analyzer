import { tasks } from "./mockData/tasks";
import { getStaleTasks, groupTasksByUser } from "./services/taskAnalyzer";
import { generateReport } from "./services/reportGenerator";

console.log("🚀 Starting Task Analyzer...\n");

try {
  const staleTasks = getStaleTasks(tasks);
  const grouped = groupTasksByUser(staleTasks);

  generateReport(grouped);

  console.log("✅ Done");
} catch (error) {
  console.error("❌ Error:", error);
}