import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="w-full fixed top-0 left-0 z-50">
      <div className="relative header-section">
      <div className="absolute left-0 top-0 h-27 bg-white w-[calc((100vw-1000px)/2)] shadow-[0px_7px_50px_0px_#00000008] rounded-br-[70px]"/>
      <div className="c-container flex items-center justify-between">
        <div className="logo-section py-5 relative z-20">
          <Link href="/" className="text-xl font-bold font-host">
              <Image src="/images/logo.svg" alt="My Brand Logo" width={150} height={100} priority/>
          </Link>
        </div>

        <nav className="flex gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-gray-600">About Us</Link>
          <Link href="/about" className="hover:text-gray-600">Service</Link>
          <Link href="/contact" className="hover:text-gray-600">Products</Link>
          <Link href="/contact" className="hover:text-gray-600">FAQs</Link>
          <Link href="/contact" className="hover:text-gray-600"><span className="inline-block"><Image src="/icons/call.svg" alt="Image not found" width={10} height={10}/></span> 9825802516</Link>
          <Link href="/contact" className="hover:text-gray-600">Enquiry Now <span className="inline-block"><Image src="/icons/arrow.svg" alt="Image not found" width={10} height={10}/></span></Link>
        </nav>
      </div>
      </div>
    </header>
  );
}
