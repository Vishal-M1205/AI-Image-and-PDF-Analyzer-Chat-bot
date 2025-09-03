import React, { useState } from 'react';
import FileUpload from './components/FileUpload';
import Summary from './components/Summary';
import Chat from './components/Chat';
import Header from './components/Header';
import ComplianceAnalyzer from './components/ComplianceAnalyzer';
import AddComplianceRule from './components/AddComplianceRule';
import ChartFromFile from './components/ChartFromFile'; // ✅ Import added

function HomePage() {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [activeTab, setActiveTab] = useState('home');

  const handleNewChat = () => {
    setUploadedFile(null);
    setComplianceState({
      file: null,
      results: [],
      docText: "",
      rules: [],
      loading: false,
      msg: ""
    });
    setActiveTab('chat');
  };

  const [complianceState, setComplianceState] = useState({
    file: null,
    results: [],
    docText: "",
    rules: [],
    loading: false,
    msg: ""
  });

  return (
    <div className="flex h-screen">
      {/* Header */}
      <div className="bg-blue-500 text-center z-50 fixed top-0 w-full py-5 font-bold text-white text-xl font-sans">
        Image and PDF Analyzer Chatbot
      </div>

      {/* Sidebar */}
      <div className="w-64 banner h-full fixed left-0 top-0 pt-20">
        <button onClick={() => setActiveTab('home')} className={`w-60 mt-3 mx-2 p-3 text-left rounded-md trans ${activeTab === 'home' ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}`}>Home</button>
        <button onClick={() => setActiveTab('chat')} className={`w-60 mt-3 mx-2 p-3 text-left rounded-md trans ${activeTab === 'chat' ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}`}>Chat</button>
        <button onClick={() => setActiveTab('compliance')} className={`w-60 mt-3 mx-2 p-3 text-left rounded-md trans ${activeTab === 'compliance' ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}`}>Compliance Analyze</button>
        <button onClick={() => setActiveTab('add-compliance')} className={`w-60 mt-3 mx-2 p-3 text-left rounded-md trans ${activeTab === 'add-compliance' ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}`}>Manage Compliance</button>
     {/* <button onClick={() => setActiveTab('charts')} className={`w-60 mt-3 mx-2 p-3 text-left rounded-md trans ${activeTab === 'charts' ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}`}>Table to Chart</button>*/}
        <button onClick={handleNewChat} className="w-60 mt-3 mx-2 p-3 text-left rounded-md new-chat">New Chat</button>
        <form>
          <button type="submit" className={`w-60 mt-3 mx-2 p-3 text-left rounded-md trans ${activeTab === 'logout' ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}`}>Logout</button>
        </form>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 ml-64 pt-20 p-4">
        {/* Home Section */}
       <div style={{ display: activeTab === 'home' ? 'block' : 'none' }}>
  <div className="p-10 bg-white w-auto h-auto mr-50 ml-50 rounded-xl shadow-blue-200 shadow-xl">
    <h2 className="text-2xl font-bold mb-4">Welcome to Image and PDF Analyzer</h2>

    <p className="text-gray-700 mb-4 text-justify">
      This intelligent document analysis tool empowers you to extract, summarize, visualize, and interact with the content of images and PDF documents using AI technologies.
      It combines advanced OCR, natural language processing, compliance verification, and data visualization features — all wrapped in a simple, user-friendly interface.
    </p>

    <h3 className="text-xl font-semibold mb-2">🔍 Features</h3>
    <ul className="list-disc list-inside text-gray-700 mb-4 text-left">
      <li><strong>Chatbot:</strong> Ask questions about any uploaded document and get meaningful answers from an AI-powered assistant.</li>
      <li><strong>Summarization:</strong> Get a quick and concise summary of the file content (both PDF and image).</li>
      <li><strong>Compliance Gap Analyzer:</strong> Upload company policy or legal documents and check for gaps against predefined compliance rules (e.g., GDPR, HIPAA, ISO).</li>
      <li><strong>Manage Compliance:</strong> Add, view, or delete your own custom compliance rules via the management interface.</li>
      <li><strong>Table Visualizer:</strong> Automatically extract tabular data from images or scanned PDFs and generate charts for better analysis.</li>
    </ul>

    <h3 className="text-xl font-semibold mb-2">📘 How to Use</h3>
    <ol className="list-decimal list-inside text-gray-700 mb-4 text-left">
      <li>Click on the <span className="font-semibold">Chat</span> tab in the sidebar.</li>
      <li>Upload an image or PDF file using the upload box.</li>
      <li>Once uploaded, view the summary and start chatting with the AI about your document’s content.</li>
      <li>To check policy compliance, go to the <span className="font-semibold">Compliance Analyze</span> tab and upload the document.</li>
      <li>You can add or delete compliance rules under <span className="font-semibold">Manage Compliance</span>.</li>
      <li>For table extraction and charting, use the <span className="font-semibold">Table to Chart</span> tab.</li>
      <li>Click <span className="font-semibold">New Chat</span> anytime to reset and upload a new file.</li>
    </ol>

    <h3 className="text-xl font-semibold mb-2">🎯 Purpose</h3>
    <p className="text-gray-700 text-justify">
      The purpose of this project is to simplify document understanding by combining the power of OCR, LLMs (Large Language Models), compliance automation, and data visualization in one unified tool.
      Whether you're a student analyzing research papers, a company auditing policies, or a user trying to understand any scanned or digital document — this AI-powered platform saves time, improves accuracy, and enhances document intelligence.
    </p>
  </div>
</div>


        {/* Chat Section */}
        <div style={{ display: activeTab === 'chat' ? 'block' : 'none' }}>
          <main className="container">
            <Header />
            {uploadedFile ? (
              <>
                <Summary file={uploadedFile} />
                <Chat file={uploadedFile} />
              </>
            ) : (
              <FileUpload setFile={setUploadedFile} />
            )}
          </main>
        </div>

        {/* Compliance Analyzer */}
        <div style={{ display: activeTab === 'compliance' ? 'block' : 'none' }}>
          <ComplianceAnalyzer state={complianceState} setState={setComplianceState} />
        </div>

        {/* Manage Compliance */}
        <div style={{ display: activeTab === 'add-compliance' ? 'block' : 'none' }}>
          <AddComplianceRule />
        </div>

        {/* Chart Renderer Section 
        <div style={{ display: activeTab === 'charts' ? 'block' : 'none' }}>
          <ChartFromFile />
        </div> */ }
      </div>
    </div>
  );
}

export default HomePage;
