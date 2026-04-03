import { useState, useEffect } from 'react'
import { 
  FileText, 
  Bot, 
  Upload, 
  LayoutDashboard, 
  Search, 
  Bell, 
  Settings,
  LogOut,
  Plus,
  ArrowRight,
  Loader2,
  RefreshCcw,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'

// Constants
const BACKEND_URL = 'http://localhost:8000/api/v1'
const CHATBOT_URL = 'http://localhost:8001/api/v1'

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'documents' | 'chatbot'>('overview')
  const [documents, setDocuments] = useState<any[]>([])
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([])
  const [chatInput, setChatInput] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [isChatting, setIsChatting] = useState(false)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    // Load user and initial documents
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      const userData = JSON.parse(savedUser)
      setUser(userData)
      fetchDocuments(userData.id)
    } else {
        // Redir if no user? Let's just mock for now
        setUser({ id: 1, email: 'demo@example.com' })
        fetchDocuments(1)
    }
  }, [])

  const fetchDocuments = async (userId: number) => {
    try {
      const response = await fetch(`${BACKEND_URL}/documents/?user_id=${userId}`)
      if (response.ok) {
        const data = await response.json()
        setDocuments(data)
      }
    } catch (err) {
      console.error('Error fetching documents:', err)
    }
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length || !user) return

    setIsUploading(true)
    const file = e.target.files[0]
    const formData = new FormData()
    formData.append('file', file)
    
    try {
      const response = await fetch(`${BACKEND_URL}/documents/upload?user_id=${user.id}`, {
        method: 'POST',
        body: formData,
      })
      
      if (response.ok) {
        const newDoc = await response.json()
        setDocuments([newDoc, ...documents])
      }
    } catch (err) {
      console.error('Upload failed:', err)
    } finally {
      setIsUploading(false)
    }
  }

  const handleChat = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!chatInput.trim() || isChatting) return

    const userMessage = chatInput
    setChatInput('')
    setChatMessages([...chatMessages, { role: 'user', content: userMessage }])
    setIsChatting(true)

    try {
      const response = await fetch(`${CHATBOT_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage }),
      })
      
      if (response.ok) {
        const data = await response.json()
        setChatMessages(prev => [...prev, { role: 'assistant', content: data.response }])
      }
    } catch (err) {
      console.error('Chat failed:', err)
      setChatMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I encountered an error connecting to the chatbot service.' }])
    } finally {
      setIsChatting(false)
    }
  }

  const logout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('user')
    window.location.href = '/'
  }

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-gradient-red rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-apex-black">
              Pharma<span className="text-apex-red">Doc</span>
            </span>
          </div>

          <nav className="space-y-2">
            {[
              { id: 'overview', name: 'Overview', icon: LayoutDashboard },
              { id: 'documents', name: 'Documents', icon: FileText },
              { id: 'chatbot', name: 'AI Chatbot', icon: Bot },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === item.id 
                    ? 'bg-apex-red/5 text-apex-red' 
                    : 'text-apex-gray hover:bg-gray-100'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-gray-100">
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-apex-gray hover:bg-gray-100 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-gray-200 px-8 flex items-center justify-between flex-shrink-0">
          <h1 className="text-xl font-semibold capitalize text-apex-black">{activeTab}</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="pl-10 pr-4 py-2 bg-gray-100 border-none rounded-full text-sm w-64 focus:ring-2 focus:ring-apex-red"
              />
            </div>
            <button className="p-2 text-gray-400 hover:text-apex-red transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 rounded-full bg-apex-red text-white flex items-center justify-center font-bold text-sm">
                {user?.email?.[0].toUpperCase() || 'U'}
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          {activeTab === 'overview' && (
            <div className="max-w-6xl space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: 'Total Documents', value: documents.length, icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
                  { title: 'AI Extractions', value: documents.filter(d => d.status === 'completed').length, icon: Bot, color: 'text-purple-600', bg: 'bg-purple-50' },
                  { title: 'Processing Time', value: '< 2s', icon: RefreshCcw, color: 'text-green-600', bg: 'bg-green-50' },
                ].map((stat, i) => (
                  <div key={i} className="card flex items-start justify-between">
                    <div>
                      <p className="text-sm text-apex-gray font-medium">{stat.title}</p>
                      <p className="text-3xl font-bold text-apex-black mt-2">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-lg ${stat.bg}`}>
                      <stat.icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="card">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold text-apex-black">Recent Documents</h3>
                    <button className="text-apex-red text-sm font-semibold hover:underline">View All</button>
                  </div>
                  <div className="space-y-4">
                    {documents.slice(0, 5).map((doc) => (
                      <div key={doc.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-gray-100 rounded text-apex-gray">
                            <FileText className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-apex-black truncate max-w-[150px]">{doc.title}</p>
                            <p className="text-xs text-apex-gray">{new Date(doc.created_at).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase ${
                          doc.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {doc.status}
                        </span>
                      </div>
                    ))}
                    {documents.length === 0 && (
                      <p className="text-sm text-apex-gray text-center py-4">No documents yet.</p>
                    )}
                  </div>
                </div>

                <div className="bg-gradient-red rounded-xl p-8 text-white relative overflow-hidden">
                  <Bot className="w-32 h-32 absolute -right-4 -bottom-4 opacity-10" />
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-4">Quick AI Audit</h3>
                    <p className="text-white/80 mb-6 max-w-sm">
                      Upload your pharma documents for instant analysis, compliance check, and data extraction.
                    </p>
                    <label className="btn-outline cursor-pointer bg-white/10 border-white/30 hover:bg-white hover:text-apex-red">
                      {isUploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Upload className="w-5 h-5" />}
                      {isUploading ? 'Uploading...' : 'Upload File'}
                      <input type="file" className="hidden" onChange={handleFileUpload} disabled={isUploading} />
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'documents' && (
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-apex-black">My Documents</h2>
                  <p className="text-apex-gray mt-1">Manage and view your processed documents.</p>
                </div>
                <label className="btn-primary cursor-pointer">
                  {isUploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Plus className="w-5 h-5" />}
                  {isUploading ? 'Uploading...' : 'Add New Document'}
                  <input type="file" className="hidden" onChange={handleFileUpload} disabled={isUploading} />
                </label>
              </div>

              <div className="card h-full">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-gray-100 text-sm text-apex-gray">
                        <th className="pb-4 font-medium uppercase tracking-wider">Document Name</th>
                        <th className="pb-4 font-medium uppercase tracking-wider">Type</th>
                        <th className="pb-4 font-medium uppercase tracking-wider">Date Added</th>
                        <th className="pb-4 font-medium uppercase tracking-wider">Status</th>
                        <th className="pb-4 font-medium uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {documents.map((doc) => (
                        <tr key={doc.id} className="group hover:bg-gray-50 transition-colors">
                          <td className="py-4">
                            <div className="flex items-center gap-3">
                              <FileText className="w-5 h-5 text-apex-gray" />
                              <span className="font-semibold text-apex-black">{doc.title}</span>
                            </div>
                          </td>
                          <td className="py-4 text-sm text-apex-gray uppercase">{doc.file_type || 'PDF'}</td>
                          <td className="py-4 text-sm text-apex-gray">{new Date(doc.created_at).toLocaleDateString()}</td>
                          <td className="py-4">
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                              doc.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                            }`}>
                              {doc.status === 'completed' ? <CheckCircle2 className="w-3 h-3" /> : <RefreshCcw className="w-3 h-3 animate-spin" />}
                              {doc.status}
                            </span>
                          </td>
                          <td className="py-4">
                            <button className="p-2 text-gray-400 hover:text-apex-red transition-colors">
                              <ArrowRight className="w-5 h-5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {documents.length === 0 && (
                    <div className="text-center py-20">
                      <FileText className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                      <p className="text-apex-gray">No documents found. Start by uploading one!</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'chatbot' && (
            <div className="max-w-4xl mx-auto h-[calc(100vh-160px)] flex flex-col">
              <div className="card flex-1 flex flex-col mb-0 p-0 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-apex-red/10 rounded-full flex items-center justify-center">
                      <Bot className="w-6 h-6 text-apex-red" />
                    </div>
                    <div>
                      <h3 className="font-bold text-apex-black">Pharma Knowledge Assistant</h3>
                      <p className="text-xs text-green-500 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                        AI Expert Online
                      </p>
                    </div>
                  </div>
                  <button onClick={() => setChatMessages([])} className="text-xs text-apex-gray hover:text-apex-red font-medium transition-colors">
                    Clear Chat
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {chatMessages.length === 0 && (
                    <div className="text-center py-10 max-w-sm mx-auto">
                      <Bot className="w-12 h-12 text-apex-red/20 mx-auto mb-4" />
                      <h4 className="font-bold text-apex-black mb-2">Hello! How can I help you?</h4>
                      <p className="text-sm text-apex-gray">
                        Ask me anything about Pharma Pharma, company vision, medicinal formulations, or our history.
                      </p>
                      <div className="mt-6 space-y-2">
                        {[
                          "Tell me about Mr. S.S. Vanangamudi",
                          "What are the major multivitamin brands?",
                          "Where are your R&D centers located?",
                        ].map((q, i) => (
                          <button 
                            key={i} 
                            onClick={() => { setChatInput(q); }} 
                            className="w-full text-left text-xs p-3 rounded-lg border border-gray-100 hover:border-apex-red hover:bg-apex-red/5 transition-all"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {chatMessages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] rounded-2xl p-4 ${
                        msg.role === 'user' 
                          ? 'bg-apex-red text-white rounded-tr-none shadow-md' 
                          : 'bg-gray-100 text-apex-black rounded-tl-none'
                      }`}>
                        <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                      </div>
                    </div>
                  ))}
                  
                  {isChatting && (
                    <div className="flex justify-start">
                      <div className="bg-gray-100 rounded-2xl rounded-tl-none p-4 flex gap-1 items-center">
                        <span className="w-1.5 h-1.5 bg-apex-gray rounded-full animate-bounce"></span>
                        <span className="w-1.5 h-1.5 bg-apex-gray rounded-full animate-bounce [animation-delay:0.2s]"></span>
                        <span className="w-1.5 h-1.5 bg-apex-gray rounded-full animate-bounce [animation-delay:0.4s]"></span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-4 bg-gray-50 border-t border-gray-100">
                  <form onSubmit={handleChat} className="flex gap-2">
                    <input 
                      type="text" 
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Ask a question about Pharma..." 
                      className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-apex-red transition-all"
                    />
                    <button 
                      type="submit" 
                      disabled={!chatInput.trim() || isChatting}
                      className="w-12 h-12 bg-apex-red text-white rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl hover:bg-apex-red-dark transition-all disabled:opacity-50"
                    >
                      <ArrowRight className="w-6 h-6" />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default Dashboard
