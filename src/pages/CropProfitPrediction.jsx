import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart3, CalendarDays, CheckCircle, CloudRain, Droplets, IndianRupee,
  Leaf, LineChart, MapPin, ShieldAlert, Sparkles, TrendingUp, Wind,
} from 'lucide-react'

const crops = [
  { name: 'Tomato', profit: 126000, roi: 42, yield: '18.5 t', price: '₹18/kg', cost: '₹1.74L', risk: 'Low', demand: 92, color: 'bg-emerald-500' },
  { name: 'Cotton', profit: 98000, roi: 34, yield: '10.2 q', price: '₹7,200/q', cost: '₹1.55L', risk: 'Medium', demand: 80, color: 'bg-blue-500' },
  { name: 'Maize', profit: 72000, roi: 27, yield: '38 q', price: '₹2,300/q', cost: '₹1.22L', risk: 'Moderate', demand: 74, color: 'bg-amber-500' },
]

const fieldClass = 'mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10'
const Label = ({ label, children }) => <label className="block text-sm font-semibold text-slate-700">{label}{children}</label>
const Stat = ({ icon: Icon, label, value, tone = 'text-primary' }) => <div className="rounded-2xl border border-white/80 bg-white/75 p-4 shadow-soft backdrop-blur"><Icon size={18} className={`${tone} mb-2`} /><p className="text-xs text-slate-500">{label}</p><p className="mt-1 text-lg font-bold text-slate-900">{value}</p></div>
const Meter = ({ value, color = 'bg-primary' }) => <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"><motion.div initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ duration: .8 }} className={`h-full rounded-full ${color}`} /></div>

