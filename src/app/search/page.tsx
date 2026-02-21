"use client"
import { log } from 'console'
import React, { useState } from 'react'
import Showmeals from '../_components/Showmeals/Showmeals'

export default function Search() {
const [mealss, setMealss] = useState([])
  async function searchname(name:String) {
    let respone=await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`)
    let {meals}=await respone.json()
    console.log(meals);
    setMealss(meals)
  }
  async function searchchar(char:String) {
    if (char=="")char="a"
    let respone=await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${char}`)
    let {meals}=await respone.json()
    console.log(meals);
    setMealss(meals)

  }

  return<>
  <div className="text-white min-h-screen py-5">
    <div className="flex w-[90%] mx-auto">

    <input onChange={(e)=>searchname(e.target.value)} className='w-1/2 border p-2 rounded-xl mx-2 focus:outline-blue-300' type="search" placeholder='Search By Name' />
    <input maxLength={1} onChange={(e)=>searchchar(e.target.value)} className='w-1/2 border p-2 rounded-xl mx-2 focus:outline-blue-300' type="search" placeholder='Search By First Letter' />
    </div>
    <div className="">

  <div className="flex flex-wrap">
    {mealss&&<Showmeals meals={mealss}/>}
    
    </div>
    </div>
  </div>
  </>
}
