"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { navLinks } from "../components/constants";
import Link from "next/link";
import Image from "next/image";

const Navbar = () => {

    useGSAP(() => {
        const navTween = gsap.timeline({
            scrollTrigger: {
                trigger: 'nav',
                start: 'bottom top'
            }
        });

        navTween.fromTo('nav', {backgroundColor: 'transparent'}, {
            backgroundColor: '#00000050',
            backgroundFilter: 'blur(10px)',
            duration: 1,
            ease: 'power1.inOut'
        });
    });

  return (
    <nav>
	 <div>
		<Link href="/" className="flex items-center gap-2">
		 <Image src="/images/logo.png" alt="logo" width={40} height={40} />
		 <p>Velvet Pour</p>
		</Link>
		
		<ul>
		 {navLinks.map((link) => (
			<li key={link.id}>
			 <Link href={`#${link.id}`}>{link.title}</Link>
			</li>
		 ))}
		</ul>
	 </div>
	</nav>
  )
}

export default Navbar