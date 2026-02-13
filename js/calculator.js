import { app } from "../../../scripts/app.js";

const CALC_STYLES = `
.calc-widget {
  --calc-bg: #1a1a2e;
  --calc-display-bg: #0d0d1a;
  --calc-btn: #2a2a40;
  --calc-btn-hover: #3a3a55;
  --calc-btn-active: #4a4a65;
  --calc-btn-op: #4a3a6e;
  --calc-btn-op-hover: #5c4a85;
  --calc-btn-eq: #2d6a4f;
  --calc-btn-eq-hover: #3a8563;
  --calc-btn-clear: #6a2d2d;
  --calc-btn-clear-hover: #853a3a;
  --calc-btn-fn: #2d4a6a;
  --calc-btn-fn-hover: #3a5c85;
  --calc-btn-var: #6a5a2d;
  --calc-btn-var-hover: #857038;
  --calc-text: #e8e8f0;
  --calc-text-dim: #8888aa;
  --calc-border: #333355;

  background: var(--calc-bg);
  border-radius: 10px;
  border: 1px solid var(--calc-border);
  font-family: 'Segoe UI', 'SF Pro', -apple-system, sans-serif;
  color: var(--calc-text);
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 360px;
  user-select: none;
  overflow: hidden;
  box-sizing: border-box;
}
.calc-widget * { box-sizing: border-box; }

.calc-display {
  background: var(--calc-display-bg);
  padding: 10px 14px 8px;
  border-bottom: 1px solid var(--calc-border);
  flex-shrink: 0;
}
.calc-display-expr {
  font-size: 11px;
  color: var(--calc-text-dim);
  min-height: 16px;
  text-align: right;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.calc-display-value {
  font-size: 26px;
  font-weight: 300;
  text-align: right;
  min-height: 34px;
  line-height: 34px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  letter-spacing: 0.5px;
}

.calc-buttons {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 3px;
  padding: 5px;
  flex: 1;
}

.calc-btn {
  background: var(--calc-btn);
  border: none;
  border-radius: 6px;
  color: var(--calc-text);
  font-size: 14px;
  font-weight: 400;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 32px;
  transition: background 0.1s;
  padding: 2px;
}
.calc-btn:hover { background: var(--calc-btn-hover); }
.calc-btn:active { background: var(--calc-btn-active); transform: scale(0.96); }

.calc-btn.op { background: var(--calc-btn-op); }
.calc-btn.op:hover { background: var(--calc-btn-op-hover); }

.calc-btn.eq { background: var(--calc-btn-eq); }
.calc-btn.eq:hover { background: var(--calc-btn-eq-hover); }

.calc-btn.clear { background: var(--calc-btn-clear); }
.calc-btn.clear:hover { background: var(--calc-btn-clear-hover); }

.calc-btn.fn { background: var(--calc-btn-fn); font-size: 11px; }
.calc-btn.fn:hover { background: var(--calc-btn-fn-hover); }

.calc-btn.var { background: var(--calc-btn-var); font-weight: 600; }
.calc-btn.var:hover { background: var(--calc-btn-var-hover); }

.calc-btn.wide2 { grid-column: span 2; }

.calc-mode-toggle {
  display: flex;
  gap: 2px;
  padding: 4px 5px 0;
}
.calc-mode-btn {
  flex: 1;
  background: transparent;
  border: 1px solid var(--calc-border);
  border-radius: 4px;
  color: var(--calc-text-dim);
  font-size: 10px;
  padding: 3px;
  cursor: pointer;
}
.calc-mode-btn.active {
  background: var(--calc-btn-fn);
  color: var(--calc-text);
  border-color: var(--calc-btn-fn-hover);
}
`;

const BASIC_BUTTONS = [
  { label: "C", type: "clear", action: "clear" },
  { label: "(", action: "append", value: "(" },
  { label: ")", action: "append", value: ")" },
  { label: "\u232B", type: "clear", action: "backspace" },
  { label: "\u00F7", type: "op", action: "append", value: "/" },

  { label: "A", type: "var", action: "append", value: "A" },
  { label: "B", type: "var", action: "append", value: "B" },
  { label: "C\u1d65", type: "var", action: "append", value: "C" },
  { label: "%", type: "op", action: "append", value: "%" },
  { label: "\u00D7", type: "op", action: "append", value: "*" },

  { label: "7", action: "append", value: "7" },
  { label: "8", action: "append", value: "8" },
  { label: "9", action: "append", value: "9" },
  { label: "\u2212", type: "op", action: "append", value: "-" },
  { label: "+", type: "op", action: "append", value: "+" },

  { label: "4", action: "append", value: "4" },
  { label: "5", action: "append", value: "5" },
  { label: "6", action: "append", value: "6" },
  { label: "x\u00B2", type: "op", action: "append", value: "**2" },
  { label: "\u221A", type: "op", action: "wrap", value: "sqrt" },

  { label: "1", action: "append", value: "1" },
  { label: "2", action: "append", value: "2" },
  { label: "3", action: "append", value: "3" },
  { label: "=", type: "eq", action: "evaluate", wide: true },

  { label: "0", action: "append", value: "0", wide: true },
  { label: ".", action: "append", value: "." },
  { label: "+/\u2212", action: "negate" },
  { label: "AC", type: "clear", action: "allclear" },
];

