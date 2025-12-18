// 範例資料與簡單渲染程式 for "植物的祕密生活"
const course = {
  title: "植物的祕密生活",
  audience: "小學中高年級 / 初中生",
  goals: [
    "能描述植物基本構造與生長需求",
    "了解光合作用的要素與流程",
    "能進行簡單觀察並紀錄植物變化",
    "能以圖文或口語說明觀察結果"
  ],
  units: [
    {id:1, title:"單元1：認識植物", summary:"植物的構造與生長條件"},
    {id:2, title:"單元2：光合作用", summary:"光、二氧化碳與水的角色"},
    {id:3, title:"單元3：我的觀察日記", summary:"記錄植物成長、變化與推論"},
    {id:4, title:"單元4：分享與反思", summary:"展示觀察結果與討論改進方法"}
  ]
}

const activities = [
  {id: 'A1', title:"介紹影片：植物構造", type:"影片", unit:1, alignedGoals:[0]},
  {id: 'A2', title:"小測驗：光合作用要點", type:"測驗", unit:2, alignedGoals:[1]},
  {id: 'A3', title:"觀察日誌上傳", type:"作業上傳", unit:3, alignedGoals:[2,3]},
  {id: 'A4', title:"討論：如何改善觀察方法", type:"討論", unit:4, alignedGoals:[3]}
]

const assessment = {
  weights: [
    {name:"測驗",pct:20},
    {name:"觀察日誌",pct:40},
    {name:"討論參與",pct:20},
    {name:"期末分享",pct:20}
  ],
  rubric: [
    {criterion:"觀察詳盡度", levels:["資訊完整且有深度","具足夠細節","有基本觀察","觀察不足"]},
    {criterion:"資料整理與呈現", levels:["結構清楚、圖文並茂","有條理、可讀性佳","略顯雜亂","不易理解"]},
    {criterion:"科學討論與推論", levels:["能提出關鍵見解","有合理推論","推論薄弱","缺乏科學依據"]}
  ]
}

function el(id){return document.getElementById(id)}

function renderBlueprint(){
  const goalsList = el('learning-goals')
  course.goals.forEach((g, i)=>{
    const li = document.createElement('li')
    li.textContent = (i+1)+'. ' + g
    goalsList.appendChild(li)
  })

  const unitCards = el('unit-cards')
  course.units.forEach(u=>{
    const card = document.createElement('div')
    card.className = 'card'
    card.innerHTML = `<h4>${u.title}</h4><p>${u.summary}</p>`
    unitCards.appendChild(card)
  })
}

function renderActivities(){
  const container = el('activity-cards')
  activities.forEach(a=>{
    const card = document.createElement('div')
    card.className = 'card'
    card.innerHTML = `<h4>${a.title}</h4><p><strong>類型：</strong>${a.type}</p><p><strong>對應單元：</strong>${a.unit}</p><p><strong>對應目標：</strong>${a.alignedGoals.map(i=>i+1).join(', ')}</p>`
    container.appendChild(card)
  })

  // 建立簡單的活動對齊矩陣（目標 x 活動）
  const table = el('alignment-matrix')
  const thead = document.createElement('thead')
  const headerRow = document.createElement('tr')
  headerRow.innerHTML = '<th>學習目標 \ 活動</th>' + activities.map(a=>`<th>${a.id}</th>`).join('')
  thead.appendChild(headerRow)
  table.appendChild(thead)

  const tbody = document.createElement('tbody')
  course.goals.forEach((g, gi)=>{
    const tr = document.createElement('tr')
    const tdGoal = document.createElement('td')
    tdGoal.textContent = (gi+1)+'. '+g
    tdGoal.style.textAlign = 'left'
    tr.appendChild(tdGoal)
    activities.forEach(a=>{
      const td = document.createElement('td')
      td.textContent = a.alignedGoals.includes(gi)? '●' : ''
      tr.appendChild(td)
    })
    tbody.appendChild(tr)
  })
  table.appendChild(tbody)
}

function renderAssessment(){
  const weights = el('grade-weights')
  assessment.weights.forEach(w=>{
    const li = document.createElement('li')
    li.textContent = `${w.name}：${w.pct}%`
    weights.appendChild(li)
  })

  const tbody = el('rubric-table').querySelector('tbody')
  assessment.rubric.forEach(r=>{
    const tr = document.createElement('tr')
    const tdCrit = document.createElement('td')
    tdCrit.textContent = r.criterion
    tr.appendChild(tdCrit)
    r.levels.forEach(level=>{
      const td = document.createElement('td')
      td.textContent = level
      tr.appendChild(td)
    })
    tbody.appendChild(tr)
  })
}

// 初始化渲染
renderBlueprint()
renderActivities()
renderAssessment()

// 導覽與顯示控制
function showHome(){
  document.getElementById('home').classList.remove('hidden')
  document.getElementById('stages').classList.add('hidden')
}

function showStage(n){
  document.getElementById('home').classList.add('hidden')
  document.getElementById('stages').classList.remove('hidden')
  // 隱藏全部 panel，然後顯示目標 panel
  const parts = ['part1','part2','part3']
  parts.forEach((id, idx)=>{
    const el = document.getElementById(id)
    if (!el) return
    if (idx === (n-1)) el.classList.remove('hidden')
    else el.classList.add('hidden')
  })
}

function initNavigation(){
  // nav buttons
  document.getElementById('nav-home').addEventListener('click', ()=> showHome())
  document.getElementById('nav-stage1').addEventListener('click', ()=> showStage(1))
  document.getElementById('nav-stage2').addEventListener('click', ()=> showStage(2))
  document.getElementById('nav-stage3').addEventListener('click', ()=> showStage(3))

  // hero start buttons
  document.getElementById('start-stage1').addEventListener('click', ()=> showStage(1))
  document.getElementById('start-stage2').addEventListener('click', ()=> showStage(2))
  document.getElementById('start-stage3').addEventListener('click', ()=> showStage(3))

  // panel actions (back / next)
  document.querySelectorAll('.panel-actions').forEach((bar, i)=>{
    const back = bar.querySelector('.back-btn')
    const next = bar.querySelector('.next-btn')
    if (back) back.addEventListener('click', ()=> showHome())
    if (next) next.addEventListener('click', ()=> {
      // 如果是最後一階段，回主頁
      if (i < 2) showStage(i+2)
      else showHome()
    })
  })
}

// 預設顯示主頁（但已先渲染內容以便快速切換）
initNavigation()
showHome()
