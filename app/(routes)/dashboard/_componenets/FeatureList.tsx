import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
const Features=[
    {
        id:1, 
        title:'Plant Disease Detection & Fertilizer Recommendation',
        images:'/feature1.png',
        path:'/ai-disease'
    },
    {
        id:2, 
        title:'AI Farm Guide',
        images:'/feature2.png',
        path:'/crop-info'
    },
    {
        id:3, 
        title:'AI Farming Assistant',
        images:'/feature3.png',
        path:'/ai-chatbot'
    },
    {
        id:4, 
        title:'Crop Rotation Planner',
        images:'/feature4.png',
        path:'/ai-rotation'
    },
    {
        id:5, 
        title:'Seasonal Crop Planner & Calendar',
        images:'/feature5.png',
        path:'/ai-calender'
    },
    {
        id:6, 
        title:'Expense Tracker & AI Weather Advisor',
        images:'/feature6.png',
        path:'/weather-advice'
    },
    {
        id:7, 
        title:'Community Forum',
        images:'/feature7.png',
        path:'/ai-forum'
    },
    
]
function FeatureList() {
  return (
    <div className='mt-7'>
        <h2 className='font-bold text-2xl mb-3'>AI FARMING </h2>

        <div className='grid grid-cols-2 md:grid-cols3 lg:grid-cols-4 gap-5'>
            {Features.map((feature,index)=>(
                <Link href={feature.path} key={index}>
                <Image src={feature.images} alt={feature.title}
                    width={200}
                    height={200}
                    className='w-full  aspect-video rounded-xl hover:scale-105 transition-all cursor-pointer'
                />
                </Link>

            ))}
        </div>
      
    </div>
  )
}

export default FeatureList
