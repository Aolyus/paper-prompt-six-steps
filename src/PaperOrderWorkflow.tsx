import { Appear, Board, camera, Canvas, ink, Label, mix, PaperPlace, Person, RuledLines, Sheet, Shots, slide, stampRed, step, useSeconds } from './remake-batch/PaperScene'

function MessageScreen() {
  const time = useSeconds()
  const sent = slide(time, .65, 1.15)
  return <Canvas background="#31302d">
    <div style={{ position: 'absolute', inset: '45px -32px -46px 25px', transform: 'perspective(1600px) rotateX(9deg) rotateY(-9deg) rotateZ(-2.6deg)', border: '15px solid #252726', borderRadius: 23, background: '#e6e3d9', boxShadow: '0 40px 75px #151413b6' }}>
      <div style={{ position: 'absolute', inset: '44px 49px', padding: 35, background: '#f6f5eb', border: '1px solid #9ea79d' }}>
        <strong style={{ fontSize: 37 }}>接单沟通</strong>
        <div style={{ position: 'absolute', left: 95, right: 130, bottom: 165, padding: 24, border: '2px solid #bec4b3', background: '#efece3', fontSize: 29 }}>
          咱们需要先核对页数、使用场景和交付时间。
        </div>
        <div style={{ position: 'absolute', right: 128, bottom: 76, borderRadius: 8, background: '#5d9672', color: '#fafaf1', fontSize: 27, padding: '13px 39px', opacity: .4 + .6 * sent }}>发送需求</div>
        <div style={{ position: 'absolute', top: 169, left: 145 }}><RuledLines widths={[436, 279, 333]} color="#8da398" height={14} gap={26} /></div>
      </div>
    </div>
  </Canvas>
}

const reasons = ['本地直接可用', '中文口语理解', '日常额度够用']

export function PaperFeatureList({ title = '课余接单', labels = reasons }: {
  title?: string
  labels?: readonly string[]
} = {}) {
  const time = useSeconds()
  const assemble = camera(time, 9.82, 10.75)
  const open = camera(time, 1.0, 2.50)
  return <Board x={mix(137, 0, open)} zoom={mix(1.13, 1, open)}>
    <Label x={139} y={94} w={353} h={61} at={0} tilt={-3} text={title} pin />
    <PaperPlace x={159} y={193} w={440} h={526} at={.05} fromY={157} fromX={-75} flip={29}>
      <div style={{ position: 'absolute', left: 80, top: 148, width: 295, height: 326 }}><Person look={5} pose="laptop" /></div>
      <div style={{ position: 'absolute', left: 34, right: 29, top: 356, height: 25, background: '#c79257', border: '3px solid #eccba0', boxShadow: '4px 8px 3px #1c100ba9' }}>
        <div style={{ position: 'absolute', left: 33, top: 20, height: 116, width: 17, background: '#a9723d' }} />
        <div style={{ position: 'absolute', right: 33, top: 20, height: 116, width: 17, background: '#a9723d' }} />
      </div>
    </PaperPlace>
    <Label x={162} y={706} w={329} h={78} at={.84} tilt={2} text="◈　AI 辅助工作" pin />
    <PaperPlace x={694} y={182} w={763} h={576} at={9.55} fromX={369} fromY={-61} flip={59} duration={.62}>
      <Sheet pin>
        <strong style={{ position: 'absolute', left: 34, top: 37, fontSize: 43 }}>AI 接单工作台</strong>
        <span style={{ position: 'absolute', left: 40, bottom: 40, color: stampRed, fontWeight: 900, fontSize: 31 }}>低门槛 · 无额外成本</span>
        <div style={{ position: 'absolute', right: 24, bottom: 87, width: 270, height: 352 }}><Person look={1} pose="laptop" /></div>
      </Sheet>
    </PaperPlace>
    {labels.slice(0, 3).map((reason, index) => {
      const at = [2.78, 5.82, 8.54][index]
      const inkIn = slide(time, at + .44, at + .75)
      return <PaperPlace key={reason} x={mix(748, 724, assemble)} y={mix(199 + index * 125, 285 + index * 94, assemble)}
        w={mix(668, 448, assemble)} h={76} at={at} tilt={mix(2 - index * 2.1, .2, assemble)}
        fromX={index === 1 ? -162 : 307} fromY={index === 1 ? -104 : 91} flip={index === 1 ? -49 : 52}>
        <Sheet pin pale>
          <div style={{ position: 'absolute', inset: '10px 26px', display: 'flex', gap: 20, alignItems: 'center', fontSize: 34, fontWeight: 900 }}>
            <span style={{ color: stampRed, borderRight: '2px solid #a574545b', paddingRight: 16 }}>0{index + 1}</span>
            <span style={{ clipPath: `inset(0 ${100 - inkIn * 100}% 0 0)` }}>{reason}</span>
          </div>
        </Sheet>
      </PaperPlace>
    })}
  </Board>
}

