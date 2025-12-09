// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.

 @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  // By default, Docusaurus generates a sidebar from the docs folder structure
  textbookSidebar: [
    {
      type: 'doc',
      id: 'intro',
    },
    {
      type: 'doc',
      id: 'typescript-intro',
    },
    {
      type: 'category',
      label: 'Module 1: ROS 2 - The Robotic Nervous System',
      items: [
        'module-1-ros2',
        'module-1-1-ros2-architecture',
        'module-1-2-topics-services-actions',
        'module-1-exercise-publisher',
        'module-1-exercise-subscriber'
      ],
    },
    {
      type: 'category',
      label: 'Module 2: The Digital Twin - Gazebo & Unity',
      items: [
        'module-2-gazebo',
        'module-2-unity',
        'module-2-1-gazebo-basics',
        'module-2-2-unity-basics'
      ],
    },
    {
      type: 'category',
      label: 'Module 3: The AI-Robot Brain - NVIDIA Isaac',
      items: [
        'module-3-isaac',
        'module-3-1-perception',
        'module-3-2-planning',
        'module-3-3-control'
      ],
    },
    {
      type: 'category',
      label: 'Module 4: Vision-Language-Action - LLMs + Robotics',
      items: [
        'module-4-vla',
        'module-4-1-vision',
        'module-4-2-language',
        'module-4-3-action'
      ],
    },
    {
      type: 'doc',
      id: 'capstone-project'
    }
  ]
};

export default sidebars;
