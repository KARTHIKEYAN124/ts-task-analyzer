export interface Task{
    id:string;
    title:string;
    status:"pending"|"completed";
    assignedTo?:string;
    createdAt:string;
}
