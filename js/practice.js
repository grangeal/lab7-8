const results = document.querySelector("#results");

// Display one result as a list item on the warm-up page.
function show(text) {
  const listItem = document.createElement("li");
  listItem.textContent = text;
  results.appendChild(listItem);
}

// Task 1: Store personal details and increase the visit count.
const name = "Alrick Grange";
const city = "Brampton";
let visits = 0;

visits = visits + 1;

show(`Hello, ${name} from ${city}. Visits: ${visits}.`);

// Task 2: Return a ticket category based on someone's age.
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  }

  if (age < 65) {
    return "Adult";
  }

  return "Senior";
}

show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);

// Task 3: Display the number of places, the last place and every place.
const places = [
  "Brampton",
  "Mississauga",
  "Toronto",
  "Oakville",
  "Vaughan"
];

show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);

for (const place of places) {
  show(place);
}

// Task 4: Store four cafe items and display their titles and prices.
const cafeItems = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Tea", category: "Drinks", price: 2 },
  { title: "Muffin", category: "Snacks", price: 3 },
  { title: "Sandwich", category: "Meals", price: 7 }
];

for (const item of cafeItems) {
  show(`${item.title}: $${item.price}`);
}

// Task 5: Add the prices of every object in an array and return the total.
function totalPrice(items) {
  let total = 0;

  for (const item of items) {
    total = total + item.price;
  }

  return total;
}

show(`Total price: $${totalPrice(cafeItems)}`);