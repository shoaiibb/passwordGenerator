import { useCallback, useEffect, useState, useRef } from 'react'
// import './App.css'

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState('');
  const passwordRef = useRef(null);
  const copyPasswordToClipboard = useCallback (() => { 
    passwordRef.current.select();
    document.execCommand('copy');
  }, [password]);

  const passwordGenerator = useCallback( () => {
    let pass = ''
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$';
    if (numberAllowed) str+= '0123456789';
    if (charAllowed) str += "@#$%^&*()_+~`|}{[]:;?><,./-=";
    // if (str.length === 0) return;

    // let newPassword = '';
    for (let i = 0; i <= length; i++) {
          // newPassword += str.charAt(Math.floor(Math.random() * str.length));
          let char = Math.floor(Math.random() * str.length+1)
          pass += str.charAt(char)
    }
    setPassword(pass);
  }, [length, numberAllowed, charAllowed, setPassword])
  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])
  // const handleColorChange = () => {
  //   const nextColor = bgColor === "white" ? "lightblue" : "white";
  //   setBgColor(nextColor);
  // }

  return (
    <>
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 text-orange-500 bg-gray-800'>
      <h1 className='text-white text center my-3 text-3xl'>password Generator</h1>
      <div className="flex shadow rounded-lg overflow-hidden mb-4"> 
        <input 
          type="text" 
          value={password} 
          className="outline-none w-full py-1 px-3 bg-white" 
          placeholder="password"
          readOnly
          ref={passwordRef}
        /> 
      <button 
      onClick={copyPasswordToClipboard}
      
      className='outline-none bg-blue-800 text-white py-0.5 px-3 shrink-0'>Copy</button>
      </div> 
        <div className="flex shadow-md rounded-lg px-4 overflow-hidden mb-4">
          <div className="flex item-center gap-x-1">
            <input 
              type="range"
              min={6}
              max={100}
              value={length}
              className='cursor-pointer'
              onChange={(e) => setLength(e.target.value)}
            />
              <label> length:{length}</label>
          </div>
      <div className="flex item-center gap-x-1">
        <input 
          type="checkbox"
          defaultChecked={numberAllowed}
          id="numberInput"
          onChange={(e) => setNumberAllowed(e.target.checked)}
         />
         <label htmlFor="numberInput"> Numbers</label>
      </div> 
      <div className="flex item-center gap-x-1">
        <input 
        type="checkbox"
        defaultChecked={charAllowed}
        id="charInput"
        onChange={(e) => setCharAllowed(e.target.checked)}
         />
         <label htmlFor="charInput"> Characters</label>
      </div> 

        </div> 
    </div>
    </>
  )
}

export default App
