import React, { useState, useRef, useEffect } from 'react';
import './ParticipantList.css';

const ParticipantList = ({ participants }) => {
  const [imageLoading, setImageLoading] = useState(participants.map(() => true));
  const imgRefs = useRef(participants.map(() => React.createRef()));
  const timeoutsRef = useRef(participants.map(() => null));

  useEffect(() => {
    participants.forEach((participant, index) => {
      const img = imgRefs.current[index].current;
      if (img && img.complete) {
        setImageLoading((prev) => prev.map((val, i) => i === index ? false : val));
      } else {
        // Fallback: hide shimmer after 3 seconds if image doesn't load
        timeoutsRef.current[index] = setTimeout(() => {
          setImageLoading((prev) => prev.map((val, i) => i === index ? false : val));
        }, 3000);
      }
    });

    return () => {
      timeoutsRef.current.forEach((timeout) => {
        if (timeout) clearTimeout(timeout);
      });
      timeoutsRef.current = participants.map(() => null);
    };
  }, [participants]);

  const handleImageLoad = (index) => {
    setImageLoading((prev) => prev.map((val, i) => i === index ? false : val));
    if (timeoutsRef.current[index]) {
      clearTimeout(timeoutsRef.current[index]);
      timeoutsRef.current[index] = null;
    }
  };

  const handleImageError = (index) => {
    setImageLoading((prev) => prev.map((val, i) => i === index ? false : val));
    if (timeoutsRef.current[index]) {
      clearTimeout(timeoutsRef.current[index]);
      timeoutsRef.current[index] = null;
    }
  };

  return (
    <div className="participant-list">
      {participants.map((participant, index) => (
        <div key={participant.id} className="participant-item">
          <div className="participant-image-container">
            {imageLoading[index] && (
              <div className="shimmer"></div>
            )}
            <img
              ref={imgRefs.current[index]}
              src={participant.image}
              alt={participant.name}
              className="participant-image"
              onLoad={() => handleImageLoad(index)}
              onError={() => handleImageError(index)}
            />
          </div>
          <div className="participant-info">
            <h3>{participant.name}</h3>
            <p>{participant.role}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ParticipantList;
