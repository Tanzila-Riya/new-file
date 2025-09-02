const maxInput = document.getElementById("max");
    const minInput = document.getElementById("min");
    const resultLabel = document.getElementById("resultLabel");
    const generateBtn = document.getElementById("generateBtn");

    // Function to get random number or error message
    function getdata() {
      const nmax = parseInt(maxInput.value);
      const nmin = parseInt(minInput.value);

      if (isNaN(nmax) || isNaN(nmin)) {
        return "Please enter both min and max numbers.";
      }

      if (nmin > nmax) {
        return "Invalid range: min should be less than or equal to max.";
      }

      return Math.floor(Math.random() * (nmax - nmin + 1)) + nmin;
    }

    // Show result on button click
    generateBtn.addEventListener("click", () => {
      const result = getdata();
      resultLabel.textContent = "Result: " + result;
    });