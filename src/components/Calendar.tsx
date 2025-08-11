import React from 'react';
import { Calendar as ReactCalendar } from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

interface CalendarProps {
  onChange: (date: Date) => void;
  value: Date;
  className?: string;
}

const Calendar: React.FC<CalendarProps> = ({ onChange, value, className }) => {
  return (
    <div className={className} aria-label="Calendar">
      <ReactCalendar onChange={onChange} value={value} />
    </div>
  );
};

export default Calendar;