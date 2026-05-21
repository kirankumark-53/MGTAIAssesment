// // import Image from "next/image";

// // export default function Home() {
// //   return (
// //     <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
// //       <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
// //         <Image
// //           className="dark:invert"
// //           src="/next.svg"
// //           alt="Next.js logo"
// //           width={100}
// //           height={20}
// //           priority
// //         />
// //         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
// //           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
// //             To get started, edit the page.tsx file.
// //           </h1>
// //           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
// //             Looking for a starting point or more instructions? Head over to{" "}
// //             <a
// //               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// //               className="font-medium text-zinc-950 dark:text-zinc-50"
// //             >
// //               Templates
// //             </a>{" "}
// //             or the{" "}
// //             <a
// //               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// //               className="font-medium text-zinc-950 dark:text-zinc-50"
// //             >
// //               Learning
// //             </a>{" "}
// //             center.
// //           </p>
// //         </div>
// //         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
// //           <a
// //             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
// //             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// //             target="_blank"
// //             rel="noopener noreferrer"
// //           >
// //             <Image
// //               className="dark:invert"
// //               src="/vercel.svg"
// //               alt="Vercel logomark"
// //               width={16}
// //               height={16}
// //             />
// //             Deploy Now
// //           </a>
// //           <a
// //             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
// //             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// //             target="_blank"
// //             rel="noopener noreferrer"
// //           >
// //             Documentation
// //           </a>
// //         </div>
// //       </main>
// //     </div>
// //   );
// // }



'use client'

// import { useState } from "react"

// export default function Home(){
//   const [message, setMessage] = useState("")
//   const [response, setResponse] = useState<string | null>(null)
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState<string | null>(null)

//   async function handleSubmit(){
//     setLoading(true)
//     setError(null)
//     setResponse(null)

//     try{
//       const res = await fetch('/api/chat',{
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ message })
//       })

//       if(!res.ok){
//         const txt = await res.text()
//         throw new Error(txt || `Request failed with status ${res.status}`)
//       }

//       // Try JSON first, fallback to text
//       let data: any
//       const contentType = res.headers.get('content-type') || ''
//       if(contentType.includes('application/json')){
//         data = await res.json()
//         setResponse(JSON.stringify(data, null, 2))
//       } else {
//         const txt = await res.text()
//         setResponse(txt)
//       }

//     }catch(err: any){
//       setError(err?.message || 'Unknown error')
//     }finally{
//       setLoading(false)
//     }
//   }

//   const [file, setFile] = useState<File | null>(null)
//   const [uploading, setUploading] = useState(false)
//   const [uploadResponse, setUploadResponse] = useState<string | null>(null)
//   const [uploadError, setUploadError] = useState<string | null>(null)

//   async function handleUpload(){
//     if(!file) return
//     setUploading(true)
//     setUploadError(null)
//     setUploadResponse(null)

//     try{
//       const formData = new FormData()
//       formData.append('file', file)

//       const res = await fetch('/api/upload', { method: 'POST', body: formData })
//       const contentType = res.headers.get('content-type') || ''
//       const isJson = contentType.includes('application/json')
//       const body = isJson ? await res.json() : await res.text()

//       if(!res.ok){
//         const errorMessage = isJson
//           ? (body?.error || body?.message || JSON.stringify(body))
//           : body
//         throw new Error(errorMessage || `Upload failed (${res.status})`)
//       }

//       if(isJson){
//         setUploadResponse(JSON.stringify(body, null, 2))
//       } else {
//         setUploadResponse(body)
//       }
//     }catch(err: any){
//       setUploadError(err?.message || 'Upload failed')
//     }finally{
//       setUploading(false)
//     }
//   }

//   return (
//     <main className="min-h-screen p-8 bg-gray-50 dark:bg-[#0b0b0b]">
//       <div className="max-w-3xl mx-auto space-y-6">
//         <header>
//           <h1 className="text-3xl font-semibold">MGT AI Assistant</h1>
//           <p className="text-sm text-gray-500">Send a message and view the assistant response below.</p>
//         </header>

//         <section className="bg-white dark:bg-[#111111] p-6 rounded shadow">
//           <label className="block text-sm font-medium mb-2">Message</label>
//           <textarea
//             className="w-full p-3 border border-gray-200 rounded bg-transparent text-sm resize-y"
//             rows={5}
//             placeholder="Type your message here..."
//             value={message}
//             onChange={(e) => setMessage(e.target.value)}
//           />

//           <div className="mt-4 flex flex-col gap-4">
//             <div className="flex items-center gap-3">
//               <button
//                 className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-60"
//                 onClick={handleSubmit}
//                 disabled={loading || message.trim().length === 0}
//               >
//                 {loading ? 'Sending...' : 'Send'}
//               </button>
//               <button
//                 className="px-4 py-2 border rounded bg-white dark:bg-[#0b0b0b]"
//                 onClick={() => { setMessage(''); setResponse(null); setError(null) }}
//               >
//                 Clear
//               </button>
//             </div>

