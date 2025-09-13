  let count = 0;
    const countEl = document.getElementById("count");

    function increment() {
      count++;
      countEl.textContent = count;
    }

    function resetCounter() {
      count = 0;
      countEl.textContent = count;
    }
 
