---
title: Lesson 2.1 - Gazebo Simulation Basics
description: Understanding the fundamentals of Gazebo for robotics simulation
sidebar_position: 8
---

# Lesson 2.1: Gazebo Simulation Basics

## Learning Objectives

After completing this lesson, you will be able to:
- Launch and configure Gazebo simulation environments
- Understand Gazebo's architecture and main components
- Import and configure robot models in Gazebo
- Control robots within the simulation environment
- Interface Gazebo with ROS/ROS 2 systems

## Prerequisites

- Completion of Module 1 (ROS 2 fundamentals)
- Basic understanding of physics concepts

## What is Gazebo?

Gazebo is a 3D simulation environment for robotics that provides:
- High-fidelity physics simulation
- Realistic rendering of environments
- Integration with ROS/ROS 2
- A library of robots and environments
- Plugins for custom simulation capabilities

Gazebo is widely used in robotics research and development as a safe environment to test algorithms before deployment on real robots.

## Gazebo Architecture

Gazebo consists of several key components:

1. **Server (gzserver/gazebo)**: The physics simulator and sensor engine
2. **Client (gzclient)**: The graphical user interface
3. **Plugins**: Extend Gazebo's capabilities (sensors, controllers, etc.)
4. **Models**: 3D representations of robots and objects
5. **Worlds**: Environment descriptions including physics properties

## Installing Gazebo

The recommended version for robotics applications is Gazebo Garden (or Gazebo Harmonic for ROS 2 Humble users):

```bash
# For Ubuntu 22.04:
sudo apt update
sudo apt install gazebo
```

## Launching Gazebo

### Basic Launch

```bash
# Start gazebo server
gz sim -s

# Start gazebo client
gz sim -g
```

### Running with a World File

```bash
gz sim -r -v 1 empty.sdf
```

## Gazebo Models and URDF

Gazebo primarily uses SDF (Simulation Description Format) to describe models and worlds, but it can also work with URDF (Unified Robot Description Format) through the robot_state_publisher and joint_state_publisher nodes.

### Converting URDF to SDF

```bash
gz sdf -p robot.urdf
```

### Loading URDF into Gazebo

When working with ROS 2, URDF files are typically loaded this way:

```xml
<!-- In a launch file -->
<node name="spawn_entity" pkg="gazebo_ros" exec="spawn_entity.py" 
      args="-topic robot_description -entity my_robot"/>
```

## Robot Simulation in Gazebo

### Basic Robot Model (SDF Example)

```xml
<?xml version="1.0" ?>
<sdf version="1.7">
  <model name="simple_robot">
    <link name="chassis">
      <pose>0 0 0.1 0 0 0</pose>
      <collision name="collision">
        <geometry>
          <box>
            <size>1.0 0.5 0.2</size>
          </box>
        </geometry>
      </collision>
      <visual name="visual">
        <geometry>
          <box>
            <size>1.0 0.5 0.2</size>
        </geometry>
      </visual>
      <inertial>
        <mass>1.0</mass>
        <inertia>
          <ixx>0.1</ixx>
          <iyy>0.1</iyy>
          <izz>0.1</izz>
        </inertia>
      </inertial>
    </link>
  </model>
</sdf>
```

## Controlling Robots in Gazebo

### Using ROS 2 Topics

Robots in Gazebo are typically controlled through ROS 2 topics:

- `/cmd_vel` - For differential drive robots
- `/joint_commands` - For joint position/velocity control
- Service calls - For more complex behaviors

### Example: Publishing to Cmd Vel

```python
import rclpy
from rclpy.node import Node
from geometry_msgs.msg import Twist

class TeleopNode(Node):
    def __init__(self):
        super().__init__('teleop_node')
        self.publisher = self.create_publisher(Twist, '/cmd_vel', 10)
        
        # Send forward command
        msg = Twist()
        msg.linear.x = 1.0  # Move forward at 1 m/s
        self.publisher.publish(msg)

def main(args=None):
    rclpy.init(args=args)
    node = TeleopNode()
    rclpy.spin(node)
    node.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Sensors in Gazebo

Gazebo supports many sensor types:

- **Camera**: Visual sensors
- **Lidar/Laser**: Range finders
- **IMU**: Inertial measurement units
- **GPS**: Global positioning
- **Force/Torque**: Joint force/torque sensors

### Example: Adding a Camera to a Robot

```xml
<sensor name="camera" type="camera">
  <camera name="head">
    <horizontal_fov>1.047</horizontal_fov>
    <image>
      <width>640</width>
      <height>480</height>
      <format>R8G8B8</format>
    </image>
    <clip>
      <near>0.1</near>
      <far>100</far>
    </clip>
  </camera>
  <always_on>1</always_on>
  <update_rate>30</update_rate>
  <visualize>true</visualize>
</sensor>
```

## Gazebo Plugins

Plugins extend Gazebo's functionality. Common plugins include:

- **libgazebo_ros_diff_drive.so**: Differential drive controller
- **libgazebo_ros_joint_state_publisher.so**: Joint state publisher
- **libgazebo_ros_camera.so**: Camera sensors

## Exercises

1. Launch Gazebo and explore the interface
2. Create a simple world file with a robot model
3. Add a camera sensor to the robot and verify topic publication
4. Control the robot using ROS 2 topics

## Module Connection

This lesson provides the foundation for simulating robots in Gazebo. The next lesson will cover Unity as an alternative simulation environment with different capabilities for visualization and interaction.

## Summary

Gazebo is a powerful simulation environment specifically designed for robotics. Understanding its architecture and how to integrate it with ROS/ROS 2 systems is crucial for developing and testing robotic applications before deployment on real hardware.