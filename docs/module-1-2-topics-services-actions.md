---
title: Lesson 1.2 - Topics, Services, and Actions
description: Understanding the communication patterns in ROS 2
sidebar_position: 3
---

# Lesson 1.2: Topics, Services, and Actions

## Learning Objectives

After completing this lesson, you will be able to:
- Implement publisher and subscriber nodes using topics
- Create and use services for request/reply communication
- Understand and implement actions for long-running tasks
- Choose the appropriate communication pattern for different robot tasks

## Prerequisites

- Understanding of ROS 2 nodes from the previous lesson
- Basic Python or C++ programming knowledge

## Communication Patterns in ROS 2

ROS 2 provides three main communication patterns for nodes to exchange information:

1. **Topics** - Unidirectional, asynchronous communication via message passing
2. **Services** - Bidirectional, synchronous request/reply communication
3. **Actions** - Bidirectional communication for long-running tasks with feedback

## Topics - Publisher/Subscriber Pattern

Topics enable one-way communication where multiple publishers can send messages to multiple subscribers. This is ideal for sensor data streams and robot state information.

### Publisher Example

```python
#!/usr/bin/env python3

import rclpy
from rclpy.node import Node
from std_msgs.msg import String


class MinimalPublisher(Node):

    def __init__(self):
        super().__init__('minimal_publisher')
        self.publisher_ = self.create_publisher(String, 'topic', 10)
        timer_period = 0.5  # seconds
        self.timer = self.create_timer(timer_period, self.timer_callback)
        self.i = 0

    def timer_callback(self):
        msg = String()
        msg.data = 'Hello World: %d' % self.i
        self.publisher_.publish(msg)
        self.get_logger().info('Publishing: "%s"' % msg.data)
        self.i += 1


def main(args=None):
    rclpy.init(args=args)

    minimal_publisher = MinimalPublisher()

    rclpy.spin(minimal_publisher)

    minimal_publisher.destroy_node()
    rclpy.shutdown()


if __name__ == '__main__':
    main()
```

### Subscriber Example

```python
#!/usr/bin/env python3

import rclpy
from rclpy.node import Node
from std_msgs.msg import String


class MinimalSubscriber(Node):

    def __init__(self):
        super().__init__('minimal_subscriber')
        self.subscription = self.create_subscription(
            String,
            'topic',
            self.listener_callback,
            10)
        self.subscription  # prevent unused variable warning

    def listener_callback(self, msg):
        self.get_logger().info('I heard: "%s"' % msg.data)


def main(args=None):
    rclpy.init(args=args)

    minimal_subscriber = MinimalSubscriber()

    rclpy.spin(minimal_subscriber)

    minimal_subscriber.destroy_node()
    rclpy.shutdown()


if __name__ == '__main__':
    main()
```

## Services - Request/Reply Pattern

Services enable bidirectional communication where a client sends a request and waits for a response. This is ideal for tasks like setting parameters or requesting specific computations.

### Service Definition (e.g., AddTwoInts.srv)

```srv
int64 a
int64 b
---
int64 sum
```

### Service Server Example

```python
#!/usr/bin/env python3

from example_interfaces.srv import AddTwoInts
import rclpy
from rclpy.node import Node


class MinimalService(Node):

    def __init__(self):
        super().__init__('minimal_service')
        self.srv = self.create_service(AddTwoInts, 'add_two_ints', self.add_two_ints_callback)

    def add_two_ints_callback(self, request, response):
        response.sum = request.a + request.b
        self.get_logger().info('Incoming request\na: %d b: %d' % (request.a, request.b))

        return response


def main(args=None):
    rclpy.init(args=args)

    minimal_service = MinimalService()

    rclpy.spin(minimal_service)

    rclpy.shutdown()


if __name__ == '__main__':
    main()
```

### Service Client Example

