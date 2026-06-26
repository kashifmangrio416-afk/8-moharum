
      const display = document.getElementById('display');
      const historyLog = document.getElementById('history');
      let resetDisplayOnNextInput = false;

      function appendNumber(number) {
        if (display.value === '0' || resetDisplayOnNextInput) {
          display.value = number;
          resetDisplayOnNextInput = false;
        } else {
          display.value += number;
        }
      }

      function appendDecimal() {
        if (resetDisplayOnNextInput) {
          display.value = '0.';
          resetDisplayOnNextInput = false;
          return;
        }
        const terms = display.value.split(/[\+\-\*\/%]/);
        const currentTerm = terms[terms.length - 1];
        if (!currentTerm.includes('.')) {
          display.value += '.';
        }
      }

      function appendOperator(operator) {
        if (resetDisplayOnNextInput) resetDisplayOnNextInput = false;
        const lastChar = display.value.slice(-1);
        
        if (['+', '-', '*', '/', '%'].includes(lastChar)) {
          display.value = display.value.slice(0, -1) + operator;
        } else {
          display.value += operator;
        }
      }

      function clearDisplay() {
        display.value = '0';
        historyLog.innerText = '';
        resetDisplayOnNextInput = false;
      }

      function deleteLast() {
        if (resetDisplayOnNextInput) {
          clearDisplay();
          return;
        }
        if (display.value.length > 1) {
          display.value = display.value.slice(0, -1);
        } else {
          display.value = '0';
        }
      }

      function toggleSign() {
        let currentVal = display.value;
        if (currentVal === '0' || currentVal === 'Error') return;

        if (!/[\+\*\/%]/.test(currentVal)) {
          if (currentVal.startsWith('-')) {
            display.value = currentVal.slice(1);
          } else {
            display.value = '-' + currentVal;
          }
        }
      }

      function calculateSquare() {
        try {
          const currentResult = evalExpression(display.value);
          if (currentResult === 'Error') return;
          
          historyLog.innerText = `sqr(${display.value})`;
          display.value = parseFloat(Math.pow(Number(currentResult), 2).toFixed(10)).toString();
          resetDisplayOnNextInput = true;
        } catch {
          display.value = 'Error';
        }
      }

      function calculateRoot() {
        try {
          const currentResult = evalExpression(display.value);
          if (currentResult === 'Error') return;
          
          const val = Number(currentResult);
          if (val < 0) {
            display.value = 'Error';
          } else {
            historyLog.innerText = `√(${display.value})`;
            display.value = parseFloat(Math.sqrt(val).toFixed(10)).toString();
          }
          resetDisplayOnNextInput = true;
        } catch {
          display.value = 'Error';
        }
      }

      function calculateResult() {
        if (display.value === 'Error') return;
        const rawExpression = display.value;
        const finalResult = evalExpression(rawExpression);
        
        if (finalResult !== 'Error') {
          historyLog.innerText = rawExpression + ' =';
          display.value = finalResult;
        } else {
          display.value = 'Error';
        }
        resetDisplayOnNextInput = true;
      }

      function evalExpression(expr) {
        try {
          let sanitizedExpr = expr.replace(/%/g, '*0.01');
          let result = Function(`"use strict"; return (${sanitizedExpr})`)();
          if (result === Infinity || isNaN(result)) return 'Error';
          return parseFloat(Number(result).toFixed(10)).toString();
        } catch {
          return 'Error';
        }
      }
   