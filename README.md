# Physical AI & Humanoid Robotics Textbook

This repository contains the "Physical AI & Humanoid Robotics — Embodied Intelligence for the Real World" textbook, built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

## About This Textbook

This textbook covers the fundamentals of Physical AI and Humanoid Robotics, designed for undergraduate and graduate students learning Physical AI, ROS2, Gazebo, NVIDIA Isaac, and GPT-based conversational robotics. It includes four core modules:

1. **The Robotic Nervous System (ROS2)** - Understanding Robot Operating System fundamentals
2. **The Digital Twin (Gazebo & Unity)** - Simulation environments for robotics
3. **The AI-Robot Brain (NVIDIA Isaac)** - AI frameworks for robotic perception and control
4. **Vision-Language-Action (LLMs + Robotics)** - Integrating AI and robotics

## Installation

```bash
yarn
```

## Local Development

```bash
yarn start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

## Build

```bash
yarn build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Deployment

Using SSH:

```bash
USE_SSH=true yarn deploy
```

Not using SSH:

```bash
GIT_USER=<Your GitHub username> yarn deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.

## Hardware Requirements

For hands-on exercises, access to the following hardware is required:
- Digital Twin Workstation (RTX 4070 Ti+)
- Jetson Orin kits
- RealSense cameras, IMUs, microphones
- Robots (Unitree Go2, G1, OP3, etc.)
- On-prem lab or cloud-native Ether Lab
