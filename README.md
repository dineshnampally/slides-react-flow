# Draggable Slides using React Flow

This project is a simple slide canvas built using React and React Flow.
Each slide is represented as a draggable node that users can freely move and select on the canvas.

The goal of this project is to demonstrate a clear understanding of React fundamentals, React Flow basics, and clean UI interaction.

## Features

Slides implemented as custom React Flow nodes

Drag and drop slides anywhere on the canvas

Selectable slides with visual highlight

Clean and minimal UI

Background grid, controls, and minimap for better navigation

## Implementation Notes

A custom slide node is used to display title and content.

useNodesState manages node position and selection.

Edges are intentionally excluded to keep the focus on slides.

Styling is kept simple for clarity and usability.

## Tech Stack

React

React Flow (@xyflow/react)

JavaScript

## Run Locally
npm install
npm run dev


Open: http://localhost:5173

📌 Reference

React Flow Slides Tutorial:
https://reactflow.dev/learn/tutorials/slide-shows-with-react-flow
