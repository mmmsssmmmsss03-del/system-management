import ProductsChart from '@/components/home/productsChart'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { TrendingUp } from 'lucide-react'
import SectionTitle from '@/components/global/sectionTitle'
import { AllProduct, LowStock, Recent, TotalProductsCount } from '@/utilis/action'

type ProductItem = {
  price: any;
  quantity: number;
  createdAt: Date;
};

async function DashboardPage() {
  const allProduct = await AllProduct()
  const totalProducts = await TotalProductsCount()
  const lowstock = await LowStock()
  const recent = await Recent()


  const InStockCount = allProduct.filter((p:ProductItem)=> Number(p.quantity) > 5).length
  const LowStockCount = allProduct.filter((p:ProductItem)=> Number(p.quantity) <= 5 && Number(p.quantity) >= 1).length
  const OutOfStockCount = allProduct.filter((p:ProductItem)=> Number(p.quantity) === 0).length

  const InStockPercentage = allProduct.length > 0 ? Math.round ((InStockCount / allProduct.length) * 100) : 0
  const LowStockPercentage = allProduct.length > 0 ? Math.round ((LowStockCount / allProduct.length) * 100) : 0
  const OutOfStockPercentage = allProduct.length > 0 ? Math.round ((OutOfStockCount / allProduct.length) * 100) : 0

  const totalValue = allProduct.reduce((sum, product)=>{
    return sum + Number(product.price) * Number(product.quantity)
  },0)

    // get the start and end date of the week
  
    const now = new Date()
      const WeeklyProduct= [];     
    for (let i = 11; i>=0; i--){

      const StartDate = new Date(now)
      StartDate.setDate(now.getDate() - i *7)
      StartDate.setHours(0,0,0,0)
  
      const EndDate = new Date(StartDate)
      EndDate.setDate(StartDate.getDate() + 6)
      EndDate.setHours(23,59,59,999)
  
      const weekLabel = `${String(StartDate.getMonth() + 1).padStart(2,'0')}/${String(StartDate.getDate()).padStart(2, '0')}`
      
  
      const weekProducts = allProduct.filter((product)=>{
        const productDate = new Date(product.createdAt)
        return productDate>= StartDate && productDate <= EndDate


  
      })
        WeeklyProduct.push({week: weekLabel, products: weekProducts.length})
            
    }
   
  
  return (
      <section>
        {/* header */}
            <SectionTitle title="Dashboard" description="Welcome back,"/>

            <div className="grid grid-cols-1 lg:grid-cols-2 h-full gap-6 mb-8">
        {/* key matrics */}              
              <Card className=''>
                <CardHeader>
                  <CardTitle className='capitalize'>key matrics</CardTitle>
                </CardHeader>

                <CardContent className='flex items-center justify-around gap-6'>
                  {/* item1 */}
                  <div className='text-center'>
                    <div className='text-2xl font-bold text-gray-900 '>{totalProducts}</div>
                    <span className='text-sm text-gray-600'>Total Products</span>
                    <div className="flex items-center justify-center gap-1">
                      <div className='text-sm text-green-300'> <span>+</span>{totalProducts}</div>
                      <TrendingUp className='w-3 h-3 text-green-300'/>
                    </div>
                  </div>
                  {/* item2 */}
                  <div className='text-center'>
                    <div className='text-2xl font-bold text-gray-900 '>${totalValue}</div>
                    <span className='text-sm text-gray-600'>Total Value</span>
                    <div className="flex items-center justify-center gap-1">
                      <div className='text-sm text-green-300'> <span>+</span>{totalValue}</div>
                      <TrendingUp className='w-3 h-3 text-green-300'/>
                    </div>
                  </div>
                  {/* item3 */}
                  <div className='text-center'>
                    <div className='text-2xl font-bold text-gray-900 '>{lowstock}</div>
                    <span className='text-sm text-gray-600'>Low Stock</span>
                    <div className="flex items-center justify-center gap-1">
                      <div className='text-sm text-green-300'> <span>+</span>{lowstock}</div>
                      <TrendingUp className='w-3 h-3 text-green-300'/>
                    </div>
                  </div>
                </CardContent>

              </Card>

        {/* Chart product */}
              <Card className=''>
                <CardHeader>
                  <CardTitle className='capitalize'>new products per week</CardTitle>
                </CardHeader>
                 <CardContent className='h-48'>
                  <ProductsChart data={WeeklyProduct}/>
                 </CardContent>

                

              </Card>
        {/* Stock Levels */}
              <Card className=''>
                <CardHeader>
                  <CardTitle className='capitalize'>stock levels</CardTitle>
                </CardHeader>

                {recent.map((product,key)=>{
                  const StockLevel =  (product.quantity === 0 ? 0 : product.quantity <= (product.lowStockAt || 5) ? 1 : 2)
                  const ColorLevel = ['bg-red-500','bg-yellow-500','bg-green-500']
                  const textColor = ['text-red-500','text-yellow-500','text-green-500']
                  return (
                    <CardContent key={key}>
                    <div className='flex items-center justify-between space-y-1 bg-gray-50 p-3 rounded-lg'>
                      <div className='flex items-center gap-2 text-gray-900 font-medium'>
                        <div className={`w-3 h-3 rounded-full ${ColorLevel[StockLevel]}`} />                        
                        {product.name}
                        </div>
                      <span className={textColor[StockLevel]}>{product.quantity} units</span>                        
                    </div>

                    </CardContent>
                  )
                })}

              </Card>


        {/* efficiency */}
              <Card className=''>
                <CardHeader>
                  <CardTitle className='capitalize'>efficiency</CardTitle>
                </CardHeader>
                
                 <CardContent className='h-48'>
                 <div className="flex items-center justify-center">
              <div className="relative w-48 h-48">
                <div className="absolute inset-0 rounded-full border-8 border-gray-200"></div>
                <div
                  className="absolute inset-0 rounded-full border-8 border-purple-600"
                  style={{
                    clipPath:
                      "polygon(50% 50%, 50% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 50%)",
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">
                      {InStockPercentage}%
                    </div>
                    <div className="text-sm text-gray-600">In Stock</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 space-y-2">
              <div className="flex items-center justify-between text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-purple-200" />
                  <span>In Stock ({InStockPercentage}%)</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-purple-600" />
                  <span>Low Stock ({LowStockPercentage}%)</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-gray-200" />
                  <span>Out of Stock ({OutOfStockPercentage}%)</span>
                </div>
                  </div>
                    </div>
                 </CardContent>
              </Card>
              
            </div>
      </section>
  )
}

export default DashboardPage