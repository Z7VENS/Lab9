export class UcrSignage extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.items = [
      { text: 'Aulas 5, 6, 7' },
      { text: 'Apoyo Informático' },
      { text: 'Laboratorio 1 y 2' },
      { text: 'Coordinación' }
    ];
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          --blue-ucr: #0b3d91;
          --silver-ucr: #d1d1d1;
          --accent-light: rgba(255, 255, 255, 0.15);
        }

        .sign-container {
          width: 420px;
          background-color: var(--blue-ucr);
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
          transform: perspective(1000px) rotateX(2deg);
          transition: transform 0.4s ease;
        }

        .sign-container:hover {
          transform: perspective(1000px) rotateX(0deg) scale(1.02);
        }

        .content {
          padding: 10px 0;
        }

        .section {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 30px;
          color: white;
          font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
          font-size: 1.25rem;
          font-weight: 500;
          border-bottom: 1px solid var(--accent-light);
          cursor: pointer;
          transition: all 0.3s ease;
          opacity: 0;
          transform: translateX(-20px);
          animation: slideIn 0.5s ease forwards;
        }

        /* Animación escalonada para las filas */
        ${this.items.map((_, i) => `
          .section:nth-child(${i + 1}) { animation-delay: ${0.1 * (i + 1)}s; }
        `).join('')}

        .section:hover {
          background: var(--accent-light);
          padding-left: 40px;
          color: #4dcde0;
        }

        .section:last-child {
          border-bottom: none;
          padding-bottom: 30px;
        }

        .arrow {
          width: 24px;
          height: 24px;
          fill: currentColor;
          transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .section:hover .arrow {
          transform: translateX(8px) scale(1.2);
        }

        .bottom-arc {
          background-color: var(--silver-ucr);
          padding: 25px 0;
          text-align: center;
          position: relative;
          z-index: 1;
        }

        .bottom-arc::before {
          content: '';
          position: absolute;
          top: -30px;
          left: -10%;
          width: 120%;
          height: 60px;
          background-color: var(--blue-ucr);
          border-radius: 50% 50% 0 0;
          z-index: -1;
        }

        .ucr-logo {
          font-family: 'Times New Roman', serif;
          font-size: 2.8rem;
          color: var(--blue-ucr);
          margin: 0;
          letter-spacing: 3px;
          font-weight: bold;
        }

        @keyframes slideIn {
          to { opacity: 1; transform: translateX(0); }
        }
      </style>

      <div class="sign-container">
        <div class="content">
          ${this.items.map(item => `
            <div class="section">
              <span>${item.text}</span>
              <svg class="arrow" viewBox="0 0 24 24">
                <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
              </svg>
            </div>
          `).join('')}
        </div>
        
        <div class="bottom-arc">
          <h1 class="ucr-logo">UCR</h1>
        </div>
      </div>
    `;
  }
}
customElements.define('ucr-signage', UcrSignage);