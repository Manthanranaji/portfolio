import Link from 'next/link';
import Footer from './footer';
import Navbar from './navbar';

const contacts = [
    {
        key: "insta",
        title: "Instagram",
        link: "https://instagram.com/manthan.webdev",
    },
    {
        key: "whatsapp",
        title: "WhatsApp",
        link: "https://wa.me/9876634626",
    },
    
]

export default function About(){
    return(
        <>
          <Navbar/>
          <div className='min-h-screen w-full bg-[#FFFEFB] flex flex-col items-center'>
            <h1
            className='opacity-0 animate-fadeInUp text-[#1A1A2E] text-4xl font-playfair md:text-7xl font-bold mt-16'>
                Contact Me 
            </h1>
            <p
            style={{ animationDelay: '200ms' }} 
            className='opacity-0 animate-fadeInUp text-[#6B6B7B] text-4sm font-heading mt-4 md:text-lg'> 
                You can contact me via following methods:
            </p>
            <div className='grid grid-cols-1 gap-8 mt-24 py-4 mb-16'>
                {contacts.map((contact, index) => (
                    
                    <div
                    key={contact.key}
                    style={{ animationDelay: `${(index+1) * 400}ms`}} 
                    className='opacity-0 animate-fadeInUp bg-[#F5F3EE] hover:border-[#D4D3FF] grid grid-cols-1 gap-8 text-center mx-auto px-28 py-8 rounded-lg md:px-64 border border-[#E8E4DE]'>
                        <h2 className='text-[#1A1A2E] font-playfair text-2xl font-bold'>
                        {contact.title}
                        </h2>
                        <Link
                        className='bg-[#6C63FF] py-1 rounded-lg text-white hover:bg-[#5A52E0] transition-colors font-heading text-xl hover:underlined'
                        href={contact.link}
                        target={"_blank"}
                        >Contact</Link>
                    </div>
                ))}
            </div>
            <Footer/>
          </div>  
        </>
    )
}