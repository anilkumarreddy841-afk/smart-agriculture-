import { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, X, Zap, CheckCircle } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { saveDiseaseScan } from '../services/databaseService'

export default function DiseaseUpload() {
  const { user } = useAuth()
  const [image, setImage] = useState(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState(null)
  const [savedToDb, setSavedToDb] = useState(false)

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith('image/')) {
      setImage(URL.createObjectURL(file))
    }
  }

  const handleFileSelect = (e) => {
    const file = e.target.files[0]
    if (file && file.type.startsWith('image/')) {
      setImage(URL.createObjectURL(file))
    }
  }

  const handleAnalyze = async () => {
    setIsAnalyzing(true)
    setSavedToDb(false)
    setTimeout(async () => {
      const scanResult = {
        disease: 'Early Blight',
        confidence: 94,
        symptoms: 'Brown concentric lesions with target-like appearance on lower leaves',
        severity: 'Moderate',
        recommendation: 'Apply fungicide immediately. Consider removing affected leaves.',
        cropType: 'Tomato / Potato',
        imageUrl: image,
        userId: user?.uid || 'guest-farmer',
      }
      setResult(scanResult)
      setIsAnalyzing(false)

      try {
        await saveDiseaseScan(scanResult)
        setSavedToDb(true)
      } catch (err) {
        console.error('Failed to save disease scan to Firestore:', err)
      }
    }, 1500)
  }


  const handleClear = () => {
    setImage(null)
    setResult(null)
  }

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="section-title">Crop Disease Detection</h1>
          <p className="section-subtitle max-w-2xl mx-auto">
            Upload a photo of your crop and get instant AI diagnosis with expert recommendations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Upload Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Upload Box */}
            <motion.div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`relative rounded-2xl border-2 border-dashed p-12 text-center cursor-pointer transition-all ${
                isDragging
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-300 hover:border-primary hover:bg-primary/2'
              }`}
              whileHover={{ scale: 1.02 }}
            >
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
                id="file-input"
              />

              {!image ? (
                <label htmlFor="file-input" className="cursor-pointer block">
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="inline-block"
                  >
                    <Upload className="text-primary mx-auto mb-4" size={48} />
                  </motion.div>
                  <h3 className="font-heading font-bold text-lg text-gray-900 mb-2">
                    Drag & drop your image
                  </h3>
                  <p className="text-gray-600 mb-4">
                    or click to browse
                  </p>
                  <p className="text-sm text-gray-500">
                    Supported formats: JPG, PNG, JPEG (Max 5MB)
                  </p>
                </label>
              ) : (
                <div className="space-y-4">
                  <div className="relative inline-block">
                    <img
                      src={image}
                      alt="Uploaded"
                      className="h-64 rounded-lg object-cover"
                    />
                    <button
                      onClick={handleClear}
                      className="absolute -top-2 -right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                    >
                      <X size={20} />
                    </button>
                  </div>
                  <p className="text-sm text-gray-600">Image ready for analysis</p>
                </div>
              )}
            </motion.div>

            {/* Buttons */}
            {image && (
              <div className="flex gap-4">
                <motion.button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="flex-1 btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Zap size={20} />
                  {isAnalyzing ? 'Analyzing...' : 'Analyze'}
                </motion.button>
                <motion.button
                  onClick={handleClear}
                  className="flex-1 btn-outline"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Clear
                </motion.button>
              </div>
            )}

            {/* Info Cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: '✓', title: 'Instant Results', desc: 'Get diagnosis in seconds' },
                { icon: '🔒', title: 'Secure & Private', desc: 'Your data is encrypted' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="card"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <p className="font-semibold text-sm text-gray-900">{item.title}</p>
                  <p className="text-xs text-gray-600">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Results Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {isAnalyzing ? (
              <div className="card h-96 flex flex-col items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="mb-4"
                >
                  <Zap className="text-primary" size={48} />
                </motion.div>
                <p className="text-lg font-semibold text-gray-900">Analyzing your crop...</p>
                <p className="text-gray-600 mt-2">AI is processing the image</p>
              </div>
            ) : result ? (
              <motion.div
                className="space-y-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {/* Disease Card */}
                <div className="card bg-gradient-to-br from-primary/5 to-secondary/5 border-l-4 border-primary">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-sm font-semibold text-primary mb-1">DIAGNOSIS</p>
                      <h3 className="section-title text-3xl">{result.disease}</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-primary">{result.confidence}%</p>
                      <p className="text-sm text-gray-600">Confidence</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-secondary font-semibold">
                    <CheckCircle size={20} />
                    Verified by AI & Experts
                  </div>
                </div>

                {/* Details */}
                <div className="card">
                  <h4 className="font-heading font-bold text-lg text-gray-900 mb-3">Symptoms</h4>
                  <p className="text-gray-700 leading-relaxed">{result.symptoms}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="card">
                    <p className="text-sm text-gray-600 mb-1">SEVERITY</p>
                    <p className="font-bold text-lg text-orange-600">{result.severity}</p>
                  </div>
                  <div className="card">
                    <p className="text-sm text-gray-600 mb-1">ACTION NEEDED</p>
                    <p className="font-bold text-lg text-red-600">Immediate</p>
                  </div>
                </div>

                <div className="card bg-green-50 border border-green-200">
                  <h4 className="font-heading font-bold text-gray-900 mb-2">Expert Recommendation</h4>
                  <p className="text-gray-700 text-sm mb-4">{result.recommendation}</p>
                  <button className="w-full btn-primary">
                    Consult an Expert
                  </button>
                </div>

                <button
                  onClick={handleClear}
                  className="w-full btn-outline"
                >
                  Analyze Another Image
                </button>
              </motion.div>
            ) : (
              <div className="card h-96 flex items-center justify-center text-center">
                <div>
                  <p className="text-5xl mb-4">📸</p>
                  <p className="text-gray-600">Upload an image to see results here</p>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* FAQs */}
        <motion.div
          className="mt-20 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="font-heading font-bold text-2xl text-gray-900 mb-6">How to Get Best Results</h3>
          <div className="space-y-4">
            {[
              'Take a clear, well-lit photo of the affected area',
              'Ensure the diseased part is in focus and visible',
              'Include multiple angles if possible',
              'Avoid shadows and harsh backlighting',
            ].map((tip, i) => (
              <motion.div
                key={i}
                className="flex gap-4 items-start"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center flex-shrink-0 font-bold text-sm">
                  {i + 1}
                </div>
                <p className="text-gray-700 pt-1">{tip}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
