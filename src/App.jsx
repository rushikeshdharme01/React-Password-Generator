import React from 'react'
import { useState, useCallback, useEffect, useRef } from 'react';

const App = () => {

  const [length, setLength] = React.useState(10)
  const [isNumberAllowed, setIsNumberAllowed] = React.useState(true);
  const [isCharAllowed, setIsCharAllowed] = React.useState(true);
  const [password, setPassword] = React.useState('');


  // userRef
  const passwordRef = useRef(null);


  const passwordGenerator = useCallback(() => {
    let pass = '';
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    if (isNumberAllowed) {
      str += '0123456789';
    }
    if (isCharAllowed) {
      str += '!@#$%^&*()_+~`|}{[]:;?><,./-=';
    }
    for (let i = 1; i <= length; i++) {
      let charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);

    }

    setPassword(pass);

  }, [length, isNumberAllowed, isCharAllowed]);

  const copyPasswordtoOurClipboard = useCallback(() => {
    passwordRef.current.select();
    
    navigator.clipboard.writeText(password);
  }, [password]);


useEffect(() => {
  passwordGenerator();
}, [length, isNumberAllowed, isCharAllowed, passwordGenerator]);


  return (
    <div>
      <div className="w-full  max-w-md mx-auto shadow-md rounded-xl my-8 text-orange-700 py-3 bg-gray-600 px-4">
        <h2 className="text-xl text-center text-white my-3">Password Generator</h2>
        <div className="flex rounded-xl shadow-md overflow-hidden my-4">

          <input type="text" 
          value={password} 
          className='outline-none w-full py-1 px-3'
           placeholder='Password'
            ref={passwordRef}
            style={{ backgroundColor: "white" }} 
            readOnly />
          <button onClick={copyPasswordtoOurClipboard} className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'> Copy</button>
        </div>

        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1">
            <input type="range"
              min={10}
              max={80}
              onChange={(e) => setLength(e.target.value)}
              value={length}
              className='cursor-pointer'
              />
            <label htmlFor=""> Length: {length}</label>

          </div>
          <div className="flex items-center gap-x-1">
            <input type="checkbox" name='' id='numInput' defaultChecked={isNumberAllowed} onChange={(e) => setIsNumberAllowed((prev) => !prev)} />
            <label htmlFor="numInput"> Numbers </label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              name=''
              id='charInput'
              defaultChecked={isCharAllowed}
              onChange={(e) => setIsCharAllowed((prev) => !prev)} />
            <label htmlFor="charInput"> Characters </label>
          </div>
        </div>

      </div>


    </div>
  )
}

export default App
