import React, { useState } from 'react'
import { HiTranslate } from "react-icons/hi";
import { LuCopy } from "react-icons/lu";
import { ToastContainer, toast } from 'react-toastify';
import axios from 'axios';
import { AiOutlineLoading3Quarters } from "react-icons/ai";

const App = () => {
  const API_KEY = 'AIzaSyA0nOJKZiLPAI-drazPA-RCLIslHN9wUkM'
  const [text, setText] = useState({
    text: '',
    lang: '',
  })
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  const translateNow = async (e) => {
    e.preventDefault()
    if (text.lang === '' || text.lang === 'Choose language') {
      toast.error('Please choose a Language')
      return
    }
    try {
      setLoading(true)
      const payload = {
        contents: [{
          parts: [{
            text: `Translate into ${text.lang} (Translation as it is no any other data like hint description or any symbold) -${text.text}`
          }]
        }],
      }
      const options = {
        headers: {
          'x-goog-api-key': API_KEY
        }
      }
      const { data } = await axios.post("https://generativelanguage.googleapis.com/v1alpha/models/\gemini-2.5-flash:generateContent", payload, options)
      const answer = data.candidates[0].content.parts[0].text
      setResult(answer)
    }
    catch (err) {
      toast.error(err.message)

    }
    finally{
      setLoading(false)

    }
    // console.log(text);

  }
  const copy = () => {
    navigator.clipboard.writeText(result)
    toast.success("Copy has success ")
  }
  const handleChange = (e) => {
    const input = e.target
    const name = input.name
    const value = input.value
    setText({
      ...text,
      [name]: value,
    })

  }
  return (
    <>
      <div className='bg-slate-900 min-h-screen py-16'>
        <div className='w-10/12 grid grid-cols-2 gap-12 mx-auto text-white'>
          <div className='p-8 bg-slate-800 border-2 border-slate-700  rounded-lg '>
            <h1 className='text-3xl font-bold text-white mb-6'>Translator</h1>
            <form onSubmit={translateNow} action="" className='space-y-5'>
              <textarea
                name='text'
                value={text.text}
                onChange={handleChange}
                placeholder='Enter your text'
                required
                rows={2}
                className='p-3 text-white bg-slate-900 w-full rounded-lg focus:outline-none border-2 border-pink-300 focus:border-pink-300 placeholder-gray-300'
              ></textarea>
              <select name='lang' onChange={handleChange} id="" className='p-3 w-full bg-slate-900 rounded-lg border focus:text-white'>


                <option value="Choose language">Choose language</option>
                <option value="hindi">Hindi</option>
                <option value="english">English</option>
                <option value="maithili">Maithili</option>
                <option value="bhojpuri">Bhojpuri</option>
                <option value="tamil">Tamil</option>
                <option value="french">French</option>
                <option value="spanish">Spanish</option>

              </select>
              {
                loading ?
                  <button disabled className='bg-[linear-gradient(14deg,_#30cfd0,_#330867)] flex gap-2 rounded-lg text-white py-2  px-6 font-medium  duration-300 transition-transform'>
                    <AiOutlineLoading3Quarters className='text-xl animate-spin' />Loading</button>
                  :
                  <button className='bg-[linear-gradient(14deg,_#30cfd0,_#330867)] flex gap-2 rounded-lg text-white py-2  px-6 font-medium hover:scale-105 duration-300 transition-transform'>
                    <HiTranslate className='text-2xl' />Translate</button>
              }





            </form>
          </div>
          <div className='p-8 relative  bg-slate-800 border-2 border-slate-700  rounded-lg '>
            <p className='mt-2' >{result}</p>
            <LuCopy onClick={copy} className='absolute top-4 right-5 text-xl hover:scale-105 transition-transform duration-200' />

          </div>

        </div>
        <ToastContainer />
      </div>
    </>
  )
}

export default App
