import React from 'react'

function SectionTitle({title, description,className}: {title: string, description?: string,className?:string}) {
  return (
    <div className={`mb-5 ${className}`}>
        <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>
        <p className="text-sm text-gray-500">{description}</p>
    </div>
  )
}

export default SectionTitle