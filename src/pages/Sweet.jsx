import React from 'react'
import sweetitems from '../data/sweetitems'
import SweetCard from '../component/ui/SweetCard'

const Sweet = () => {
  return (
    <>
    <div className="container">
        <div className="row">
            {
                sweetitems.map((ele)=><SweetCard {...ele}/>)
            }
        </div>
    </div>
    </>
  )
}

export default Sweet