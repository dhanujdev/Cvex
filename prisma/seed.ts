import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import fs from 'fs'
import path from 'path'

const prisma = new PrismaClient()

async function main() {
    const resumePath = path.join(process.cwd(), 'masterresume_latex.md')

    if (!fs.existsSync(resumePath)) {
        console.warn(`Resume file not found at ${resumePath}. Skipping seed.`)
        return
    }

    const content = fs.readFileSync(resumePath, 'utf-8')

    const resume = await prisma.resume.upsert({
        where: { id: 'master-resume' },
        update: {
            content,
            name: 'Master Resume',
            isMaster: true,
        },
        create: {
            id: 'master-resume',
            name: 'Master Resume',
            content,
            isMaster: true,
        },
    })

    console.log({ resume })
    await prisma.$disconnect()
}

main().catch((e) => {
    console.error(e)
    process.exit(1)
})