export default function CropProfitPrediction() {
  const [predicted, setPredicted] = useState(false)
  const [form, setForm] = useState({ state: 'Maharashtra', district: 'Nashik', village: 'Pimpalgaon', soil: 'Loamy', area: '2', water: 'Borewell', irrigation: 'Drip irrigation', season: 'Rabi', budget: '180000', previous: 'Onion', harvest: 'March 2027' })
  const [costs, setCosts] = useState({ seed: 26000, fertilizer: 31000, pesticide: 18000, labor: 54000, transport: 14000, other: 31000 })
  const investment = useMemo(() => Object.values(costs).reduce((sum, amount) => sum + Number(amount || 0), 0), [costs])
  const revenue = 300000
  const netProfit = revenue - investment
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,_rgba(102,187,106,.2),transparent_30%),linear-gradient(180deg,#f1f8ee_0%,#f7fafc_48%,#eef7f0_100%)] pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-10 text-white shadow-2xl sm:px-10">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-secondary/30 blur-3xl" />
          <div className="relative max-w-3xl">
            <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-emerald-300"><Sparkles size={17} /> AI FARM INTELLIGENCE</p>
            <h1 className="text-3xl font-bold leading-tight sm:text-5xl">Crop Profit Prediction</h1>
            <p className="mt-4 max-w-2xl text-slate-300">Compare crop opportunities using your land, water, season, and budget. Results below are realistic demo estimates—not financial advice.</p>
          </div>
        </motion.section>

        <section className="mt-8 grid gap-8 lg:grid-cols-[.9fr_1.4fr]">
          <motion.form initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} onSubmit={(e) => { e.preventDefault(); setPredicted(true); setTimeout(() => document.getElementById('prediction-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60) }} className="rounded-3xl border border-white bg-white/80 p-6 shadow-card backdrop-blur">
            <div className="mb-6 flex items-center gap-3"><div className="rounded-xl bg-primary/10 p-2 text-primary"><MapPin size={21} /></div><div><h2 className="font-heading text-xl font-bold">Farm profile</h2><p className="text-xs text-slate-500">Tell the AI about this season</p></div></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Label label="State"><input value={form.state} onChange={(e) => update('state', e.target.value)} className={fieldClass} /></Label>
              <Label label="District"><input value={form.district} onChange={(e) => update('district', e.target.value)} className={fieldClass} /></Label>
              <Label label="Village"><input value={form.village} onChange={(e) => update('village', e.target.value)} className={fieldClass} /></Label>
              <Label label="Soil type"><select value={form.soil} onChange={(e) => update('soil', e.target.value)} className={fieldClass}><option>Loamy</option><option>Black</option><option>Clay</option><option>Sandy</option></select></Label>
              <Label label="Land area (acres)"><input type="number" min=".1" value={form.area} onChange={(e) => update('area', e.target.value)} className={fieldClass} /></Label>
              <Label label="Water source"><select value={form.water} onChange={(e) => update('water', e.target.value)} className={fieldClass}><option>Borewell</option><option>Canal</option><option>Rainfed</option><option>Pond</option></select></Label>
              <Label label="Irrigation"><select value={form.irrigation} onChange={(e) => update('irrigation', e.target.value)} className={fieldClass}><option>Drip irrigation</option><option>Sprinkler</option><option>Flood irrigation</option></select></Label>
              <Label label="Current season"><select value={form.season} onChange={(e) => update('season', e.target.value)} className={fieldClass}><option>Rabi</option><option>Kharif</option><option>Zaid</option></select></Label>
              <Label label="Budget (₹)"><input type="number" value={form.budget} onChange={(e) => update('budget', e.target.value)} className={fieldClass} /></Label>
              <Label label="Previous crop"><input value={form.previous} onChange={(e) => update('previous', e.target.value)} className={fieldClass} /></Label>
              <Label label="Expected harvest"><input value={form.harvest} onChange={(e) => update('harvest', e.target.value)} className={`${fieldClass} sm:col-span-2`} /></Label>
            </div>
            <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 font-bold text-white shadow-lg shadow-primary/25 hover:bg-primary/90"><Sparkles size={18} /> Predict Profit</button>
          </motion.form>

          <div className="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Stat icon={TrendingUp} label="Best estimated ROI" value="42%" /> <Stat icon={IndianRupee} label="Potential net profit" value="₹1.26L" tone="text-emerald-600" /> <Stat icon={CloudRain} label="Climate suitability" value="88 / 100" tone="text-sky-600" />
            <Stat icon={Droplets} label="Water availability" value="Good" tone="text-blue-600" /> <Stat icon={CalendarDays} label="Growing duration" value="105–120 days" tone="text-amber-600" /> <Stat icon={Leaf} label="Carbon friendly" value="82 / 100" tone="text-green-600" />
            <div className="sm:col-span-2 lg:col-span-3 rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-6 shadow-soft">
              <div className="flex items-start justify-between gap-4"><div><p className="text-sm font-bold text-primary">TODAY'S AI SIGNAL</p><h2 className="mt-1 font-heading text-2xl font-bold text-slate-900">Tomato shows a high-profit window</h2><p className="mt-2 text-sm text-slate-600">Strong regional demand, favorable temperatures, and your drip irrigation setup improve the projected outcome.</p></div><Sparkles className="shrink-0 text-amber-500" size={30} /></div>
              <Meter value={88} /><div className="mt-3 flex justify-between text-xs font-semibold text-slate-500"><span>AI confidence</span><span>88%</span></div>
            </div>
          </div>
        </section>

        {predicted && <motion.div id="prediction-results" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} className="mt-10 space-y-8">
          <section className="grid gap-5 lg:grid-cols-3">
            {crops.map((crop, index) => <motion.article key={crop.name} whileHover={{ y: -5 }} className={`rounded-3xl border p-6 shadow-soft ${index === 0 ? 'border-emerald-300 bg-gradient-to-br from-emerald-50 to-white ring-2 ring-emerald-100' : 'border-white bg-white/85'}`}>
              <div className="flex items-start justify-between"><span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-bold text-white">{index === 0 ? 'TOP PICK' : `#${index + 1} PICK`}</span><span className="text-2xl">{index === 0 ? '🌾' : index === 1 ? '🥈' : '🥉'}</span></div>
              <h2 className="mt-5 font-heading text-2xl font-bold">{crop.name}</h2><p className="mt-1 text-sm text-slate-500">Expected net profit</p><p className="mt-1 text-3xl font-bold text-emerald-600">₹{crop.profit.toLocaleString('en-IN')}</p>
              <div className="mt-5 grid grid-cols-2 gap-3 text-sm"><div><p className="text-slate-500">Yield</p><b>{crop.yield}</b></div><div><p className="text-slate-500">Selling price</p><b>{crop.price}</b></div><div><p className="text-slate-500">ROI</p><b className="text-primary">{crop.roi}%</b></div><div><p className="text-slate-500">Risk</p><b>{crop.risk}</b></div></div>
              <div className="mt-5"><div className="flex justify-between text-xs font-semibold"><span>Market demand</span><span>{crop.demand}%</span></div><Meter value={crop.demand} color={crop.color} /></div>
            </motion.article>)}
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.25fr_.75fr]">
            <div className="rounded-3xl bg-white p-6 shadow-card"><div className="flex items-center justify-between"><div><p className="text-sm font-bold text-primary">PROFIT COMPARISON</p><h2 className="font-heading text-2xl font-bold">Crop opportunity dashboard</h2></div><BarChart3 className="text-primary" /></div>
              <div className="mt-6 overflow-x-auto"><table className="w-full min-w-[640px] text-left text-sm"><thead className="border-b text-xs uppercase text-slate-500"><tr><th className="pb-3">Crop</th><th className="pb-3">Yield</th><th className="pb-3">Cost</th><th className="pb-3">Profit</th><th className="pb-3">ROI</th><th className="pb-3">Recommendation</th></tr></thead><tbody>{crops.map((crop, i) => <tr key={crop.name} className="border-b border-slate-100 last:border-0"><td className="py-4 font-bold">{crop.name}</td><td>{crop.yield}</td><td>{crop.cost}</td><td className="font-bold text-emerald-600">₹{crop.profit.toLocaleString('en-IN')}</td><td>{crop.roi}%</td><td><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${i === 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>{i === 0 ? 'Recommended' : 'Alternative'}</span></td></tr>)}</tbody></table></div>
              <div className="mt-7 grid gap-4 sm:grid-cols-2"><Chart title="Profit comparison" values={[42, 34, 27]} labels={['Tomato', 'Cotton', 'Maize']} /><Chart title="Cost vs income" values={[58, 72, 64]} labels={['Cost', 'Income', 'Profit']} blue /></div>
            </div>
            <div className="space-y-6"><InfoPanel title="Weather impact" icon={CloudRain} rows={[['Expected rainfall', '68 mm'], ['Temperature', '25–31°C'], ['Humidity', '62%'], ['Wind speed', '12 km/h'], ['Climate suitability', '88/100']]} /><InfoPanel title="Market intelligence" icon={LineChart} rows={[['Current market price', '₹16/kg'], ['At harvest', '₹18–21/kg'], ['Demand level', 'High'], ['Export opportunity', 'Moderate'], ['Best time to sell', 'Mar–Apr'], ['Best market', 'Nashik APMC']]} /></div>
          </section>

          <section className="grid gap-6 lg:grid-cols-3"><div className="lg:col-span-2 rounded-3xl bg-slate-950 p-6 text-white"><div className="flex items-center gap-2 text-emerald-300"><Sparkles size={18} /><span className="text-sm font-bold">AI SUGGESTIONS</span></div><div className="mt-5 grid gap-3 sm:grid-cols-2">{['Tomato will give the highest expected profit this season.', 'Cotton demand is expected to increase in nearby markets.', 'Avoid paddy because rainfall is projected to remain below normal.', 'Maize has moderate risk with stable demand and quick liquidity.'].map((text) => <div key={text} className="rounded-2xl bg-white/10 p-4 text-sm text-slate-100"><CheckCircle size={17} className="mb-2 text-emerald-300" />{text}</div>)}</div><div className="mt-6 grid gap-3 sm:grid-cols-3"><Chart dark title="Demand trend" values={[50, 66, 82, 91]} labels={['Now', 'Jan', 'Feb', 'Mar']} /><Chart dark title="Seasonal profit" values={[35, 54, 77, 89]} labels={['W1', 'W4', 'W8', 'W12']} /><Chart dark title="Yield comparison" values={[88, 62, 56]} labels={['T', 'C', 'M']} /></div></div>
            <div className="rounded-3xl border border-amber-100 bg-amber-50 p-6"><div className="flex items-center gap-2 text-amber-700"><ShieldAlert size={20} /><h2 className="font-heading text-xl font-bold">Smart alerts</h2></div><ul className="mt-4 space-y-3 text-sm text-slate-700"><li>🟢 High profit opportunity: Tomato</li><li>🟡 Price watch: Cotton supply may rise</li><li>🌧️ Rain warning: Schedule drainage checks</li><li>🛡️ Disease risk: Monitor early blight</li><li>📋 Scheme alert: Drip subsidy available</li></ul></div></section>

          <section className="grid gap-6 lg:grid-cols-[1fr_1.1fr]"><div className="rounded-3xl bg-white p-6 shadow-card"><div className="flex items-center gap-3"><IndianRupee className="text-primary" /><div><h2 className="font-heading text-2xl font-bold">Profit calculator</h2><p className="text-sm text-slate-500">Adjust your costs to update estimates</p></div></div><div className="mt-5 grid grid-cols-2 gap-3">{Object.entries(costs).map(([key, value]) => <Label key={key} label={`${key[0].toUpperCase()}${key.slice(1)} cost`}><input type="number" value={value} onChange={(e) => setCosts({ ...costs, [key]: e.target.value })} className={fieldClass} /></Label>)}</div><div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-4 text-sm"><div><p className="text-slate-500">Total investment</p><b>₹{investment.toLocaleString('en-IN')}</b></div><div><p className="text-slate-500">Expected revenue</p><b>₹{revenue.toLocaleString('en-IN')}</b></div><div><p className="text-slate-500">Net profit</p><b className="text-emerald-600">₹{netProfit.toLocaleString('en-IN')}</b></div><div><p className="text-slate-500">ROI percentage</p><b className="text-primary">{Math.round((netProfit / investment) * 100)}%</b></div></div></div>
            <div className="rounded-3xl bg-gradient-to-br from-primary to-emerald-800 p-7 text-white shadow-xl"><Leaf size={30} className="text-emerald-200" /><p className="mt-5 text-sm font-bold tracking-wide text-emerald-200">FINAL RECOMMENDATION</p><h2 className="mt-2 font-heading text-3xl font-bold">Grow Tomato this season</h2><p className="mt-4 leading-relaxed text-emerald-50">Based on {form.village}, {form.soil.toLowerCase()} soil, available {form.irrigation.toLowerCase()}, weather forecast, and market trends, Tomato is expected to generate the highest profit with an estimated ROI of 42%. Demand is high, disease risk is low, and rainfall conditions are favorable.</p><div className="mt-5 grid grid-cols-3 gap-3 text-center text-sm"><div className="rounded-xl bg-white/10 p-3"><b>Low</b><br /><span className="text-emerald-200">Risk</span></div><div className="rounded-xl bg-white/10 p-3"><b>82</b><br /><span className="text-emerald-200">Organic score</span></div><div className="rounded-xl bg-white/10 p-3"><b>Yes</b><br /><span className="text-emerald-200">Subsidy</span></div></div><button className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 font-bold text-primary hover:bg-emerald-50"><Leaf size={18} /> Start Cultivation Plan</button></div></section>
        </motion.div>}
      </div>
    </div>
  )
}

function InfoPanel({ title, icon: Icon, rows }) { return <div className="rounded-3xl bg-white p-6 shadow-soft"><div className="flex items-center gap-3"><div className="rounded-xl bg-primary/10 p-2 text-primary"><Icon size={20} /></div><h2 className="font-heading text-lg font-bold">{title}</h2></div><div className="mt-4 space-y-2">{rows.map(([label, value]) => <div key={label} className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5 text-sm"><span className="text-slate-500">{label}</span><b className="text-slate-800">{value}</b></div>)}</div></div> }
function Chart({ title, values, labels, blue, dark }) { const max = Math.max(...values); return <div className={`rounded-2xl p-4 ${dark ? 'bg-white/10' : 'bg-slate-50'}`}><p className={`mb-4 text-sm font-bold ${dark ? 'text-white' : 'text-slate-800'}`}>{title}</p><div className="flex h-28 items-end justify-between gap-2">{values.map((value, i) => <div key={`${title}-${labels[i]}`} className="flex h-full flex-1 flex-col justify-end"><motion.div initial={{ height: 0 }} animate={{ height: `${(value / max) * 100}%` }} transition={{ delay: i * .1, duration: .6 }} className={`min-h-[8px] rounded-t-lg ${blue ? 'bg-blue-500' : 'bg-emerald-500'}`} /><span className={`mt-2 truncate text-center text-[10px] ${dark ? 'text-slate-300' : 'text-slate-500'}`}>{labels[i]}</span></div>)}</div></div> }
