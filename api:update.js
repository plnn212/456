{\rtf1\ansi\ansicpg1254\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 import fetch from "node-fetch";\
import cheerio from "cheerio";\
\
async function getFonDetails(kod) \{\
  const url = `https://www.tefas.gov.tr/FonAnaliz.aspx?FonKod=$\{kod\}`;\
  const res = await fetch(url);\
  const html = await res.text();\
  const $ = cheerio.load(html);\
\
  return \{\
    kod,\
    ad: $("#ContentPlaceHolder1_lblFonAdi").text().trim(),\
    fiyat: $("#ContentPlaceHolder1_lblFiyat").text().trim(),\
    toplamDeger: $("#ContentPlaceHolder1_lblToplamDeger").text().trim(),\
    yatirimciSayisi: $("#ContentPlaceHolder1_lblYatirimciSayisi").text().trim(),\
    tarih: $("#ContentPlaceHolder1_lblTarih").text().trim()\
  \};\
\}\
\
export default async function handler(req, res) \{\
  try \{\
    const kodlar = ["AFT", "YAY", "TEF"]; // \'f6rnek \'97 istersen t\'fcm listeyi \'e7ekebilirim\
    const results = [];\
    for (const kod of kodlar) \{\
      const detay = await getFonDetails(kod);\
      results.push(detay);\
    \}\
    res.status(200).json(results);\
  \} catch (e) \{\
    res.status(500).json(\{ error: e.message \});\
  \}\
\}\
}