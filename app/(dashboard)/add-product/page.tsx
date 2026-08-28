import SectionTitle from '@/components/global/sectionTitle'
import {
  Card,
  CardContent,
} from "@/components/ui/card"
import FormContainer from '@/components/form/FormContainer'
import { GetCurrentUser } from '@/lib/auth'


 async function AddProductPage() {
  const user = await GetCurrentUser()
  return (
    <div className='min-h-screen'>
      <SectionTitle title='Add Product' description='add a new product to your inventory'/>
      <div className='min-h-screen grid grid-cols-1 md:grid-cols-2'>
      <Card className=' h-fit py-6'>

        <CardContent>
          <FormContainer/>
        </CardContent>

      </Card>
      </div>

      
    </div>
  )
}

export default AddProductPage