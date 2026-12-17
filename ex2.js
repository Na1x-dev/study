const fs = require('fs')
const path = require('path')
const crypto = require('crypto')
const { buffer } = require('stream/consumers')

const CONFIG = {
    dirPath: path.join(__dirname, 'task2'),
    email: 'na1x.1024@gmail.com',
    fileCount: 256
}

const fileNames = generateFileNames()

function getFileSHA3(filepath) {
    const buff = fs.readFileSync(filepath)
    return crypto.createHash('sha3-256').update(buff).digest('hex')
}

function generateFileNames() {
    return Array.from({ length: CONFIG.fileCount }, (_, i) => {
        hex = i.toString(16).padStart(2, '0')
        return `file_${hex}.data`
    })
}

function multiplyHach(hash) {
    let res = 1n
    for (const char of hash) {
        res *= 1n + BigInt(parseInt(char, 16))
    }
    return res
}

let hashData = fileNames.map(fileName => {
    hash1 = getFileSHA3(path.join(CONFIG.dirPath, fileName))
    return { hash1, weight: multiplyHach(hash1) }
})

hashData.sort((a, b) => (a.weight < b.weight ? -1 : a.weight > b.weight ? 1 : 0))

hashString = hashData.reduce((acc, str) => acc + str.hash1, '')

// console.log(hashString)
hashEmailStr = hashString + CONFIG.email

console.log(crypto.createHash('sha3-256').update(hashEmailStr).digest('hex'))

//
// /**
//  * Считает SHA3-256 от сырых байтов файла
//  */
// function getFileSha3(filePath) {
// const buffer = fs.readFileSync(filePath)
// return crypto.createHash('sha3-256').update(buffer).digest('hex')
// }
//
// /**
//  * Считает ключ сортировки: произведение (цифра + 1) для всех 64 символов
//  */
// function getSortWeight(hexHash) {
// let product = 1n
// for (const char of hexHash) {
// const digit = BigInt(parseInt(char, 16))
// product *= digit + 1n
// }
// return product
// }
//
// /**
//  * Генерирует строго 256 ожидаемых имен: file_00.data ... file_ff.data
//  */
// function generateExpectedFileNames(count) {
// return Array.from({ length: count }, (_, i) => {
// const hexIndex = i.toString(16).padStart(2, '0')
// return `file_${hexIndex}.data`
// })
// }
//
// function solve()

// const fileNames = generateExpectedFileNames(CONFIG.fileCount)
//
// const items = fileNames.map(fileName => {
// const fullPath = path.join(CONFIG.dirPath, fileName)
// const hash = getFileSha3(fullPath)
// return {
// hash,
// weight: getSortWeight(hash)
// }
// })
//
// items.sort((a, b) => (a.weight < b.weight ? -1 : a.weight > b.weight ? 1 : 0))
//
// const cleanEmail = CONFIG.email.trim().toLowerCase()
// const payload = items.map(item => item.hash).join('') + cleanEmail
//
// const finalHash = crypto.createHash('sha3-256').update(payload).digest('hex')
//
// console.log(`!task2 ${cleanEmail} ${finalHash}`)
// }
//
// solve()
//
