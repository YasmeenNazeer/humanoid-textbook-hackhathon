---
title: Lesson 1.1 - ROS 2 Architecture and Nodes
description: Understanding the fundamental building blocks of ROS 2
sidebar_position: 2
---

# Lesson 1.1: ROS 2 Architecture and Nodes

## Learning Objectives

After completing this lesson, you will be able to:
- Explain the core concepts and architecture of ROS 2
- Create and run basic ROS 2 nodes
- Understand the purpose and function of nodes in a robotic system
- Use ROS 2 command-line tools to inspect running nodes

## Prerequisites

- Basic Python or C++ programming knowledge
- Completed the introductory module on ROS 2

## What is a Node?

A node is an executable that uses ROS 2 to communicate with other nodes. Nodes can:
- Publish data on topics
- Subscribe to data on topics
- Provide services
- Call services
- Execute actions

In a robotic system, different nodes handle different responsibilities - one node might process sensor data, another might handle motor control, and yet another might implement a navigation algorithm.

## Creating a Basic Node

Let's create a simple ROS 2 node that simply logs a message periodically.

### Python Implementation

```python
#!/usr/bin/env python3

import rclpy
from rclpy.node import Node


class MinimalNode(Node):

    def __init__(self):
        super().__init__('minimal_node')
        self.timer = self.create_timer(0.5, self.timer_callback)
        self.get_logger().info('Minimal node started')

    def timer_callback(self):
        self.get_logger().info('Hello from the minimal node!')


def main(args=None):
    rclpy.init(args=args)

    minimal_node = MinimalNode()

    try:
        rclpy.spin(minimal_node)
    except KeyboardInterrupt:
        pass
    finally:
        minimal_node.destroy_node()
        rclpy.shutdown()


if __name__ == '__main__':
    main()
```

### C++ Implementation

```cpp
#include <chrono>
#include <functional>
#include <memory>
#include <string>
#include "rclcpp/rclcpp.hpp"

using namespace std::chrono_literals;

class MinimalNode : public rclcpp::Node
{
public:
    MinimalNode()
    : Node("minimal_node")
    {
        timer_ = this->create_wall_timer(
            500ms, std::bind(&MinimalNode::timer_callback, this));
        RCLCPP_INFO(this->get_logger(), "Minimal node started");
    }

private:
    void timer_callback()
    {
        RCLCPP_INFO(this->get_logger(), "Hello from the minimal node!");
    }
    rclcpp::TimerBase::SharedPtr timer_;
};

int main(int argc, char * argv[])
{
    rclcpp::init(argc, argv);
    rclcpp::spin(std::make_shared<MinimalNode>());
    rclcpp::shutdown();
    return 0;
}
```

## Running and Managing Nodes

### Starting a Node

```bash
# Source the ROS 2 installation
source /opt/ros/humble/setup.bash  # Use your ROS 2 distribution

# Navigate to your workspace
cd ~/ros2_ws
source install/setup.bash

# Run your node
ros2 run package_name node_name
```

### Inspecting Nodes

```bash
# List all running nodes
ros2 node list

# Get information about a specific node
ros2 node info /minimal_node

# Echo node logs
rclpy.logging.rclpy_logging (or use ROS 2 tools)
```

## Key Concepts Summary

1. **Node**: An executable that uses ROS 2 to communicate with other nodes
2. **Node Composition**: Multiple nodes can run in the same process
3. **Node Parameters**: Configuration values that can be passed to nodes
4. **Node Lifecycle**: Nodes can have different states (unconfigured, inactive, active, finalized)

## Exercises

1. Create your own minimal node that publishes the current time every second
2. Modify the example node to accept a parameter for the message to publish

## Lab Exercise

Create a ROS 2 node that simulates a simple sensor. The node should:
- Publish simulated sensor readings to a topic
- Take a parameter for the sensor type (temperature, distance, etc.)
- Log its activity to help with debugging

## Module Connection

In the next lesson, we'll explore how nodes communicate with each other using topics, services, and actions - the essential communication mechanisms in ROS 2.

## Summary

Nodes are the fundamental building blocks of ROS 2 applications. Understanding how to create, run, and manage nodes is crucial for developing any robotic application. In humanoid robotics, different nodes might handle vision processing, speech recognition, motor control, or decision-making, all working together to create the robot's behavior.