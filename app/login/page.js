'use client';
import { useState } from 'react';
export default function Login(){
 const [email,setEmail]=useState('');
 const [password,setPassword]=useState('');
 async function submit(){
  await fetch('/api/auth/login',{method:'POST',body:JSON.stringify({email,password})});
  window.location.href='/dashboard';
 }
 return <div>
 <h1>Login</h1>
 <input placeholder="email" onChange={e=>setEmail(e.target.value)}/>
 <input type="password" placeholder="password" onChange={e=>setPassword(e.target.value)}/>
 <button onClick={submit}>Login</button>
 </div>;
}