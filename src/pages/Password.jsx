import { useState } from 'react'
import { motion } from 'framer-motion'
import { icons } from '../assets'
import { glide } from '../motion'

export default function Password() {
  const [failed, setFailed] = useState(false)

  return (
    <div className="flex items-start justify-center px-ci pb-sm pt-sl">
      <div className="flex w-full max-w-[800px] flex-col items-center justify-start rounded-r2 bg-lavender p-10 text-center">
        <form
          className="flex w-full flex-col items-center justify-start"
          onSubmit={(e) => {
            e.preventDefault()
            setFailed(true)
          }}
        >
          <div className="mb-10 flex h-[100px] w-[100px] items-center justify-center rounded-full bg-white">
            <img src={icons.lock} alt="" width="60" height="60" className="w-full max-w-[60px]" />
          </div>
          <h1>Protected Page</h1>
          <label htmlFor="password" className="hidden">
            Password
          </label>
          <div className="mt-10 flex w-full flex-col gap-g5">
            <input id="password" name="pass" type="password" maxLength={256} placeholder="Enter your password" autoFocus className="text-field" />
            <input type="submit" value="Submit" className="submit-button" />
          </div>
          {failed && (
            <motion.div
              className="w-full overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              transition={{ duration: 0.5, ease: glide }}
            >
              <div className="mt-[10px] rounded-r1 bg-pale p-5 text-center">Incorrect password.</div>
            </motion.div>
          )}
        </form>
      </div>
    </div>
  )
}
