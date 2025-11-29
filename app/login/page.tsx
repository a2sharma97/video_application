"use client"

import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import React, { useState } from "react"

const LoginPage = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const router = useRouter()

    const handleSubmmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        try {
           const res = await signIn("credentials", {
            email,
            password,
            redirect: false
           })
           console.log(res)
           if(res?.error) {
            console.log(res.error)
           } else {
            router.push('/')
           }
        } catch (error) {
            console.log(error)
        }
    }
   return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleSubmmit}>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">Login</button>
      </form>
      <div>
        Don't have an account? 
        <button onClick={() => router.push("/register")}>Register</button>
        
        {/* <button onClick={() => signIn("google")}>Sign in with Google </button> */}
      </div>
    </div>
  )
}

export default LoginPage
