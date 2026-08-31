import Link from 'next/link'

export const LinkBase = ({ target, lng, href = '', children, className = '' }) => {
    return (
        <Link target={target} className={className} href={`/${lng}/${href}`}>
            {children}
        </Link>
    )
}
