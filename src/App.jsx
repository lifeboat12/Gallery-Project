import axios from 'axios'
import { useEffect, useState } from 'react'

const App = () => {
  const [userData, setUserData] = useState([])
  const [index, setindex] = useState(1)
  const getData = async () => {
   const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
   setUserData(response.data)
   
  }

  useEffect(function() {

  getData()

  },[index])
  let printUserData = <h3 className='text-gray-400 font-bold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading...</h3>
  if(userData.length>0){
    printUserData = userData.map(function(elem,idx) {
      return <a href={elem.url} target='_blank'>
        <div key={idx}>
        <div className='h-40 w-44 overflow-hidden bg-white rounded-2xl'>
        <img className='h-full w-full object-cover' src={elem.download_url} alt="" />
      </div>
      <h2 className='font-bold'>{elem.author}</h2>
      </div>
      </a>
    })
  }
  
  return (
    <div className='bg-gray-900 overflow-auto h-screen p-4 text-white'>
      <div className='flex flex-wrap gap-4'>
        {printUserData}
      </div>


      <div className='flex justify-center items-center p-4 gap-4'>
        <button onClick={() => {
          if(index>1){
            setindex(index-1)
            setUserData([])
          }
        }} 
        style={{opacity: index == 1 ? 0.5 : 1}}
        className='bg-amber-400 text-sm text-black rounded active:scale-95  px-4 py-2 font-semibold cursor-pointer' 
        >
        Prev
        </button>
        <h2>Page {index}</h2>
        <button onClick={() => {
            setindex(index+1)
            setUserData([])
        }} 
         className='bg-amber-400 text-sm text-black rounded active:scale-95 px-4 py-2 font-semibold cursor-pointer'
          >
          Next
          </button>
      </div>
    </div>
  )
}

export default App
