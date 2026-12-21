import { useEffect, useRef, useState } from 'react'
import {
  Check,
  Dices,
  History,
  Moon,
  Palette,
  Pin,
  PinOff,
  RotateCcw,
  Sparkles,
  Sun,
  X,
} from 'lucide-react'
import { useStore } from '../store/store'
import { useI18n } from './ui'
import { LogoMark } from './Logo'
import {
  ACCENT_PALETTES,
  DEFAULT_PALETTE,
  deriveAccent2,
  normalizeHex,
  randomAccent,
  type AccentPalette,
} from '../lib/theme'

function PaletteChip({
  palette,
  active,
  onSelect,
}: {
  palette: AccentPalette
  active: boolean
  onSelect: () => void
}) {
  const { t } = useI18n()
  return (
    <button
      type="button"
      className={`palette-chip ${active ? 'active' : ''}`}
      onClick={onSelect}
      aria-pressed={active}
      title={t(`appearance.palette.${palette.id}`)}
    >
      <span
        className="palette-dot"
        style={{ background: `linear-gradient(135deg, ${palette.accent}, ${palette.accent2})` }}
      >
        {active && <Check size={15} strokeWidth={3} />}
      </span>
      <span className="palette-name">{t(`appearance.palette.${palette.id}`)}</span>
    </button>
  )
}

function HistorySwatch({
  hex,
  active,
  pinned,
  onApply,
  onTogglePin,
}: {
  hex: string
  active: boolean
  pinned: boolean
  onApply: () => void
  onTogglePin: () => void
}) {
  const { t } = useI18n()
  return (
    <div className={`history-swatch ${active ? 'active' : ''} ${pinned ? 'pinned' : ''}`}>
      <button
        type="button"
        className="history-color"
        style={{ background: `linear-gradient(135deg, ${hex}, ${deriveAccent2(hex)})` }}
        onClick={onApply}
        title={t('appearance.applyColor')}
        aria-label={`${hex} — ${t('appearance.applyColor')}`}
      >
        {active && <Check size={14} strokeWidth={3} />}
      </button>
      <button
        type="button"
        className="history-pin"
        onClick={onTogglePin}
        title={pinned ? t('appearance.unpin') : t('appearance.pin')}
        aria-label={pinned ? t('appearance.unpin') : t('appearance.pin')}
        aria-pressed={pinned}
      >
        {pinned ? <Pin size={12} fill="currentColor" /> : <PinOff size={12} />}
      </button>
    </div>
  )
}

