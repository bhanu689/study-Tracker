
import { useEffect, useMemo, useState } from "react"
import { Table } from "./table"

function todayHrs(list){
    let sum = 0
     const todaysDate = new Date().toLocaleDateString()

    for(let i=0;i<list.length;i++){
        if(todaysDate === list[i].date){
        sum += list[i].studyhrs
        }else{
            break
        }
        

    }
    return sum

}
export const StudyTracker = () =>{
    const [list,setList] = useState([])
    const [inputValue,setInputValue] = useState('')
    const [inputDate,setInputDate] = useState(new Date().toLocaleDateString('en-CA'))
    const [inputTopic,setInputTopic] = useState('')
    const [sumofhrs,setSumOfHrs] = useState(0)
    const isDisabled = [inputValue,inputDate,inputTopic].every(Boolean)
   
    const totalCountbasedOndate = useMemo(()=>{
        return todayHrs(list)
    },[list])
// [todaysDate, todaysdate, ..old date]


    function handleClick(){
       
        
        if(isDisabled){
             const value = list.slice()
        const date = new Date(inputDate)
        const totalhrs = sumofhrs + parseInt(inputValue)
        value.push({studyhrs: parseInt(inputValue),
            date : date.toLocaleDateString(),
            topics : inputTopic})


        value.sort((a,b)=> new Date(b.date)-new Date(a.date))
        // [
        //     todayDate,
        //     todayDate,
        //       todayDate-1,
        //     todayDate-1,
        //     todayDate-2


        // ]
        setList(value)
        setSumOfHrs(totalhrs)
        localStorage.setItem('list',JSON.stringify(value))
        localStorage.setItem('No of hrs',JSON.stringify(totalhrs))
       setInputValue('')
       setInputTopic('')
        }
       
    

    }
       
    useEffect(()=>{
        const items = JSON.parse(localStorage.getItem('list')|| '[]')
        const totalCount = parseInt(localStorage.getItem('No of hrs') || '0')
        setList(items)
        setSumOfHrs(totalCount)
    },[])


    return <>

    <div>
        <p>Total Number of hours studied : {sumofhrs}</p>
        <p>Total hrs based on today's date : {totalCountbasedOndate}</p>
    </div>
    <div>
        <input placeholder="Type Here..." 
        type="number"
        value={inputValue}
        onChange={(e)=>{
            setInputValue(e.target.value)

        }}
        />
        <input placeholder="Type Here..." 
        value={inputTopic}
        onChange={(e)=>{
            setInputTopic(e.target.value)
        }}
        
        />
        <input 
        type="date"
        value={inputDate}
        onChange={(e)=>{
            setInputDate(e.target.value)
        }}
        
        />

        <button disabled={!isDisabled} onClick={()=>{

            handleClick()
            
        }}>Add</button>
    </div>
 <div>
    <Table list={list}/>
 </div>
    </>
}
