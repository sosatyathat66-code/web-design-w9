const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "gray"];

//
// Get a random color among the list of available colors
//
function randomColor() {
  const randomIndex = Math.floor(Math.random() * COLORS.length);
  return COLORS[randomIndex];
}

//
// Create a new card
//
function createCard() {
 
  // 1 - Random color for card
  const card = document.createElement('div');
  card.className = 'card';
  card.style.backgroundColor = randomColor();
   
  // 2 - Set card text
  const description = document.createElement('p');
  description.textContent = 'Description';
  card.appendChild(description);

  // 3 - Set card footer
  const footer = document.createElement('div');
  footer.className = 'card-footer';
  card.appendChild(footer);

  //  4 - Manage footer button
  const removeButton = document.createElement('button');
  removeButton.type = 'button';
  removeButton.textContent = 'Remove Card';
  removeButton.addEventListener('click', function () {
    card.remove();
  });
  footer.appendChild(removeButton);

  // 5 - Add card to containers
  document.querySelector('.container').appendChild(card);
}


//--------------------------------------------------
// Code Start
//--------------------------------------------------

const btnCreate = document.querySelector('#create');
btnCreate.addEventListener('click', createCard);