import React from 'react'
import { useGlobalContext } from '../Context'

const Home = () => {

    let {name} = useGlobalContext()


  return (
    <div>
        {name}
    </div>
  )
}

export default Home