import React from 'react';

interface TimelineProps {
  events: Array<{
    date: string;
    title: string;
    description: string;
  }>;
}

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  return (
    <div className="timeline-container">
      <ul className="timeline">
        {events.map((event, index) => (
          <li key={index} className="timeline-event">
            <div className="timeline-date">{event.date}</div>
            <div className="timeline-content">
              <h3 className="timeline-title">{event.title}</h3>
              <p>{event.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Timeline;