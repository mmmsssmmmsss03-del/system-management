import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export  function SkeletonCard() {
    return (
        <Card className="w-full">
          <CardHeader>
            <Skeleton className="h-4 w-2/3 bg-gray-200" />
            <Skeleton className="h-4 w-1/2 bg-gray-200" />
          </CardHeader>
          <CardContent>
            <Skeleton className="aspect-video w-full bg-gray-200" />
          </CardContent>
        </Card>
    )
}

export  function DashboardLoading() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-10  h-screen  ">
            <SkeletonCard/>
            <SkeletonCard/>
            <SkeletonCard/>
            <SkeletonCard/>
        </div>
    )
}

export function CardLoading() {
    return (
    <div className="flex w-full  flex-col gap-8 mt-32 px-4">
      {Array.from({ length: 5 }).map((_, index) => (
        <div className="flex gap-4" key={index}>
          <Skeleton className="h-4 w-24 bg-gray-200" />
          <Skeleton className="h-4 w-20 bg-gray-200" />
          <Skeleton className="h-4 flex-1 bg-gray-200" />
        </div>
      ))}
    </div>
    )
}