import { PrismaClient } from "@prisma/client";

declare global {
    namespace NodeJS{
        interface Global{}
    }
}

// Add Prisma to the nodeJS global type
interface CustomNodeJsGlobal extends NodeJS.Global{
    prisma: PrismaClient
}

//  prevent multiple instances from prisma client in development
declare const global: CustomNodeJsGlobal

const prisma = global.prisma || new PrismaClient()

if (process.env.NODE_ENV === "development") global.prisma

export default prisma