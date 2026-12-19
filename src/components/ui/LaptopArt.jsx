import { Award, Code2, Palette, Sparkles } from 'lucide-react'

const codeLines = [
  { indent: 0, tokens: [{ t: 'kw', v: 'const' }, { t: 'var', v: ' future' }, { t: 'op', v: ' = ' }, { t: 'fn', v: 'await' }, { t: 'cls', v: ' CodeKeep' }, { t: 'op', v: '.build(' }, { t: 'str', v: "'تو'" }, { t: 'op', v: ')' }] },
  { indent: 0, tokens: [{ t: 'fn', v: 'learn' }, { t: 'op', v: '(' }, { t: 'str', v: "'Python · React · Django'" }, { t: 'op', v: ')' }] },
  { indent: 0, tokens: [{ t: 'kw', v: 'while' }, { t: 'op', v: ' (' }, { t: 'var', v: 'curious' }, { t: 'op', v: ') {' }] },
  { indent: 1, tokens: [{ t: 'fn', v: 'practice' }, { t: 'op', v: '(' }, { t: 'var', v: 'project' }, { t: 'op', v: ')' }] },
  { indent: 1, tokens: [{ t: 'fn', v: 'grow' }, { t: 'op', v: '(' }, { t: 'str', v: "'every day'" }, { t: 'op', v: ')' }] },
  { indent: 0, tokens: [{ t: 'op', v: '}' }] },
  { indent: 0, tokens: [{ t: 'kw', v: 'return' }, { t: 'var', v: ' offer' }, { t: 'op', v: '(' }, { t: 'str', v: "'dream job'" }, { t: 'op', v: ')' }] },
]

const keys = Array.from({ length: 42 })

export default function LaptopArt() {
  return (
    <div className="laptop-scene" aria-hidden="true">
      <div className="laptop-scene__halo" />
      <div className="laptop-scene__ring" />

      <div className="float-chip float-chip--top">
        <span className="float-chip__icon float-chip__icon--orange">
          <Award size={17} />
        </span>
        <span>
          <strong>+53</strong>
          <small>دانشجوی فعال</small>
        </span>
      </div>

      <div className="float-chip float-chip--bottom">
        <span className="float-chip__icon float-chip__icon--purple">
          <Code2 size={17} />
        </span>
        <span>
          <strong>پروژه‌محور</strong>
          <small>یادگیری با تمرین واقعی</small>
        </span>
      </div>

      <div className="float-chip float-chip--side">
        <span className="float-chip__icon float-chip__icon--cyan">
          <Palette size={17} />
        </span>
        <span>
          <strong>UI / UX</strong>
          <small>طراحی با Figma</small>
        </span>
      </div>

      <div className="laptop">
        <div className="laptop__lid">
          <div className="laptop__bezel">
            <span className="laptop__camera" />
            <div className="laptop__screen">
              <div className="editor">
                <div className="editor__topbar">
                  <span className="editor__brand" dir="ltr">
                    Code<span>Keep</span>
                  </span>
                  <div className="editor__dots">
                    <i />
                    <i />
                    <i />
                  </div>
                  <span className="editor__tab">main.py</span>
                </div>

                <div className="editor__body">
                  <div className="editor__side">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="editor__code" dir="ltr">
                    {codeLines.map((line, index) => (
                      <div className="code-line" key={index}>
                        <span className="code-line__num">{index + 1}</span>
                        <span className="code-line__content" style={{ paddingInlineStart: `${line.indent * 16}px` }}>
                          {line.tokens.map((token, tokenIndex) => (
                            <span key={tokenIndex} className={`tok tok--${token.t}`}>
                              {token.v}
                            </span>
                          ))}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="editor__status">
                  <span className="editor__status-dot" />
                  <span>build passed</span>
                  <span className="editor__status-sep">•</span>
                  <span>CodeKeep Academy</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="laptop__base">
          <div className="laptop__keyboard">
            {keys.map((_, index) => (
              <span key={index} />
            ))}
          </div>
          <span className="laptop__trackpad" />
          <span className="laptop__notch" />
        </div>
      </div>

      <div className="laptop-scene__shadow" />
      <Sparkles className="laptop-scene__spark laptop-scene__spark--one" size={22} />
      <Sparkles className="laptop-scene__spark laptop-scene__spark--two" size={16} />
    </div>
  )
}
