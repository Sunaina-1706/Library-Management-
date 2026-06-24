let box = document.getElementById("box");
let cont = document.getElementById("data-container");
let input = document.createElement("input");
let deleteID = document.createElement("input");
let fxnBtn = [];
let it = 0;
let label = document.createElement("label");
let getBook = document.createElement("input");
getBook.id = "BookEntry";
getBook.type = "text";
deleteID.id = "deleteit";
deleteID.type = "text";
deleteID.placeholder = "Delete by ID eg. P101";
label.setAttribute("for", getBook.id);
let Bookints = document.getElementById("Bookints");
Bookints.appendChild(label);
Bookints.appendChild(getBook);
Bookints.appendChild(input);
let Bookshelf = document.createElement("button");
let funbtns = document.createElement("button");
let displaybtn = document.createElement("button");
let Total = document.createElement("button");
let low = document.createElement("button");
let high = document.createElement("button");
let eachCategory = document.createElement("button");
let prog = document.createElement("button");
let sum = document.createElement("button");
let Stat = document.createElement("button");
let statCount = document.createElement("button");
funbtns.innerText = "Buttons ";

Bookshelf.innerText = "Input Fields";
document.getElementById("btncont").appendChild(Bookshelf);
Bookshelf.className = "abtn";
funbtns.className = "abtn";
document.getElementById("btncont").appendChild(funbtns);
input.id = "search";
input.type = "text";
input.placeholder = "search by ID eg.P101";

let inrTxt = [
  "Display Full Stock",
  "Total Books",
  "Low Available Books",
  "High Available Book",
  "Each Category",
  "Programming Books",
  "Status",
  "Book Status Analysis",
  "Summary",
];
let btns = [
  displaybtn,
  Total,
  low,
  high,
  eachCategory,
  prog,
  Stat,
  statCount,
  sum,
];
btns.forEach((btn, a) => {
  btn.innerText = inrTxt[a];
  box.appendChild(btn);
  it++;
});
document.getElementById("Bookints").appendChild(deleteID);
let objKeys = ["Book ID", "Title", "Author", "Category", "Copies"];
let idx = 0;
len = objKeys.length;
// let book_details = [];
let book_details = [
  {
    "Book ID": "P101",
    Title: "B Programming",
    Author: "Dennis Richie",
    Category: "Programming",
    Copies: 2,
  },
  {
    "Book ID": "P102",
    Title: "Mind and Peace",
    Author: "Frank Bliss",
    Category: "Psychology",
    Copies: 4,
  },
  {
    "Book ID": "P103",
    Title: "To Kill a Mockingbird",
    Author: "Harper Lee",
    Category: "Justice",
    Copies: 6,
  },
  {
    "Book ID": "P104",
    Title: "Pride and Prejudice",
    Author: "Jane Austin",
    Category: "Romance",
    Copies: 7,
  },
  {
    "Book ID": "P105",
    Title: "The Great Gatsby",
    Author: "F. Scott Fitzgerald",
    Category: "Romance",
    Copies: 2,
  },
  {
    "Book ID": "P106",
    Title: "Animal Farm",
    Author: "Georgr Orwell",
    Category: "Justice",
    Copies: 8,
  },
  {
    "Book ID": "P107",
    Title: "The Psychology of Money",
    Author: "Morgan Housel",
    Category: "Psychology",
    Copies: 8,
  },
  {
    "Book ID": "P108",
    Title: "Think Like a Monk",
    Author: "Jay Shetty",
    Category: "Psychology",
    Copies: 3,
  },
  {
    "Book ID": "P109",
    Title: "Kitchen Confidential",
    Author: "Anthony Bourdain",
    Category: "Psychology",
    Copies: 12,
  },
  {
    "Book ID": "P110",
    Title: "The Silent Patient",
    Author: "Alex Michaelides",
    Category: "Psychology",
    Copies: 12,
  },
  {
    "Book ID": "P111",
    Title: "The Da Vinchi Code",
    Author: "Dan Brown",
    Category: "Psychology",
    Copies: 5,
  },
  {
    "Book ID": "P112",
    Title: "Clean Code",
    Author: "Robert C. Martin",
    Category: "Programming",
    Copies: 9,
  },
  {
    "Book ID": "P113",
    Title: "The Self-Taught Programmer",
    Author: "Cory Althoff",
    Category: "Programming",
    Copies: 5,
  },
  {
    "Book ID": "P114",
    Title: "The Pragmatic Programmer",
    Author: "Andrew Hunt",
    Category: "Programming",
    Copies: 9,
  },
  {
    "Book ID": "P115",
    Title: "Head First Design Patterns",
    Author: "Eric Freeman",
    Category: "Programming",
    Copies: 15,
  },
];
let num = book_details.length + 1;

