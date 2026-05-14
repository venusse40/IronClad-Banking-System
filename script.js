let balance = 1000;
let transactionHistory = [];

function atmTransaction(transactionType, amount = 0) {
    switch (transactionType) {

        case "Withdrawal":
            if (amount > 0 && amount <= balance) {
                balance -= amount;
                transactionHistory.push(`Withdrawal: $${amount}`);
                console.log(`Withdrawal successful. Balance: $${balance}`);
            }
            break;

        case "Deposit":
            if (amount > 0) {
                balance += amount;
                transactionHistory.push(`Deposit: $${amount}`);
                console.log(`Deposit successful. Balance: $${balance}`);
            }
            break;

        case "Undo":
            let lastTransaction = transactionHistory.pop();

            if (lastTransaction) {
                let value = parseInt(lastTransaction.match(/\d+/)[0]);

                if (lastTransaction.includes("Withdrawal")) {
                    balance += value;
                } else if (lastTransaction.includes("Deposit")) {
                    balance -= value;
                }

                console.log(`Transaction undone. Balance: $${balance}`);
            }
            break;
    }

    console.log(transactionHistory);
}
atmTransaction("Deposit", 200);
atmTransaction("Withdrawal", 100);
atmTransaction("Undo");
function processLoans(scores) {

    // Scores above 700
    let eligible = scores.filter(score => score > 700);

    // Add 20 points to each score
    let adjustedScores = scores.map(score => score + 20);

    // Total of all scores
    let totalRiskMetric = scores.reduce(
        (sum, score) => sum + score, 0
    );

    // Check if someone has 900
    let hasPerfectScore = scores.some(
        score => score === 900
    );

    // Check if everyone is at least 400
    let allAboveMinimum = scores.every(
        score => score >= 400
    );

    // Find first score below 500
    let severeRisk = scores.find(
        score => score < 500
    );

    // Find its index
    let severeRiskIndex = scores.findIndex(
        score => score < 500
    );

    console.log("Eligible:", eligible);
    console.log("Adjusted:", adjustedScores);
    console.log("Total:", totalRiskMetric);
    console.log("Perfect score exists:", hasPerfectScore);
    console.log("All above 400:", allAboveMinimum);
    console.log("Severe risk score:", severeRisk);
    console.log("Severe risk index:", severeRiskIndex);
}
processLoans([650, 800, 500, 720, 410, 900]);
let dailyTransactions = [1042, 8922, 3301, 5510, 7719, 9920];
let fraudID = 5510;

// Check if fraud exists
let fraudExists = dailyTransactions.includes(fraudID);
console.log("Fraud found:", fraudExists);

// Find fraud index
let fraudIndex = dailyTransactions.indexOf(fraudID);
console.log("Fraud index:", fraudIndex);

// Get last 3 transactions
let lastThree = dailyTransactions.slice(-3);
console.log("Last 3 transactions:", lastThree);

// Remove fraud transaction
if (fraudExists) {
    dailyTransactions.splice(fraudIndex, 1);
}

console.log("Updated transactions:", dailyTransactions);

// Log safe transactions
dailyTransactions.forEach(id => {
    console.log(`Transaction ${id} cleared.`);
});
// Branch customer lists
let branchA = ["Alice", "Bob"];
let branchB = ["Charlie", "Diana"];

// Merge both branches
let allCustomers = branchA.concat(branchB);
console.log("All customers:", allCustomers);

// Flatten messy data
let messyData = [["Eve", "Frank"], ["Grace"], ["Hank", "Ivy"]];
let flatData = messyData.flat();

console.log("Flattened data:", flatData);

// Sort A-Z then reverse to Z-A
flatData.sort().reverse();

console.log("Sorted Z-A:", flatData);

// Create welcome banner
let banner = allCustomers.join(" - ");

console.log("Welcome banner:", banner);

// Teller windows
let tellerWindows = new Array(5).fill("Closed");

console.log("Teller windows:", tellerWindows);
// PASSWORD VALIDATION
function validateBankPassword(password) {

    let hasMinLength = password.length >= 8;

    let containsForbiddenWord =
        password.toLowerCase().includes("password");

    let hasVowel = /[aeiou]/i.test(password);

    if (
        hasMinLength &&
        !containsForbiddenWord &&
        hasVowel
    ) {
        return "Access Granted";
    }

    return "Access Denied";
}


// YEARLY REPORT
function generateYearlyReport(startYear, endYear) {

    for (let year = startYear; year <= endYear; year++) {

        // Leap year check
        let isLeapYear =
            (year % 4 === 0 && year % 100 !== 0) ||
            (year % 400 === 0);

        if (isLeapYear) {
            console.log(
                `Year ${year} is a special audit year.`
            );
        }

        // Anniversary checks
        if (year % 10 === 0) {
            console.log(
                `${year} - Decade Anniversary`
            );
        }
        else if (year % 5 === 0) {
            console.log(
                `${year} - 5 Year Anniversary`
            );
        }
    }
}


// TESTING
console.log(validateBankPassword("Secure123"));

console.log(validateBankPassword("password123"));

generateYearlyReport(2000, 2025);

