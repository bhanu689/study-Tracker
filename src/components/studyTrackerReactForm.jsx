import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { InputComponent } from "./input"

 const schema = z.object({
    inputValue : z.number("Allows only Number"),
    inputTopic : z.string().min(1),
    inputDate : z.string("kindly enter date ")
        
    })
export const StudyTrackerForm = () =>{
   


    const {register,handleSubmit,watch,getValues,formState : {errors}} = useForm({
        defaultValues :{
            inputValue : "",
            inputTopic : "",
            inputDate : new Date().toLocaleDateString('en-CA')

        },
        resolver : zodResolver(schema)
    })
 
    // const dataTrack = watch("stdyhrs")
    const dataTrack = getValues("inputValue")
    const dataTrack1 = watch()
    console.log("*****",dataTrack)
 
     return <>
    
        <div>
            <p>Total Number of hours studied : </p>
            <p>Total hrs based on today's date : </p>
            <p>Current StudyHrs : {dataTrack}</p>
            <p>Current Topic : {dataTrack1["inputTopic"]}</p>
        </div>
        <form onSubmit={handleSubmit((data)=>{
            console.log("data",data)

        })}>
        <div>
         
            <InputComponent 
            placeholder = "Type here ...."
            // type="number"
            {...register('inputValue',{valueAsNumber : true})}
            error={errors?.inputValue?.message}

            />
            
            <InputComponent placeholder="Type Here..." 
           
            {...register('inputTopic')}
              error={errors?.inputTopic?.message}
            />
            <InputComponent 
            type="date"
           
            {...register('inputDate')}
             error={errors?.inputDate?.message}
            
            />
    
            <button type="submit">Add</button>
        </div>
        </form>
     <div>
        {/* <Table list={list}/> */}
     </div>
        </>


}