// Bundles the current split HTML page + its linked stylesheets and scripts
// into a single self-contained offline HTML file when the user clicks "Tải bản HTML".
(function () {
 'use strict'
 const hasExternal = !!document.querySelector('link[rel="stylesheet"][href], script[src]')
 const canExport = hasExternal && (location.protocol === 'http:' || location.protocol === 'https:')
 window.vuontoanCanExport = canExport

 async function fetchText(rawUrl) {
  const url = new URL(rawUrl, location.href).href
  const res = await fetch(url, { cache: 'force-cache' })
  if (!res.ok) throw new Error('Failed to load ' + rawUrl)
  return res.text()
 }

 window.vuontoanExportHTML = async function (filename, button) {
  if (!canExport) return
  if (button) button.disabled = true
  try {
   const pageUrl = location.origin + location.pathname + location.search
   const res = await fetch(pageUrl, { cache: 'force-cache' })
   if (!res.ok) throw new Error('Failed to load page HTML')
   let html = await res.text()

   const linkRe = /<link\b[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+)["'][^>]*>/gi
   const linkMatches = [...html.matchAll(linkRe)]
   const cssMap = new Map()
   await Promise.all(linkMatches.map(async (m) => {
    if (!cssMap.has(m[1])) cssMap.set(m[1], await fetchText(m[1]))
   }))
   html = html.replace(linkRe, (_, href) => {
    const css = (cssMap.get(href) || '').replace(/<\/style/gi, '<\\/style')
    return '<style>\n' + css + '\n</style>'
   })

   const scriptRe = /<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>\s*<\/script>/gi
   const scriptMatches = [...html.matchAll(scriptRe)]
   const jsMap = new Map()
   await Promise.all(scriptMatches.map(async (m) => {
    const src = m[1]
    if (/offline-export\.js(?:\?|$)/i.test(src)) {
     jsMap.set(src, null)
     return
    }
    if (!jsMap.has(src)) jsMap.set(src, await fetchText(src))
   }))
   html = html.replace(scriptRe, (_, src) => {
    const js = jsMap.get(src)
    if (js === null) return ''
    return '<script>\n' + (js || '').replace(/<\/script/gi, '<\\/script') + '\n<\/script>'
   })

   const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
   const url = URL.createObjectURL(blob)
   const a = document.createElement('a')
   a.href = url
   a.download = filename
   document.body.append(a)
   a.click()
   a.remove()
   setTimeout(() => URL.revokeObjectURL(url), 60000)
  } catch (err) {
   console.error('Offline HTML export failed:', err)
   alert('Không thể tạo bản HTML ngoại tuyến lúc này. Vui lòng thử lại khi có kết nối mạng.')
  } finally {
   if (button) button.disabled = false
  }
 }
})()
