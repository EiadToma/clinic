'use client';

import { useId, useRef, useState } from 'react';
import { normalizeRegionIds } from '../../lib/anatomy-regions.mjs';
import styles from './AnatomyMap.module.css';

/** Image and regions share a viewBox, so every region follows the image at any size. */
export default function AnatomyMap({ title, image, width, height, regions, selected, onToggle, readOnly = false }) {
  const instanceId = useId();
  const regionRefs = useRef([]);
  const [focusIndex, setFocusIndex] = useState(0);
  const [chosenId, setChosenId] = useState(regions[0]?.id || '');
  const selectedIds = normalizeRegionIds(selected);
  const selectedSet = new Set(selectedIds);
  const selectedRegions = regions.filter(region => selectedSet.has(region.id));
  const titleId = `${instanceId}-title`;
  const helpId = `${instanceId}-help`;
  const pickerId = `${instanceId}-picker`;

  function handleKeyDown(event, index, id) {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      onToggle(id);
      return;
    }

    const offsets = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next;
    if (event.key in offsets) next = (index + offsets[event.key] + regions.length) % regions.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = regions.length - 1;
    else return;

    event.preventDefault();
    setFocusIndex(next);
    setChosenId(regions[next].id);
    regionRefs.current[next]?.focus();
  }

  return (
    <section className={styles.map} aria-labelledby={titleId}>
      <div className={styles.heading}>
        <h3 id={titleId}>{title}</h3>
        <span className={styles.legend}><span aria-hidden="true" />Selected region</span>
      </div>
      <p id={helpId} className={styles.help}>
        {readOnly
          ? 'Recorded regions are highlighted below.'
          : 'Select a region on the image or use the region picker. On the image, use arrow keys to move and Enter or Space to select.'}
      </p>

      <svg
        className={styles.illustration}
        viewBox={`0 0 ${width} ${height}`}
        width={width}
        height={height}
        role="group"
        aria-labelledby={titleId}
        aria-describedby={helpId}
      >
        <image href={image} width={width} height={height} preserveAspectRatio="xMinYMin meet" aria-hidden="true" />
        {regions.map((region, index) => {
          const isSelected = selectedSet.has(region.id);
          const Shape = region.shape === 'rect' ? 'rect' : 'ellipse';
          const geometry = region.shape === 'rect'
            ? { x: region.x, y: region.y, width: region.width, height: region.height, rx: 5 }
            : { cx: region.x + region.width / 2, cy: region.y + region.height / 2, rx: region.width / 2, ry: region.height / 2 };

          return (
            <Shape
              key={region.id}
              {...geometry}
              ref={element => { regionRefs.current[index] = element; }}
              className={`${styles.region} ${isSelected ? styles.selected : ''}`}
              data-region-id={region.id}
              data-read-only={readOnly || undefined}
              role={readOnly ? 'img' : 'button'}
              aria-label={`${region.label}${readOnly ? (isSelected ? ', selected' : ', not selected') : ''}`}
              aria-pressed={readOnly ? undefined : isSelected}
              tabIndex={readOnly ? undefined : (focusIndex === index ? 0 : -1)}
              onClick={readOnly ? undefined : () => {
                setFocusIndex(index);
                setChosenId(region.id);
                onToggle(region.id);
              }}
              onFocus={readOnly ? undefined : () => {
                setFocusIndex(index);
                setChosenId(region.id);
              }}
              onKeyDown={readOnly ? undefined : event => handleKeyDown(event, index, region.id)}
            >
              <title>{`${region.label}${isSelected ? ' (selected)' : ''}`}</title>
            </Shape>
          );
        })}
      </svg>

      {!readOnly && (
        <div className={styles.picker}>
          <label htmlFor={pickerId}>Region picker</label>
          <div className={styles.controls}>
            <select id={pickerId} value={chosenId} onChange={event => setChosenId(event.target.value)}>
              {regions.map(region => <option key={region.id} value={region.id}>{region.label}</option>)}
            </select>
            <button type="button" onClick={() => onToggle(chosenId)} aria-pressed={selectedSet.has(chosenId)}>
              {selectedSet.has(chosenId) ? 'Remove region' : 'Select region'}
            </button>
          </div>
        </div>
      )}

      <p className={styles.status} role="status" aria-live="polite">
        {selectedRegions.length === 0 ? 'No regions selected.' : `${selectedRegions.length} ${selectedRegions.length === 1 ? 'region' : 'regions'} selected.`}
      </p>
      {selectedRegions.length > 0 && (
        <ul className={styles.selection} aria-label="Selected regions">
          {selectedRegions.map(region => (
            <li key={region.id}>
              {readOnly ? region.label : (
                <button type="button" onClick={() => onToggle(region.id)} aria-label={`Remove ${region.label}`}>
                  {region.label}<span aria-hidden="true"> ×</span>
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
