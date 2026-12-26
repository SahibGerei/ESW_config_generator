import { useState } from 'react'
import huaweiTemplate from '../configTemplates/huawei.js'
import h3cTemplate from '../configTemplates/h3c.js'
import maipu_is230Template from '../configTemplates/maipu_is230.js'
import maipu_s3230Template from '../configTemplates/maipu_s3230.js'
import N3COMTemplate from '../configTemplates/N3COM.js'
import ELTEX_MES3300Template from '../configTemplates/ELTEX_MES3300.js'

export default function ConfigResult({ data, onReset }) {
  const [copied, setCopied] = useState(false)
  const [vendor, setVendor] = useState(data?.switchType || '')

  let template = 'No template selected'

  if (vendor) {
    switch (vendor) {
      case 'Huawei': template = huaweiTemplate(data); break
      case 'H3C': template = h3cTemplate(data); break
      case 'MAIPU_is230': template = maipu_is230Template(data); break
      case 'MAIPU_s3230': template = maipu_s3230Template(data); break
      case 'N3COM': template = N3COMTemplate(data); break
      case 'ELTEX_MES3300': template = ELTEX_MES3300Template(data); break
      default: template = 'No template selected'
    }
  }

  const fallbackCopy = (text) => {
    const textArea = document.createElement('textarea')
    textArea.value = text
    textArea.style.position = 'fixed'
    textArea.style.top = '0'
    textArea.style.left = '0'
    textArea.style.opacity = '0'
    document.body.appendChild(textArea)
    textArea.focus()
    textArea.select()

    try {
      const successful = document.execCommand('copy')
      if (successful) {
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } else {
        console.warn('Fallback: Copy command failed')
      }
    } catch (err) {
      console.error('Fallback: Unable to copy', err)
    }

    document.body.removeChild(textArea)
  }

  const handleCopy = () => {
    const textToCopy = typeof template === 'string' ? template : JSON.stringify(template, null, 2)

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(textToCopy)
        .then(() => {
          setCopied(true)
          setTimeout(() => setCopied(false), 2000)
        })
        .catch((err) => {
          console.warn('Clipboard API failed, trying fallback...', err)
          fallbackCopy(textToCopy)
        })
    } else {
      fallbackCopy(textToCopy)
    }
  }

  const handleDownload = () => {
    const blob = new Blob([template], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const parts = [data?.switchType, data?.sysname, data?.ip, 'config'].filter(Boolean)
    const fileName = parts.join('_') + '.txt'
    const a = document.createElement('a')
    a.href = url
    a.download = fileName
    a.click()
    window.open(url, '_blank')
    setTimeout(() => URL.revokeObjectURL(url), 5000)
  }

  return (
    <section className="step-screen">
      <div className="step-card">
        <h2 className="step-title">Конфигурация готова</h2>

        <pre className="config-output">{template}</pre>

        <div className="action-row">
          <button onClick={onReset} className="btn btn-secondary">На главную</button>
          <button onClick={handleCopy} className="btn btn-primary">
            {copied ? 'Скопировано!' : 'Скопировать'}
          </button>
        </div>

        <div hidden>
          <button onClick={handleDownload} className="btn btn-secondary w-full">
            Скачать (только для WEB-версии)
          </button>
        </div>

        <label className="lg-label" htmlFor="resultVendor">Выбор производителя</label>
        <select
          id="resultVendor"
          value={vendor}
          onChange={(e) => setVendor(e.target.value)}
          className="select-container"
        >
          <option value="">Select vendor</option>
          <option value="Huawei">Huawei</option>
          <option value="H3C">H3C</option>
          <option value="N3COM">N3COM</option>
          <option value="MAIPU_is230">MAIPU_is230</option>
          <option value="MAIPU_s3230">MAIPU_s3230</option>
          <option value="ELTEX_MES3300">ELTEX_MES3300</option>
        </select>
      </div>
    </section>
  )
}
