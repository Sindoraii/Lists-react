import {parse} from "date-fns/parse";
export const calculateDeadline = (deadlineDate:string) => {
    const now = new Date();
    const formattedDeadlineDate = parse(deadlineDate, 'dd-MM-yyyy', new Date());
    return formattedDeadlineDate < now;
}