const SCI_BUTTONS = [
  { label: "C", type: "clear", action: "clear" },
  { label: "(", action: "append", value: "(" },
  { label: ")", action: "append", value: ")" },
  { label: "\u232B", type: "clear", action: "backspace" },
  { label: "\u00F7", type: "op", action: "append", value: "/" },

  { label: "A", type: "var", action: "append", value: "A" },
  { label: "B", type: "var", action: "append", value: "B" },
  { label: "C\u1d65", type: "var", action: "append", value: "C" },
  { label: "\u03C0", type: "fn", action: "append", value: "pi" },
  { label: "e", type: "fn", action: "append", value: "e" },

  { label: "sin", type: "fn", action: "wrap", value: "sin" },
  { label: "cos", type: "fn", action: "wrap", value: "cos" },
  { label: "tan", type: "fn", action: "wrap", value: "tan" },
  { label: "%", type: "op", action: "append", value: "%" },
  { label: "\u00D7", type: "op", action: "append", value: "*" },

  { label: "log", type: "fn", action: "wrap", value: "log10" },
  { label: "ln", type: "fn", action: "wrap", value: "log" },
  { label: "x\u02B8", type: "op", action: "append", value: "**" },
  { label: "\u2212", type: "op", action: "append", value: "-" },
  { label: "+", type: "op", action: "append", value: "+" },

  { label: "7", action: "append", value: "7" },
  { label: "8", action: "append", value: "8" },
  { label: "9", action: "append", value: "9" },
  { label: "x\u00B2", type: "op", action: "append", value: "**2" },
  { label: "\u221A", type: "op", action: "wrap", value: "sqrt" },

  { label: "4", action: "append", value: "4" },
  { label: "5", action: "append", value: "5" },
  { label: "6", action: "append", value: "6" },
  { label: "=", type: "eq", action: "evaluate", wide: true },

  { label: "1", action: "append", value: "1" },
  { label: "2", action: "append", value: "2" },
  { label: "3", action: "append", value: "3" },
  { label: "+/\u2212", action: "negate" },
  { label: "AC", type: "clear", action: "allclear" },

  { label: "0", action: "append", value: "0", wide: true },
  { label: ".", action: "append", value: "." },
  { label: "abs", type: "fn", action: "wrap", value: "abs" },
  { label: "mod", type: "op", action: "append", value: "%" },
];

class CalculatorUI {
  constructor(node, container) {
    this.node = node;
    this.container = container;
    this.expression = "";
    this.displayValue = "0";
    this.history = "";
    this.justEvaluated = false;
    this.mode = "basic";

    // Restore expression from saved widget state
    const exprWidget = this.node.widgets?.find(w => w.name === "calc_expression");
    if (exprWidget && exprWidget.value && exprWidget.value !== "0") {
      this.expression = exprWidget.value;
      this.displayValue = exprWidget.value;
    }

    this.build();
  }