let currentBook = {};
label.innerText = `Book ${num}`;
getBook.placeholder = `Enter ${objKeys[idx]}`;

//----------------Functions---------------------
function deleteById(ID) {
  const index = book_details.findIndex((book) => book["Book ID"] === ID);

  if (index !== -1) {
    book_details.splice(index, 1);
  }
}
function updateUI(nextIndex, bookNum) {
  label.innerText = `Book ${bookNum}`;
  getBook.placeholder = `Enter ${objKeys[nextIndex]}`;

  if (objKeys[nextIndex] === "Copies") {
    getBook.type = "number";
  } else {
    getBook.type = "text";
  }
}

getBook.addEventListener("keypress", (e) => {
  let trimmedValue = getBook.value.trim();

  if (e.key === "Enter" && trimmedValue !== "") {
    currentBook[objKeys[idx]] = trimmedValue;
    getBook.value = "";
    idx++;

    if (idx < len) {
      updateUI(idx, num);
    } else {
      book_details.push({ ...currentBook });
      console.log("Saved Catalog:", book_details);
      idx = 0;
      num++;
      currentBook = {};
      updateUI(idx, num);
    }
  }
});

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && input.value.trim() !== "") {
    cont.innerText = "";

    const foundBook = book_details.find(
      (obj) => obj["Book ID"] == input.value.trim(),
    );

    if (foundBook) {
      displayData("Book Found");
      displayData("Title: ", foundBook.Title);
      displayData("Author: ", foundBook.Author);
    } else {
      displayData("Book Not Found");
    }
  }
});
deleteID.addEventListener("keypress", (e) => {
  let trimmedValue = deleteID.value.trim();
  if (e.key === "Enter" && trimmedValue !== "") {
    deleteById(trimmedValue);
    deleteID.value = "";
  }
});
function displayData(key = "", value = "") {
  let span = document.createElement("span");
  span.innerText = ` ${key} ${value}`;
  span.style.marginBottom = "10px";
  cont.appendChild(span);
}

