'use client'
import { naviagtionLinks } from '@/utilis/links'
import { UserButton } from '@clerk/nextjs'
import { ChartBar } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

function SideBar() {
  return (
    <div className='fixed top-0 left-0 h-screen w-64 bg-gray-900 text-white shadow-md p-4'>
        <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
                <Link href='/dashboard' className='flex items-center gap-6'>
                <ChartBar className='w-7 h-7'/>
                <span className='text-lg font-semibold capitalize'>inventory app</span>
                </Link>
            </div>

        </div>
            <nav className='space-y-3'>
                <div className='text-sm font-semibold uppercase'>
                    inventory
                </div>
                {naviagtionLinks.map((item,index)=>{
                    const IconComponent = item.icon;
                    const isActive = usePathname() === item.href;
                    return(
                        <Link className={`flex items-center gap-3 px-3 py-2 rounded-lg ${isActive ? 'bg-purple-100 hover:bg-purple-200  text-gray-900' : 'text-gray-500 hover:bg-gray-800 '}`} href={item.href} key={index}>
                            <IconComponent className='w-5 h-5'/>
                            <span>{item.name}</span>
                        </Link>
                    )
                })}
            </nav>

            <div className='absolute bottom-0 left-0 right-0 p-6 border-t border-gray-700 '>
                <div className='flex items-center justify-between'>
                    <UserButton/>
                </div>
            </div>        
    </div>
  )
}

export default SideBar