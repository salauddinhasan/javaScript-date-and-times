// 2. Getting and Setting Dates and Times 

// a) Getting parts of a Date
const date = new Date();
console.log(date);

console.log('Get the year:', date.getFullYear());
console.log('Get the month: ', date.getMonth() + 1); // +1 added
console.log('Get day is: ', date.getDate());
console.log('Get the hour is: ', date.getHours());

// b) setting the date
const myDate = new Date();
myDate.setFullYear(2025);
console.log('Updated Year:', myDate.getFullYear());