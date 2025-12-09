---
title: Exercise 2 - Subscriber Node
description: Create a ROS 2 subscriber that processes robot sensor data
sidebar_position: 5
---

# Exercise 2: Subscriber Node

## Objective

Create a ROS 2 subscriber node that receives sensor data from the publisher node created in Exercise 1. The node should subscribe to the `robot_sensor_data` topic, process the incoming data, and potentially perform actions based on the sensor readings.

## Requirements

1. Create a subscriber node that subscribes to the `robot_sensor_data` topic
2. Process incoming sensor data and log relevant information
3. Implement a simple data processing algorithm (e.g., calculate average, detect anomalies, etc.)
4. Include parameter configuration for processing behavior
5. Handle node shutdown gracefully

## Learning Outcomes

- Implement a ROS 2 subscriber node
- Subscribe to and process messages from a topic
- Implement data processing algorithms for sensor data
- Structure a ROS 2 node following best practices

## Setup Instructions

1. Create a new ROS 2 package (if not already created):
   ```bash
   cd ~/ros2_ws/src
   ros2 pkg create --build-type ament_python subscriber_exercise
   ```

2. Navigate to the package directory:
   ```bash
   cd ~/ros2_ws/src/subscriber_exercise
   ```

## Implementation Steps

### Step 1: Create the Subscriber Node

Create the file `subscriber_exercise/subscriber_node.py`:

```python
#!/usr/bin/env python3

import rclpy
from rclpy.node import Node
from std_msgs.msg import Float64MultiArray
from rclpy.qos import QoSProfile
import statistics


class RobotSensorSubscriber(Node):

    def __init__(self):
        super().__init__('robot_sensor_subscriber')
        
        # Declare parameters with default values
        self.declare_parameter('sensor_threshold', 4.0)
        self.declare_parameter('anomaly_detection', True)
        
        # Get parameter values
        self.sensor_threshold = self.get_parameter('sensor_threshold').value
        self.anomaly_detection = self.get_parameter('anomaly_detection').value
        
        # Create subscriber
        qos_profile = QoSProfile(depth=10)
        self.subscription = self.create_subscription(
            Float64MultiArray,
            'robot_sensor_data',
            self.sensor_callback,
            qos_profile)
        self.subscription  # prevent unused variable warning
        
        # Statistics tracking
        self.data_count = 0
        self.anomaly_count = 0
        
        self.get_logger().info(
            f'Robot Sensor Subscriber initialized:\n'
            f'  Sensor threshold: {self.sensor_threshold}\n'
            f'  Anomaly detection: {self.anomaly_detection}'
        )

    def sensor_callback(self, msg):
        self.data_count += 1
        
        # Process sensor data
        sensor_values = list(msg.data)
        self.get_logger().info(f'Received sensor data (count: {self.data_count}): {sensor_values}')
        
        # Calculate statistics
        if sensor_values:
            avg_value = statistics.mean(sensor_values)
            max_value = max(sensor_values)
            min_value = min(sensor_values)
            
            self.get_logger().info(
                f'Statistics - Avg: {avg_value:.2f}, Max: {max_value:.2f}, Min: {min_value:.2f}'
            )
            
            # Anomaly detection if enabled
            if self.anomaly_detection:
                anomalies = [v for v in sensor_values if abs(v) > self.sensor_threshold]
                if anomalies:
                    self.anomaly_count += 1
                    self.get_logger().warn(f'Anomaly detected! Values exceeding threshold: {anomalies}')
                    self.get_logger().warn(f'Total anomalies detected: {self.anomaly_count}')


def main(args=None):
    rclpy.init(args=args)
    
    subscriber = RobotSensorSubscriber()
    
    try:
        rclpy.spin(subscriber)
    except KeyboardInterrupt:
        subscriber.get_logger().info('Shutting down subscriber node...')
    finally:
        subscriber.get_logger().info(
            f'Node statistics: {subscriber.data_count} messages processed, '
            f'{subscriber.anomaly_count} anomalies detected'
        )
        subscriber.destroy_node()
        rclpy.shutdown()


if __name__ == '__main__':
    main()
```

### Step 2: Make the Script Executable

```bash
chmod +x subscriber_exercise/subscriber_node.py
```

### Step 3: Update setup.py

Update `subscriber_exercise/setup.py` to include the executable:

```python
import os
from glob import glob
from setuptools import setup

package_name = 'subscriber_exercise'

setup(
    name=package_name,
    version='0.0.0',
    packages=[package_name],
    data_files=[
        ('share/ament_index/resource_index/packages',
            ['resource/' + package_name]),
        ('share/' + package_name, ['package.xml']),
    ],
    install_requires=['setuptools'],
    zip_safe=True,
    maintainer='Your Name',
    maintainer_email='your.email@example.com',
    description='Exercise for creating a ROS2 subscriber',
    license='TODO: License declaration',
    tests_require=['pytest'],
    entry_points={
        'console_scripts': [
            'subscriber_node = subscriber_exercise.subscriber_node:main',
        ],
    },
)
```

## Testing Your Subscriber

1. Make sure your publisher node from Exercise 1 is running in one terminal:
   ```bash
   ros2 run publisher_exercise publisher_node
   ```

2. In another terminal, run your subscriber node:
   ```bash
   ros2 run subscriber_exercise subscriber_node
   ```

3. Watch the output in both terminals to see the data flow and processing:
   - Publisher should log "Published sensor data: [...]"
   - Subscriber should log "Received sensor data: [...]" and statistics

4. Try running the subscriber with custom parameters:
   ```bash
   ros2 run subscriber_exercise subscriber_node --ros-args -p sensor_threshold:=2.0 -p anomaly_detection:=False
   ```

## Verification Criteria

- [ ] Node subscribes to `robot_sensor_data` topic and receives messages
- [ ] Data processing algorithm runs and logs results
- [ ] Parameter values are correctly used and affect behavior
- [ ] Node handles shutdown gracefully on Ctrl+C
- [ ] Code follows ROS 2 best practices

## Module Connection

This exercise completes the publisher/subscriber pattern by implementing both ends of the communication. In real humanoid robots, this pattern is used extensively for sensor data distribution and system monitoring.

## Challenge Extension

Expand your subscriber to also publish processed data to a new topic (e.g., `processed_sensor_data`). This demonstrates how nodes can act as both subscribers and publishers in a ROS 2 system.