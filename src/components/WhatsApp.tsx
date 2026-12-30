import type { ReactNode } from 'react'
import { whatsapp } from '../contenu'

export const IconeWhatsApp = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15L2 22l5.2-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .9.9-3-.2-.3a8.2 8.2 0 1 1 6.8 3.8Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.900c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.1 0 1.3.9 2.5 1 2.6.1.2 1.8 2.7 4.3 3.8 1.6.7 2.2.7 3 .6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3Z" />
  </svg>
)

export const BoutonWhatsApp = ({ message, children, className = 'bouton' }: { message?: string; children: ReactNode; className?: string }) => (
  <a className={className} href={whatsapp(message)} target="_blank" rel="noopener noreferrer">
    <IconeWhatsApp />
    {children}
  </a>
)
