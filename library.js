let library = [];

// Add a book
function addBook(title, author, isBorrowedStr) {
  let isBorrowed = (isBorrowedStr.toLowerCase() === "true");

  if (!title || !author) {
    console.log("Book must have a title and an author");
    return;
  }

  library.push({ title: title, author: author, isBorrowed: isBorrowed });
  console.log(`Added: "${title}" by ${author}`);
}

// Count available books
const countAvailable = function () {
  let count = 0;
  for (let book of library) {
    if (!book.isBorrowed) count++;
  }
  return count;
};

// Add books
addBook("Steal Like an Artist", "Austin Kleon", "false");
addBook("Don't Make Me Think", "Steve Krug", "true");
addBook("The Design of Everyday Things", "Don Norman", "false");
addBook("Hooked: How to Build Habit-Forming Products", "Nir Eyal", "true");
addBook("About Face: The Essentials of Interaction Design", "Alan Cooper", "false");

// Show available count
console.log(`\nBooks available: ${countAvailable()}`);

// Borrowed books
let borrowed = library.filter(b => b.isBorrowed).map(b => b.title);
console.log("Borrowed books:", borrowed.length ? borrowed.join(", ") : "None");

// Keys / Values / Entries of first book
let firstBook = library[0];
console.log("Keys:", Object.keys(firstBook).join(", "));
console.log("Values:", Object.values(firstBook).join(", "));
console.log("Entries:", Object.entries(firstBook).map(e => e.join(": ")).join(" | "));

// Final summary
console.log("\nLibrary Summary");
for (let book of library) {
  let status = book.isBorrowed ? "Borrowed" : "Available";
  console.log(`"${book.title}" by ${book.author} → ${status}`);
}
