'use client'
import {navLinks} from '@/config/nav';
import Link from 'next/link';
import { usePathname } from 'next/navigation';


export default function NavBar(){
    const pathName = usePathname();
    return <header>
        <nav className='flex items-center justify-between p-6'>
            {/* logo */}
            <div className='flex items-center'>
                <img className='size-[80px]' src="https://scontent.fpnh2-3.fna.fbcdn.net/v/t39.30808-6/394469552_766354948835560_5245449831956812279_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x2048&ctp=s2048x2048&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeFTD_JZuK6qCQxcdP-NwQ3-iyqecrE6seaLKp5ysTqx5iUT9OGQV7tmvvvwygJy2szIlDX7MQPpFeebJTH71hkn&_nc_ohc=Tclwx-kmE-cQ7kNvwHRqSlM&_nc_oc=AdrT4QtdDcIj1i48CGcNGGO2G4Y2voUBBrAX2fRW47byRjxbzEbLg0HroumxLhlZd-8&_nc_zt=23&_nc_ht=scontent.fpnh2-3.fna&_nc_gid=g7omvkV3BP2xghbRgbJ-vQ&_nc_ss=7b3a8&oh=00_AQWvbUZE87t4FdSKZCFokSow9j7wFY5RTvHIdXjX8V4SSA&oe=6B15B9FE" alt='image logo'/>   
                <div className='flex-col items-center gap-2 uppercase'>
                    <h2 className='font-bold text-blue-400'>pshop <span className='text-orange-400'>solar</span></h2>
                    <p className='text-[12px] font-bold text-gray-400'>SOLAR & ELECTRONICS</p>
                </div>
            </div>
            {/* navigation bar items */}
            <div>
                <div className='flex items-center justify-center gap-12 text-gray-900'>
                    {navLinks.map((item) => {
                        const isActive = pathName == item.href;
                        return (
                            <Link className={`hover:text-blue-400 transition-all ${isActive ? 'text-blue-400' : 'text-gray-500'}`} key={item.href} href={item.href}>{item.label}</Link>
                        )
                    })}
                </div>
            </div>
            {/* login, register, dark mode & cart */}
            <div className='flex items-center justify-center gap-2'>
                <button className='bg-grey-400 border-[0.1px] border-gray-200 p-2 w-20 rounded-xl text-sm font-bold text-gray-500 hover:scale-105 transition'>Login</button>
                <button className='bg-blue-400 text-white p-2 rounded-xl w-25 font-bold text-sm hover:scale-105 transition'>Register</button>
            </div>
        </nav>
    </header>
}