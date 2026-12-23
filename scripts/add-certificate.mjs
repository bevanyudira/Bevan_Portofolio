// Menambah sertifikat ke src/data/certificates.json dari link publiknya.
// Pakai: npm run sertif -- <link> [<link> ...]
import { readFileSync, writeFileSync } from 'node:fs'
import process from 'node:process'

const FILE = new URL('../src/data/certificates.json', import.meta.url)

const fetchOk = async (url) => {
  const res = await fetch(url, { headers: { 'User-Agent': 'portfolio-sertif/1.0' } })
  if (!res.ok) throw new Error(`HTTP ${res.status} dari ${url}`)
  return res
}

const fromDicoding = async (code) => {
  const url = `https://www.dicoding.com/certificates/${code}`
  const html = await (await fetchOk(url)).text()
  const text = html
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
  const title = text.match(/Bagikan sertifikat:\s*(.+?)\s*Disusun oleh/)?.[1]
  const issued = text.match(/Diberikan pada (\w{3} \d{1,2}, \d{4})/)?.[1]
  if (!title || !issued) throw new Error(`Judul atau tanggal tidak terbaca di ${url}`)
  const date = new Date(`${issued} UTC`).toISOString().slice(0, 10)
  const image = html.match(/https:\/\/[^"' ]+\/academy\/dos-[^"' ]+_logo_[^"' ]+\.png/)?.[0] ?? ''
  return { title, issuer: 'Dicoding', date, url, image }
}

const fromCodepolitan = async (code) => {
  const api = `https://api.codepolitan.com/v1/certificate/detail/${code}`
  const { certificate } = await (await fetchOk(api)).json()
  if (!certificate?.cert_title) throw new Error(`Sertifikat ${code} tidak ditemukan`)
  return {
    title: certificate.cert_title,
    issuer: 'Codepolitan',
    date: certificate.created_at.slice(0, 10),
    url: `https://www.codepolitan.com/c/${code}/`,
    image: 'certificates/codepolitan.webp',
  }
}

const read = (link) => {
  const dicoding = link.match(/dicoding\.com\/certificates\/([A-Za-z0-9]+)/)
  if (dicoding) return fromDicoding(dicoding[1])
  const codepolitan = link.match(/codepolitan\.com\/c\/([A-Za-z0-9]+)/)
  if (codepolitan) return fromCodepolitan(codepolitan[1])
  throw new Error(`Link tidak dikenali: ${link}`)
}

// Judul di dashboard kadang diberi embel-embel seperti "[Deprecated]".
const key = (c) => `${c.issuer} ${c.title.replace(/\[.*?\]/g, '')}`.toLowerCase().trim()

const links = process.argv.slice(2)
if (!links.length) {
  console.log('Pakai: npm run sertif -- <link sertifikat> [<link> ...]')
  process.exit(1)
}

const certificates = JSON.parse(readFileSync(FILE, 'utf8'))
for (const link of links) {
  try {
    const found = await read(link)
    const old = certificates.find((c) => c.url === found.url || key(c) === key(found))
    if (old) {
      Object.assign(old, { url: found.url, date: old.date || found.date })
      delete old.profileUrl
      console.log(`Diperbarui: ${old.title} (${old.issuer})`)
    } else {
      certificates.push(found)
      console.log(`Ditambahkan: ${found.title} (${found.issuer})`)
    }
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
writeFileSync(FILE, JSON.stringify(certificates, null, 2) + '\n')
