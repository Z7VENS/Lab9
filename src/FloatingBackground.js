export class FloatingBackground extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          z-index: -1; /* Se queda atrás de todo */
          overflow: hidden;
          pointer-events: none; /* No interfiere con los clics */
          background: #f0f2f5;
        }

        .floating-text {
          position: absolute;
          font-family: 'Arial', sans-serif;
          font-weight: bold;
          font-size: 2rem;
          color: rgba(11, 61, 145, 0.08); 
          white-space: nowrap;
          user-select: none;
          animation: floatAround 25s linear infinite alternate;
        }

        @keyframes floatAround {
          0% {
            transform: translate(10vw, 10vh) rotate(0deg);
          }
          33% {
            transform: translate(70vw, 30vh) rotate(10deg);
          }
          66% {
            transform: translate(20vw, 80vh) rotate(-10deg);
          }
          100% {
            transform: translate(60vw, 60vh) rotate(5deg);
          }
        }

        .copy-2 {
          animation: floatAround 35s linear infinite alternate-reverse;
          color: rgba(146, 68, 172, 0.05); 
        }
      </style>

      <div class="floating-text">Steven Rodriguez C36675 Lab9</div>
      <div class="floating-text copy-2">Steven Rodriguez C36675 Lab9</div>
    `;
  }
}

customElements.define('floating-background', FloatingBackground);