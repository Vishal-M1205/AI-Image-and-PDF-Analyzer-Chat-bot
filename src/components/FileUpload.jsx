import {Buffer} from 'buffer';

function FileUpload({setFile}) {

    async function handleFileUpload(event){
      const fileUpload = await event.target.files[0].arrayBuffer();
      const file = {
        type: event.target.files[0].type,
        file: Buffer.from(fileUpload).toString("base64"),
        imageUrl: event.target.files[0].type.includes("pdf") ? "/document-icon.png" : URL.createObjectURL(event.target.files[0])
      }
      console.log(file);
      setFile(file);
    }

    return (
      <section>
        <h2 className='text-2xl font-bold mt-5 mb-5'>Get Started</h2>
        <input 
            type="file" 
            accept=".pdf, .jpg, .jpeg, .png"
            onChange={handleFileUpload}
            style={{display: "block", margin: "0 auto", padding: "10px", fontSize: "16px", textAlign
            : "center", border: "1px solid #ccc", borderRadius: "4px", cursor: "pointer"
            }}
            />
            

      </section>
    )
  }
  
  export default FileUpload
  