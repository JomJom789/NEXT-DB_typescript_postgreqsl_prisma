// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'
import prisma from '../../prisma/client'

// type Data = {
//   name: string
// }


export default async function handler(
  req: NextApiRequest,
  // res: NextApiResponse<Data>
  res: NextApiResponse
) {
  // res.status(200).json({ name: 'John Doe' })
  // if (req.method === 'GET') {
    try {
      // get prisma to fetch the post
      const data = await prisma.post.findMany()
      return res.status(200).json(data)
    }catch(error) {
      return res.status(500).json(error)
    }
  // }
}
