"use client";

import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { getAppointments, SelectedDate } from '../../redux/Secertaria';

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const dispatch = useDispatch();

  // Build-time HTML and the first client render must agree. Use the visitor's
  // current month after mounting rather than freezing a date into the build.
  useEffect(() => { setCurrentDate(new Date()); }, []);

  if (!currentDate) {
    return (
      <section className="calendar-shell" aria-label="Appointment calendar" aria-busy="true">
        <p role="status">Loading calendar…</p>
      </section>
    );
  }

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const offset = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const changeMonth = delta => {
    setCurrentDate(new Date(year, month + delta, 1));
  };

  const selectDay = day => {
    const date = { year, month: month + 1, day };
    setSelectedDate(date);
    dispatch(SelectedDate(date));
    dispatch(getAppointments(date));
  };

  return (
    <section className="calendar-shell" aria-label="Appointment calendar">
      <div className="calendar-header">
        <button type="button" onClick={() => changeMonth(-1)} aria-label="Previous month">Previous</button>
        <h2 aria-live="polite">{monthNames[month]} {year}</h2>
        <button type="button" onClick={() => changeMonth(1)} aria-label="Next month">Next</button>
      </div>
      <div className="calendar-grid">
        {weekdays.map(day => <span key={day} className="calendar-weekday">{day}</span>)}
        {Array.from({ length: offset }, (_, index) => <span key={'empty-' + index} aria-hidden="true" />)}
        {Array.from({ length: daysInMonth }, (_, index) => {
          const day = index + 1;
          const selected = selectedDate?.day === day && selectedDate?.month === month + 1 && selectedDate?.year === year;
          return (
            <button type="button" key={day} aria-label={monthNames[month] + ' ' + day + ', ' + year}
              aria-pressed={selected} onClick={() => selectDay(day)}>{day}</button>
          );
        })}
      </div>
    </section>
  );
};

export default Calendar;
