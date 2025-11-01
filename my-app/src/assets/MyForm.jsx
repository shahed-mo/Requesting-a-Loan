import React, { useState } from 'react'

const MyForm = () => {

    const [Form,SetForm]=useState({name:'',
        email:''
        ,textArea:''
        ,isStudent:false,
        Country :'',
        Status:''
    })

    function handelCheckedBox(event){
        SetForm({...Form,isStudent:event.target.checked})
    }
    return (
    <form onSubmit={(e)=>{
        e.preventDefault();
        console.log(Form)
    }}>
        <label>Name: </label>
        {/* spread operator */}
        <input type="text" value={Form.name} onChange={(event)=>SetForm({...Form,name:event.target.value})}/>
        <hr />
        <label>Email: </label>
        <input type="text" value={Form.email} onChange={(event)=>SetForm({...Form,email:event.target.value})}/>
         <hr />
         <label>Are YOU student: </label>
         <input type="checkbox" checked={Form.isStudent} onChange={handelCheckedBox}/>
         <hr />
         <select value={Form.Country} onChange={(event)=>
            SetForm({...Form,Country:event.target.value})
         }>
          <option>KsA</option>
          <option>Egypt</option>
          <option>Korea</option>
         </select>
         <hr />
        <div>
         <input value="Student"  type="radio" checked={Form.Status=="Student"}
         onChange={(event)=>SetForm({...Form,Status:event.target.value})}/>Student
         <input value="teacher" type="radio" checked={Form.Status=="teacher"}
          onChange={(event)=>SetForm({...Form,Status:event.target.value})}/>TEACHER
        </div>
         <hr />
         <label >General_info: </label>
         <textarea value ={Form.textArea} onChange={(event)=>SetForm({...Form,textArea:event.target.value})}/>
        <button>submit</button>
    </form>
  )
}

export default MyForm