import React from 'react'
import { useDispatch } from 'react-redux'
import { removeFromCart } from './Redux/Slice/Cartslice'



export const CartTile = ({cartTile}) => {
    const dispatch= useDispatch()
     function handleRemoveFromCart(){
            dispatch(removeFromCart(cartTile.id))
        }
  return (
    <>
    <div className="flex items-center p-5 justify-between bg-red-500 mt-2 mb-2 rounded">
        <div className="flex p-3">
            <img src={cartTile?.image}
                  className='h-28  rounded-lg'
                  alt={cartTile?.title} />
        </div>
        <div className='ml-10 self-start space-y-5'>
           <h1 className='text-xl text-white font-bold'>{cartTile?.title}</h1>
           <p className='text-white font-extrabold'>{cartTile?.price}</p>
        </div>
         <div>
        <button onClick={handleRemoveFromCart} className='bg-red-950 text-white border-2 rounded-lg font-bold p-4'>
            Remove From Cart

        </button>
    </div>
    </div>
   

    </>
  )
}
