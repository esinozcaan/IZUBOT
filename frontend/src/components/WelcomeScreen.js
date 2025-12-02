import React from 'react';
import '../styles/welcome.css';
import izuLogo from '../image/arma_1.png';
import welcomeBg from '../image/welcome_bg.jpg';

function WelcomeScreen({ faculties, onSelect }) {
  return (
    <div
      className="welcome-screen"
      style={{ backgroundImage: `url(${welcomeBg})` }}
    >
      <div className="welcome-overlay"></div>
      <div className="welcome-content">
        <img src={izuLogo} alt="İZÜ Logo" className="welcome-logo" />
        <h1>Merhaba, ben İZÜBot</h1>
        <h3>  İZÜ hakkında merak ettiğiniz her konuda size yardımcı olmaya çalışacağım. 
            Öncelikle size hangi konuda yardımcı olabilirim?</h3>
        <div className="faculty-buttons">
          {faculties.map((fac, idx) => (
            <button key={idx} onClick={() => onSelect(fac)}>
              {fac}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default WelcomeScreen;
