import {navLinks} from '@/config/nav';

export default function NavBar(){
    return <header>
        <nav>{navLinks.map((nav) => {
            return <p>{nav.label}</p>
        })}</nav>
    </header>
}