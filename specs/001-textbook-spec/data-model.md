# Data Model: Physical AI & Humanoid Robotics Textbook

## Entity: Textbook Content
**Description**: The educational material covering Physical AI, ROS2, Gazebo, Unity, NVIDIA Isaac, and Vision-Language-Action systems
**Fields**:
- moduleId (string): Identifier for the course module
- lessonId (string): Identifier for the specific lesson
- title (string): Lesson title
- content (string): Markdown-formatted lesson content
- learningObjectives (array): List of learning objectives
- prerequisites (array): List of prerequisite knowledge
- duration (number): Estimated time to complete lesson
- difficultyLevel (string): Beginner, Intermediate, or Advanced
- hardwareRequirements (array): List of required hardware for exercises
- codeExamples (array): List of code examples included in lesson

## Entity: Code Example
**Description**: Implementation samples in ROS2, Isaac, and simulation environments with step-by-step explanations
**Fields**:
- exampleId (string): Unique identifier for the code example
- moduleId (string): Associated module
- lessonId (string): Associated lesson
- title (string): Title of the example
- description (string): Brief description of what the example demonstrates
- code (string): The actual code content
- language (string): Programming language used (Python, C++, etc.)
- targetPlatform (string): ROS2, Isaac, Gazebo, Unity, etc.
- hardwareConstraints (array): Specific hardware requirements for the example
- dependencies (array): External packages or libraries required
- output (string): Expected output or behavior

## Entity: Diagram and Visual
**Description**: Technical illustrations, architectural diagrams, and flowcharts explaining robotic systems
**Fields**:
- diagramId (string): Unique identifier for the diagram
- moduleId (string): Associated module
- lessonId (string): Associated lesson
- title (string): Title of the diagram
- description (string): Brief description of the diagram's purpose
- filePath (string): Path to the image file in static directory
- altText (string): Alternative text for accessibility
- type (string): Architecture, Flowchart, Illustration, etc.
- source (string): Source of the diagram (original or reference)

## Entity: Student Learning Outcome
**Description**: Measurable goals for student capabilities in physical AI, simulation, AI integration, and humanoid robot control
**Fields**:
- outcomeId (string): Unique identifier for the learning outcome
- moduleId (string): Associated module
- description (string): Detailed description of the learning outcome
- successCriteria (string): How to measure if the outcome has been achieved
- assessmentMethod (string): How to assess the student's achievement
- targetMastery (number): Percentage of students expected to achieve this outcome
- relatedSkills (array): Technical skills related to this outcome

## Entity: Module
**Description**: A major section of the textbook focusing on a specific area of Physical AI
**Fields**:
- moduleId (string): Unique identifier for the module
- name (string): Name of the module (e.g., "ROS2: The Robotic Nervous System")
- description (string): Brief overview of the module content
- duration (number): Estimated time to complete the entire module
- prerequisites (array): Knowledge required before starting the module
- learningOutcomes (array): IDs of related learning outcomes
- lessons (array): IDs of lessons included in the module
- requiredHardware (array): Hardware needed for the module's exercises
- assessmentType (string): Type of assessment for the module

## Entity: Lesson
**Description**: A specific section within a module focusing on a particular concept or skill
**Fields**:
- lessonId (string): Unique identifier for the lesson
- moduleId (string): Associated module
- title (string): Title of the lesson
- description (string): Brief overview of the lesson content
- contentPath (string): Path to the Markdown file containing the lesson
- estimatedDuration (number): Time to complete the lesson in minutes
- learningObjectives (array): Objectives for this lesson
- exercises (array): IDs of exercises associated with this lesson
- difficultyLevel (string): Beginner, Intermediate, or Advanced
- requiredReading (array): Other lessons or resources to read first

## Entity: Exercise
**Description**: Practical tasks for students to complete to reinforce learning
**Fields**:
- exerciseId (string): Unique identifier for the exercise
- moduleId (string): Associated module
- lessonId (string): Associated lesson
- title (string): Title of the exercise
- description (string): Detailed description of what the student should do
- requirements (array): Hardware, software, or other requirements
- steps (array): Step-by-step instructions
- expectedOutcome (string): What the student should achieve
- verificationMethod (string): How to verify the exercise was completed successfully
- difficultyLevel (string): Beginner, Intermediate, or Advanced