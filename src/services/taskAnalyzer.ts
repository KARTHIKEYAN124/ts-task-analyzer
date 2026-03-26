import {Task} from "../types";
import { getDaysDifference } from "../utils/dateHelper";
export const getStaleTasks=(tasks:Task[])=>{
    return tasks.filter(
        (task)=> task.status==="pending"&& getDaysDifference(task.createdAt)>7);};
        export const groupTasksByUser=(tasks:Task[])=>{
            const grouped:Record<string,Task[]>={};
            tasks.forEach((task)=>{
                const user =task.assignedTo ??"Unassigned";
                if(!grouped[user]){
                    grouped[user]=[];

                }
                grouped[user].push(task);
            });
            return grouped;
        };