export function SocialIcon({ href, icon }: { href: string; icon: React.ReactNode }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#b4b4b4] hover:text-[#52a8ff] transition-colors duration-300"
        >
            {icon}
        </a>
    )
}
