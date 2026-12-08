
import './styles.css'
import { useEffect, useState } from 'react'
import { auth, googleProvider } from './firebase'
import {
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from 'firebase/auth'
import {
  Sparkles,
  Image,
  Languages,
  LayoutTemplate,
  Smartphone,
  ArrowUpRight,
  WandSparkles
} from 'lucide-react'

const categories = [
  { name: 'Business', emoji: '🏢', desc: 'Promotions, offers and announcements' },
  { name: 'Travel', emoji: '🚌', desc: 'Tours, trips and travel packages' },
  { name: 'Festival', emoji: '🪔', desc: 'Celebrations and festive greetings' },
  { name: 'Events', emoji: '🎉', desc: 'Functions, launches and invitations' },
  { name: 'Social media', emoji: '📱', desc: 'Posts, stories and channel covers' },
  { name: 'Education', emoji: '🎓', desc: 'Classes, workshops and notices' }
]

const copy = {
  English: { eyebrow: 'YOUR CREATIVE WORKSPACE', title: 'Make posters that', accent: 'get noticed.', subtitle: 'Start with a template or describe your idea and let AI help bring it to life.', create: 'Create a poster', templates: 'Explore templates', prompt: 'Describe the poster you want...', generate: 'Prepare my poster', language: 'Language' },
  తెలుగు: { eyebrow: 'మీ క్రియేటివ్ వర్క్‌స్పేస్', title: 'అందరి దృష్టిని ఆకర్షించే', accent: 'పోస్టర్లు చేయండి.', subtitle: 'టెంప్లేట్‌తో ప్రారంభించండి లేదా మీ ఆలోచనను వివరించండి.', create: 'పోస్టర్ సృష్టించండి', templates: 'టెంప్లేట్లు చూడండి', prompt: 'మీకు కావలసిన పోస్టర్ గురించి వివరించండి...', generate: 'పోస్టర్ సిద్ధం చేయండి', language: 'భాష' },
  हिन्दी: { eyebrow: 'आपका क्रिएटिव वर्कस्पेस', title: 'ऐसे पोस्टर बनाएं जो', accent: 'सबका ध्यान खींचें।', subtitle: 'टेम्पलेट से शुरू करें या अपना विचार लिखें।', create: 'पोस्टर बनाएं', templates: 'टेम्पलेट देखें', prompt: 'अपने पोस्टर का विवरण लिखें...', generate: 'पोस्टर तैयार करें', language: 'भाषा' },
  ಕನ್ನಡ: { eyebrow: 'ನಿಮ್ಮ ಕ್ರಿಯೇಟಿವ್ ಕಾರ್ಯಕ್ಷೇತ್ರ', title: 'ಗಮನ ಸೆಳೆಯುವ', accent: 'ಪೋಸ್ಟರ್‌ಗಳನ್ನು ರಚಿಸಿ.', subtitle: 'ಟೆಂಪ್ಲೇಟ್‌ನಿಂದ ಪ್ರಾರಂಭಿಸಿ ಅಥವಾ ನಿಮ್ಮ ಆಲೋಚನೆಯನ್ನು ವಿವರಿಸಿ.', create: 'ಪೋಸ್ಟರ್ ರಚಿಸಿ', templates: 'ಟೆಂಪ್ಲೇಟ್‌ಗಳನ್ನು ನೋಡಿ', prompt: 'ನಿಮಗೆ ಬೇಕಾದ ಪೋಸ್ಟರ್ ವಿವರಿಸಿ...', generate: 'ಪೋಸ್ಟರ್ ಸಿದ್ಧಪಡಿಸಿ', language: 'ಭಾಷೆ' },
  தமிழ்: { eyebrow: 'உங்கள் படைப்பாற்றல் இடம்', title: 'கவனத்தை ஈர்க்கும்', accent: 'போஸ்டர்களை உருவாக்குங்கள்.', subtitle: 'டெம்ப்ளேட்டில் தொடங்குங்கள் அல்லது உங்கள் யோசனையை விவரிக்கவும்.', create: 'போஸ்டர் உருவாக்கு', templates: 'டெம்ப்ளேட்களைப் பார்', prompt: 'உங்கள் போஸ்டரை விவரிக்கவும்...', generate: 'போஸ்டரை தயார் செய்', language: 'மொழி' }
}

export default function App() {
  const [language, setLanguage] = useState('English')
  const [category, setCategory] = useState('Business')
  const [brief, setBrief] = useState('')
  const [apiStatus, setApiStatus] = useState('Checking backend…')
  const [isGenerating, setIsGenerating] = useState(false)
  const [result, setResult] = useState('')

  // Firebase authentication state
  const [user, setUser] = useState(null)
  const [authMessage, setAuthMessage] = useState('')

  const t = copy[language]

  const languageForApi = {
    English: 'English',
    తెలుగు: 'Telugu',
    हिन्दी: 'Hindi',
    ಕನ್ನಡ: 'Kannada',
    தமிழ்: 'Tamil'
  }

  // Google sign-in
  const handleGoogleSignIn = async () => {
    try {
      setAuthMessage('')
      await signInWithPopup(auth, googleProvider)
    } catch (error) {
      setAuthMessage(error.message)
    }
  }

  // Google sign-out
  const handleSignOut = async () => {
    try {
      setAuthMessage('')
      await signOut(auth)
    } catch (error) {
      setAuthMessage(error.message)
    }
  }

  // Prepare poster brief
  const handleGenerate = async () => {
    if (!brief.trim()) {
      setResult('Please describe your poster idea first.')
      return
    }

    setIsGenerating(true)
    setResult('')

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

      const response = await fetch(`${apiUrl}/api/posters/brief`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          category,
          description: brief.trim(),
          language: languageForApi[language]
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          typeof data.detail === 'string'
            ? data.detail
            : 'Something went wrong.'
        )
      }

      setResult(
        `Your poster brief was successfully submitted!\n\nCategory: ${data.category}\nLanguage: ${data.language}\n\nNext step: ${data.next_step}`
      )
    } catch (error) {
      setResult(`Error: ${error.message}`)
    } finally {
      setIsGenerating(false)
    }
  }

  // Check backend connection
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'}/health`)
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(() => setApiStatus('Backend connected'))
      .catch(() => setApiStatus('Backend not connected yet'))
  }, [])

  // Track Firebase login session
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
    })

    return () => unsubscribe()
  }, [])

  return (
    <main className="shell">
      <nav className="nav">
        <a className="brand" href="#">
          <span className="brand-icon"><WandSparkles size={20}/></span>
          <span>
            poster<span className="brand-light">studio</span>
            <small>AI CREATIVE LAB</small>
          </span>
        </a>

        <div className="nav-right">
          <span className="status"><i/> {apiStatus}</span>

          <label className="language">
            <Languages size={16}/>
            <select
              value={language}
              onChange={e => setLanguage(e.target.value)}
              aria-label="Choose language"
            >
              {Object.keys(copy).map(x => <option key={x}>{x}</option>)}
            </select>
          </label>

          <button
            className={user ? 'avatar' : 'secondary'}
            onClick={user ? handleSignOut : handleGoogleSignIn}
          >
            {user ? 'Sign out' : 'Sign in with Google'}
          </button>
        </div>
      </nav>

      {authMessage && (
        <p className="muted" role="alert">{authMessage}</p>
      )}

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={14}/> {t.eyebrow}</div>
          <h1>{t.title}<br/><span>{t.accent}</span></h1>
          <p>{t.subtitle}</p>

          <div className="hero-actions">
            <a className="primary" href="#create">
              {t.create} <ArrowUpRight size={17}/>
            </a>
            <a className="secondary" href="#categories">
              <LayoutTemplate size={17}/> {t.templates}
            </a>
          </div>

          <div className="trust">
            <span>✦</span> AI assisted design <b>·</b> Five languages <b>·</b> Web + Android
          </div>
        </div>

        <div className="hero-art" aria-label="Sample poster artwork">
          <div className="poster poster-back">
            <span>MAKE</span>
            <b>IT<br/>HAPPEN</b>
            <small>YOUR NEXT BIG IDEA</small>
          </div>

          <div className="poster poster-front">
            <div className="poster-orb"/>
            <small>DESIGN / CREATE / SHARE</small>
            <strong>IDEAS<br/><em>INTO</em><br/>IMPACT.</strong>
            <div className="poster-bottom">
              <span>POSTER STUDIO AI</span>
              <span>001 — 2026</span>
            </div>
          </div>

          <div className="float-tag">
            <Sparkles size={15}/> Made for your ideas
          </div>
        </div>
      </section>

      <section className="section" id="categories">
        <div className="section-head">
          <div>
            <div className="eyebrow muted">START WITH A CATEGORY</div>
            <h2>What are we creating today?</h2>
          </div>
          <span className="step">01 / 03</span>
        </div>

        <div className="category-grid">
          {categories.map(c => (
            <button
              key={c.name}
              onClick={() => setCategory(c.name)}
              className={`category ${category === c.name ? 'selected' : ''}`}
            >
              <span className="cat-emoji">{c.emoji}</span>
              <span className="cat-name">{c.name}</span>
              <small>{c.desc}</small>
            </button>
          ))}
        </div>
      </section>

      <section className="create-panel" id="create">
        <div className="create-intro">
          <div className="eyebrow"><Sparkles size={14}/> AI POSTER ASSISTANT</div>
          <h2>Tell us what<br/>you have in mind.</h2>
          <p>Choose a category, add your details and we’ll prepare the design brief.</p>
          <div className="mini-feature">
            <Image size={17}/> Add your own photos and logo in the editor
          </div>
        </div>

        <div className="form-card">
          <label className="field-label">
            SELECTED CATEGORY <span>{category}</span>
          </label>

          <textarea
            value={brief}
            onChange={e => setBrief(e.target.value)}
            placeholder={t.prompt}
            rows="5"
            maxLength={3000}
          />

          <div className="form-foot">
            <span>✦ Your idea can be in any supported language.</span>
            <button
              onClick={handleGenerate}
              className="primary"
              disabled={isGenerating}
            >
              {isGenerating ? 'Preparing...' : t.generate}
              <ArrowUpRight size={17}/>
            </button>
          </div>

          {result && (
            <div className="result-message" role="status">
              {result}
            </div>
          )}
        </div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#">
          <span className="brand-icon"><WandSparkles size={18}/></span>
          <span>
            poster<span className="brand-light">studio</span>
            <small>AI CREATIVE LAB</small>
          </span>
        </a>
        <span>Build your idea. Share your story.</span>
        <span className="footer-mobile">
          <Smartphone size={15}/> Web + Android
        </span>
      </footer>
    </main>
  )
}
