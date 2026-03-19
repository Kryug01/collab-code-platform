import { useEffect, useState } from "react"
import Editor from "@monaco-editor/react"
import API from "./services/api"

function App() {

  const [files, setFiles] = useState([])
  const [activeFile, setActiveFile] = useState(null)
  const [code, setCode] = useState("")

  // ⚠️ Replace with your real project ID
  const projectId = "67ce4d9a0a8b52f21c123456"

  // Load project files
  useEffect(() => {
    loadFiles()
  }, [])

  const loadFiles = async () => {
    try {
      const res = await API.get(`/files/project/${projectId}`)
      setFiles(res.data)

      if (res.data.length > 0) {
        setActiveFile(res.data[0])
        setCode(res.data[0].content || "")
      }

    } catch (error) {
      console.error("Error loading files:", error)
    }
  }

  // Open file
  const openFile = (file) => {
    setActiveFile(file)
    setCode(file.content || "")
  }

  // Auto save file content
  useEffect(() => {

    const timer = setTimeout(async () => {

      if (!activeFile) return

      try {
        await API.put("/files/update", {
          fileId: activeFile._id,
          content: code
        })
      } catch (error) {
        console.error("Save failed:", error)
      }

    }, 2000)

    return () => clearTimeout(timer)

  }, [code, activeFile])

  return (
    <div style={{ height: "100vh", display: "flex" }}>

      {/* Sidebar */}
      <div
        style={{
          width: "250px",
          background: "#1e1e1e",
          color: "white",
          padding: "10px"
        }}
      >
        <h3>Files</h3>

        {files.map((file) => (
          <div
            key={file._id}
            onClick={() => openFile(file)}
            style={{
              padding: "6px",
              cursor: "pointer",
              background:
                activeFile?._id === file._id ? "#333" : "transparent"
            }}
          >
            {file.filename}
          </div>
        ))}

      </div>

      {/* Code Editor */}
      <div style={{ flex: 1 }}>

        <Editor
          height="100%"
          language={activeFile?.language || "javascript"}
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value || "")}
        />

      </div>

    </div>
  )
}

export default App
