import React from 'react'
import { Background, Controls, MiniMap, ReactFlow, useNodesState } from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import SlideItem from './SlideItem'

const Slides = () => {

    const nodeTypes={
        slide:SlideItem
    }
  const initialNodes = [
    {
        id: '1',
        type: 'slide',
        data: { title: 'Slide 1', content: 'Content for slide 1' },
        position: { x: 100, y: 100 },
    },
    {
        id: '2',
        type: 'slide',
        data: { title: 'Slide 2', content: 'Content for slide 2' },
        position: { x: 300, y: 100 },
    },
    {
        id: '3',
        type: 'slide',
        data: { title: 'Slide 3', content: 'Content for slide 3' },
        position: { x: 500, y: 100 },
    },
    {
        id: '4',
        type: 'slide',
        data: { title: 'Slide 4', content: 'Content for slide 4' },
        position: { x: 700, y: 100 },
    }
  ]
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)

  return (
     <div style={{ width: '100vw', height: '100vh' }}>
            <ReactFlow 
                nodes={nodes} 
                nodeTypes={nodeTypes} 
                onNodesChange={onNodesChange} 
                fitView
            >
                <Background 
                    gap={20}
                />
                <Controls
                    showInteractive={true}
                    showZoom={true}
                    showFitView={true}
                />
                <MiniMap 
                    zoomable 
                    pannable 
                    maskColor="rgba(15, 23, 42, 0.2)"
                />
            </ReactFlow>
        </div>
  )
}

export default Slides
