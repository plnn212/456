{\rtf1\ansi\ansicpg1254\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 import fetch from "node-fetch";\
import cheerio from "cheerio";\
\
async function getAllFunds() \{\
  const res = await fetch("https://www.tefas.gov.tr/FonKoduListesi.aspx");\
  const html = await res.text();\
  const $ = cheerio.load(html);\
  const list = [];\
  $("table tbody tr").each((i, el) => \{\
    const tds = $(el).find("td");\
    const kod = $(tds[0]).text().trim();\
    const ad = $(tds[1]).text().trim();\
    const tip = $(tds[2]).text().trim();\
    if (kod) list.push(\{ kod, ad, tip \});\
  \});\
  return list;\
\}\
\
export default async function handler(req, res) \{\
  try \{\
    const list = await getAllFunds();\
    res.status(200).json(list);\
  \} catch (e) \{\
    res.status(500).json(\{ error: e.message \});\
  \}\
\}\
}