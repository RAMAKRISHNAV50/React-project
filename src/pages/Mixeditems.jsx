import React from 'react'
import mixeditems from '../data/mixeditems'
import MixedCard from '../component/ui/MixedCard'

const Mixeditems = () => {
  return (
    <>
    <div className="container">
        <div className="row">
            {
                mixeditems.map((ele)=><MixedCard {...ele}/>)
            }
        </div>
    </div>
    </>
  )
}

export default Mixeditems