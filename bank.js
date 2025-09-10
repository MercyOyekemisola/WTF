// Step 1: Create 4 accounts
const account1 = { name: "Mercy", balance: 1000, currency: "USD", type: "Savings" };
const account2 = { name: "Olive", balance: 500, currency: "USD", type: "Checking" };
const account3 = { name: "Kemisola", balance: 2000, currency: "USD", type: "Savings" };
const account4 = { name: "Mide", balance: 800, currency: "USD", type: "Checking" };

// Step 2: Deposits
let deposit1 = Number(prompt(`Enter deposit amount for ${account1.name}:`));
account1.balance += deposit1;
console.log(`${account1.name} new balance after deposit: ${account1.balance} ${account1.currency}`);

let deposit3 = Number(prompt(`Enter deposit amount for ${account3.name}:`));
account3.balance += deposit3;
console.log(`${account3.name} new balance after deposit: ${account3.balance} ${account3.currency}`);

// Step 3: Withdrawals
let withdrawAmount1 = Number(prompt(`Enter withdrawal amount for ${account2.name}:`));
if (account2.balance >= withdrawAmount1) {
  account2.balance -= withdrawAmount1;
  console.log(`${account2.name} withdrew ${withdrawAmount1}. New balance: ${account2.balance}`);
} else {
  console.log(`Withdrawal denied for ${account2.name}: insufficient funds`);
}

let withdrawAmount2 = Number(prompt(`Enter withdrawal amount for ${account4.name}:`));
if (account4.balance >= withdrawAmount2) {
  account4.balance -= withdrawAmount2;
  console.log(`${account4.name} withdrew ${withdrawAmount2}. New balance: ${account4.balance}`);
} else {
  console.log(`Withdrawal denied for ${account4.name}: insufficient funds`);
}

// Step 4: Transfers
let transferAmount = Number(prompt(`Enter amount to transfer from ${account1.name} to ${account2.name}:`));
if (account1.currency === account2.currency) {
  if (account1.balance >= transferAmount) {
    account1.balance -= transferAmount;
    account2.balance += transferAmount;
    console.log(`${account1.name} transferred ${transferAmount} to ${account2.name}`);
  } else {
    console.log("Transfer failed: insufficient funds");
  }
} else {
  console.log("Transfer failed: currency mismatch");
}

// Step 5: Monthly maintenance
let accounts = [account1, account2, account3, account4];
for (let acc of accounts) {
  if (acc.type === "Savings") {
    let interest = acc.balance * 0.02;
    acc.balance += interest;
    console.log(`${acc.name} got interest of ${interest}. New balance: ${acc.balance}`);
  } else if (acc.type === "Checking") {
    acc.balance -= 50;
    console.log(`${acc.name} charged 50 fee. New balance: ${acc.balance}`);
  }
}

// Step 6: Comparisons
let highest = accounts[0];
let lowest = accounts[0];

for (let acc of accounts) {
  if (acc.balance > highest.balance) highest = acc;
  if (acc.balance < lowest.balance) lowest = acc;
}
console.log(`Highest balance: ${highest.name} with ${highest.balance}`);
console.log(`Lowest balance: ${lowest.name} with ${lowest.balance}`);

// Step 7: Account status check
for (let acc of accounts) {
  if (acc.balance > 0) {
    console.log(`${acc.name} account is Active`);
  } else if (acc.balance === 0) {
    console.log(`${acc.name} account is Empty`);
  } else {
    console.log(`${acc.name} account is Overdrawn`);
  }
}

// Step 8: Transaction summary
console.log("\n--- Final Account Summary ---");
for (let acc of accounts) {
  let status = acc.balance > 0 ? "Active" : acc.balance === 0 ? "Empty" : "Overdrawn";
  console.log(`${acc.name} | Balance: ${acc.balance.toFixed(2)} ${acc.currency} | Type: ${acc.type} | Status: ${status}`);
}

// Bonus Challenge
const account5 = { name: "Edward", balance: 1000, currency: "EUR", type: "Savings" };
console.log("\n--- Bonus Challenge ---");
let bonusTransferAmount = Number(prompt(`Enter amount to transfer from ${account5.name} (EUR) to ${account1.name} (USD):`));

// Try transfer without conversion
if (account5.currency !== account1.currency) {
  console.log("Transfer failed: currency mismatch");
}

// Retry with conversion (1 EUR = 1.1 USD)
let exchangeRate = 1.1;
let convertedAmount = bonusTransferAmount * exchangeRate;
if (account5.balance >= bonusTransferAmount) {
  account5.balance -= bonusTransferAmount;
  account1.balance += convertedAmount;
  console.log(`${account5.name} transferred ${bonusTransferAmount} EUR (${convertedAmount.toFixed(2)} USD) to ${account1.name}`);
}

console.log("Final balances including foreign account:");
console.log(account1, account2, account3, account4, account5);
