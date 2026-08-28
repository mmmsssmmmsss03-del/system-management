'use client'
import React, { useState } from 'react'
import { toast } from 'sonner'
import { HandleDelete } from '@/utilis/action'
import { VscLoading } from 'react-icons/vsc'
import { Button } from '../ui/button'



function DeleteBtn({id}:{id:string}) {
  const [loading,setLoading] = useState(false)

  async function OnDelete(){
    setLoading(true)
    const result = await HandleDelete(id)
    if(result.value===true){
      toast.success('successfuly Deleted')
    }
    else{
      toast.error('Faild To Deleted!')
    }
    setLoading(false)
  }


  return (
    <Button 
    onClick={OnDelete}
    disabled={loading}
    variant={'ghost'}
    className=' capitalize underline text-red-500 hover:text-red-900'

    >
        {loading ? <VscLoading className='w-4 h-4 animate-spin flex items-center justify-center '/> : 'Delete'}
    </Button>
  )
}

export default DeleteBtn