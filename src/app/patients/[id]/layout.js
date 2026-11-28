'use client';

import { useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { preparePatientDraft } from '@/redux/FaqSlice';
import Loading from '@/Components/Loading';

export default function PatientLayout({ children }) {
  const { id } = useParams();
  const dispatch = useDispatch();
  const draftPatientId = useSelector(state => state.faq.draftPatientId);

  useEffect(() => { dispatch(preparePatientDraft(id)); }, [dispatch, id]);

  // Mount fields only after the draft belongs to this patient's URL.
  if (draftPatientId !== id) return <Loading />;
  return <div key={id}>{children}</div>;
}
