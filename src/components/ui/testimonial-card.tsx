"use client"

import * as React from "react"
import { Star } from "lucide-react"
import { cn } from "../../lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "./avatar"

export interface TestimonialProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string
  role: string
  company?: string
  testimonial: string
  rating?: number
  image?: string
}

const Testimonial = React.forwardRef<HTMLDivElement, TestimonialProps>(
  ({ name, role, company, testimonial, rating = 5, image, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 transition-all hover:shadow-lg hover:border-zinc-700/80 md:p-8 text-left",
          className
        )}
        {...props}
      >
        <div className="absolute right-6 top-3 text-7xl font-serif text-amber-500/10 pointer-events-none select-none">
          ”
        </div>

        <div className="flex flex-col gap-4 justify-between h-full relative z-10">
          {rating > 0 && (
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={14}
                  className={cn(
                    index < rating
                      ? "fill-amber-500 text-amber-500"
                      : "fill-zinc-800 text-zinc-800"
                  )}
                />
              ))}
            </div>
          )}

          <p className="text-zinc-300 text-sm md:text-base font-light leading-relaxed">
            {testimonial}
          </p>

          <div className="flex items-center gap-4 justify-start pt-2">
            <div className="flex items-center gap-3">
              {image && (
                <Avatar className="h-10 w-10 border border-zinc-800">
                  <AvatarImage src={image} alt={name} height={40} width={40} className="object-cover" referrerPolicy="no-referrer" />
                  <AvatarFallback>{name[0]}</AvatarFallback>
                </Avatar>
              )}

              <div className="flex flex-col">
                <h3 className="font-semibold text-zinc-100 text-sm">{name}</h3>
                <p className="text-xs text-zinc-500 font-mono">
                  {role}
                  {company && <span className="text-amber-500/80 font-bold"> &bull; {company}</span>}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
)
Testimonial.displayName = "Testimonial"

export { Testimonial }
