import React from 'react'

const SlideItem = ({data,selected}) => {
  return (
    <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        padding: 16,
        minWidth: 160,
        borderRadius: 16,
        background: selected ? '#f0f9ff' : '#f8fafc', // Soft blue tint
        border: selected ? '2px solid #38bdf8' : '1px solid #cbd5e1',
        cursor: selected ? 'grabbing' : 'grab',
        boxShadow: selected
          ? '0 0 0 4px rgba(56, 189, 248, 0.1)'
          : '0 2px 8px rgba(0, 0, 0, 0.04)',
        scale: selected ? 1.05 : 1,
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        color: '#0f172a',
        fontFamily: "'Inter', -apple-system, sans-serif",
    }}>
        
        <h3 style={{
            fontWeight: 600,
            color: selected ? '#0284c7' : '#334155',
            margin: '0 0 8px 0',
            fontSize: 15
        }}>
            {data.title}
        </h3>
        <p style={{
            fontSize: 13,
            margin: 0,
            color: '#64748b',
            textAlign: 'center',
            lineHeight: 1.5
        }}>
            {data.content}
        </p>
    </div>
  )
}

export default SlideItem