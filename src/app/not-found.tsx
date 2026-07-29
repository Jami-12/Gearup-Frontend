import Link from "next/link";
export default function NotFound() { return <div className="page text-center"><p className="text-7xl font-black text-brand">404</p><h1 className="mt-4 text-2xl font-bold">That gear trail ends here.</h1><Link href="/" className="mt-6 inline-block font-bold text-brand">Return home</Link></div>; }
