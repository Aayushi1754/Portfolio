import React from 'react'
import {ArrowUp} from "lucide-react";

const Footer = () => {
  return (
     <footer  className="py-4 px-4 bg-card relative border-t border-border mt-12 pt-8 flex flex-col sm:flex-row justify-center gap-4 ">
        <p className="text-sm text-muted-foreground text-center">
            &copy;{new Date().getFullYear()} | aayushi1754.com , All rights reserved.
        </p>
        <a href="#hero" 
        className="sm:absolute sm:right-8 inline-flex items-center gap-2 whitespace-nowrap px-4 py-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary text-sm font-medium transition-colors">
            <span>
                Back to top
            </span>
            <ArrowUp size={20} />

        </a>
    </footer>
  )
}

export default Footer;