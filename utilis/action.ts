'use server'
import { GetCurrentUser } from "@/lib/auth"
import prisma from "./db"
import { revalidatePath } from "next/cache"
import { schemaProduct, validateSchema } from "./schema"





const renderError = (error:unknown):{message:string,success:boolean}=>{
    return{
        message:error instanceof Error ? error.message : 'Unknown Error',
        success:false
    }
}

export async function TotalProductsCount () {
    const user = await GetCurrentUser()
  const products=  await  prisma.product.count({
        where: { ClerkId: user.id}
      })

      return products
}


export async function TotalProducts(search:string,page:number,pageSize:number) {
    const user = await GetCurrentUser()
    const skip = (page -1) * pageSize
    const products = await prisma.product.findMany({
        where:{
            ClerkId: user.id,
            

            OR:[
                {
                    name:{contains:search, mode:'insensitive'}
                }
            ]
        },
        orderBy:{createdAt:'desc'},
        take:pageSize,
        skip:skip
        
    })
    return products
}


export async function AllProduct () {
    const user = await GetCurrentUser()
    const products= await prisma.product.findMany({
        where: { ClerkId: user.id },
        select: {price: true,quantity: true,createdAt: true}
      })
      return products

}


export async function LowStock () {
    const user = await GetCurrentUser()
    const products= await prisma.product.count({
        where: {ClerkId: user.id,lowStockAt:{not:null}, quantity:{lte:5}}
      })
      return products

}

export async function Recent() {
    const user = await GetCurrentUser()
    const products = await prisma.product.findMany({
        where: { ClerkId: user.id },
        orderBy: { createdAt: 'desc' },
        take: 5,
      })
      return products
}


export const HandleDelete = async(id:string)=>{
    const user = await GetCurrentUser()
    
    try{
        await prisma.product.deleteMany({
        where:{
            id:id,
            ClerkId:user.id
        }
        
    })
    
    revalidatePath('/dashboard')
    return{
        value:true
    }
    }

    catch(error){
        console.error(error)
        return{
            value:false
        }
    }
}
type Props = {
    message:string
}

export const action =async (prevState:Props,formData:FormData)=>{
    
    const user = await GetCurrentUser()
    try{

    const rowData = Object.fromEntries(formData)
    const validateData = validateSchema(schemaProduct,rowData)        
        await prisma.product.create({
            data:{
                ...validateData,
                ClerkId: user.id
               
            }
        })
        revalidatePath("/add-product")
        return {
            message:'product created',
            success:true,

        }
        

    }
    

    catch(error){
    return  renderError(error)
    }
    

}
