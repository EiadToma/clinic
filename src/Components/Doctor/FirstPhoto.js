'use client';

import { useDispatch } from 'react-redux';
import { updatePresent } from '../../redux/FaqSlice';
import { footRegions, toggleRegionId } from '../../lib/anatomy-regions.mjs';
import AnatomyMap from './AnatomyMap';

export default function FirstPhoto({ poss, mode }) {
  const dispatch = useDispatch();

  function toggleRegion(id) {
    if (mode === 'show') return;
    dispatch(updatePresent({
      fieldName: 'lesion',
      nestedField: 'positions1',
      value: toggleRegionId(poss, id),
    }));
  }

  return (
    <AnatomyMap
      title="Foot regions"
      image="/images/feet.png"
      width={600}
      height={694}
      regions={footRegions}
      selected={poss}
      onToggle={toggleRegion}
      readOnly={mode === 'show'}
    />
  );
}
