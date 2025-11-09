 const display = document.getElementById('display');

    function append(value) {
      display.value += value;
    }

    function clearDisplay() {
      display.value = '';
    }

    function toggleSign() {
      if (display.value) {
        if (display.value.charAt(0) === '-') {
          display.value = display.value.substring(1);
        } else {
          display.value = '-' + display.value;
        }
      }
    }

    function calculate() {
      try {
        display.value = eval(display.value.replace('÷', '/').replace('×', '*'));
      } catch {
     
      }
    }