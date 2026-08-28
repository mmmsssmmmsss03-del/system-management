'use client'
import { useActionState, useEffect } from 'react'
import NameInput from './nameInput'
import InputNumber from './InputNumber'
import AddProductButton from './AddProductButton'
import CancelButton from './CancelButton'
import { action } from '@/utilis/action'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

const initialState = {
  message:'',
  success:false
}

function FormContainer() {
  const [state,formAction] = useActionState(action,initialState)
  const router = useRouter()
  useEffect(()=>{
    console.log("STATE:", state);
    if(!state.message)  return;
    
    toast(state.message)
    
    if(state.success) {
      const timer = setTimeout(()=>{
      router.push('/inventory')
    },1500)
    return()=> clearTimeout(timer)
    }


  },[state.message])
  return (
    <form action={formAction}>
        <NameInput id='name' name='name' LabelName='Product Name *' placeholder='Enter Product Name' required/>
          <div className='grid grid-cols-2 gap-4'>
            <InputNumber id='quantity' name='quantity' LabelName='quantity *' placeholder='0'/>
            <InputNumber id='price' name='price' LabelName='price *' placeholder='0.0'/>
          </div>
        <InputNumber id='lowStockAt' name='lowStockAt' defaultValue={0} LabelName='Low Stock At (optional) *' placeholder='Enter Low Stock threshold'/>
          <div className='flex justify-start items-center gap-4'>
            <AddProductButton/>
            <CancelButton/>
          </div>



    </form>
    
  )
}

export default FormContainer