function display() {
  book_details.forEach((obj) => {
    let at = 0;
    Object.values(obj).forEach((val) => {
      displayData(`${objKeys[at]}: `, val);
      at++;
    });
    displayData("------------------------------");
  });
}
function totalBooks() {
  return book_details.length;
}
function lowAvail() {
  let lowbook = [];
  book_details.forEach((obj) => {
    if (obj["Copies"] < 3) {
      lowbook.push({ t: obj["Title"], c: obj["Copies"] });
    }
  });
  return lowbook;
}
function highAvail() {
  let max = 0,
    n = "";
  for (let i = 0; i < book_details.length; i++) {
    if (book_details[i]["Copies"] > max) {
      max = book_details[i]["Copies"];
      n = book_details[i]["Title"];
    }
  }
  return { name: n, copy: max };
}
function countEachCategory(book_details) {
  let cat = {};
  book_details.forEach((book) => {
    const categoryName = book["Category"];
    cat[categoryName] = (cat[categoryName] || 0) + 1;
  });
  return cat;
}
function displayProgramming() {
  for (let i = 0; i < book_details.length; i++) {
    if (book_details[i]["Category"] === "Programming") {
      displayData("BookID: ", book_details[i]["Book ID"]);
      displayData("Title: ", book_details[i]["Title"]);
      displayData("Author: ", book_details[i]["Author"]);
      displayData("Copies: ", book_details[i]["Copies"]);
      displayData("-------------------");
    }
  }
}
function summary() {
  let databook = statusCount();
  cont.innerText = "";
  let highBook = highAvail();
  let head = document.createElement("h4");
  head.innerText = "-------- LIBRARY REPORT --------";
  cont.appendChild(head);
  displayData("Total Books Records : ", book_details.length);

  Object.entries(databook).forEach(([key, value]) => {
    displayData(`${key} Books : `, value);
  });
  displayData("Highest Copies Available :", highBook.copy);
  console.log(highBook);
  let Tail = document.createElement("h4");
  Tail.innerText = "-------- END OF REPORT --------";
  cont.appendChild(Tail);
}
function statusCount() {
  let A = 0;
  let L = 0;
  let C = 0;
  let status = [];

  book_details.forEach((book) => {
    if (book["Copies"] < 3) {
      C++;
    } else if (book["Copies"] > 5) {
      A++;
    } else L++;
  });

  displayData("Available:", A);
  displayData("Limited: ", L);
  displayData("Critical: ", C);
  return { Available: A, Limited: L, Critical: C };
}
function bookStatus() {
  book_details.forEach((book) => {
    let availability = "In Stock";
    if (book["Copies"] < 3) availability = "Critical";
    else if (book["Copies"] > 5) availability = "Available";
    else {
      availability = "Limited";
    }
    displayData(`${book["Title"]} -`, availability);
    displayData("-------------------");
  });
}
//-----------------eventlisteners-----------------
Bookshelf.addEventListener("click", () => {
  Bookints.style.display = "flex";
  Bookshelf.style.display = "none";
  funbtns.style.display = "block";
  box.style.display = "none";
});
funbtns.addEventListener("click", () => {
  box.style.display = "flex";
  Bookshelf.style.display = "block";
  Bookints.style.display = "none";
  funbtns.style.display = "none";
});
displaybtn.addEventListener("click", () => {
  cont.innerHTML = "";
  display();
});
Total.addEventListener("click", () => {
  cont.innerHTML = "";
  displayData("Total Books : ", totalBooks());
});

low.addEventListener("click", () => {
  cont.innerHTML = "";

  let LoW = lowAvail();
  LoW.forEach((obj) => {
    const copyLabel = obj.c === 1 ? "1 Copy" : `${obj.c} Copies`;
    displayData(obj.t, ` - ${copyLabel}`);
  });
});

eachCategory.addEventListener("click", () => {
  cont.innerText = "";
  let each = countEachCategory(book_details);
  if (totalBooks()) {
    Object.entries(each).forEach(([key, value]) => {
      displayData(key, `: ${value}`);
    });
    console.log(each);
  } else {
    displayData("No Books Available");
  }
});
high.addEventListener("click", () => {
  cont.innerText = "";
  let b = highAvail();
  displayData(`${b.name} - `, `${b.copy} Copies`);
});
prog.addEventListener("click", () => {
  cont.innerText = "";
  if (!totalBooks()) {
    displayData("No Books Available");
  } else {
    displayProgramming();
    console.log(totalBooks);
  }
});
sum.addEventListener("click", () => {
  cont.innerText = "";
  summary();
});
Stat.addEventListener("click", () => {
  cont.innerText = "";
  if (!totalBooks()) {
    displayData("No Books Available");
  } else {
    bookStatus();
  }
});
statCount.addEventListener("click", () => {
  cont.innerText = "";
  statusCount();
});
funbtns.click();
