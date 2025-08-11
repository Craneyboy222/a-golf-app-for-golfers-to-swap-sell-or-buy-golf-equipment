import React from 'react';
import ReactTimePicker from 'react-time-picker';

interface TimePickerProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

const TimePicker: React.FC<TimePickerProps> = ({ value, onChange, className }) => {
  return (
    <div className={className} aria-label="Time picker">
      <ReactTimePicker onChange={onChange} value={value} />
    </div>
  );
};

export default TimePicker;