import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BulkUpload = () => {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [result, setResult] = useState(null);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile && selectedFile.name.endsWith('.csv')) {
            setFile(selectedFile);
        } else {
            alert('PLEASE SELECT A VALID .CSV LOG FILE');
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        setUploading(true);
        const reader = new FileReader();

        reader.onload = async (e) => {
            const csvData = e.target.result;
            try {
                const token = localStorage.getItem('adminToken');
                const response = await fetch('/api/products/bulk', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ csvData })
                });

                const data = await response.json();
                setResult(data.message);
                setFile(null);
            } catch (error) {
                console.error('BULK DEPLOYMENT FAILURE:', error);
                setResult('MISSION CRITICAL ERROR: DEPLOYMENT ABORTED');
            } finally {
                setUploading(false);
            }
        };

        reader.readAsText(file);
    };

    const csvTemplate = `Product Name,Category,Variant Name,Price,Stock,Specifications
Treadmill Stealth,TREADMILLS,Model X,4500,10,"{'Motor': '3.5 HP', 'Speed': '20km/h'}"
Power Rack Elite,RACKS,Industrial,1200,5,"{'Steel': '11-Gauge', 'Finish': 'Matte'}"`;

    const downloadTemplate = () => {
        const blob = new Blob([csvTemplate], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'IRONMAN_IMPORT_TEMPLATE.csv';
        a.click();
    };

    return (
        <div className="bulk-upload-page space-y-12">
            <header>
                <h2 className="text-4xl font-black tracking-tighter uppercase mb-2">BULK STRATEGIC DEPLOYMENT</h2>
                <p className="text-[10px] font-black tracking-widest text-white/40 uppercase">Sector 9 // High-Volume Inventory Injection</p>
            </header>

            <div className="grid lg:grid-cols-2 gap-12">
                {/* UPLOAD BOX */}
                <div className="bg-white/5 border border-white/10 p-10 rounded-sm space-y-8">
                    <h3 className="text-xl font-black tracking-tighter flex items-center gap-4">
                        <span className="w-8 h-8 rounded-full bg-primary text-black flex items-center justify-center text-xs">01</span>
                        UPLOAD LOGISTICS
                    </h3>

                    <div className="border-2 border-dashed border-white/10 p-20 flex flex-col items-center justify-center gap-6 bg-black/40 hover:border-primary/50 transition-all group overflow-hidden relative">
                        {uploading && (
                            <motion.div 
                                initial={{ height: 0 }}
                                animate={{ height: '100%' }}
                                className="absolute bottom-0 left-0 w-full bg-primary/10 pointer-events-none"
                            />
                        )}
                        
                        <div className="text-6xl group-hover:scale-110 transition-transform">{uploading ? '📡' : '📁'}</div>
                        <div className="text-center">
                            <p className="text-[10px] font-black tracking-widest text-white/40 mb-4">DRAG AND DROP OR CLICK TO SELECT CSV</p>
                            <input 
                                type="file" 
                                accept=".csv" 
                                onChange={handleFileChange}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                            />
                            {file && <div className="text-primary font-black uppercase text-xs tracking-widest">{file.name} SELECTED</div>}
                        </div>
                    </div>

                    <button 
                        disabled={!file || uploading}
                        onClick={handleUpload}
                        className={`w-full py-6 font-black tracking-[0.3em] uppercase text-xs transition-all ${
                            !file || uploading ? 'bg-white/5 text-white/20 cursor-not-allowed' : 'bg-primary text-black hover:scale-[1.02]'
                        }`}
                    >
                        {uploading ? 'PROCESSING MISSION...' : 'AUTHORIZE INJECTION'}
                    </button>

                    <AnimatePresence>
                        {result && (
                            <motion.div 
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="p-4 bg-primary/5 border border-primary/20 text-primary text-[10px] font-black tracking-widest text-center"
                            >
                                {result}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* TEMPLATE INFO */}
                <div className="bg-white/5 border border-white/10 p-10 rounded-sm space-y-8">
                    <h3 className="text-xl font-black tracking-tighter flex items-center gap-4">
                        <span className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center text-xs">02</span>
                        FORMATTING PROTOCOL
                    </h3>
                    
                    <div className="space-y-6">
                        <p className="text-gray-400 text-sm leading-relaxed">
                            To ensure successful ingestion, your CSV must adhere to the standard IRONMAN Armory schema. Every variant listed will be automatically mapped to its parent product based on the Product Name.
                        </p>

                        <div className="space-y-2">
                            <div className="text-[9px] font-black text-white/20 tracking-widest uppercase">REQUIRED FIELDS</div>
                            <ul className="grid grid-cols-2 gap-2">
                                {['Product Name', 'Category', 'Variant Name', 'Price', 'Stock', 'Specifications'].map(f => (
                                    <li key={f} className="bg-white/5 p-3 text-[10px] font-black border border-white/5">{f}</li>
                                ))}
                            </ul>
                        </div>

                        <button 
                            onClick={downloadTemplate}
                            className="w-full py-4 border border-white/10 text-white font-black tracking-widest text-[10px] uppercase hover:bg-white/5 transition-all"
                        >
                            DOWNLOAD SCHEMA TEMPLATE
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BulkUpload;