const deliberatePrompt = ['场景：为路演介绍新品', '受众：潜在合作方', '要求：结构先给结论', '每页只讲一个信息点', '配色：留白为主，突出图表']
const simplePrompt = ['帮我做个 PPT，', '好看一点就行。']

function PromptCard({
  x, title, lines, at, invalid,
}: {
  x: number; title: string; lines: readonly string[]; at: number; invalid: boolean
}) {
  const time = useSeconds()
  const errors = slide(time, 7.84, 8.39)
  return <PaperPlace x={x} y={214} w={531} h={252} at={at} tilt={invalid ? 1.7 : -1.2} fromX={invalid ? 201 : -209} fromY={-142} flip={-51}>
    <Sheet pin pale>
      <div style={{ position: 'absolute', inset: '27px 21px', color: ink }}>
        <strong style={{ fontSize: 24, display: 'block', paddingBottom: 7, borderBottom: '1px solid #a58e78' }}>◈　{title}</strong>
        {lines.map((line, index) => {
          const written = Math.floor(line.length * step(time, at + .43 + index * .28, at + .93 + index * .28))
          return <div key={line} style={{ minHeight: 30, fontSize: 21, marginTop: 4, fontWeight: 760 }}>{line.slice(0, written)}</div>
        })}
      </div>
      {invalid && <span style={{ position: 'absolute', right: 38, bottom: 28, transform: 'rotate(-8deg)', opacity: errors, padding: '3px 8px', color: stampRed, fontSize: 25, border: '3px solid ' + stampRed, fontWeight: 900 }}>× 需求太笼统</span>}
    </Sheet>
  </PaperPlace>
}

export function PaperPromptComparison() {
  const time = useSeconds()
  const split = camera(time, 2.78, 3.98)
  const screen = slide(time, 7.96, 8.38)
  return <Board zoom={mix(1.09, 1, split)}>
    <svg viewBox="0 0 1600 900" style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
      <path d="M799 142 Q787 447 804 774" stroke="#a73f30" strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1-split} fill="none" />
    </svg>
    {[
      { x: mix(274, 78, split), look: 5, label: '接单小哥', turn: -2 },
      { x: mix(937, 1289, split), look: 2, label: '普通客户', turn: 3 },
    ].map(({ x, look, label, turn }, index) => (
      <div key={label} style={{ position: 'absolute', inset: 0, opacity: slide(time, index * .13, .43 + index * .13) }}>
        <Label x={x - 24} y={113} w={243} h={64} text={label} tilt={turn} pin />
        <div style={{ position: 'absolute', left: x, top: mix(282, 285, split), width: mix(354, 203, split), height: mix(520, 350, split), rotate: turn + 'deg' }}><Person look={look} pose="gesture" feature={index ? 'glasses' : undefined} /></div>
      </div>
    ))}
    {time < 4.38 && <Appear x={664} y={238} w={262} h={243} at={0} dy={65} style={{ opacity: 1 - split }}>
      <Sheet pale><div style={{ position: 'absolute', inset: '12px 30px' }}><Person look={1} pose="laptop" /></div></Sheet>
    </Appear>}
    <PromptCard x={262} title="把任务拆清楚" lines={deliberatePrompt} at={4.32} invalid={false} />
    <PromptCard x={909} title="一句话需求" lines={simplePrompt} at={4.60} invalid />
    {[0, 1].map((index) => <PaperPlace key={index} x={262 + index * 647} y={518} w={531} h={217} at={7.48 + index * .47}
      tilt={index ? 2 : -1.5} fromX={index ? 195 : -98} fromY={194} flip={64}>
      <Sheet pin pale>
        <div style={{ position: 'absolute', inset: '24px 30px', display: 'flex', gap: 30 }}>
          <div style={{ flex: 1 }}><strong style={{ fontSize: 33 }}>新品发布</strong><hr style={{ margin: '11px 0', opacity: .4 }} /><RuledLines widths={['86%', '74%', '91%']} /></div>
          <div style={{ width: 139, opacity: screen, background: index ? '#a7a38c' : 'linear-gradient(130deg,#c5d0c5,#7e9c9b)' }} />
        </div>
        <span style={{ position: 'absolute', left: '40%', top: '49%', color: index ? stampRed : '#466d49', fontSize: 61, fontWeight: 950, opacity: screen }}>{index ? '×' : '✓'}</span>
      </Sheet>
    </PaperPlace>)}
  </Board>
}

