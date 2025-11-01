import React, { useState } from 'react'
import './Form.css'
import Model from './Model';
const LoanForm = () => {
    const [ShowModel,setShowModel]=useState(false);
    const [ErrorMessage,SeterrorMessage]=useState(null)
    const [FormData,SetFormData]=useState({
        Name:'',
        PhoneNumber:'',
        age:'',
        employee:false,
        salary:''

    })

  function handleDivClick() {
    console.log("div clicked");
    if (ShowModel) {
      setShowModel(false);
    }
  }
 function handleSubmit(e) {
    e.preventDefault();
    const { age, PhoneNumber } = FormData;

    if (age < 18 || age > 100) {
      SeterrorMessage('The age is not allowed');
      setShowModel(true);
      return;
    } else if (PhoneNumber.length < 10 || PhoneNumber.length > 15) {
      SeterrorMessage('Phone Number Format Is Incorrect');
      setShowModel(true);
      return;
    }

    SeterrorMessage(null);
    setShowModel(true);
  }

   
    const isFull = FormData.Name.trim() !==''&&
      FormData.PhoneNumber.trim() !==''&&
      FormData.age.trim() !==''&&
      FormData.salary.trim() !==''&&
      FormData.employee ===true

  return (
    <div className="container" onClick={handleDivClick}>
      <form id="loan-form" className="flex">
        <h2 style={{ marginBottom: '15px' }}>Requesting a Loan</h2>
        <hr />
        <label>Name: </label>
        <input
          type="text" value={FormData.Name} onChange={(e)=>SetFormData({...FormData,Name:e.target.value})}/>
        <label>Phone Number: </label>
        <input type="text" value={FormData.PhoneNumber} onChange={(e)=>SetFormData({...FormData,PhoneNumber:e.target.value})}/>
        <label>Age: </label>
        <input type="text" value={FormData.age} onChange={(e)=>SetFormData({...FormData,age:e.target.value})}/>
        <label>Are you Employee? </label>
        <input type='checkbox' checked={FormData.employee} onChange={(e)=>SetFormData({...FormData,employee:e.target.checked})}/>
        <label>Salary: </label>
        <select value={FormData.salary} onChange={(e)=>SetFormData({...FormData,salary:e.target.value})}>
          <option value="">Select</option>
          <option>less than 500$</option>
          <option>between 500$ and 2000$</option>
          <option>above 2000$</option>
        </select>
        <button
        className={isFull?'':'disabled'}
        onClick={handleSubmit}
          type="submit"
          id="submit-loan-btn"
          disabled={!isFull}
           >
          Submit
        </button>
      </form>
      <Model isVisible={ShowModel} errorMessage={ErrorMessage}/>
    </div>
  )
}

export default LoanForm