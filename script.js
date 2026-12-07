const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
//Add your code here
	const priceElements = document.querySelectorAll(".prices");
  let total = 0;

  priceElements.forEach((cell) => {
    total += Number(cell.textContent) || 0;
  });

  const existingAns = document.getElementById("ans");
  if (existingAns) {
    existingAns.textContent = total;
    return;
  }

  const table = document.querySelector("table");
  const totalRow = document.createElement("tr");
  const totalCell = document.createElement("td");

  totalCell.id = "ans";
  totalCell.colSpan = 2;
  totalCell.textContent = total;

  totalRow.appendChild(totalCell);
  table.appendChild(totalRow);
  
};

getSumBtn.addEventListener("click", getSum);

