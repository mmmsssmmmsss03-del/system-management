'use client'
import { Button } from '../ui/button'
import { useFormStatus } from 'react-dom'
import { VscLoading } from 'react-icons/vsc'

function AddProductButton() {
  const {pending} = useFormStatus()
  return (
    <Button
    type='submit'
    size={'lg'}
    variant={'outline'}
    disabled={pending}
    className= {`${pending ? 'bg-gray-300 text-gray-800' : 'px-4 py-5 rounded-md bg-violet-700 text-white capitalize'} `}
    >
      {
        pending ? <div className='flex items-center justify-center gap-2'>
                      <VscLoading className='w-4 h-9 animate-spin'/>please wait
                  </div>
                  : 'Add Product'
      }
    </Button>
  )
}

export default AddProductButton