import React from 'react'
import spicyitems from '../data/spicyitems'
import SpicyCard from '../component/ui/SpicyCard'

const Spicy = () => {
  return (
    <>
    <div className="container">
        <div className="row">
            {
                spicyitems.map((ele)=><SpicyCard {...ele}/>)
            }
        </div>
    </div>
    </>
  )
}

export default Spicy