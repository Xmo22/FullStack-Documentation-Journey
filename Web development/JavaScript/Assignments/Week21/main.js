// Task 1

// let ip = "2001:db8:3333:4444:5555:6666:7777:8888";

// let ipRegex = /\d{4}:\w{2}\d(:\d{4}){6}/g;

// console.log(ip.match(ipRegex))


// Task 2
// let specialNames = "Os10O OsO Os100O Osa100O Os1000 Os100m";

// let regex = /\bos\d*o\b/ig;

// console.log(specialNames.match(regex))


// Task 3
// let phone = "+(995)-123 (4567)";
// let phoneRegex = /\+\(\d{3}\)-\d{3}\s\(\d{4}\)/g;
// console.log(phone.match(phoneRegex))



// // Task 4

// let re = /https?:\/\/(?:[-\w]+\.)?([-\w]+)\.\w+(?:\.\w+)?\/?.*/i;

// Example: https://www.google.co.uk/search?q=javascript

// https?       => Matches "http" or "https" (s is optional).

// :\/\/        => Matches "://" using escaped forward slashes.

// (?:[-\w]+\.)? => Matches an optional subdomain (e.g., "www.")
//                 without capturing it separately.

// ([-\w]+)     => Matches and captures the domain name (e.g., "google").

// \.\w+        => Matches a literal dot followed by one or more
//                 word characters (e.g., ".co").

// (?:\.\w+)?   => Matches an optional additional extension (e.g., ".uk")
//                 without capturing it separately.

// \/?          => Matches an optional forward slash "/".

// .*           => Matches zero or more characters except line terminators
//                 (e.g., "search?q=javascript").

// i            => Makes the pattern case-insensitive.



// Task 5

// let date1 = "25/10/1982";
// let date2 = "25 - 10 - 1982";
// let date3 = "25 10 1982";
// let date4 = "25 10 82";

// let re = /\d{2}(\/|\s-\s|\s)\d{2}(\/|\s-\s|\s)(\d{4}|\d{2})\b/g;// Write Pattern Here

// console.log(date1.match(re)); // "25/10/1982"
// console.log(date2.match(re)); // "25 - 10 - 1982"
// console.log(date3.match(re)); // "25 10 1982"
// console.log(date4.match(re)); // "25 10 82"


let url1 = 'elzero.org';
let url2 = 'http://elzero.org';
let url3 = 'https://elzero.org';
let url4 = 'https://www.elzero.org';
let url5 = 'https://www.elzero.org:8080/articles.php?id=100&cat=topics';

let re = /(?:https?:\/\/)?((?:\w+\.)?){3}\w+(?::\d+\/\w+\.\w+\?\/?.*)?/; // Write Your Pattern Here

console.log(url1.match(re));
console.log(url2.match(re));
console.log(url3.match(re));
console.log(url4.match(re));
console.log(url5.match(re));