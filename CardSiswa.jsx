import React, { useState } from 'react';
import './CardSiswa.css'; // Import file CSS baru

const CardSiswa = ({ nama, jurusan, angkatan }) => {
  const [likes, setLikes] = useState(0);

  const handleLikeClick = () => {
    setLikes(likes + 1);
  };

  const handleResetClick = () => {
    setLikes(0);
  };

  return (
    <div className="card-siswa">
      <h3>{nama}</h3>
      <p>Jurusan: {jurusan}</p>
      <p>Angkatan: {angkatan}</p>
      
      <div className="card-actions">
        <button onClick={handleLikeClick} className="like-btn">
          Like ({likes})
        </button>
        <button onClick={handleResetClick} className="reset-btn">
          Reset
        </button>
      </div>
    </div>
  );
};

export default CardSiswa;