import Navbar from './navbar';
import Link from "next/link";

export default function Home() {
  return (
  <><Navbar/>
    <div className="min-h-screen w-full bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 flex flex-col items-center justify-center gap-6">
    <div className='text-center max-w-4xl'>
          <h1 className="text-white text-4xl md:text-6xl font-extrabold md:mb-4 mt-12">
            I'm Manthan
          </h1>
          <p className='text-purple-200 text-lg md:text-xl md:mb-8 mt-4'>
            15-year-old Next.js + Tailwind freelancer. I'll build modern websites without CMS.
          </p>
          <Link href="/about" passHref>
          <button className='h-16 w-40 rounded-xl hover:animate-colorCycle bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold hover:scale-110 transition hover:from-purple-500 hover:to-pink-500 mt-8'>
            Contact Me
          </button>
          </Link>
        </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 mt-16 px-4 text-lg text-gray-900 font-extrabold '>
      <div className='hover:scale-110 transition p-6 rounded-xl bg-gradient-to-r from-white via-gray-600 to-white'>
        <h1>
          I'll build modern looking sites
        </h1>
      </div>
      <div className='hover:scale-110 transition p-6 rounded-xl bg-gradient-to-r from-white via-gray-600 to-white'>
        <h1>
          I'll use next js and tailwind to provide new modern websites.
        </h1>
        
      </div>
      <div className='hover:scale-110 transition px-6 py-2 rounded-xl bg-gradient-to-r from-white via-gray-600 to-white'>
        <h1>
          I am 15 year old freelancer 
          i'll build sites without CMS
        </h1>
        
      </div>
      <div className='hover:scale-110 transition px-6 py-2 rounded-xl bg-gradient-to-r from-white via-gray-600 to-white'>
        <h1>
          I also have a fake restraunt landing page you can see my work there.
        </h1>
        
      </div>
      </div>
      </div>
    </>
  )
}