# Textbook Content API Contract

## Overview
This document defines the interface contracts for the Physical AI & Humanoid Robotics textbook content, specifying how modules, lessons, exercises, and assessments interact to provide a cohesive learning experience.

## Module Interface Contract
```
Module {
  id: string (required)
  name: string (required)
  description: string (required)
  duration: number (in hours, required)
  prerequisites: string[] (optional)
  learningOutcomes: string[] (required)
  lessons: Lesson[] (required)
  requiredHardware: string[] (optional)
  assessment: Assessment (required)
}
```

### Module Creation Request
```
POST /api/modules
{
  "id": "module-1-ros2",
  "name": "ROS 2: The Robotic Nervous System",
  "description": "Introduction to Robot Operating System version 2, focusing on communication between robotic components.",
  "duration": 40,
  "prerequisites": ["basic programming", "robotics fundamentals"],
  "learningOutcomes": [
    "Students demonstrate mastery of ROS2 by completing 5 practical exercises with 80% success rate"
  ],
  "lessons": ["lesson-1-1", "lesson-1-2", "lesson-1-3"],
  "requiredHardware": ["Digital Twin Workstation", "Jetson Orin kit"],
  "assessment": {
    "type": "practical-exercises",
    "count": 5,
    "passRate": 0.8
  }
}
```

### Module Response
```
{
  "id": "module-1-ros2",
  "name": "ROS 2: The Robotic Nervous System",
  "description": "Introduction to Robot Operating System version 2, focusing on communication between robotic components.",
  "duration": 40,
  "prerequisites": ["basic programming", "robotics fundamentals"],
  "learningOutcomes": [
    "Students demonstrate mastery of ROS2 by completing 5 practical exercises with 80% success rate"
  ],
  "lessons": [
    {
      "id": "lesson-1-1",
      "title": "ROS 2 Architecture and Nodes",
      "duration": 10,
      "difficulty": "intermediate"
    },
    {
      "id": "lesson-1-2",
      "title": "Topics, Services, and Actions",
      "duration": 15,
      "difficulty": "intermediate"
    }
  ],
  "requiredHardware": ["Digital Twin Workstation", "Jetson Orin kit"],
  "assessment": {
    "type": "practical-exercises",
    "count": 5,
    "passRate": 0.8
  },
  "status": "published"
}
```

## Lesson Interface Contract
```
Lesson {
  id: string (required)
  moduleId: string (required)
  title: string (required)
  content: string (required)
  duration: number (in minutes, required)
  difficulty: "beginner" | "intermediate" | "advanced" (required)
  learningObjectives: string[] (required)
  prerequisites: string[] (optional)
  exercises: Exercise[] (optional)
  codeExamples: CodeExample[] (optional)
  diagrams: Diagram[] (optional)
}
```

### Lesson Creation Request
```
POST /api/lessons
{
  "id": "lesson-1-1",
  "moduleId": "module-1-ros2",
  "title": "ROS 2 Architecture and Nodes",
  "content": "# ROS 2 Architecture\nROS 2 uses a client library-based architecture...",
  "duration": 60,
  "difficulty": "intermediate",
  "learningObjectives": [
    "Understand ROS 2 architecture principles",
    "Create and run basic ROS 2 nodes"
  ],
  "prerequisites": ["basic Python programming"],
  "exercises": ["exercise-1-1-1"],
  "codeExamples": [
    {
      "title": "Simple Publisher Node",
      "code": "#!/usr/bin/env python3\nimport rclpy\nfrom std_msgs.msg import String\n...",
      "language": "python",
      "targetPlatform": "ROS2"
    }
  ],
  "diagrams": [
    {
      "title": "ROS 2 Architecture Diagram",
      "path": "/static/diagrams/ros2-architecture.png",
      "altText": "Diagram showing ROS 2 client library architecture with nodes, topics, and services"
    }
  ]
}
```

## Exercise Interface Contract
```
Exercise {
  id: string (required)
  moduleId: string (required)
  lessonId: string (required)
  title: string (required)
  description: string (required)
  requirements: string[] (optional)
  steps: string[] (required)
  expectedOutcome: string (required)
  verificationMethod: string (required)
  difficulty: string (required)
}
```

### Exercise Creation Request
```
POST /api/exercises
{
  "id": "exercise-1-1-1",
  "moduleId": "module-1-ros2",
  "lessonId": "lesson-1-1",
  "title": "Create a Simple Publisher Node",
  "description": "In this exercise, you will create a ROS 2 publisher node that publishes messages to a topic.",
  "requirements": [
    "ROS 2 Humble Hawksbill installed",
    "Python 3.8+",
    "Basic Python programming knowledge"
  ],
  "steps": [
    "Create a new ROS 2 package",
    "Write a publisher node in Python",
    "Build and run the publisher",
    "Verify the messages are published to the topic"
  ],
  "expectedOutcome": "A running ROS 2 publisher node that publishes 'Hello World' messages to a topic every second.",
  "verificationMethod": "Student runs 'ros2 topic echo /hello' in another terminal and sees messages.",
  "difficulty": "intermediate"
}
```

## Code Example Interface Contract
```
CodeExample {
  id: string (required)
  moduleId: string (required)
  lessonId: string (required)
  title: string (required)
  description: string (required)
  code: string (required)
  language: string (required)
  targetPlatform: "ROS2" | "Isaac" | "Gazebo" | "Unity" (required)
  hardwareConstraints: string[] (optional)
  dependencies: string[] (optional)
  output: string (required)
}
```

### Code Example Request
```
POST /api/code-examples
{
  "id": "code-1-1-1",
  "moduleId": "module-1-ros2",
  "lessonId": "lesson-1-1",
  "title": "Simple Publisher Node",
  "description": "A basic ROS 2 publisher node that sends messages to a topic",
  "code": "#!/usr/bin/env python3\nimport rclpy\nfrom std_msgs.msg import String\n\nclass MinimalPublisher(Node):\n\n    def __init__(self):\n        super().__init__('minimal_publisher')\n        self.publisher_ = self.create_publisher(String, 'topic', 10)\n        timer_period = 0.5  # seconds\n        self.timer = self.create_timer(timer_period, self.timer_callback)\n        self.i = 0\n\n    def timer_callback(self):\n        msg = String()\n        msg.data = 'Hello World: %d' % self.i\n        self.publisher_.publish(msg)\n        self.get_logger().info('Publishing: \"%s\"' % msg.data)\n        self.i += 1\n\n\ndef main(args=None):\n    rclpy.init(args=args)\n\n    minimal_publisher = MinimalPublisher()\n\n    rclpy.spin(minimal_publisher)\n\n    minimal_publisher.destroy_node()\n    rclpy.shutdown()\n\n\nif __name__ == '__main__':\n    main()",
  "language": "python",
  "targetPlatform": "ROS2",
  "hardwareConstraints": [],
  "dependencies": ["rclpy", "std_msgs"],
  "output": "Publishing: \"Hello World: 0\", Publishing: \"Hello World: 1\", etc."
}
```

## Error Response Contract
```
ErrorResponse {
  error: string (required)
  message: string (required)
  code: number (required)
}
```

### Example Error Response
```
{
  "error": "ValidationFailed",
  "message": "Required field 'content' is missing",
  "code": 400
}
```