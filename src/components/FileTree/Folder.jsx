import React, { useState } from "react"
import Icon from "@/components/Icon"
import useWindowResize from "@/hooks/useWindowResize"
import "./Folder.css"

const crcTable = (() => {
  const table = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1)
    table[n] = c >>> 0
  }
  return table
})()

function crc32(bytes) {
  let crc = 0xFFFFFFFF
  for (const byte of bytes) crc = crcTable[(crc ^ byte) & 0xFF] ^ (crc >>> 8)
  return (crc ^ 0xFFFFFFFF) >>> 0
}

function dosDateTime(date = new Date()) {
  return {
    time: (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2),
    date: ((date.getFullYear() - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate()
  }
}

function collectFiles(children, prefix = "") {
  const files = []
  React.Children.forEach(children, child => {
    if (!React.isValidElement(child)) return

    const componentName = child.type?.displayName || child.type?.name
    const props = child.props || {}

    if (componentName === "Folder") {
      const dirname = props.dirname || "folder"
      files.push(...collectFiles(props.children, `${prefix}${dirname}/`))
      return
    }

    if (componentName === "File") {
      const ext = props.ext ? `.${props.ext}` : ""
      const filename = `${props.name || "file"}${ext}`
      const source = props.file || props.blob || props.url || props.src || props.href || props.downloadUrl
      if (source) files.push({ name: `${prefix}${filename}`, source })
      else {
        throw new Error(`"${filename}" has no downloadable source. Pass a File/Blob via file, or a URL via url/src/href/downloadUrl.`)
      }
      return
    }

    // Allow fragments and wrapper components that render nested File/Folder elements.
    if (props.children) files.push(...collectFiles(props.children, prefix))
  })
  return files
}

async function readSource(source) {
  if (source instanceof Blob) return new Uint8Array(await source.arrayBuffer())
  if (typeof source === "string") {
    const response = await fetch(source)
    if (!response.ok) throw new Error(`Could not download ${source}: ${response.status}`)
    return new Uint8Array(await response.arrayBuffer())
  }
  if (source && typeof source.arrayBuffer === "function") {
    return new Uint8Array(await source.arrayBuffer())
  }
  throw new Error("Unsupported downloadable file source.")
}

async function createZip(entries) {
  const encoder = new TextEncoder()
  const localParts = []
  const centralParts = []
  let offset = 0
  const { time, date } = dosDateTime()

  for (const entry of entries) {
    const name = encoder.encode(entry.name.replace(/\\/g, "/"))
    const data = await readSource(entry.source)
    const crc = crc32(data)

    const local = new Uint8Array(30 + name.length)
    const lv = new DataView(local.buffer)
    lv.setUint32(0, 0x04034b50, true)
    lv.setUint16(4, 20, true)
    lv.setUint16(6, 0, true)
    lv.setUint16(8, 0, true) // STORE
    lv.setUint16(10, time, true)
    lv.setUint16(12, date, true)
    lv.setUint32(14, crc, true)
    lv.setUint32(18, data.length, true)
    lv.setUint32(22, data.length, true)
    lv.setUint16(26, name.length, true)
    lv.setUint16(28, 0, true)
    local.set(name, 30)
    localParts.push(local, data)

    const central = new Uint8Array(46 + name.length)
    const cv = new DataView(central.buffer)
    cv.setUint32(0, 0x02014b50, true)
    cv.setUint16(4, 20, true)
    cv.setUint16(6, 20, true)
    cv.setUint16(8, 0, true)
    cv.setUint16(10, 0, true)
    cv.setUint16(12, time, true)
    cv.setUint16(14, date, true)
    cv.setUint32(16, crc, true)
    cv.setUint32(20, data.length, true)
    cv.setUint32(24, data.length, true)
    cv.setUint16(28, name.length, true)
    cv.setUint16(30, 0, true)
    cv.setUint16(32, 0, true)
    cv.setUint16(34, 0, true)
    cv.setUint16(36, 0, true)
    cv.setUint32(38, 0, true)
    cv.setUint32(42, offset, true)
    central.set(name, 46)
    centralParts.push(central)

    offset += local.length + data.length
  }

  const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0)
  const end = new Uint8Array(22)
  const ev = new DataView(end.buffer)
  ev.setUint32(0, 0x06054b50, true)
  ev.setUint16(4, 0, true)
  ev.setUint16(6, 0, true)
  ev.setUint16(8, entries.length, true)
  ev.setUint16(10, entries.length, true)
  ev.setUint32(12, centralSize, true)
  ev.setUint32(16, offset, true)
  ev.setUint16(20, 0, true)

  return new Blob([...localParts, ...centralParts, end], { type: "application/zip" })
}

function Folder({ dirname, children, downloadable = false }) {
  const width = useWindowResize()
  const [isOpen, setIsOpen] = useState(true)
  const [isDownloading, setIsDownloading] = useState(false)

  const handleContextMenu = async event => {
    if (!downloadable) return
    event.preventDefault()
    if (isDownloading) return

    try {
      setIsDownloading(true)
      const entries = collectFiles(children)
      if (!entries.length) throw new Error("This folder does not contain any downloadable files.")
      const zip = await createZip(entries)
      const objectUrl = URL.createObjectURL(zip)
      const link = document.createElement("a")
      link.href = objectUrl
      const currentPath = window.location.pathname
      const zipName = currentPath.split("/").filter(Boolean).pop() || "folder"
      link.download = `${zipName}.zip`
      document.body.appendChild(link)
      link.click()
      link.remove()
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1000)
    } catch (error) {
      console.error("Folder download failed:", error)
      window.alert(error.message || "Could not create the folder ZIP.")
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <>
      <div
        className={`folder${isOpen ? " folder--open" : ""}${downloadable ? " folder--downloadable" : ""}`}
        onClick={() => setIsOpen(open => !open)}
        onContextMenu={handleContextMenu}
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        aria-label={`${dirname}, ${isOpen ? "collapse" : "expand"} folder`}
        onKeyDown={event => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault()
            setIsOpen(open => !open)
          }
        }}
        title={downloadable ? "Left-click to toggle · Right-click to download ZIP" : "Click to expand or collapse"}
      >
        <div className="folder__head">
          <Icon name="folder" size={25} />
          <span>{dirname}</span>
          {downloadable && <span className="folder__download-hint">{isDownloading ? "Preparing ZIP…" : "ZIP"}</span>}
        </div>
        {width <= 530 ? "" :
          <div className="folder__info">
            <span>size</span>
            <span>created-at</span>
          </div>
        }
      </div>
      <div className={`files-collapse${isOpen ? " files-collapse--open" : ""}`} aria-hidden={!isOpen}>
        <div className="files-collapse__inner">
          <div className="files">
            {children}
          </div>
        </div>
      </div>
    </>
  )
}

Folder.displayName = "Folder"
export default Folder
