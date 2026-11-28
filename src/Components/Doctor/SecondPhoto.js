'use client';

import { useDispatch } from 'react-redux';
import { updatePresent } from '../../redux/FaqSlice';
import { legRegions, toggleRegionId } from '../../lib/anatomy-regions.mjs';
import AnatomyMap from './AnatomyMap';

export default function SecondPhoto({ positions, mode }) {
  const dispatch = useDispatch();

  function toggleRegion(id) {
    if (mode === 'show') return;
    dispatch(updatePresent({
      fieldName: 'lesion',
      nestedField: 'positions2',
      value: toggleRegionId(positions, id),
    }));
  }

  return (
    <AnatomyMap
      title="Lower-leg regions"
      image="/images/feet2.png"
      width={1142}
      height={609}
      regions={legRegions}
      selected={positions}
      onToggle={toggleRegion}
      readOnly={mode === 'show'}
    />
  );
}
