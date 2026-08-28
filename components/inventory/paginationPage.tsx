import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { TotalProductsCount } from "@/utilis/action";


export async function PaginationPage({page,pageSize}:{page:number,pageSize:number}) {

  const totalProduct = await TotalProductsCount()
  const totalPages = Math.max(1,Math.ceil(totalProduct/pageSize))
  const UrlPage = '?page='
  const prevPage = page > 1 ? page -1 : page 
  const nextPage = page < totalPages ? Number(page) +1 :totalPages 
    
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href={`${UrlPage}${prevPage}`} />
        </PaginationItem>


        {
            Array.from({length:totalPages}).map((_,index)=>{
            const pageNum = index +1
            const activePage = pageNum == page
            return(
              
              <PaginationItem key={pageNum}>
                <PaginationLink href={`${UrlPage}${pageNum}`} className={activePage?'bg-purple-700 text-white':'bg-white text-black'}>{pageNum}</PaginationLink>
              </PaginationItem>
            )
              
          })
          
            

        }



        {/* <PaginationItem>
          <PaginationLink href="?page=2">
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="?page=3">3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem> */}


        <PaginationItem>
          <PaginationNext href={`${UrlPage}${nextPage}`} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
