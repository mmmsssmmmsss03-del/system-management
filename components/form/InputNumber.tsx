import { Label } from '../ui/label'
import { Input } from '../ui/input'

type InputNumberProps = {
  defaultValue?:number,
  id?:string,
  LabelName:string,
  placeholder?:string,
  name:string
}


function InputNumber({id,LabelName,placeholder,name}:InputNumberProps) {
  return (
    <div className='mb-8'>
        <Label className='mb-2 ml-2 text-gray-700 text-sm'>{LabelName}</Label>
        <Input type='number' id={id} name={id}  min={0} className='h-10' placeholder={placeholder}/>
    </div>
  )
}

export default InputNumber