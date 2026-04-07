import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ProductForm = ({ onSubmit, onCancel, initialData }) => {
    const [formData, setFormData] = useState(initialData || {
        name: '',
        category: 'TREADMILLS',
        brand: 'IRONMAN PRO',
        description: '',
        baseImage: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2000&auto=format&fit=crop',
        tags: ['NEW'],
        variants: [
            { name: 'STANDARD', price: 0, stock: 0, badge: '', specifications: { 'Build': 'Industrial' } }
        ]
    });

    const categories = ['TREADMILLS', 'RACKS', 'BARS', 'WEIGHTS', 'BENCHES', 'ACCESSORIES'];

    const handleProductChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleVariantChange = (index, field, value) => {
        const newVariants = [...formData.variants];
        newVariants[index][field] = value;
        setFormData(prev => ({ ...prev, variants: newVariants }));
    };

    const addVariant = () => {
        setFormData(prev => ({
            ...prev,
            variants: [...prev.variants, { name: 'NEW VARIANT', price: 0, stock: 0, badge: '', specifications: {} }]
        }));
    };

    const deleteVariant = (index) => {
        if (formData.variants.length === 1) return;
        const newVariants = formData.variants.filter((_, i) => i !== index);
        setFormData(prev => ({ ...prev, variants: newVariants }));
    };

    const duplicateVariant = (index) => {
        const variantToCopy = { ...formData.variants[index] };
        setFormData(prev => ({
            ...prev,
            variants: [...prev.variants, variantToCopy]
        }));
    };

    const handleSpecChange = (vIndex, key, value, isNewKey = false, oldKey = '') => {
        const newVariants = [...formData.variants];
        const specs = { ...newVariants[vIndex].specifications };
        
        if (isNewKey) {
            delete specs[oldKey];
            specs[key] = value;
        } else {
            specs[key] = value;
        }
        
        newVariants[vIndex].specifications = specs;
        setFormData(prev => ({ ...prev, variants: newVariants }));
    };

    const addSpec = (vIndex) => {
        const newVariants = [...formData.variants];
        newVariants[vIndex].specifications['New Requirement'] = 'Value';
        setFormData(prev => ({ ...prev, variants: newVariants }));
    };

    const removeSpec = (vIndex, key) => {
        const newVariants = [...formData.variants];
        delete newVariants[vIndex].specifications[key];
        setFormData(prev => ({ ...prev, variants: newVariants }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-12 pb-20">
            {/* SECTION A: COMMAND INTEL */}
            <div className="bg-white/5 border border-white/10 p-10 rounded-sm">
                <h3 className="text-xl font-black tracking-tighter mb-8 flex items-center gap-4">
                    <span className="w-8 h-8 rounded-full bg-primary text-black flex items-center justify-center text-xs">01</span>
                    GENERAL GEAR INTEL
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black tracking-widest text-white/40 uppercase">PRODUCT NAME</label>
                        <input 
                            required name="name" value={formData.name} onChange={handleProductChange}
                            className="w-full bg-black border border-white/10 p-4 text-sm font-bold focus:border-primary outline-none"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black tracking-widest text-white/40 uppercase">CATEGORY</label>
                        <select 
                            name="category" value={formData.category} onChange={handleProductChange}
                            className="w-full bg-black border border-white/10 p-4 text-sm font-bold focus:border-primary outline-none"
                        >
                            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>
                    <div className="md:col-span-2 space-y-2">
                        <label className="text-[10px] font-black tracking-widest text-white/40 uppercase">MISSION DESCRIPTION</label>
                        <textarea 
                            name="description" value={formData.description} onChange={handleProductChange} rows="3"
                            className="w-full bg-black border border-white/10 p-4 text-sm font-bold focus:border-primary outline-none"
                        ></textarea>
                    </div>
                </div>
            </div>

            {/* SECTION B: VARIANT MATRIX */}
            <div className="bg-white/5 border border-white/10 p-10 rounded-sm">
                <div className="flex justify-between items-center mb-8">
                    <h3 className="text-xl font-black tracking-tighter flex items-center gap-4">
                        <span className="w-8 h-8 rounded-full bg-primary text-black flex items-center justify-center text-xs">02</span>
                        VARIANT MATRIX
                    </h3>
                    <button type="button" onClick={addVariant} className="text-[10px] font-black tracking-widest bg-white/10 px-4 py-2 hover:bg-primary hover:text-black transition-all">
                        + ADD VARIANT
                    </button>
                </div>

                <div className="space-y-8">
                    <AnimatePresence>
                        {formData.variants.map((variant, vIdx) => (
                            <motion.div 
                                key={vIdx}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="border border-white/5 bg-black/40 p-8 relative group"
                            >
                                <div className="absolute top-4 right-4 flex gap-2">
                                    <button type="button" onClick={() => duplicateVariant(vIdx)} className="text-[9px] font-black opacity-30 hover:opacity-100 uppercase tracking-widest">Duplicate</button>
                                    <button type="button" onClick={() => deleteVariant(vIdx)} className="text-[9px] font-black text-red-500 opacity-30 hover:opacity-100 uppercase tracking-widest">Purge</button>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[9px] font-black text-white/30 tracking-widest">VARIANT NAME</label>
                                        <input 
                                            value={variant.name} onChange={(e) => handleVariantChange(vIdx, 'name', e.target.value)}
                                            className="w-full bg-transparent border-b border-white/10 py-2 text-sm font-bold outline-none focus:border-primary"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[9px] font-black text-white/30 tracking-widest">PRICE ($)</label>
                                        <input 
                                            type="number" value={variant.price} onChange={(e) => handleVariantChange(vIdx, 'price', Number(e.target.value))}
                                            className="w-full bg-transparent border-b border-white/10 py-2 text-sm font-bold outline-none focus:border-primary"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[9px] font-black text-white/30 tracking-widest">STOCK</label>
                                        <input 
                                            type="number" value={variant.stock} onChange={(e) => handleVariantChange(vIdx, 'stock', Number(e.target.value))}
                                            className="w-full bg-transparent border-b border-white/10 py-2 text-sm font-bold outline-none focus:border-primary"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[9px] font-black text-white/30 tracking-widest">BADGE</label>
                                        <input 
                                            placeholder="e.g. Best Seller" value={variant.badge} onChange={(e) => handleVariantChange(vIdx, 'badge', e.target.value)}
                                            className="w-full bg-transparent border-b border-white/10 py-2 text-sm font-bold outline-none focus:border-primary"
                                        />
                                    </div>
                                </div>

                                {/* DYNAMIC SPECS FOR THIS VARIANT */}
                                <div className="mt-8 pt-6 border-t border-white/5">
                                    <div className="flex justify-between items-center mb-4">
                                        <h4 className="text-[10px] font-black tracking-widest text-primary/60 uppercase">Technical Specifications</h4>
                                        <button type="button" onClick={() => addSpec(vIdx)} className="text-[8px] font-black tracking-widest border border-white/10 px-2 py-1 hover:bg-white/10">+ Add Spec</button>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {Object.entries(variant.specifications).map(([key, value]) => (
                                            <div key={key} className="flex gap-2 items-end group/spec">
                                                <div className="flex-1">
                                                    <input 
                                                        defaultValue={key}
                                                        onBlur={(e) => handleSpecChange(vIdx, e.target.value, value, true, key)}
                                                        className="text-[9px] font-black text-white/20 uppercase bg-transparent outline-none w-full"
                                                    />
                                                    <input 
                                                        value={value}
                                                        onChange={(e) => handleSpecChange(vIdx, key, e.target.value)}
                                                        className="text-xs font-bold bg-transparent outline-none border-b border-white/5 w-full focus:border-primary"
                                                    />
                                                </div>
                                                <button type="button" onClick={() => removeSpec(vIdx, key)} className="text-red-500 opacity-0 group-hover/spec:opacity-100 transition-all text-xs">×</button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {/* SUBMIT */}
            <div className="sticky bottom-10 z-20 flex gap-4 animate-in slide-in-from-bottom duration-500">
                <button type="submit" className="flex-1 bg-primary text-black py-6 font-black tracking-[0.3em] uppercase text-xs shadow-2xl shadow-primary/20 hover:scale-[1.02] transition-all">
                    COMMIT CHANGES TO REGISTRY
                </button>
                <button type="button" onClick={onCancel} className="px-10 bg-white/10 text-white font-black tracking-[0.3em] uppercase text-xs hover:bg-red-500 transition-all border border-white/5">
                    ABORT
                </button>
            </div>
        </form>
    );
};

export default ProductForm;
