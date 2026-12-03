const accountId = 144553
let accountEmail = "kaletanisha4@gmail.com"
var accountPassword = "123456"
accountCity = "Bhopal"
let accountState;

// accountId = 2  // not allowed

accountEmail = "tk@google.com"
accountPassword = "232323"
accountCity = "Nagpur"

console.log(accountId);

/*
Prefer not to use var 
because of issue in block and functional scope
*/

console.table([accountId, accountEmail, accountPassword, accountCity, accountState]);
