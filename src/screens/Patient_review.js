"use client";

import React, { useState } from 'react';
import Faq from './Faq';
import History from './History';

const Patient_review = () => {
  const [section, setSection] = useState('faq');
  return (
    <>
      <nav className="patient-tabs" aria-label="Patient sections">
        <button type="button" aria-pressed={section === 'faq'} onClick={() => setSection('faq')}>FAQ</button>
        <button type="button" aria-pressed={section === 'history'} onClick={() => setSection('history')}>History</button>
      </nav>
      {section === 'faq' ? <Faq /> : <History />}
    </>
  );
};

export default Patient_review;
