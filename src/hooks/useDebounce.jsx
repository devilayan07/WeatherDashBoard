import { useRef, useEffect } from "react";

const useDebounce=(callback,delay)=>{
    const timeOutIdRef=useRef(null)

    useEffect(()=>{
      return ()=>{
        if(timeOutIdRef.current){
            clearTimeout(timeOutIdRef.current)
        }
      } 
    },[])
    const debouncedCallBack=(...arg)=>{
        if(timeOutIdRef.current){
            clearTimeout(timeOutIdRef.current)
        }
       timeOutIdRef.current= setTimeout(()=>{
         callback(...arg)
        },delay);
    }
    return debouncedCallBack
}

export default useDebounce