import type { Module } from '#blog/posts.svelte'
import { getter } from '#blog/posts.ts'

export const GET = async () => {
  return new Response(
    JSON.stringify(
      (await getter('blog', import.meta.glob<Module>('../posts/**/+page.ts'))).body
    ),
    {
      headers: {
        'content-type': 'application/json; charset=utf-8'
      }
    }
  )
}
