"use client";

import React, { useState } from 'react';
import SecondPhoto from './SecondPhoto'
import { useSelector } from 'react-redux';
import FirstPhoto from './FirstPhoto';
import PhotoDialog from './PhotoDialog';
const FaqModal = ({data}) => {
  const [isOpen, setIsOpen] = useState(false);
  const poss = useSelector(state=>state.faq?.present_illness.lesion.positions1)||[]
  const positions = useSelector(state=>state.faq?.present_illness.lesion.positions2)||[] 
  const toggleModal = () => {
    setIsOpen(!isOpen);
  };
  return (
    <>
      <button
        onClick={toggleModal}
        className="map-open-button"
        type="button">
       {data==='second'?'Select lower-leg regions':'Select foot regions'}
      </button>

      {isOpen && (
        <PhotoDialog title={data === 'second' ? 'Lower-leg lesion locations' : 'Foot lesion locations'} onClose={toggleModal}>
          {data==='second'?<SecondPhoto positions={positions}/>:<FirstPhoto poss={poss}/>}
        </PhotoDialog>
      )}
    </>
  );
};

export default FaqModal;
