import React from 'react'
import { Link } from 'react-router-dom'
import { FiGithub, FiTwitter, FiLinkedin, FiMail } from 'react-icons/fi'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    Product: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Security', href: '#security' },
      { label: 'Roadmap', href: '#roadmap' },
    ],
    Company: [
      { label: 'About', href: '/about' },
      { label: 'Blog', href: '/blog' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
    ],
    Resources: [
      { label: 'Documentation', href: '/docs' },
      { label: 'API Reference', href: '/api' },
      { label: 'Community', href: '/community' },
      { label: 'Support', href: '/support' },
    ],
    Legal: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
      { label: 'Cookies', href: '/cookies' },
      { label: 'License', href: '/license' },
    ],
  }

  const socialLinks = [
    { icon: FiGithub, href: 'https://github.com/epictech', label: 'GitHub' },
    { icon: FiTwitter, href: 'https://twitter.com/epictech', label: 'Twitter' },
    { icon: FiLinkedin, href: 'https://linkedin.com/company/epictech', label: 'LinkedIn' },
    { icon: FiMail, href: 'mailto:hello@epictech.ai', label: 'Email' },
  ]

  return (
    <footer className="bg-neutral-50 dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800">
      <div className="container-epic py-12 md:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-10 h-10 rounded-epic bg-gradient-epic flex items-center justify-center text-white font-bold group-hover:shadow-epic transition-shadow">
                ⚡
              </div>
              <span className="font-display font-bold text-lg bg-gradient-epic bg-clip-text text-transparent">
                Epic Tech
              </span>
            </Link>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
              Revolutionary AI-powered creative platform for everyone.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-epic hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-sm mb-4 text-neutral-900 dark:text-white">
                {category}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-epic-600 dark:hover:text-epic-400 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-neutral-200 dark:border-neutral-800 my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            © {currentYear} Epic Tech AI. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="/privacy"
              className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-epic-600 dark:hover:text-epic-400 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-epic-600 dark:hover:text-epic-400 transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="/cookies"
              className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-epic-600 dark:hover:text-epic-400 transition-colors"
            >
              Cookie Settings
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
