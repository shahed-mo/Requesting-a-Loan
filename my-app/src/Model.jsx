import React from 'react'

const Model = ({isVisible,errorMessage}) => {
    if(!isVisible) return null;
  return (
    <div id='modal'>
        <div id='modal-content'>
            {errorMessage?(<h1 style={{color:'red'}}>{errorMessage}</h1>):
            <h1 style={{color:'green'}}>Submit Is correct</h1>
            }
        </div>
    </div>
  )
}

export default Model