import Link from 'next/link';
import Navbar from './navbar';
import Image from 'next/image';

export default function About(){
    return(
        <>
          <Navbar/>
          <div className='min-h-screen w-full bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 flex flex-col items-center'>
            <h1 className='text-white text-4xl md:text-7xl font-bold mt-16'>
                Contact Me 
            </h1>
            <p className='text-white text-4sm mt-4 md:text-lg'> 
                You can contact me via following methods:
            </p>
            <div className='grid grid-cols-2 mt-20 ml-4 md:mr-[600px] text-xl font-bold'>
                <Link href="https://www.instagram.com/manthan.web.dev/" className='text-blue-500'>
                    Instagram - manthan.web.dev
                </Link>
                <Image
                    src="/download-Photoroom.png"
                    width={50}
                    height={50}  
                       
                />
                <div className='grid grid-cols-1'>
                <Link href="https://wa.me/919876634626" className="text-green-500 mt-8">
                    WhatsApp
                </Link>
                <p className="text-blue-400 mt-8">
                    <span className="text-white">Email – </span>
                    manthanrana2010@gmail.com
                </p>
                <p className="text-gray-300 mt-8">
                    I usually reply within 24 hours.
                </p>
                </div>
            </div>
          </div>  
        </>
    )
}