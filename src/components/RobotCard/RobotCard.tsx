import React from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';

// Define TypeScript types for our robot data
type RobotType = 'humanoid' | 'industrial' | 'mobile' | 'service';

interface RobotSpecs {
  name: string;
  type: RobotType;
  joints: number;
  sensors: string[];
  capabilities: string[];
  year: number;
  manufacturer: string;
  description: string;
}

// Define props type for the RobotCard component
interface RobotCardProps {
  robot: RobotSpecs;
  variant?: 'default' | 'featured';
  showDescription?: boolean;
}

// RobotCard component with TypeScript interfaces
const RobotCard: React.FC<RobotCardProps> = ({ 
  robot, 
  variant = 'default', 
  showDescription = true 
}) => {
  return (
    <div className={clsx(
      'col col--4',
      'margin-bottom--lg',
      variant === 'featured' ? 'featured-robot-card' : 'robot-card'
    )}>
      <div className="card">
        <div className="card__header">
          <Heading as="h3">{robot.name}</Heading>
          <small className="string">{robot.type}</small>
        </div>
        <div className="card__body">
          <p><strong>Year:</strong> {robot.year}</p>
          <p><strong>Manufacturer:</strong> {robot.manufacturer}</p>
          <p><strong>Joints:</strong> {robot.joints}</p>
          <p><strong>Sensors:</strong> {robot.sensors.join(', ')}</p>
          <p><strong>Capabilities:</strong> {robot.capabilities.join(', ')}</p>
          {showDescription && <p>{robot.description}</p>}
        </div>
      </div>
    </div>
  );
};

// Define props type for the RobotList component
interface RobotListProps {
  robots: RobotSpecs[];
  title?: string;
  showDescription?: boolean;
}

// RobotList component that uses RobotCard
const RobotList: React.FC<RobotListProps> = ({ 
  robots, 
  title = 'Robot Fleet', 
  showDescription = true 
}) => {
  return (
    <section className="margin-vert--lg">
      <Heading as="h2" className="text--center margin-bottom--lg">{title}</Heading>
      <div className="row">
        {robots.map((robot, index) => (
          <RobotCard 
            key={index} 
            robot={robot} 
            showDescription={showDescription} 
          />
        ))}
      </div>
    </section>
  );
};

// Export both components
export { RobotCard, RobotList, type RobotSpecs, type RobotType };