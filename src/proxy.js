import { NextResponse } from 'next/server'
import { auth } from './lib/auth'
import { headers } from 'next/headers'



export default async function proxy(request) {
    const session = await auth.api.getSession({
        headers: await headers()

    })
    const user = session?.user
    console.log(user)
        if(!user){
              return NextResponse.redirect(new URL('/login', request.url))
        }
    


}


export const config = {
  matcher: ['/createEvent','/joined-events','/manage-events'],
}