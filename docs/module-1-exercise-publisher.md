---
title: Exercise 1 - Publisher Node
description: Create a ROS 2 publisher that sends robot sensor data
sidebar_position: 4
---

# Exercise 1: Publisher Node

## Objective

Create a ROS 2 publisher node that simulates sending sensor data from a humanoid robot. The node should publish messages to a topic at regular intervals, simulating data from sensors like cameras, IMUs, or joint encoders.

## Requirements

1. Create a publisher node that publishes messages to a topic named `robot_sensor_data`
2. The message should contain simulated sensor readings (you can use the `std_msgs/Float64MultiArray` or create a custom message)
3. Publish data at a rate of 10Hz (every 100ms)
4. Include logging to show when messages are published
5. Make the sensor type a parameter that can be set when launching the node

## Learning Outcomes

- Implement a ROS 2 publisher node
- Use ROS 2 parameters for node configuration
- Apply the publisher/subscriber communication pattern
- Structure a ROS 2 node following best practices

## Setup Instructions

1. Create a new ROS 2 package (if not already created):
   ```bash
   cd ~/ros2_ws/src
   ros2 pkg create --build-type ament_python publisher_exercise
   ```

2. Navigate to the package directory:
   ```bash
   cd ~/ros2_ws/src/publisher_exercise
   ```

## Implementation Steps

### Step 1: Create the Publisher Node

Create the file `publisher_exercise/publisher_node.py`:

```python
#!/usr/bin/env python3

import rclpy
from rclpy.node import Node
from std_msgs.msg import Float64MultiArray
from rclpy.qos import QoSProfile


class RobotSensorPublisher(Node):

    def __init__(self):
        super().__init__('robot_sensor_publisher')
        
        # Declare parameters with default values
        self.declare_parameter('sensor_type', 'imu')
        self.declare_parameter('publish_rate', 10)  # Hz
        self.declare_parameter('sensor_count', 6)   # Number of simulated sensors
        
        # Get parameter values
        self.sensor_type = self.get_parameter('sensor_type').value
        self.publish_rate = self.get_parameter('publish_rate').value
        self.sensor_count = self.get_parameter('sensor_count').value
        
        # Create publisher
        qos_profile = QoSProfile(depth=10)
        self.publisher = self.create_publisher(Float64MultiArray, 'robot_sensor_data', qos_profile)
        
        # Create timer
        timer_period = 1.0 / self.publish_rate  # seconds
        self.timer = self.create_timer(timer_period, self.timer_callback)
        
        # Initialize sensor data
        self.sensor_values = [0.0] * self.sensor_count
        
        self.get_logger().info(
            f'Robot Sensor Publisher initialized:\n'
            f'  Sensor type: {self.sensor_type}\n'
            f'  Publish rate: {self.publish_rate} Hz\n'
            f'  Number of sensors: {self.sensor_count}'
        )
        
        # Counter for simulation
        self.counter = 0

    def timer_callback(self):
        # Simulate sensor data (sine wave pattern)
        import math
        for i in range(self.sensor_count):
            self.sensor_values[i] = math.sin(self.counter * 0.1 + i) * 5.0  # Scale to [-5, 5]
        
        # Create and publish message
        msg = Float64MultiArray()
        msg.data = self.sensor_values
        self.publisher.publish(msg)
        
        self.get_logger().info(f'Published sensor data: {msg.data}')
        self.counter += 1


def main(args=None):
    rclpy.init(args=args)
    
    publisher = RobotSensorPublisher()
    
    try:
        rclpy.spin(publisher)
    except KeyboardInterrupt:
        pass
    finally:
        publisher.destroy_node()
        rclpy.shutdown()


if __name__ == '__main__':
    main()
```

### Step 2: Make the Script Executable

```bash
chmod +x publisher_exercise/publisher_node.py
```

### Step 3: Update setup.py

Update `publisher_exercise/setup.py` to include the executable:

```python
import os
from glob import glob
from setuptools import setup

package_name = 'publisher_exercise'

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
    description='Exercise for creating a ROS2 publisher',
    license='TODO: License declaration',
    tests_require=['pytest'],
    entry_points={
        'console_scripts': [
            'publisher_node = publisher_exercise.publisher_node:main',
        ],
    },
)
```

## Testing Your Publisher

1. Build your package:
   ```bash
   cd ~/ros2_ws
   colcon build --packages-select publisher_exercise
   source install/setup.bash
   ```

2. Run your publisher node:
   ```bash
   ros2 run publisher_exercise publisher_node
   ```

3. In another terminal, echo the topic to verify messages are being published:
   ```bash
   ros2 topic echo /robot_sensor_data
   ```

4. Try running with custom parameters:
   ```bash
   ros2 run publisher_exercise publisher_node --ros-args -p sensor_type:=lidar -p publish_rate:=5
   ```

## Verification Criteria

- [ ] Node publishes messages to `robot_sensor_data` topic
- [ ] Messages are published at the specified rate
- [ ] Parameter values are correctly used and logged
- [ ] Node handles shutdown gracefully on Ctrl+C
- [ ] Code follows ROS 2 best practices

## Module Connection

This exercise demonstrates the publisher/subscriber communication pattern that forms the backbone of ROS 2. In the next exercise, you'll create a subscriber node that receives and processes these sensor messages.

## Challenge Extension

Modify your publisher to use a custom message type instead of `Float64MultiArray`. Create a new message definition file and update your publisher to use it.