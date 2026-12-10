// Task 1

// function getDetails(zName, zAge, zCountry) {
//     function namePattern(zName) {
//       // Write Your Code Here
//       let parts = zName.split(" ");
//       return `${parts[0]} ${parts[1][0].toUpperCase()}.`;

//     }
//     function ageWithMessage(zAge) {
//       // Write Your Code Here
//         return `Your age is ${parseInt(zAge)}`;
//     }
//         function countryTwoLetters(zCountry) {
//             // Write Your Code Here
//             let twoLetters = zCountry.trim().slice(0, 2).toUpperCase();
//             return `You Live In ${twoLetters}`;
//           }

//     function fullDetails() {
//         return `Hello ${namePattern(zName)} ${ageWithMessage(zAge)} ${countryTwoLetters(zCountry)}`
//     }
//     return fullDetails(); // Do Not Edit This
//   }

//   console.log(getDetails("Osama Mohamed", "38 Is My Age", "Egypt"));


// Task 2
// let itsMe = () => `Iam A Normal Function`;
  
  
//   console.log(itsMe()); // Iam A Normal Function


//   let urlCreate = (protocol, web, tld) => `${protocol}://www.${web}.${tld}`;
  
  
//   console.log(urlCreate("https", "elzero", "org")); // https://www.elzero.org


// Task 3

// let checker = (zName) =>  (status) => (salary) => status === "Available" ? `${zName}, My Salary Is ${salary}` : `Iam Not Avaialble`;

//   console.log(checker("Osama")("Available")(4000)); // Osama, My Salary Is 4000
//   console.log(checker("Ahmed")("Not Available")()); // Iam Not Avaialble


  // Task 4

  function specialMix(...data) {
    let result = 0;
    let hasNumber = false;
  
    for (let i = 0; i < data.length; i++) {
      if (typeof data[i] === "number") {
        result += data[i];
        hasNumber = true;
      } else if (typeof data[i] === "string") {
        let num = parseInt(data[i]);
        if (!Number.isNaN(num)) {
          result += num;
          hasNumber = true;
        }
      }
    }
  
    return hasNumber ? result : "All Is Strings";
  }
  
  console.log(specialMix(10, 20, 30)); // 60
  console.log(specialMix("10Test", "Testing", "20Cool")); // 30
  console.log(specialMix("Testing", "10Testing", "40Cool")); // 50
  console.log(specialMix("Test", "Cool", "Test")); // All Is Strings

