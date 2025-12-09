# Quickstart Guide: Physical AI & Humanoid Robotics Textbook

This guide will help you get started with the Physical AI & Humanoid Robotics textbook project.

## Prerequisites

Before starting, ensure you have the following:

- **Node.js** (version 18 or higher)
- **npm** (comes with Node.js)
- **Git** (for version control)
- **Access to hardware**: Digital Twin Workstation (RTX 4070 Ti+), Jetson Orin kit, RealSense cameras, IMUs, microphones
- **Robot access**: Unitree Go2, G1, OP3, or similar humanoid robots
- **Software**: ROS 2 Humble Hawksbill, NVIDIA Isaac, Gazebo, Unity

## Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-org/physical-ai-humanoid-textbook.git
cd physical-ai-humanoid-textbook
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

## Content Structure

The textbook content is organized into modules and lessons:

```
docs/
├── module-1-ros2.md
├── module-2-gazebo.md
├── module-3-isaac.md
├── module-4-vla.md
└── capstone-project.md
```

Each module contains several lessons covering specific topics within the broader subject area.

### Adding New Content

To add a new lesson to a module:

1. Create a new Markdown file in the `/docs` directory
2. Add the lesson to the appropriate module in `sidebars.js`
3. Write your content following the established patterns

### Content Format

Each lesson should follow this general structure:

```markdown
---
title: Lesson Title
description: Brief description of the lesson
sidebar_position: 1
---

# Lesson Title

## Learning Objectives

After completing this lesson, you will be able to:
- Objective 1
- Objective 2
- Objective 3

## Prerequisites

- Prerequisite 1
- Prerequisite 2

## Content

Your lesson content...

## Exercises

1. Exercise 1 description
2. Exercise 2 description

## Summary

Key takeaways from the lesson.
```

## Building for Production

To build the textbook for deployment:

```bash
npm run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Deployment

### Using GitHub Pages

To deploy to GitHub Pages:

```bash
GIT_USER=<Your GitHub username> npm run deploy
```

### Using SSH

If you're using SSH for GitHub access:

```bash
USE_SSH=true npm run deploy
```

This command is a convenient way to build the website and push to the `gh-pages` branch.

## Hardware Laboratory Setup

For hands-on exercises, you'll need access to the specified hardware. The textbook includes instructions for:

- Setting up Jetson Orin development environment
- Configuring ROS 2 for your robot platform
- Connecting sensors (RealSense cameras, IMUs, microphones)
- Running simulation exercises in Gazebo and Unity
- Deploying to Unitree robots

## Troubleshooting

### Common Issues

1. **Node.js version incompatible**: Ensure you are using Node.js version 18 or higher.

2. **Missing dependencies**: Run `npm install` again to ensure all dependencies are installed.

3. **Content not updating**: Clear browser cache or try opening in an incognito/private window.

### Support

For additional support, please check the textbook for specific troubleshooting tips related to robotics and AI frameworks. For issues with the textbook platform itself, please file an issue in the repository.