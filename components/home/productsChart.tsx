'use client'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import React from 'react'

type ProductChartData = {
  week: string;
  products: number;
}

function productsChart({data}: {data:ProductChartData[]}) {
  return (
    <div className='h-48 w-full'>
      <ResponsiveContainer>
        <AreaChart
        data={data}
        margin={{top:10,right:20,left:20,bottom:5}}
        >
          <CartesianGrid strokeDasharray='3 3' stroke='#f0f0f0'/>
          <XAxis dataKey={'week'} tickLine={false} axisLine={false}/>
          <YAxis tickLine={false} axisLine={false}/>
          <Area dataKey={'products'} stroke='#a551d6' strokeWidth={2} fill='#a551d6' fillOpacity={0.2} dot={{fill:'#a551d6',r:2}} activeDot={{fill:'#a551d6',r:6}}  />
          <Tooltip
          contentStyle={{
            backgroundColor: 'white',
            border: '1px solid #e0e0e0',
            borderRadius: '8px',
            boxShadow: '0 0 10px 0 rgba(0, 0, 0, 0.1)'
          }}
          labelStyle={{
            color: '#374151',
            fontWeight: '500',
          }}
          
          />
        
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export default productsChart