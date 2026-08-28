import SectionTitle from '@/components/global/sectionTitle'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import {TotalProducts} from '@/utilis/action'
import DeleteBtn from '@/components/inventory/DeleteBtn'
import SearchInput from '@/components/inventory/SearchInput'
import { PaginationPage } from '@/components/inventory/paginationPage'

type searchParamsProps = {
  searchParams:{
    search?:string
    page?:number
  }
}



async function InventoryPage({searchParams}:searchParamsProps) {
  const {search=''} =await searchParams
  const {page=1} = await searchParams
  const pageSize = 5

  const totalProducts = await TotalProducts(search,page,pageSize)  ;





  return (
    <div className='min-h-screen'>
      <SectionTitle title="Inventory" description="Manage your inventory"/>


          <div>
            {/* search */}
            <SearchInput />
            
            {
            totalProducts.length >= 1 ?(
                <div>
                  <div className='bg-gray-100 p-4 rounded-lg mb-5'>
                    {/* table */}
                    <Table>

                      <TableHeader>
                        <TableRow className='uppercase'>
                          <TableHead>name</TableHead>
                          <TableHead>quantity</TableHead>              
                          <TableHead>price</TableHead>
                          <TableHead>low stock at</TableHead>
                          <TableHead>action</TableHead>
                        </TableRow>
                      </TableHeader>

                      <TableBody>
                        
                          {totalProducts.map((product,index)=>{
                            const {name,id,quantity,price,lowStockAt} = product
                            return(
                              <TableRow key={index}>
                                <TableCell>{name}</TableCell>
                                <TableCell>{quantity}</TableCell>
                                <TableCell>{String(price)}</TableCell>
                                <TableCell>{lowStockAt}</TableCell>
                                <TableCell>
                                  <DeleteBtn id={id}/>
                                </TableCell>
                              </TableRow>                  
                            )
                          })}

                      </TableBody>
                    </Table>


                  </div>
                  <PaginationPage page={page} pageSize={pageSize}/>                   
                </div>
              )
              : <SectionTitle title='Sorry! There Is No Product' className='flex items-center justify-center mt-32' />
            }

          

      
          </div>   


  

   

    </div>
  )
}

export default InventoryPage