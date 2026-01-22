import { useState, useEffect } from 'react';
import './FallingEnvelope.css';

export default function FallingEnvelope({ enabled = false, image = '', speed = 3, quantity = 10 }) {
  const [envelopes, setEnvelopes] = useState([]);

  useEffect(() => {
    if (!enabled) {
      setEnvelopes([]);
      return;
    }

    // Tạo bao lì xì rơi tự nhiên như hoa
    const newEnvelopes = Array.from({ length: quantity }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 1.5,
      duration: 6 + Math.random() * 3,
      swingAmount: 25 + Math.random() * 40,
    }));

    setEnvelopes(newEnvelopes);

    // Tạo bao lì xì mới khi cái cũ rơi xong
    const interval = setInterval(() => {
      setEnvelopes(prev => 
        prev.map(env => ({
          ...env,
          left: Math.random() * 100,
          delay: Math.random() * 0.5,
          swingAmount: 25 + Math.random() * 40,
        }))
      );
    }, 9000);

    return () => clearInterval(interval);
  }, [enabled, quantity, speed]);

  if (!enabled) return null;

  return (
    <div className="falling-envelope-container">
      {envelopes.map(env => (
        <div
          key={env.id}
          className="falling-envelope"
          style={{
            left: `${env.left}%`,
            '--delay': `${env.delay}s`,
            '--duration': `${env.duration}s`,
            '--swing': `${env.swingAmount}px`,
          }}
        >
          {image ? (
            <img src={image} alt="Bao lì xì" className="envelope-image" />
          ) : (
            <div className="envelope-default">
              <span className="envelope-text">Lì xì</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
