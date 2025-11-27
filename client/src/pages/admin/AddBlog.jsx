import React, {useEffect, useRef, useState } from 'react'
import { assets, blogCategories } from '../../assets/assets'
import Quill from 'quill';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';
import {parse} from 'marked'


const AddBlog = () => {

  const {axios} = useAppContext()
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);


  const editorRef = useRef(null)
  const quillRef = useRef(null)

  const [image, setImage] = useState(false);
  const [title, setTitle] = useState("")
  const [subTitle, setSubTitle] = useState("")
  const [category, setCategory] = useState("Startup")
  const [isPublished, setIsPublished] = useState(false)


  const generateContent = async ()=>{
    if(!title) return toast.error("Please Enter your Title")

      try {
        setLoading(true)
        const {data} = await axios.post('/api/blog/generate', {prompt : title})
          if (data.success){

            quillRef.current.root.innerHTML = parse(data.content)
          }else{
            toast.error(data.message)
          }

      } catch (error) {
        toast.error(error.message)        
      }finally{
        setLoading(false)
      }
  }



  const onSubmitHandler = async (e) =>{
    try {
      e.preventDefault();
      setIsAdding(true)

      const blog = {
        title, subTitle, 
        description : quillRef.current.root.innerHTML,
        category, isPublished
      }


      const formData = new FormData();
      formData.append("blog", JSON.stringify(blog))
      formData.append('image', image)

      const {data} = await axios.post('/api/blog/add', formData)

      if(data.success){
        toast.success(data.message)
        setImage(false)
        setTitle('')
        quillRef.current.root.innerHTML = ""
        setCategory('Startup')

      }else{
        toast.error(data.message)
      }


    } catch (error) {
      toast.error(error.message)

    }finally {
      setIsAdding(false)
    }

  }


  useEffect(()=>{
    // Initial Quill Only ones

    if(!quillRef.current && editorRef.current){
      quillRef.current = new Quill(editorRef.current, {theme: 'snow'})
    }

  }, [])



  return (
    <form onSubmit={onSubmitHandler} className='flex-1 p-4 md:p-10 sm:sm-10   text-gray-600 bg-blue-50/50'>

      <div className='relative h-4/5 mt-4 max-w-4xl overflow-x-auto shadow rounded-lg scrollbar-hide bg-white p-4 md:p-10 '>

        <p>Upload thumbnail</p>
        <label htmlFor="image">
          <img  className='mt-2 h-16 rounded cursor-pointer' src={ !image ? assets.upload_area : URL.createObjectURL(image)} alt="" />
          <input onChange={(e)=> setImage(e.target.files[0])} type="file" name=""  id="image" hidden required />
        </label>

        <p className='mt-4'>Blog Title</p>
        <input type="text" name="" required className='w-full max-w-lg mt-2 p-2 border border-gray-300 outline-none rounded' value={title} placeholder='Type here' id="" onChange={(e)=> setTitle(e.target.value)} />

        <p className='mt-4'>Sub Title</p>
        <input type="text" name="" required className='w-full max-w-lg mt-2 p-2 border border-gray-300 outline-none rounded' value={subTitle} placeholder='Type here' id="" onChange={(e)=> setSubTitle(e.target.value)} />


        <p className='mt-4'>Blog Description</p>
        <div className='max-w-lg h-74 pb-16 sm:pb-10 pt-2 relative'>

          <div ref={editorRef}></div>
          {loading && (<div className='absolute right-0 top-0 bottom-0 left-0 flex items-center justify-center bg-black/10 mt-2'>
            <div className='w-8 h-8 rounded-full border-2 border-t-white animate-spin'>
              
            </div>

          </div>)}
          <button disabled={loading} onClick={generateContent} type='button' className='absolute bottom-1 right-2 ml-2 text-xs text-white bg-black/70 px-4 py-1.5 rounded hover:underline cursor-pointer'>Generate with AI</button>
        </div>


        <p className='mt-4'>Blog Category</p>

        <select onChange={(e)=> setCategory(e.target.value)}  name="category" className='mt-2 px-3 py-2 border text-gray-500 border-gray-300 outline-none rounded' id="">
          <option value="">Select Category</option>

          {blogCategories.map((item, index)=> {
            return <option key={index} value={item}>{item}</option>})
          }
        </select>

        <div>
          <p>Publish Now</p>
          <input onChange={(e)=> setIsPublished(e.target.checked)} type="checkbox" checked={isPublished} className='scale-125 cursor-pointer' name="" id="" />
        </div>


        <button disabled={isAdding} className='mt-8 w-40 h-10 bg-primary text-white rounded cursor-pointer text-sm' type="submit">{isAdding ? 'Adding...' : 'Add Blog'}</button>

      </div>
    </form>
  )
}

export default AddBlog