//             <div className="pt-4 border-t">
//               <label className="block text-sm font-medium mb-2">Upload Document (PDF)</label>
//               <div className="flex items-center gap-3">
//                 <input
//                   type="file"
//                   accept="application/pdf"
//                   onChange={(e) => setFile(e.target.files?.[0] ?? null)}
//                   className="text-sm"
//                 />
//                 <button
//                   className="px-3 py-2 bg-green-600 text-white rounded disabled:opacity-60"
//                   onClick={handleUpload}
//                   disabled={uploading || !file}
//                 >
//                   {uploading ? 'Uploading...' : 'Upload Document'}
//                 </button>
//                 <button
//                   className="px-3 py-2 border rounded"
//                   onClick={() => { setFile(null); setUploadResponse(null); setUploadError(null) }}
//                 >
//                   Reset
//                 </button>
//               </div>

//               {uploadError && (
//                 <div className="mt-3 text-sm text-red-600">{uploadError}</div>
//               )}

//               {uploadResponse && (
//                 <div className="mt-3 p-3 bg-gray-100 rounded text-sm whitespace-pre-wrap">{uploadResponse}</div>
//               )}
//             </div>
//           </div>

//           {error && (
//             <div className="mt-4 p-3 bg-red-50 text-red-700 border border-red-100 rounded">{error}</div>
//           )}

//           <div className="mt-6">
//             <h2 className="text-lg font-medium mb-2">Response</h2>
//             <div className="min-h-[120px] p-3 border border-gray-200 rounded bg-gray-50 dark:bg-[#070707]">
//               {loading && <div className="text-sm text-gray-500">Waiting for response...</div>}
//               {!loading && response && (
//                 <pre className="whitespace-pre-wrap text-sm text-gray-800 dark:text-gray-100">{response}</pre>
//               )}
//               {!loading && !response && !error && (
//                 <div className="text-sm text-gray-400">No response yet.</div>
//               )}
//             </div>
//           </div>
//         </section>
//       </div>
//     </main>
//   )
// }


'use client'

import { useState } from 'react'

interface UploadResponse {
  success: boolean
  data?: {
    input: string
    extractedText: string
    documentType: string
    extractedData: {
      vendor: string
      amount: string
      startDate: string
      endDate: string
      riskLevel: string
    }
    validationReault: string
    riskAnalysis: string
    approved: boolean
  }
  error?: string
}

