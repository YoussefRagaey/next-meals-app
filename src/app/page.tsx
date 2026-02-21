import { Meal } from "@/types/meal.type";
import Image from "next/image";
import Showmeals from "./_components/Showmeals/Showmeals";

export default async function Home() {

  let respone=await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=`)
  let {meals}:{meals:Meal[]}=await respone.json()
  console.log(meals);
  
  return <>
  <div className="flex flex-wrap">
    
    <Showmeals meals={meals}/>
  </div>
  </>
}
