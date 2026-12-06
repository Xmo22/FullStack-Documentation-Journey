let day = "   friday  ";
let clean = day.trim();
day = clean.slice(0, 1).toUpperCase() + clean.slice(1);

console.log(day);

switch(day){
    case "Friday":
    case "Sunday":
    case "Saturdy":
        console.log("No Appointments Available");
        break;

    case "Monday":
    case "Thursday":
        console.log("From 10:00 AM To 5:00 PM");
        break;


    case "Tuesday":
        console.log("From 10:00 AM To 6:00 PM");
        break;

    case "Wednesday":
        console.log("From 10:00 AM To 7:00 PM");
        break;

    default:
        console.log("Not valid")
        break;
    
}



