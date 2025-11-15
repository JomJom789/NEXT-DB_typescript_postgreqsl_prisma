"use client"

import React, { useState } from 'react';
import { useRouter  } from 'next/navigation';


export default function FormPost() {
    const [title, setTitle] = useState("")
    const router = useRouter();

    // Creat a submit Post
    async function submitPost(e: React.FormEvent) {
        e.preventDefault()
        const data = await fetch(`/api/createPost`, {
            method: "POST",
            body: JSON.stringify({ title }),
        })
        const res = await data.json()
        router.refresh()
        if(!res.ok) console.log(res.message)
    }

    /* -------------------------------------------------------------------------- */
    /*                                    view                                    */
    /* -------------------------------------------------------------------------- */
    return (
        <form onSubmit={submitPost}>
            <input
                onChange={(e) => setTitle(e.target.value)}
                value={title}
                type="text"
            />
            <button type='submit'>Make a new Post</button>
        </form>
    )
}
