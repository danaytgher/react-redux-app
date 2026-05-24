import React, { useEffect, useState } from 'react'
import { Circles } from 'react-loader-spinner'
import { Product } from '../Conpomponents/Product/Product'

export const Home = () => {
    const [product,setProduct]=useState([])
    const [loading,setLoading]=useState(false)
    
    async function fetchProduct(){
        setLoading(true)
        try{
            const res=await fetch('https://fakestoreapi.com/products')
            const data= await res.json();


            if(data){
                setLoading(false)
                setProduct(data)
            }
        }catch(error){
            console.log(error)
            setLoading(false)
        }
    }

    useEffect(()=>{
        fetchProduct();

    },[])
  return (
    <div>
        {
            loading?(
                <div className='min-h-screen w-full flex justify-center items-center'>
                    <Circles 
                        height={'120'}
                        width={'120'}
                        color='rgb(127,29,29)'
                        visible={true}
                    />
                </div>
              
            ):<div className='min-h-[80vh] grid sm:grid-cols-2 md:grid-cols-3 space-x-5 space-y-10 lg:grid-cols-4 max-w-6xl mx-auto p-3'>
              {
                product && product.length?
                product.map((product)=>(
                  <Product product={product}/>  
                )):null
              }

            </div>
        }
    </div>
  )
}