export function PaperTimeTasks() {
  const time = useSeconds()
  return <Board zoom={mix(1.09, 1, camera(time, .18, 1.32))}>
    <Label x={233} y={114} w={1110} h={91} at={0} text="没时间反复打磨" size={53} tilt={-1.8} pin />
    <Appear x={169} y={292} w={309} h={309} at={.06} dy={115} tilt={-3}>
      <svg viewBox="0 0 300 300" width="100%" height="100%" style={{ filter: 'drop-shadow(7px 10px 6px #170d09a6)' }}>
        <circle cx="150" cy="150" r="139" fill="#e0c487" stroke="#a47e4b" strokeWidth="8" />
        <circle cx="150" cy="150" r="124" fill="#eed79d" stroke="#7e5733" strokeWidth="2" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d="M150 43v17" transform={'rotate(' + i * 30 + ' 150 150)'} stroke="#735333" strokeWidth={i % 3 === 0 ? 4 : 2} />)}
        <path d="M150 150L150 91" transform={'rotate(' + (28 + time * 19) + ' 150 150)'} stroke="#523823" strokeWidth="7" strokeLinecap="round" />
        <path d="M150 150L208 119" transform={'rotate(' + time * 172 + ' 150 150)'} stroke={stampRed} strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="150" cy="150" r="8" fill={stampRed} />
      </svg>
    </Appear>
    {['打磨', '核对', '排版'].map((label, index) => <PaperPlace key={label} x={545 + index * 273} y={347} w={252} h={227} at={.30 + index * .43}
      tilt={index * 3 - 3} fromX={140 + index * 25} fromY={index === 1 ? -114 : 125} flip={index === 1 ? -42 : 48}>
      <Sheet pale>
        <strong style={{ position: 'absolute', left: 25, top: 23, fontSize: 48 }}>{label}</strong>
        <div style={{ position: 'absolute', left: 26, top: 106 }}><RuledLines widths={[135, 179, 99]} height={7} /></div>
        <span style={{ position: 'absolute', right: 24, bottom: 31, fontSize: 50, color: stampRed }}>✓</span>
      </Sheet>
    </PaperPlace>)}
  </Board>
}

const defaultSteps = ['付款下单', '确认需求格式', '生成初稿', '客户批注反馈', '小幅调整', '成品交付']
const notes = ['订单成立', '内容 / 用途 / 风格', '初稿 · 大纲', '定位修改点', '核对 · 排版', '客户确认']
const workflowPositions = [[96, 220], [585, 220], [1074, 220], [1074, 520], [585, 520], [96, 520]]
const links = ['M514 326 H578', 'M1003 326 H1067', 'M1285 447 V512', 'M1066 625 H1011', 'M578 625 H522']

