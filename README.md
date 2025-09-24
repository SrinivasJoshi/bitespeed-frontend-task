# React Flow: Drag-and-Drop Node Editor

This is a simple web application that lets you build flowcharts or diagrams by dragging and dropping different types of nodes onto a canvas. You can connect the nodes and edit their properties. It's a demonstration of creating a modular, interactive UI with React and the React Flow library.

-----

## Features

  * **Drag & Drop**: Easily drag nodes from the sidebar library onto the canvas.
  * **Node Connections**: Connect nodes by dragging from one handle to another. Each node can only have one outgoing connection.
  * **Properties Panel**: Click on any node to select it and edit its value in the properties panel on the right.
  * **Modular Code**: Each node's visual component and its settings panel are organized together, making it easy to add new node types.
  * **Validation**: A "Save" button checks if the flowchart is valid (i.e., doesn't have multiple target points).

-----

## Tech Stack

  * **React**: A JavaScript library for building user interfaces.
  * **@xyflow/react**: The library used for all the flowchart and node-based UI functionality.
  * **JavaScript **
  * **CSS** (for inline styling)

Here’s a **High-Level Architecture** section you can directly drop into your README:

---

## 🏗 High-Level Architecture

The application is built around **React Flow** for graph rendering and interaction, with a modular structure to keep responsibilities clear:

1. **Flow Canvas (`DnDFlow.jsx`)**

   * Core of the app.
   * Maintains state for nodes and edges.
   * Handles events like node drops (`onDrop`), connections (`onConnect`), and state changes.
   * Applies global edge styling (arrows, animation).

2. **Sidebar (`RightSidebar.jsx`)**

   * Displays available node types (e.g., Text, Number).
   * Implements drag-and-drop so users can place nodes onto the canvas.

3. **Custom Nodes (`TextNode.jsx`, `NumberNode.jsx`)**

   * Define the look and behavior of nodes.
   * Each node includes **source (green)** and **target (red)** handles for connections.
   * Enforces one outgoing edge per source handle.

4. **Entry Point (`index.js`)**

   * Renders the `DnDFlow` component.
   * Initializes the React application.

This separation makes it easy to extend the system with new node types, change connection logic, or update the UI without breaking the overall flow builder.
