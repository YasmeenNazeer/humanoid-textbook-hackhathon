---
id: 1
title: Create-Textbook-Constitution
stage: constitution
date: 2025-01-01
surface: agent
model: Qwen
feature: none
branch: main
user: User
command: /sp.constitution
labels:
  - constitution
  - textbook
  - robotics
files:
  - ".specify/memory/constitution.md"
tests: []
spec: null
ticket: null
adr: null
pr: null
links: []
---

# Prompt History Record: Create-Textbook-Constitution

## User Prompt

```
/sp.constitution Create a Spec-Kit-Plus compliant "constitution.md" for a textbook project.

Follow the structure, tone, clarity, and rigor of the /sp.constitution reference (AI-native software development), but adapt all content to this specific textbook only.

TEXTBOOK TITLE:
"Physical AI & Humanoid Robotics — Embodied Intelligence for the Real World."

AUTHORITATIVE SCOPE (use ONLY this information):

FOCUS & THEME:
- Physical AI systems operating in the real, physical world.
- Embodied intelligence connecting digital brains to physical bodies.
- Humanoid Robotics as the capstone theme.

COURSE MODULES:
1. ROS 2 — The Robotic Nervous System  
2. The Digital Twin — Gazebo & Unity  
3. The AI-Robot Brain — NVIDIA Isaac  
4. Vision-Language-Action — LLMs + Robotics  

LEARNING OUTCOMES:
- Physical AI foundations
- ROS 2 mastery
- Simulation workflows (Gazebo / Unity)
- NVIDIA Isaac AI robot platform
- Humanoid robot design & interaction
- GPT-based conversational robotics

WEEKLY PROGRESSION:
Weeks 1–13 (Intro → ROS 2 → Gazebo → Isaac → Humanoid Robotics → Conversational Robotics)

ASSESSMENTS:
- ROS 2 project
- Gazebo simulation assignment
- Isaac perception pipeline
- Final humanoid robot (simulated) with conversational AI

HARDWARE REQUIREMENTS:
- Digital Twin Workstation (RTX 4070 Ti+)
- Jetson Orin kits
- RealSense cameras, IMUs, microphones
- Robots (Unitree Go2, G1, OP3, etc.)
- On-prem lab or cloud-native Ether Lab

THE CONSTITUTION MUST DEFINE:
- Mission & scope of the textbook
- Authoring principles (accuracy, clarity, reproducibility)
- Pedagogical tone (technical but accessible)
- Depth expectations (academic rigor)
- Mandatory standards for ROS 2, Gazebo, Isaac, VLA explanations
- Rules for diagrams, code samples, simulation workflows
- Hardware accuracy and verification requirements
- Structure rules (modules, chapters, week alignment)
- Citation and fact-checking rules
- Safety rules (no hallucinated physics or robotics claims)
- Success criteria for the completed book

FORMAT REQUIREMENTS:
- Output ONLY a clean, structured Markdown document named "constitution.md".
- Length and structure similar to the original /sp.constitution.
- Do NOT generate the book — only the constitution.
```

## Assistant Response

Created a Spec-Kit-Plus compliant constitution for the "Physical AI & Humanoid Robotics" textbook project with version 1.0.0. The constitution establishes six core principles:

1. Technical Accuracy & Verification
2. Reproducible Content & Code Samples
3. Pedagogical Clarity (NON-NEGOTIABLE)
4. Hardware-First Approach
5. Structured Curriculum Alignment
6. Safety & Verification Standards

The document also includes specific requirements for ROS 2, NVIDIA Isaac, Gazebo, Unity, and hardware platforms like Jetson Orin and Unitree robots. A Sync Impact Report was added as an HTML comment at the top of the file, and consistency checks were performed on dependent templates.

## Outcome

Successfully created the constitution file at `.specify/memory/constitution.md` with all requirements met. The constitution is tailored specifically to the Physical AI and Humanoid Robotics textbook with appropriate technical requirements, pedagogical guidelines, and safety standards.