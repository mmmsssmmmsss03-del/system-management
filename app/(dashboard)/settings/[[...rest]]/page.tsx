import SectionTitle from '@/components/global/sectionTitle'
import { GetCurrentUser } from '@/lib/auth'
import { UserProfile } from '@clerk/nextjs'

async function Settings() {
  const user = GetCurrentUser()
  return (
    <div className='min-h-screen'>
    <SectionTitle title="Settings" description="Manage your account seetings and preformance"/>



      


          {/* table */}
            <div className='bg-gray-100  rounded-lg mb-5'>




                <UserProfile />

              



            </div>
        
    
        </div>   

  )
}

export default Settings