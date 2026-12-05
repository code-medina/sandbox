import { prisma } from './db.js'

async function main() {
  const user = await prisma.test.create({
    data: { email: `ada-${Date.now()}@example.com`, name: 'Ada' },
  })
  const found = await prisma.test.findUnique({ where: { id: user.id } })
  console.log('User:', found)

  const [row] = await prisma.$queryRaw<{ version: string }[]>`SELECT version()`
  if(row)console.log('Postgres version:', row.version)
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())