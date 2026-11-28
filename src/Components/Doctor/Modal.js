"use client";

import React, { useState } from 'react';
import SecondPhoto from './SecondPhoto'
import FirstPhoto from './FirstPhoto';
import PhotoDialog from './PhotoDialog';
const Modal = ({ data, lesion }) => {
  const [isOpen, setIsOpen] = useState(false);
  const poss = lesion?.positions1 || [];
  const positions = lesion?.positions2 || [];
  const toggleModal = () => {
    setIsOpen(!isOpen);
  };
  return (
    <>
      <button
        onClick={toggleModal}
        className="map-open-button"
        type="button">
       {data === 'second' ? 'View lower-leg regions' : 'View foot regions'}
      </button>

      {isOpen && (
        <PhotoDialog title={data === 'second' ? 'Saved lower-leg lesion locations' : 'Saved foot lesion locations'} onClose={toggleModal}>
          {data==='second'?<SecondPhoto mode='show' positions={positions}/>:<FirstPhoto mode='show' poss={poss}/>}
        </PhotoDialog>
      )}
    </>
  );
};

export default Modal;
