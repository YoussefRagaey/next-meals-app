import Showmeals from '@/app/_components/Showmeals/Showmeals';
import { Meal } from '@/types/meal.type';
import React from 'react'

export default async function sarea({params}:{params:{sarea:string}}) {
        let{sarea}=await params
          let response=await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${sarea}`)
          let {meals}:{meals:Meal[]} =await response.json()
          
          console.log(meals);
    
  return <>
      <div className="flex flex-wrap">
        <Showmeals meals={meals}/>
      </div>
  
  </>
}
