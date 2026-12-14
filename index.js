let count = 3;
let div = document.getElementById('spellArea');

div.textContent = count; // Show 3 right away

let timer = setInterval(() => {
  count--; // Decrease by 1
  
  if (count > 0) {
    div.textContent = count; // Show 2, then 1
  } else {
    clearInterval(timer); // Stop the timer at 0
    div.textContent = "Go!"; // Or show your random spell here
  }
}, 1000);

let btn = document.getElementById('generateButton');
let time = 3 ;
btn.addEventListener('click',()=>{
  let spells = document.getElementById('ingredientsList')
  let div = document.getElementById('spellArea')


 let items = spells.getElementsByTagName('li');
 let randomIndex = Math.floor(Math.random() * items.length);
  let randomSpell = items[randomIndex].textContent;


   let r = Math.floor(Math.random() * 256);
  let g = Math.floor(Math.random() * 256);
  let b = Math.floor(Math.random() * 256);
  
   div.textContent = randomSpell;
  
    div.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
})

let resetBtn = document.getElementById('resetButton');

resetBtn.addEventListener('click', () => {
  let div = document.getElementById('spellArea');

  div.textContent = ''; // Clear the text
  div.style.backgroundColor = ''; // Reset to default background color
});