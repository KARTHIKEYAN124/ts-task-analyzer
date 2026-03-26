import { Task } from "../types";

export const generateReport = (groupedTasks: Record<string, Task[]>) => {
  console.log("\n📊 TASK REPORT\n");

  Object.entries(groupedTasks).forEach(([user, tasks]) => {
    console.log(`👤 ${user}`);
    console.log(`Tasks: ${tasks.length}`);

    tasks.forEach((task) => {
      console.log(` - ${task.id}: ${task.title}`);
    });

    console.log("");
  });
};