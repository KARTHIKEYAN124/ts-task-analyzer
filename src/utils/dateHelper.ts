export const getDaysDifference=(date:string): number =>{
    const created = new Date(date).getTime();
    const now=new Date().getTime();
    const diff=now-created;
    return Math.floor(diff/(1000*60*60*24));
};