  build() {
    this.container.innerHTML = "";

    if (!document.getElementById("calc-widget-styles")) {
      const style = document.createElement("style");
      style.id = "calc-widget-styles";
      style.textContent = CALC_STYLES;
      document.head.appendChild(style);
    }

    const root = document.createElement("div");
    root.className = "calc-widget";

    // Display
    const display = document.createElement("div");
    display.className = "calc-display";
    this.exprEl = document.createElement("div");
    this.exprEl.className = "calc-display-expr";
    this.valueEl = document.createElement("div");
    this.valueEl.className = "calc-display-value";
    this.valueEl.textContent = "0";
    display.appendChild(this.exprEl);
    display.appendChild(this.valueEl);
    root.appendChild(display);

    // Mode toggle
    const modeToggle = document.createElement("div");
    modeToggle.className = "calc-mode-toggle";
    ["basic", "sci"].forEach(m => {
      const btn = document.createElement("button");
      btn.className = "calc-mode-btn" + (m === this.mode ? " active" : "");
      btn.textContent = m === "basic" ? "Basic" : "Scientific";
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.mode = m;
        this.build();
      });
      modeToggle.appendChild(btn);
    });
    root.appendChild(modeToggle);

    // Buttons
    const grid = document.createElement("div");
    grid.className = "calc-buttons";
    const buttons = this.mode === "basic" ? BASIC_BUTTONS : SCI_BUTTONS;
    for (const b of buttons) {
      const btn = document.createElement("button");
      btn.className = "calc-btn" + (b.type ? " " + b.type : "") + (b.wide ? " wide2" : "");
      btn.textContent = b.label;
      btn.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        e.preventDefault();
        this.handleButton(b);
      });
      grid.appendChild(btn);
    }
    root.appendChild(grid);

    root.addEventListener("pointerdown", (e) => e.stopPropagation());
    root.addEventListener("mousedown", (e) => e.stopPropagation());

    this.container.appendChild(root);
    this.updateDisplay();
  }

  handleButton(b) {
    switch (b.action) {
      case "clear":
        this.expression = "";
        this.displayValue = "0";
        this.history = "";
        this.justEvaluated = false;
        break;
      case "allclear":
        this.expression = "";
        this.displayValue = "0";
        this.history = "";
        this.justEvaluated = false;
        break;
      case "backspace":
        if (this.justEvaluated) {
          this.expression = "";
          this.displayValue = "0";
          this.justEvaluated = false;
        } else {
          this.expression = this.expression.slice(0, -1);
          this.displayValue = this.expression || "0";
        }
        break;
      case "append":
        if (this.justEvaluated) {
          const isDigitOrDot = /^[0-9.]$/.test(b.value);
          if (isDigitOrDot || /^[ABC]$/.test(b.value)) {
            this.expression = b.value;
          } else {
            this.expression = this.displayValue + b.value;
          }
          this.justEvaluated = false;
        } else {
          this.expression += b.value;
        }
        this.displayValue = this.expression;
        break;
      case "wrap":
        if (this.justEvaluated) {
          this.expression = b.value + "(" + this.displayValue + ")";
          this.justEvaluated = false;
        } else if (this.expression) {
          this.expression = b.value + "(" + this.expression + ")";
        } else {
          this.expression = b.value + "(";
        }
        this.displayValue = this.expression;
        break;
      case "negate":
        if (this.expression) {
          if (this.expression.startsWith("-")) {
            this.expression = this.expression.slice(1);
          } else {
            this.expression = "-" + this.expression;
          }
          this.displayValue = this.expression;
        }
        break;
      case "evaluate":
        this.evaluate();
        break;
    }
    this.updateDisplay();
    this.syncToNode();
  }

  evaluate() {
    if (!this.expression) return;
    try {
      const expr = this.expression
        .replace(/pi/g, String(Math.PI))
        .replace(/(?<![a-zA-Z])e(?![a-zA-Z0-9])/g, String(Math.E))
        .replace(/sqrt\(/g, "Math.sqrt(")
        .replace(/sin\(/g, "Math.sin(")
        .replace(/cos\(/g, "Math.cos(")
        .replace(/tan\(/g, "Math.tan(")
        .replace(/log10\(/g, "Math.log10(")
        .replace(/(?<![0-9a-zA-Z.])log\(/g, "Math.log(")
        .replace(/abs\(/g, "Math.abs(")
        .replace(/ceil\(/g, "Math.ceil(")
        .replace(/floor\(/g, "Math.floor(");

      if (!/[ABC]/.test(this.expression)) {
        const result = Function('"use strict"; return (' + expr + ')')();
        this.history = this.expression + " =";
        this.displayValue = this.formatNumber(result);
        this.expression = this.displayValue;
        this.justEvaluated = true;
      } else {
        this.history = this.expression + "  [queue to evaluate]";
        this.justEvaluated = true;
      }
    } catch (e) {
      this.history = this.expression + " = Error";
      this.displayValue = "Error";
      this.expression = "";
      this.justEvaluated = false;
    }
  }

  formatNumber(n) {
    if (!isFinite(n)) return String(n);
    const s = parseFloat(n.toPrecision(12));
    return String(s);
  }

  updateDisplay() {
    if (this.exprEl) this.exprEl.textContent = this.history;
    if (this.valueEl) this.valueEl.textContent = this.displayValue;
  }

  syncToNode() {
    const w = this.node.widgets?.find(w => w.name === "calc_expression");
    if (w) {
      w.value = this.expression || "0";
    }
  }
}

app.registerExtension({
  name: "ComfyUI.Calculator",
  nodeCreated(node) {
    const comfyClass = node.constructor?.comfyClass || "";
    if (comfyClass !== "Calculator") return;

    // Hide the calc_expression text widget - it's just for serialization
    const exprWidget = node.widgets?.find(w => w.name === "calc_expression");
    if (exprWidget) {
      exprWidget.type = "hidden";
      exprWidget.computeSize = () => [0, -4];
    }

    const container = document.createElement("div");
    container.style.width = "100%";
    container.style.height = "100%";
    container.style.minHeight = "360px";

    node.addDOMWidget(
      "calculator_ui",
      "calculator-widget",
      container,
      {
        getMinHeight: () => 440,
        hideOnZoom: false,
        serialize: false,
      }
    );

    node.setSize([260, 540]);

    setTimeout(() => {
      new CalculatorUI(node, container);
    }, 50);
  },
});