```python
#!/usr/bin/env python3

import sys
from example_interfaces.srv import AddTwoInts
import rclpy
from rclpy.node import Node


class MinimalClientAsync(Node):

    def __init__(self):
        super().__init__('minimal_client_async')
        self.cli = self.create_client(AddTwoInts, 'add_two_ints')
        while not self.cli.wait_for_service(timeout_sec=1.0):
            self.get_logger().info('service not available, waiting again...')
        self.req = AddTwoInts.Request()

    def send_request(self):
        self.req.a = int(sys.argv[1]) if len(sys.argv) > 1 else 1
        self.req.b = int(sys.argv[2]) if len(sys.argv) > 2 else 2
        self.future = self.cli.call_async(self.req)
        rclpy.spin_until_future_complete(self, self.future)
        return self.future.result()


def main(args=None):
    rclpy.init(args=args)

    minimal_client = MinimalClientAsync()
    response = minimal_client.send_request()
    minimal_client.get_logger().info(
        'Result of add_two_ints: %d' % response.sum)

    minimal_client.destroy_node()
    rclpy.shutdown()


if __name__ == '__main__':
    main()
```

## Actions - Long-Running Tasks

Actions are designed for tasks that take a long time to complete and may provide feedback during execution. They include goals, results, and feedback mechanisms.

### Action Definition (e.g., Fibonacci.action)

```action
int32 order
---
int32[] sequence
---
int32[] partial_sequence
```

### Action Server Example

```python
#!/usr/bin/env python3

from example_interfaces.action import Fibonacci
from rclpy.action import ActionServer
from rclpy.node import Node


class MinimalActionServer(Node):

    def __init__(self):
        super().__init__('minimal_action_server')
        self._action_server = ActionServer(
            self,
            Fibonacci,
            'fibonacci',
            self.execute_callback)

    def execute_callback(self, goal_handle):
        self.get_logger().info('Executing goal...')
        
        feedback_msg = Fibonacci.Feedback()
        feedback_msg.partial_sequence = [0, 1]
        
        for i in range(1, goal_handle.request.order):
            if goal_handle.is_cancel_requested:
                goal_handle.canceled()
                self.get_logger().info('Goal canceled')
                return Fibonacci.Result()
            
            feedback_msg.partial_sequence.append(
                feedback_msg.partial_sequence[i] + feedback_msg.partial_sequence[i-1])
            
            self.get_logger().info('Publishing feedback: {0}'.format(feedback_msg.partial_sequence))
            goal_handle.publish_feedback(feedback_msg)
        
        goal_handle.succeed()
        result = Fibonacci.Result()
        result.sequence = feedback_msg.partial_sequence
        return result


def main(args=None):
    rclpy.init(args=args)

    minimal_action_server = MinimalActionServer()

    rclpy.spin(minimal_action_server)


if __name__ == '__main__':
    main()
```

## When to Use Each Pattern

| Pattern | Use Case | Example |
|---------|----------|---------|
| Topics | Sensor data streams, robot state | Camera images, laser scans, odometry |
| Services | Task completion, parameter setting | Set motor speed, get map, save calibration |
| Actions | Long-running tasks with feedback | Navigation, path planning, manipulation |

## Practical Considerations

### Performance
- Topics: Lowest latency, highest throughput, but no guarantees
- Services: Synchronous blocking, guaranteed response or failure
- Actions: Best for long-running tasks, supports cancellation and feedback

### Reliability
- Topics: Fire-and-forget, no confirmation of delivery
- Services: Request guaranteed to be processed by one server, response guaranteed
- Actions: Goals can be cancelled, feedback provided during execution

## Exercises

1. Create a topic publisher that sends temperature readings every 2 seconds
2. Create a service that converts degrees Celsius to Fahrenheit
3. Create an action that simulates moving a robot arm to a specified position

## Summary

Understanding the different communication patterns in ROS 2 is crucial for designing efficient and robust robotic systems. Each pattern serves a specific purpose and choosing the right one for each task is essential for good system architecture. In humanoid robotics, these patterns enable the coordination of sensing, planning, and actuation in a seamless way.