export default function Home() {
  const [message, setMessage] = useState('')
  const [response, setResponse] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [uploadResponse, setUploadResponse] =
    useState<UploadResponse | null>(null)
  const [uploadError, setUploadError] = useState<string | null>(null)

  async function handleSubmit() {
    setLoading(true)
    setError(null)
    setResponse(null)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      })

      if (!res.ok) {
        const txt = await res.text()
        throw new Error(txt || `Request failed with status ${res.status}`)
      }

      const data = await res.json()
      setResponse(data)
    } catch (err: any) {
      setError(err?.message || 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  async function handleUpload() {
    if (!file) return

    setUploading(true)
    setUploadError(null)
    setUploadResponse(null)

    try {
      const formData = new FormData()
      formData.append('file', file)

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      const contentType = res.headers.get('content-type') || ''
      const isJson = contentType.includes('application/json')
      const body = isJson ? await res.json() : await res.text()

      if (!res.ok) {
        const message = isJson
          ? body?.error || body?.message || JSON.stringify(body)
          : body
        const details = isJson && body?.details ? `\nDETAILS: ${JSON.stringify(body.details)}` : ''
        throw new Error((message || `Upload failed (${res.status})`) + details)
      }

      setUploadResponse(body)
    } catch (err: any) {
      setUploadError(err?.message || 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6 dark:bg-black">
      <div className="mx-auto max-w-6xl space-y-6">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            MGT AI Contract Analyzer
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Upload a contract PDF and analyze extracted data, risks, and
            validation results.
          </p>
        </div>

        {/* CHAT SECTION */}
        <section className="rounded-2xl bg-white p-6 shadow dark:bg-[#111]">
          <h2 className="mb-4 text-2xl font-semibold">AI Chat</h2>

          <textarea
            className="w-full rounded-lg border p-4 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:bg-[#1a1a1a]"
            rows={5}
            placeholder="Ask something..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <div className="mt-4 flex gap-3">
            <button
              onClick={handleSubmit}
              disabled={loading || !message.trim()}
              className="rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Send'}
            </button>

            <button
              onClick={() => {
                setMessage('')
                setResponse(null)
                setError(null)
              }}
              className="rounded-lg border px-5 py-2"
            >
              Clear
            </button>
          </div>

          {error && (
            <div className="mt-4 rounded-lg bg-red-100 p-3 text-red-700">
              {error}
            </div>
          )}

          {response && (
            <div className="mt-6 rounded-lg bg-gray-50 p-4 dark:bg-[#1a1a1a]">
              <pre className="whitespace-pre-wrap text-sm">
                {JSON.stringify(response, null, 2)}
              </pre>
            </div>
          )}
        </section>

        {/* FILE UPLOAD SECTION */}
        <section className="rounded-2xl bg-white p-6 shadow dark:bg-[#111]">
          <h2 className="mb-4 text-2xl font-semibold">
            Upload Contract PDF
          </h2>

          <div className="flex flex-wrap items-center gap-4">
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="text-sm"
            />

            <button
              onClick={handleUpload}
              disabled={uploading || !file}
              className="rounded-lg bg-green-600 px-5 py-2 text-white transition hover:bg-green-700 disabled:opacity-50"
            >
              {uploading ? 'Uploading...' : 'Upload PDF'}
            </button>

            <button
              onClick={() => {
                setFile(null)
                setUploadResponse(null)
                setUploadError(null)
              }}
              className="rounded-lg border px-5 py-2"
            >
              Reset
            </button>
          </div>

          {uploadError && (
            <div className="mt-4 rounded-lg bg-red-100 p-3 text-red-700">
              {uploadError}
            </div>
          )}

          {/* RESPONSE UI */}
          {uploadResponse?.success && uploadResponse?.data && (
            <div className="mt-8 space-y-6">
              {/* STATUS */}
              <div
                className={`rounded-xl p-4 text-white ${
                  uploadResponse.data.approved
                    ? 'bg-green-600'
                    : 'bg-red-600'
                }`}
              >
                <h3 className="text-xl font-bold">
                  {uploadResponse.data.approved
                    ? 'Contract Approved'
                    : 'Approval Required'}
                </h3>
              </div>

              {/* DOCUMENT INFO */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border p-5 dark:border-gray-700">
                  <h3 className="mb-4 text-lg font-semibold">
                    Document Information
                  </h3>

                  <div className="space-y-3 text-sm">
                    <div>
                      <span className="font-semibold">Document Type:</span>{' '}
                      {uploadResponse.data.documentType}
                    </div>

                    <div>
                      <span className="font-semibold">Vendor:</span>{' '}
                      {uploadResponse.data.extractedData.vendor || 'N/A'}
                    </div>

                    <div>
                      <span className="font-semibold">Amount:</span>{' '}
                      {uploadResponse.data.extractedData.amount || 'Not Found'}
                    </div>

                    <div>
                      <span className="font-semibold">Start Date:</span>{' '}
                      {uploadResponse.data.extractedData.startDate || 'N/A'}
                    </div>

                    <div>
                      <span className="font-semibold">End Date:</span>{' '}
                      {uploadResponse.data.extractedData.endDate || 'N/A'}
                    </div>

                    <div>
                      <span className="font-semibold">Risk Level:</span>{' '}
                      {uploadResponse.data.extractedData.riskLevel ||
                        'Not Identified'}
                    </div>
                  </div>
                </div>

                {/* RISK ANALYSIS */}
                <div className="rounded-xl border p-5 dark:border-gray-700">
                  <h3 className="mb-4 text-lg font-semibold">
                    Risk Analysis
                  </h3>

                  <div className="whitespace-pre-wrap text-sm leading-7 text-gray-700 dark:text-gray-300">
                    {uploadResponse.data.riskAnalysis}
                  </div>
                </div>
              </div>

              {/* VALIDATION */}
              <div className="rounded-xl border p-5 dark:border-gray-700">
                <h3 className="mb-4 text-lg font-semibold">
                  Validation Result
                </h3>

                <div className="whitespace-pre-wrap text-sm leading-7 text-gray-700 dark:text-gray-300">
                  {uploadResponse.data.validationReault}
                </div>
              </div>

              {/* EXTRACTED TEXT */}
              <div className="rounded-xl border p-5 dark:border-gray-700">
                <h3 className="mb-4 text-lg font-semibold">
                  Extracted Contract Text
                </h3>

                <div className="max-h-[400px] overflow-y-auto rounded-lg bg-gray-100 p-4 text-sm whitespace-pre-wrap dark:bg-[#1a1a1a]">
                  {uploadResponse.data.extractedText}
                </div>
              </div>

              {/* RAW JSON */}
              <div className="rounded-xl border p-5 dark:border-gray-700">
                <h3 className="mb-4 text-lg font-semibold">Raw JSON</h3>

                <pre className="overflow-x-auto rounded-lg bg-black p-4 text-xs text-green-400">
                  {JSON.stringify(uploadResponse, null, 2)}
                </pre>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}