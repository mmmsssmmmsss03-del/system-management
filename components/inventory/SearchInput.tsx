'use client'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { useDebouncedCallback } from 'use-debounce';
import { Input } from '../ui/input';



 function SearchInput() {
    const Router = useRouter()
    const searchParams = useSearchParams()
    const[search,setSearch] = useState(searchParams.get('search')?.toString()||'')
    console.log(search)

    const HandleSearch = useDebouncedCallback((value:string)=>{
         const params = new URLSearchParams(searchParams)
        if(value){
            params.set('search',value)
        }
        else{
            params.delete('search')
        }

        Router.push(`?${params}`)
    },1000)

  return (
    <div className='flex gap-2'>
        <Input 
        type='search' 
        placeholder='Search...' 
        value={search}

        onChange={(e)=>{
            setSearch(e.target.value)
            HandleSearch(e.target.value)
        }}
        className='w-full px-2 py-4 border-2 border-purple-400'/>
    </div>
  )
}

export default SearchInput