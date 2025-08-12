import React from 'react'

const Footer = () => {
  return (
    <div className='bg-slate-800 flex justify-center  bottom-0 w-full items-center gap-4 text-white'>
        <div className="logo  font-bold text-2xl ">
                    <span className="text-green-700">&lt;</span>
                    Pass
                    <span className="text-green-700">OP/&gt;</span>
        </div>
        |  Created with<img src="../icons/favourite-stroke-rounded.svg" alt="Love" />by Charchit
    </div>
  )
}

export default Footer
