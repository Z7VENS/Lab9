export class UcrPoster extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  static get observedAttributes() {
    return ['img-src', 'title-top', 'title-bottom'];
  }

  connectedCallback() {
    this.render();
  }

  render() {
    const imgSrc = this.getAttribute('img-src') || 'img/poster.jpg';
    const topText = this.getAttribute('title-top') || 'LA SEDE';
    const bottomText = this.getAttribute('title-bottom') || 'TE ACOMPAÑA';

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          max-width: 450px;
        }

        .poster {
          position: relative;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 15px 35px rgba(0,0,0,0.4);
          background: #000;
        }

        .poster-img {
          width: 100%;
          display: block;
          opacity: 0.9;
          transition: transform 0.5s ease;
        }

        .poster:hover .poster-img {
          transform: scale(1.05);
        }

        .overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          padding: 25px;
          z-index: 2;
        }

        .header {
          display: flex;
          gap: 12px;
          margin-bottom: 15px;
        }

        .block {
          padding: 10px 15px;
          font-weight: 900;
          font-size: 1.1rem;
          font-family: sans-serif;
          animation: slideRight 0.5s ease forwards;
        }

        .cyan { 
          background: #4dcde0; 
          color: #0c1a44; 
        }

        .purple { 
          background: #9244ac; 
          color: white; 
          transform: skew(-10deg); 
          animation-delay: 0.2s;
        }

        .message {
          color: #0c1a44;
          background: rgba(255, 255, 255, 0.85);
          padding: 15px;
          border-radius: 10px;
          backdrop-filter: blur(4px);
          max-width: 80%;
          animation: fadeIn 0.8s ease-in 0.4s both;
        }

        h2 { margin: 5px 0 0; font-size: 1.4rem; }
        p { margin: 0; font-size: 0.9rem; font-weight: 600; }

        @keyframes slideRight {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      </style>

      <div class="poster">
        <div class="overlay">
          <div class="header">
            <span class="block cyan">${topText}</span>
            <span class="block purple">${bottomText}</span>
          </div>
          <div class="message">
            <p>El respeto no se negocia</p>
            <h2>¡Pará ya de acosar!</h2>
          </div>
        </div>
        <img src="${imgSrc}" class="poster-img" alt="UCR Poster">
      </div>
    `;
  }
}

customElements.define('ucr-poster', UcrPoster);