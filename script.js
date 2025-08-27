// Initialize an empty array to store the product data from the API
let data = [];

// Select the container element where we'll add our product cards
const cardContainer = document.querySelector(".card-container");

// Add an event listener that runs when the DOM is fully loaded
document.addEventListener("DOMContentLoaded", function (event) {
  // Fetch data from the Fake Store API
  fetch("https://fakestoreapi.com/products")
    // Convert the response to JSON format
    .then((res) => res.json())
    // Process the JSON data
    .then((res) => {
      // Store the API response in our data array
      data = res;
      // Log the data to console for debugging
      console.log(data);

      // Loop through each product in the data array
      for (let i = 0; i < data.length; i++) {
        // Calculate number of filled stars based on product rating
        let starFilled = parseInt(data[i].rating.rate);
        // Calculate number of unfilled stars (5 - filled stars)
        let starNotFilled = 5 - starFilled;

        // Create a new div element for the rating stars
        let rateDiv = document.createElement("div");
        // Create a temporary div to hold the rating stars
        let tempDiv = document.createElement("div");
        // Set the id attribute of the rating div
        rateDiv.setAttribute("id", "rate");
        // Set the class attribute of the rating div
        rateDiv.setAttribute("class", "rate");

        // Loop to add filled stars
        for (let i = 0; i < starFilled; i++) {
          // Add a filled star (★) with gold color
          rateDiv.innerHTML += `<span class="filled">&#9733;</span>`;
        }

        // Loop to add unfilled stars
        for (let i = 0; i < starNotFilled; i++) {
          // Add an unfilled star (☆) with gray color
          rateDiv.innerHTML += `<span class="not-filled">&#9734;</span>`;
        }

        // Add the rating div to the temporary div
        tempDiv.appendChild(rateDiv);

        // Add the complete product card HTML to the container
        cardContainer.innerHTML += `
                    <div class="card">
                        <div class="image">
                            <img class="img" src=${data[i].image} alt="">
                        </div>

                        <div class="details">
                            <div class="title">${data[i].title}</div>
                            <div class="category">${data[i].category}</div>
                            ${tempDiv.innerHTML}
                            <div class="count">Rating Count: ${data[i].rating.count}</div>
                        </div>

                        <button class="btn">Buy Now</button>
                    </div>
                `;
      }
    })
    // Handle any errors that occur during the fetch operation
    .catch((error) => {
      console.error("Error fetching data:", error);
    });
});