export function PaperWorkflowSteps({ labels = defaultSteps }: { labels?: readonly string[] } = {}) {
  const time = useSeconds()
  const list = labels.slice(0, 6)
  const followAcross = camera(time, 1.45, 4.78)
  const followDown = camera(time, 4.68, 5.52)
  const overview = camera(time, 8.12, 9.45)
  return <Board x={mix(182, -98, followAcross) * (1 - overview)}
    y={mix(105, -94, followDown) * (1 - overview)} zoom={mix(1.18, 1, overview)}>
    <Label x={98} y={101} w={579} h={78} at={0} tilt={-1.9} text="从下单，到交付" size={43} pin />
    <svg viewBox="0 0 1600 900" aria-hidden="true" style={{ position: 'absolute', inset: 0 }}>
      {links.slice(0, Math.max(0, list.length - 1)).map((path, i) => {
        const draw = slide(time, 1.21 + i * 1.56, 1.53 + i * 1.56)
        return <path key={path} d={path} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} stroke="#a63729" strokeWidth="6" strokeLinecap="round" fill="none" />
      })}
    </svg>
    {list.map((label, index) => {
      const [x, y] = workflowPositions[index]
      const at = .19 + index * 1.56
      const mark = slide(time, at + .62, at + .98)
      return <PaperPlace key={index} x={x} y={y} w={423} h={226} at={at} fromX={index < 3 ? 195 : -173}
        fromY={index < 3 ? -74 : 147} tilt={index % 2 ? 1.65 : -1.5} flip={index < 3 ? -51 : 58} duration={.48}>
        <Sheet pin pale={index > 1}>
          <div style={{ position: 'absolute', inset: '25px 22px', border: '1px solid #9e724b95', padding: '12px 15px', color: ink }}>
            <strong style={{ fontSize: 32, whiteSpace: 'nowrap' }}><span style={{ marginRight: 12, color: stampRed }}>0{index + 1}</span>{label}</strong>
            <div style={{ margin: '13px 0', width: '85%', display: 'flex', alignItems: 'center', gap: 20 }}>
              <strong style={{ color: '#9c7550', fontSize: 38 }}>{['¥', '▤', '◈', '▧', '✎', '✓'][index]}</strong><RuledLines widths={[154, 109]} />
            </div>
            <span style={{ fontSize: 20, color: '#541f16', fontWeight: 760 }}>{notes[index]}</span>
          </div>
          <span style={{ position: 'absolute', right: 29, bottom: 30, border: '3px solid currentColor', color: index === list.length - 1 ? '#54804e' : stampRed, padding: '2px 9px', fontWeight: 900, fontSize: 23,
            transform: 'rotate(-12deg) scale(' + (1 + (1 - mark) * .35) + ')', opacity: mark }}>{index === list.length - 1 ? '已交付' : '已确认'}</span>
        </Sheet>
    </PaperPlace>
    })}
  </Board>
}

type WorkflowShot = 'screen' | 'features' | 'comparison' | 'clock' | 'steps'

export function PaperOrderWorkflow({ shot, stepLabels }: { shot?: WorkflowShot; stepLabels?: readonly string[] } = {}) {
  return <Shots<WorkflowShot> shot={shot} shots={[
    { key: 'screen', name: '透视录屏与需求', from: 0, to: 1.95, content: <MessageScreen /> },
    { key: 'features', name: '纸偶与三张理由条', from: 1.95, to: 13.80, content: <PaperFeatureList /> },
    { key: 'comparison', name: '左右提示词与结果', from: 13.80, to: 25.77, content: <PaperPromptComparison /> },
    { key: 'clock', name: '时钟与任务卡', from: 25.77, to: 28.52, content: <PaperTimeTasks /> },
    { key: 'steps', name: '六步交付流程', from: 28.52, to: 40.40, content: <PaperWorkflowSteps labels={stepLabels} /> },
  ]} />
}
