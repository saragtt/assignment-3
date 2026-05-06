let visitors = [];

let form = document.getElementById("ItalyForm");

let form = document.getElementById("italyForm");

form.addEventListener("submit", addVisitor);

function addVisitor(event) {
  event.preventDefault();

  console.log("submitted");
}

let visited = document.getElementById("visited").value;

let city = document.getElementById("city").value;

let tableBody = document.getElementById("tableBody");

tableBody.innerHTML += `
  <tr>
    <td>${visited}</td>
    <td>${city}</td>
  </tr>
`;
