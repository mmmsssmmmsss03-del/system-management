import { SkeletonCard } from "@/components/global/LoadingContainer";



export default function Loading() {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 mt-10'>
       <SkeletonCard/>
    </div>
        
  )
}

