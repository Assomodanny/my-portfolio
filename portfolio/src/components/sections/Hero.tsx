import { motion } from 'framer-motion'
import Button from '../ui/Button'
import SocialLinks from '../ui/SocialLinks'
import { PROFILE } from '../../data/profile'
import TypingText from '../ui/TypingText'
export default function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-screen scroll-mt-16 items-center px-6 pt-16"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="order-2 md:order-1"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent-500">
            Hello, I'm
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            <span className="bg-gradient-to-r from-accent-500 to-pink-500 bg-clip-text text-transparent">
              {PROFILE.firstName} {PROFILE.lastName}
            </span>
          </h1>
         <h2 className="mt-3 text-xl font-medium text-slate-600 dark:text-slate-300 sm:text-2xl">
  <TypingText words={PROFILE.roles} />
</h2>
          <p className="mt-6 max-w-lg text-slate-600 dark:text-slate-400">
            I'm a beginner frontend developer who builds responsive,
            accessible websites with React, TypeScript and Tailwind CSS.
          </p><p className="mt-6 max-w-lg text-slate-600 dark:text-slate-400">
  {PROFILE.tagline}
</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="#projects">View My Projects</Button>
            <Button href="#contact" variant="outline">
              Contact Me
            </Button>
          </div>

          <SocialLinks className="mt-8" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="order-1 flex justify-center md:order-2"
        >
          <div className="relative">
           
            <div className="relative flex h-56 w-56 items-center justify-center rounded-full bg-gradient-to-br from-accent-500 to-pink-500 sm:h-72 sm:w-72">
              <div className="rounded-full bg-gradient-to-br from-accent-500 to-pink-500 p-1.5">
  <img
    src="/image/hero.jpg"
    alt="Portrait of Taofeek"
    width={288}
    height={288}
    className="h-56 w-56 rounded-full object-cover object-[50%_58%] sm:h-72 sm:w-72"
  />
</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}