export function ColorStudio({ showTheme = false }: { showTheme?: boolean }) {
  const { t } = useI18n()
  const settings = useStore((s) => s.settings)
  const updateSettings = useStore((s) => s.updateSettings)
  const [hex, setHex] = useState((settings.accentColor || DEFAULT_PALETTE.accent).toUpperCase())
  const [invalid, setInvalid] = useState(false)
  const colorRef = useRef<HTMLInputElement>(null)
  const history = settings.colorHistory || []
  const pinned = settings.pinnedColors || []

  useEffect(() => {
    setHex((settings.accentColor || DEFAULT_PALETTE.accent).toUpperCase())
    setInvalid(false)
  }, [settings.accentColor])

  /** Save every chosen color, newest first; only the 10 latest stay, pinned ones never drop. */
  const remember = (color: string, second: string, palette: string) => {
    const clean = normalizeHex(color)
    if (!clean) return
    const nextHistory = pinned.includes(clean)
      ? history
      : [clean, ...history.filter((c) => c !== clean)].slice(0, 10)
    updateSettings({
      accentPalette: palette,
      accentColor: clean,
      accentColor2: normalizeHex(second) || deriveAccent2(clean),
      colorHistory: nextHistory,
    })
  }

  const togglePin = (color: string) => {
    const clean = normalizeHex(color)
    if (!clean) return
    const wasPinned = pinned.includes(clean)
    updateSettings({
      pinnedColors: wasPinned
        ? pinned.filter((c) => c !== clean)
        : [...pinned, clean],
      colorHistory: wasPinned
        ? [clean, ...history.filter((c) => c !== clean)].slice(0, 10)
        : history.filter((c) => c !== clean),
    })
  }

  const applyPalette = (palette: AccentPalette) => {
    remember(palette.accent, palette.accent2, palette.id)
  }

  const applyCustom = (value: string) => {
    const color = normalizeHex(value)
    if (!color) {
      setInvalid(true)
      return
    }
    setInvalid(false)
    setHex(color.toUpperCase())
    remember(color, deriveAccent2(color), 'custom')
  }

  const commitHex = () => {
    if (normalizeHex(hex)) applyCustom(hex)
    else setInvalid(true)
  }

  const pickRandom = () => applyCustom(randomAccent())

  return (
    <div className="color-studio">
      <div
        className="studio-hero"
        style={{
          background: `linear-gradient(130deg, ${settings.accentColor}, ${settings.accentColor2})`,
        }}
      >
        <span className="studio-hero-shine" />
        <div className="studio-hero-copy">
          <span>{t('appearance.title')}</span>
          <strong dir="ltr">{(settings.accentColor || DEFAULT_PALETTE.accent).toUpperCase()}</strong>
          <small>{t('appearance.subtitle')}</small>
        </div>
        <span className="studio-hero-orb" />
      </div>

      {showTheme && (
        <div className="studio-block">
          <span className="studio-label">{t('settings.theme')}</span>
          <div className="segmented">
            <button
              className={settings.theme === 'dark' ? 'active' : ''}
              onClick={() => updateSettings({ theme: 'dark' })}
            >
              <Moon size={15} /> {t('settings.dark')}
            </button>
            <button
              className={settings.theme === 'light' ? 'active' : ''}
              onClick={() => updateSettings({ theme: 'light' })}
            >
              <Sun size={15} /> {t('settings.light')}
            </button>
          </div>
        </div>
      )}

      <div className="studio-block">
        <div className="studio-head">
          <span className="studio-label">
            <Sparkles size={14} /> {t('appearance.colors')}
          </span>
          <button type="button" className="studio-reset" onClick={() => applyPalette(DEFAULT_PALETTE)}>
            <RotateCcw size={13} /> {t('appearance.reset')}
          </button>
        </div>
        <p className="studio-hint">{t('appearance.colorsHint')}</p>

        <div className="palette-grid">
          {ACCENT_PALETTES.map((palette) => (
            <PaletteChip
              key={palette.id}
              palette={palette}
              active={settings.accentPalette === palette.id}
              onSelect={() => applyPalette(palette)}
            />
          ))}
        </div>
      </div>

      <div className="studio-block">
        <span className="studio-label">{t('appearance.custom')}</span>
        <div className={`custom-color-row ${invalid ? 'invalid' : ''}`}>
          <button
            type="button"
            className="color-swatch"
            style={{ background: settings.accentColor }}
            onClick={() => colorRef.current?.click()}
            title={t('appearance.pickColor')}
            aria-label={t('appearance.pickColor')}
          >
            <span className="color-swatch-ring" />
          </button>
          <input
            ref={colorRef}
            type="color"
            className="native-color"
            value={normalizeHex(settings.accentColor) || DEFAULT_PALETTE.accent}
            onChange={(e) => applyCustom(e.target.value)}
            aria-label={t('appearance.pickColor')}
          />
          <div className="hex-field">
            <span className="hex-hash">#</span>
            <input
              className="input mono"
              value={hex.replace('#', '')}
              maxLength={7}
              spellCheck={false}
              dir="ltr"
              aria-label={t('appearance.hex')}
              onChange={(e) => {
                setInvalid(false)
                setHex(`#${e.target.value.replace(/[^0-9a-fA-F]/g, '').toUpperCase()}`)
              }}
              onBlur={commitHex}
              onKeyDown={(e) => {
                if (e.key === 'Enter') commitHex()
              }}
            />
          </div>
          <button type="button" className="icon-btn" onClick={pickRandom} title={t('appearance.random')}>
            <Dices size={17} />
          </button>
        </div>
        {invalid && <p className="studio-error">{t('appearance.invalidHex')}</p>}
      </div>

      <div className="studio-block studio-history-block">
        <div className="studio-head">
          <span className="studio-label">
            <History size={14} /> {t('appearance.history')}
          </span>
          <span className="studio-count mono">{history.length}/10</span>
        </div>
        <p className="studio-hint">{t('appearance.historyHint')}</p>
        <div className="history-grid">
          {pinned.map((color) => (
            <HistorySwatch
              key={`pin-${color}`}
              hex={color}
              pinned
              active={settings.accentColor.toLowerCase() === color.toLowerCase()}
              onApply={() => applyCustom(color)}
              onTogglePin={() => togglePin(color)}
            />
          ))}
          {history.map((color) => (
            <HistorySwatch
              key={`recent-${color}`}
              hex={color}
              pinned={false}
              active={settings.accentColor.toLowerCase() === color.toLowerCase()}
              onApply={() => applyCustom(color)}
              onTogglePin={() => togglePin(color)}
            />
          ))}
          {!pinned.length && !history.length && (
            <span className="history-empty">{t('appearance.historyEmpty')}</span>
          )}
        </div>
      </div>

      <div className="studio-preview">
        <span className="studio-preview-glow" />
        <div className="studio-preview-head">
          <span className="studio-preview-avatar"><LogoMark size={30} /></span>
          <div>
            <strong>{t('appearance.previewTitle')}</strong>
            <span>{t('appearance.previewMeta')}</span>
          </div>
          <span className="studio-preview-dot" />
        </div>
        <div className="studio-preview-bar">
          <span />
        </div>
        <div className="studio-preview-foot">
          <span>{t('appearance.preview')}</span>
          <span className="studio-preview-action">{t('appearance.previewBtn')}</span>
        </div>
      </div>
    </div>
  )
}

export function ThemeDock() {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <button
        type="button"
        className={`theme-dock ${open ? 'open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={t('appearance.open')}
        title={t('appearance.open')}
      >
        <Palette size={19} />
        <span className="theme-dock-dots" aria-hidden="true">
          <i className="dot-a" />
          <i className="dot-b" />
        </span>
      </button>

      {open && (
        <>
          <button
            type="button"
            className="theme-dock-backdrop"
            onClick={() => setOpen(false)}
            aria-label={t('common.close')}
          />
          <aside className="theme-drawer" role="dialog" aria-modal="true" aria-label={t('appearance.title')}>
            <header className="theme-drawer-head">
              <div>
                <strong>
                  <Palette size={18} /> {t('appearance.title')}
                </strong>
                <span>{t('appearance.subtitle')}</span>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setOpen(false)}
                aria-label={t('common.close')}
                title={t('common.close')}
              >
                <X size={18} />
              </button>
            </header>
            <div className="theme-drawer-body">
              <ColorStudio showTheme />
            </div>
          </aside>
        </>
      )}
    </>
  )
}
