import Showmeals from '@/app/_components/Showmeals/Showmeals';
import { Meal } from '@/types/meal.type';
import React from 'react'

export default async function page({params}:{params:{ingredient:string}}) {
            let{ingredient}=await params
              let response=await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`)
              let {meals}:{meals:Meal[]} =await response.json()
              
              console.log(meals);
    
  return <>
        <div className="flex flex-wrap min-h-screen">
          <Showmeals meals={meals}/>
        </div>
  
  </>
}
