import Link from "next/link";

export function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <Link href={href} className="text-[#b4b4b4] hover:text-[#52a8ff] transition-colors duration-300">
            {children}
        </Link>
    )
}