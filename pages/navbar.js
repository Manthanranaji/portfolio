import Link from "next/link";

export default function Navbar(){
       return(
        <div className="bg-gradient-to-r from-white via-gray-600 to-pink-500 text-white font-extrabold flex justify-between px-20 py-4">
        <Link href="/" className="text-gray-800">Home</Link>
        <Link href="/about">About</Link>
        </div>
    );
}