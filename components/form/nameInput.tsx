import { Label } from '../ui/label'
import { Input } from '../ui/input'

function NameInput({id,placeholder,LabelName,required}:{id?:string,name:string,placeholder:string,LabelName:string,required?:boolean}) {
  return (
    <div className='mb-8'>

        <Label  className='mb-2 ml-2 capitalize text-sm text-gray-700'>{LabelName} </Label>
        <Input type='text' id={id} name={id} placeholder={placeholder} required={required} className='h-10'/>
    </div>
  )
}

export default NameInput