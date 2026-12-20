import type { Module } from '#blog/posts.svelte'
import { getter } from '#blog/posts.ts'

export const GET = async () =>
  new Response(
    JSON.stringify(
      (await getter('experiments', import.meta.glob<Module>('../posts/**/+page.ts'))).body
    ),
    {
      headers: {
        'content-type': 'application/json; charset=utf-8'
      }
    }
  )
