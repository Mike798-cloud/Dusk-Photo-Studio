(function () {
  'use strict';

  const GAME = window.Game;
  if (!GAME) {
    console.warn('[guidance-fix] Game 未加载，增强引导未启用。');
    return;
  }

  const GUIDE_DATA = {
    p01: { mode: '依次点击三个景深按钮。', observe: '校准卡同时给出了远处路灯、柜台相机和近处花瓶，先判断它们的远近。', finish: '三个进度点全部亮起后，再点“确认答案”。', concept: '对焦会让某个距离平面最清晰，并让景深范围内保持可接受清晰；校准卡用远、中、近三层检查对焦环是否连续。', mentor: '先别急着记顺序。看清三个物体分别位于哪个距离平面，镜头的行程才有意义。', fail: ['相机对焦通常先建立一个明确基准，再逐步检查其余距离。', '你不需要拖拽，只要按空间距离依次点击三个按钮。'] },
    p02: { mode: '先点一段负片，再点灯箱槽位；负片右下角的 ↻ 可旋转。', observe: '先比较 A—D 的编号与四个槽位顺序，再留意哪一段人物方向与其他底片相反。', finish: '四个槽位均有负片，并且倒置的那一段方向修正后再确认。', concept: '底片接续依靠齿孔、边缘编号、轮廓和颗粒的连续性，而不是只凭人物长相猜位置。', mentor: '被剪开的影像仍会在齿孔、窗框和衣物边缘留下连续关系。先找客观接缝。', fail: ['位置和朝向需要同时正确；只放对顺序还不够。', '放入后发现方向不对，可点该槽位把负片取回，再旋转。'] },
    p03: { mode: '按照片修复的观察顺序点击三种工具，当前操作会显示在下方。', observe: '先让边缘纤维显形，再放大细节，最后补回缺口读取文字。', finish: '照片边缘出现完整地点与日期后确认。', concept: '低角度侧光会强化纸面起伏，放大观察用于记录纤维与笔痕，数字补边只能在已有痕迹上做可复核重建。', mentor: '修复不是凭空补字。先证明纸面真的留有痕迹，再谈放大和重建。', fail: ['每种工具的作用有先后依赖：看不见纤维时，补边不会直接显字。', '下方“已操作”就是你的当前顺序，可据此调整。'] },
    p04: { mode: '观察上方四段拖影长度，再用“短快门 / 长快门”录入四次节奏。', observe: '拖影较短对应短快门，明显更长的那一段对应长快门。', finish: '读数区出现四段节奏后确认；录错时继续点击会自动开始新一轮。', concept: '曝光期间物体仍在移动，就会在底片上留下拖影；曝光时间越长，轨迹通常越长。', mentor: '这不是听声音猜密码。把每格拖影当作一次曝光留下的时间痕迹。', fail: ['不是听背景音猜答案，而是逐格对应上方拖影的长短。', '从左到右逐一记录，不要跳格。'] },
    p05: { mode: '拖动曝光、对比度、阴影细节三条滑杆。', observe: '先恢复整体亮度，再增强灯点边界，最后找回暗部水面；画面和说明文字会实时变化。', finish: '下方文字变为“渡口灯点和水面反光已经恢复”后确认。', concept: '曝光决定整体明暗，对比度拉开层次，阴影恢复只尝试读取底片仍保留的暗部信息。', mentor: '修复的目标不是让画面越亮越好，而是同时保住灯点边界和水面暗部。', fail: ['不要一次同时乱调三条：建议按曝光 → 对比度 → 阴影细节逐项校准。', '目标不是单纯把数值拉满，而是让亮部与暗部同时可辨。'] },
    p06: { mode: '用每条记录右侧的 ↑ ↓ 调整顺序。', observe: '三条记录自带时间戳，按事件实际发生时间从早到晚排列。', finish: '最早的事件在顶部、最晚的事件在底部后确认。', concept: '影像只能证明“拍到了什么”，时间戳和线路记录用来回答“何时发生”，两者合并才足以判断因果。', mentor: '先只整理可核验的时间，不要急着替任何人定责。因果要等顺序稳定后再看。', fail: ['先直接读取三条记录的时间戳，再考虑它们之间的因果。', '按钮只移动一格，检查是否仍有时间倒序。'] },
    p07: { mode: '点击滤镜卡片进行选择，再次点击可取消。', observe: '每张卡写有亮度、穿透、柔化贡献；上方三条目标值分别是 6、4、4。', finish: '三项数值都刚好达到目标，并只保留需要的滤镜后确认。', concept: '滤镜会选择性改变进入镜头的光谱与散射效果。本题把复杂响应抽象成三项可比较参数。', mentor: '这是一份简化的滤镜测试表，不是背配方。比较每片滤镜对三项指标的实际贡献。', fail: ['把这题当作三列加法：先补最缺的属性，再检查是否超出。', '高反差片和雾化片很强，但可能让单项过量。'] },
    p08: { mode: '点击每个节点可在“未分配 → 上层 → 下层”之间循环。', observe: '上层是室内投影设备到窗框的路径，下层是街道反射到渡口的路径。', finish: '六个节点全部分配，且两条路线各自连续后确认。', concept: '重建光路要先区分室内出射段与室外反射段，再用空间位置检查两段能否在窗边衔接。', mentor: '不要把六个节点当成六道独立选择。先分清室内和室外，才能看见一条连续光路。', fail: ['先按空间位置分组：室内设备是一组，室外反射面是一组。', '如果点过头，再点一次即可继续循环，不需要重置整题。'] },
    p09: { mode: '阅读每个影像层的两条物证，再从下拉框选择来源。', observe: '卷号、连续齿孔通常指向原始底片；遮罩编号、定位点指向拼接层；儿童相机齿孔指向童年胶片。', finish: 'A—F 六个影像层全部完成分类后确认。', concept: '影像溯源会综合边缘标记、齿孔、颗粒和修版痕迹；单一特征只能提示来源，多项一致才形成可靠判断。', mentor: '先分类证据最明确的影像层，再让剩余层与已知样本交叉比对。', fail: ['先处理证据最明确的层，再用剩余特征交叉验证。', '“原始曝光/原始卷号”和“遮罩/双层乳剂”代表两类不同制作过程。'] },
    p10: { mode: '用两条滑杆调整上层底片的位置与透明度。', observe: '先让窗框竖线重合，再调透明度观察灯影和确认手印。', finish: '说明文字变为“窗框、灯影和手印已经重合”后确认。', concept: '影像配准先用稳定几何边缘对齐位置，再用透明叠加比较同一处细节是否来自不同层。', mentor: '先找不会移动的窗框作为配准基准；人物和灯影适合复核，不适合一开始就拿来定位。', fail: ['建议先只调水平位置，构图对齐后再改变透明度。', '文字反馈比凭肉眼猜数值更可靠；达到范围时会明确提示。'] },
    p11: { mode: '依次点击四个节点，读数区会记录当前光路。', observe: '从投影机离开室内后，光要经过可反射的街道节点，再抵达靠岸点。', finish: '四个节点形成一条不中断的空间路径后确认。', concept: '镜面反射近似遵循入射角等于反射角；真实水面会扰动光束，所以还要用照片中的落点反向校验。', mentor: '从起点和终点同时往中间看：哪些表面既接得到上一束光，又照得到下一个节点？', fail: ['先找起点和终点，再判断中间两个反射面谁更靠前。', '输入满四步后继续点击会清空并开始新一轮。'] },
    p12: { mode: '按暗房处理流程依次点击三种液体。', observe: '影像需要先出现、再稳定，最后才能清洗残留药液。', finish: '相纸出现童年身影并显示完整三步后确认。', concept: '显影剂让潜影显现，定影剂去除未曝光银盐，充分水洗再带走残留药液；现实暗房通常还会在显影与定影之间加入停显或清水漂洗。', mentor: '每个托盘都在改变相纸状态。先理解“出现—稳定—清除残留”，再安排顺序。', fail: ['顺序依据每一步的功能，而不是托盘在画面中的位置。', '下方“步骤”会保留最近三次操作，可直接检查。'] }
  };

  const LEARNING_DATA = {
    p01: { title: '景深与对焦平面', method: '用远、中、近三个距离检查对焦机构能否连续移动。', reality: '真实相机并不存在必须“远到近”的唯一校准顺序；这里的顺序来自馆内校准卡，用于让结果可重复。', story: '镜头恢复工作，也确立了本作的调查规则：先观察，再解释。' },
    p02: { title: '底片接续与方向判定', method: '用齿孔、编号、颗粒和跨边缘轮廓共同判断位置与朝向。', reality: '档案修复会优先数字化比对，避免直接反复摆弄脆弱底片；任一单独特征都不应被当成绝对结论。', story: '缺口不再只是损坏，它证明白棠主动裁掉了一个仍与她有关的人。' },
    p03: { title: '侧光观察与可逆重建', method: '侧光读取纸面起伏，放大记录纤维与笔痕，再依据仍存在的边缘信息补全。', reality: '专业修复必须区分“原物可见信息”和“推测重建”，补全层应保留撤销与复核记录。', story: '地点与日期把一张家庭照接回十二年前的旧渡口。' },
    p04: { title: '快门时间与运动拖影', method: '把四格拖影长度换算成相对曝光时长，读取相机留下的节奏。', reality: '拖影还会受运动速度和方向影响，所以本题是在同一运动条件下做相对比较。', story: '阿潮的记忆第一次获得了不依赖口述的物理记录。' },
    p05: { title: '欠曝恢复的边界', method: '先恢复整体曝光，再调整层次，最后读取底片仍保存的阴影细节。', reality: '如果高光或暗部已经完全丢失，软件不能凭空还原；本题能恢复，是因为原始底片仍有密度差。', story: '灯点和水面反光共同指出：救援光来自照相馆楼顶。' },
    p06: { title: '影像与时间证据', method: '把时间戳、线路记录与已恢复影像并列，先排事件顺序，再讨论责任。', reality: '元数据也可能被改写，严谨判断需要来源记录与多份材料互证。', story: '过载早于投影机接入，杏禾不是停电的根本原因；独立蓄电池则解释了停电后的光。' },
    p07: { title: '滤镜的选择性作用', method: '比较每片滤镜对亮度、穿透和柔化的贡献，组合到目标响应。', reality: '现实滤镜响应是连续光谱，本题用数值卡做教学抽象；它不能替代具体镜头、胶片与天气测试。', story: '适当的光不是越强越好：它必须穿过雨幕，又不能让渡口上的人失去视线。' },
    p08: { title: '分段重建光路', method: '先按室内、室外分层，再检查两段是否在窗框处形成连续路径。', reality: '实际复原还要测量角度、材质反射率和雨水影响；节点分组只是建立可检验假设。', story: '投影机切到独立电源后，经过室内设备和街道反射面，才把光送到渡口。' },
    p09: { title: '影像来源与制作痕迹', method: '综合卷号、齿孔、颗粒、遮罩编号和定位点，为每一层建立来源。', reality: '这是影像鉴识中的“多特征一致”；结论应保留置信度与原始材料，不能只看一个印记。', story: '镇史名照不是一次快门，而是原始底片、柏叔拼接层和童年胶片共同组成。' },
    p10: { title: '底片配准与叠合检查', method: '先用窗框等固定结构校准位置，再用透明度检查灯影与两半手印。', reality: '数字配准会记录位移、旋转和缩放参数；透明叠加能揭示接缝，却不能单独证明制作动机。', story: '确认手印说明拼接经过当事人同意：它改变了呈现方式，但没有偷偷替他们发言。' },
    p11: { title: '反射路径的逆向验证', method: '从光源和渡口两端反推中间反射面，再与照片中的落点核对。', reality: '水面不是稳定镜面，真实光束会被风雨打散；照片只能支持当晚特定条件下曾形成可见引导。', story: '童年的小栎抱着电源线参与了这条路径，却在成片中被主动遮去。' },
    p12: { title: '相纸显影、定影与水洗', method: '让潜影出现、停止继续感光并稳定影像，最后清除残留药液。', reality: '游戏保留三项核心步骤；真实暗房一般会增加停显或中间漂洗，并严格控制时间、温度与通风。', story: '被恢复的不只是身影，而是小栎曾参与救援、又因创伤请求离开画面的完整选择。' }
  };

  const STORY_CONTEXT = {
    0: { person: '小栎与柏叔', reason: '柏叔外出治疗，把即将拆除的照相馆和六卷未说明用途的胶片交给小栎整理。', link: '目前只知道：六卷胶片都与这间照相馆有关，咔嗒播放的是一段尚未听完的旧教学录音。' },
    1: { person: '白棠', reason: '她想修平旧家庭照，却明确要求不要补回被剪掉的缺口；她愿意修物件，却暂时不愿说明缺口中的人。', link: '这一卷先判断缺口是否仍有可核验的物理线索；在底片复原前，不能假定被裁掉的人是谁。' },
    2: { person: '阿潮', reason: '他是十二年前停电夜的渡船员；他记得一束救命的光，却不相信创伤中的记忆一定可靠。', link: '这一卷要把拖影、暗部影像和时间记录合并，判断那束光是否真实、何时出现。' },
    3: { person: '杏禾', reason: '她负责当年戏院舞台，长期被传言指为停电责任人；她想澄清，又不愿把责任草率转嫁给别人。', link: '这一卷检验投影机在停电前后的电源与光路，而不是只寻找一个方便指责的人。' },
    4: { person: '青芒老师', reason: '她负责镇史展览，发现名照《停电之后》不像一次快门完成，希望查清它如何形成。', link: '这一卷把“照片内容是否真实”和“照片是否经过拼接”分成两个不同问题。' },
    5: { person: '小栎', reason: '多重曝光中的空位与童年小栎轮廓吻合；调查第一次从来客的照片转回调查者本人。', link: '此前确认的电源、光路和拼接方法，将用来判断小栎当晚究竟站在哪里。' },
    6: { person: '小栎与柏叔', reason: '胶片盒里的童年笔迹证明：被裁掉不是柏叔擅自决定，而是小栎在创伤后提出的请求。', link: '最后一卷要恢复身影，同时保留当年“请求不被看见”的事实，不能用修复覆盖人的选择。' },
    7: { person: '所有影像中的人', reason: '事实已经较完整，最后的问题不再是谁对谁错，而是谁有权决定照片如何公开。', link: '结局会根据坦诚、边界与连接记录生成，但任何选择都不是失败。' }
  };

  const CHARACTERS = [
    { chapter: 0, name: '小栎', role: '回馆整理者／玩家视角', motive: '受柏叔委托整理即将拆除的照相馆；对十二年前的暮灯节只剩模糊记忆。' },
    { chapter: 0, name: '柏叔', role: '照相馆旧主人／六卷胶片的留下者', motive: '外出治疗前留下胶片与教学录音，却没有替小栎决定照相馆和照片的去向。' },
    { chapter: 0, name: '咔嗒', role: '旧教学磁带的拟人称呼', motive: '它不是全知角色，只会随着胶片修复播放对应的暗房方法；录制者要在流程中确认。' },
    { chapter: 1, name: '白棠', role: '家庭照的持有人', motive: '只要求修平照片，不愿补回缺口；她为何坚持这条边界，要由底片继续回答。' },
    { chapter: 2, name: '阿潮', role: '停电夜的渡船员', motive: '需要确认引导渡船靠岸的光并非创伤造成的虚假记忆。' },
    { chapter: 3, name: '杏禾', role: '当年戏院舞台设计师', motive: '纠正“投影机导致停电”的传言，同时避免把另一人塑造成新的替罪者。' },
    { chapter: 4, name: '青芒老师', role: '镇史展览整理者', motive: '让公众既看见救援照片，也看见照片的拼接过程和当事人同意。' }
  ];

  const TIMELINE = [
    { show: () => true, time: '现在', text: '柏叔外出治疗；小栎回到暮光照相馆，开始修复六卷胶片。' },
    { show: chapter => chapter >= 2, time: '十二年前 · 暮灯节', text: '暴雨与街区停电发生，阿潮的渡船在黑暗中寻找靠岸方向。' },
    { show: (chapter, done) => !!done.p06, time: '20:11', text: '街区灯饰线路已经过载。' },
    { show: (chapter, done) => !!done.p06, time: '20:14', text: '戏院投影机接入，成为跳闸前最后接入的设备，但不是根因。' },
    { show: (chapter, done) => !!done.p06, time: '20:18', text: '停电后独立蓄电池启动，为救援光提供电源。' },
    { show: (chapter, done) => !!done.p08 || !!done.p11, time: '停电后', text: '投影光经窗框、反光牌与水面被引向渡口，帮助渡船靠岸。' },
    { show: (chapter, done) => !!done.p10, time: '事后', text: '柏叔在获得当事人确认后，把多人拍到的片段拼成《停电之后》。' },
    { show: (chapter, done) => !!done.p12, time: '事后', text: '童年小栎因创伤请求从成片中被剪掉，但要求保留那束光。' }
  ];

  const failureCount = Object.create(null);
  let lastPid = null;
  let layoutOverride = null;
  let pendingRecap = null;

  function getGuideElement() {
    let guide = document.getElementById('task-guide');
    const desc = document.getElementById('objective-desc');
    if (!guide && desc) {
      guide = document.createElement('section');
      guide.id = 'task-guide';
      guide.className = 'task-guide';
      guide.setAttribute('aria-live', 'polite');
      desc.insertAdjacentElement('afterend', guide);
    }
    return guide;
  }

  function currentChapter() {
    try { return GAME.current().chapter || 0; } catch (error) { return 0; }
  }

  function renderGuide(pid, feedback) {
    const guide = getGuideElement();
    if (!guide) return;
    const data = GUIDE_DATA[pid];
    if (!data) {
      guide.hidden = true;
      guide.innerHTML = '';
      return;
    }
    const tries = failureCount[pid] || 0;
    const failText = feedback || (tries > 0 ? data.fail[Math.min(tries - 1, data.fail.length - 1)] : '先理解原理，再按三步试一次；这里不会提前给出答案。');
    guide.hidden = false;
    guide.dataset.pid = pid;
    guide.innerHTML = `
      <div class="task-guide__head"><span class="task-guide__eyebrow">咔嗒的暗房说明</span><span class="task-guide__code">${pid.toUpperCase()}</span></div>
      <p class="task-guide__concept"><b>为什么这样观察</b><span>${data.concept}</span></p>
      <ol class="task-guide__steps">
        <li><b>怎么操作</b><span>${data.mode}</span></li>
        <li><b>观察什么</b><span>${data.observe}</span></li>
        <li><b>何时确认</b><span>${data.finish}</span></li>
      </ol>
      <div class="task-guide__feedback ${tries ? 'is-active' : ''}"><b>${tries ? `第 ${tries} 次校验后的方向` : '起步建议'}</b><span>${failText}</span></div>`;
    const root = document.getElementById('puzzle-root');
    if (root) root.setAttribute('aria-describedby', 'task-guide');
  }

  function annotatePuzzle(pid) {
    const root = document.getElementById('puzzle-root');
    if (!root || !GUIDE_DATA[pid]) return;
    root.querySelectorAll('button, select, input[type="range"], [draggable="true"], [data-slot]').forEach((el, index) => {
      el.classList.add('guided-control');
      if (!el.getAttribute('aria-label') && !el.textContent.trim()) el.setAttribute('aria-label', `本题可操作控件 ${index + 1}`);
    });
    const card = root.querySelector('.puzzle-card');
    if (card) card.classList.add('guided-puzzle-card');
    if (pid === 'p12') {
      const notes = root.querySelectorAll('.develop-trays .tray small');
      if (notes[1]) notes[1].textContent = '去除未曝光银盐，稳定影像';
    }
  }

  function knownLink(chapter) {
    const done = GAME.state.completedPuzzles || {};
    if (chapter === 0 && done.p01) return '已确认：相机恢复对焦；后续录音表明“咔嗒”是柏叔留下的教学声音。';
    if (chapter === 1 && done.p03) return '已确认：缺口中的人物是白棠妹妹；照片边缘的地点与日期把家庭争执接回旧渡口。';
    if (chapter === 2 && done.p06) return '已确认：街区线路先过载，投影机后接入，停电后独立蓄电池才启动。';
    if (chapter === 3 && done.p08) return '已确认：投影机不是根因；独立电源与两段反射光路共同把光送到渡口。';
    if (chapter === 4 && done.p10) return '已确认：《停电之后》由多份真实底片拼成，并保留了每位当事人的确认手印。';
    if (chapter === 5 && done.p11) return '已确认：小栎抱着电源线参与引光，旧案中的“空位”不是相机故障。';
    if (chapter === 6 && done.p12) return '已确认：小栎主动请求被裁掉；柏叔保留救援事实，也尊重了当年的观看边界。';
    return STORY_CONTEXT[chapter].link;
  }

  function showCaseFile() {
    const chapter = currentChapter();
    const done = GAME.state.completedPuzzles || {};
    const people = CHARACTERS.filter(item => item.chapter <= chapter).map(item => `<article class="case-person"><h3>${item.name}</h3><p class="case-role">${item.role}</p><p>${item.motive}</p></article>`).join('');
    const timeline = TIMELINE.filter(item => item.show(chapter, done)).map(item => `<li><time>${item.time}</time><span>${item.text}</span></li>`).join('');
    GAME.modal(`<div class="casefile-heading"><div><small>随调查进度更新，不显示未来信息</small><h2>人物关系与停电夜案卷</h2></div><span>已知第 ${chapter} 卷</span></div><section class="casefile-section"><h3>人物为什么来到照相馆</h3><div class="case-people">${people}</div></section><section class="casefile-section"><h3>目前可确认的时间线</h3><ol class="case-timeline">${timeline}</ol></section><section class="casefile-section casefile-method"><h3>阅读旧案的方法</h3><p>人物记忆说明“他们相信什么”，底片说明“镜头记录了什么”，线路与时间戳说明“事情何时发生”。三者一致时才形成结论；不一致时，先保留疑问。</p></section>`);
  }

  function renderStoryContext() {
    const panel = document.getElementById('story-context');
    if (!panel) return;
    const chapter = currentChapter();
    const data = STORY_CONTEXT[chapter] || STORY_CONTEXT[0];
    panel.innerHTML = `<div class="story-context__head"><span>本卷人物与旧案</span><button type="button" data-open-casefile>查看完整案卷</button></div><div class="story-context__grid"><p><b>谁、为何而来</b><span><strong>${data.person}</strong>：${data.reason}</span></p><p><b>目前能确认</b><span>${knownLink(chapter)}</span></p></div>`;
    panel.querySelector('[data-open-casefile]').onclick = showCaseFile;
  }

  function updateFocusLayout(pid, resetOverride) {
    const layout = document.querySelector('.game-layout');
    const button = document.getElementById('focus-layout-btn');
    if (!layout || !button) return;
    if (resetOverride) layoutOverride = null;
    const available = !!pid;
    const focused = available && layoutOverride !== false;
    layout.classList.toggle('is-puzzle-focus', focused);
    button.hidden = !available;
    button.setAttribute('aria-pressed', String(focused));
    button.textContent = focused ? '展开场景' : '放大谜题';
    button.title = focused ? '恢复较大的照相馆场景' : '缩小场景并放大右侧谜题';
  }

  function addLearningJournal(pid, chapter) {
    const learning = LEARNING_DATA[pid];
    if (!learning) return;
    const title = `摄影复盘 · ${pid.toUpperCase()} · ${learning.title}`;
    if ((GAME.state.journal || []).some(entry => entry.title === title)) return;
    GAME.addJournal(title, `${learning.method} 现实边界：${learning.reality} 本案意义：${learning.story}`, chapter);
  }

  function showLearningRecap(recap) {
    const learning = LEARNING_DATA[recap.pid];
    if (!learning) return;
    GAME.modal(`<div class="photo-recap"><div class="photo-recap__label">影像已复原 · 暗房复盘</div><h2>${learning.title}</h2><div class="photo-recap__grid"><article><b>刚才的操作为什么有效</b><p>${learning.method}</p></article><article><b>现实摄影中的边界</b><p>${learning.reality}</p></article><article class="photo-recap__story"><b>它和旧案的关系</b><p>${learning.story}</p></article></div><p class="photo-recap__saved">内容已写入“暗房笔记”，以后可以随时回看。</p></div>`);
  }

  const originalRenderStage = GAME.renderStage;
  GAME.renderStage = function () {
    const result = originalRenderStage.apply(this, arguments);
    const pid = this.currentPuzzle;
    if (pid !== lastPid) {
      lastPid = pid;
      if (pid) failureCount[pid] = failureCount[pid] || 0;
    }
    renderStoryContext();
    renderGuide(pid);
    annotatePuzzle(pid);
    updateFocusLayout(pid, true);
    if (pid && this.dialogue_text) this.dialogue_text.textContent = GUIDE_DATA[pid].mentor;
    return result;
  };

  const originalRenderPuzzle = GAME.renderPuzzle;
  GAME.renderPuzzle = function (pid) {
    const result = originalRenderPuzzle.apply(this, arguments);
    renderGuide(pid);
    annotatePuzzle(pid);
    return result;
  };

  const originalCompletePuzzle = GAME.completePuzzle;
  GAME.completePuzzle = function (pid) {
    const before = !!this.state.completedPuzzles[pid];
    const chapter = currentChapter();
    const result = originalCompletePuzzle.apply(this, arguments);
    if (!before && this.state.completedPuzzles[pid]) {
      addLearningJournal(pid, chapter);
      this.save(true);
      pendingRecap = { pid, chapter };
    }
    return result;
  };

  const originalAdvance = GAME.advance;
  GAME.advance = function () {
    const recap = pendingRecap;
    pendingRecap = null;
    const result = originalAdvance.apply(this, arguments);
    if (recap) setTimeout(() => showLearningRecap(recap), 90);
    return result;
  };

  const originalCheckPuzzle = GAME.checkPuzzle;
  GAME.checkPuzzle = function (pid) {
    const before = !!this.state.completedPuzzles[pid];
    const result = originalCheckPuzzle.apply(this, arguments);
    const solved = !!this.state.completedPuzzles[pid];
    if (!before && !solved) {
      failureCount[pid] = (failureCount[pid] || 0) + 1;
      const data = GUIDE_DATA[pid];
      renderGuide(pid, data && data.fail[Math.min(failureCount[pid] - 1, data.fail.length - 1)]);
      const guide = getGuideElement();
      if (guide) {
        guide.classList.remove('guide-nudge');
        void guide.offsetWidth;
        guide.classList.add('guide-nudge');
      }
    }
    return result;
  };

  const originalReset = GAME.resetCurrentPuzzle;
  GAME.resetCurrentPuzzle = function () {
    const pid = this.currentPuzzle;
    if (pid) failureCount[pid] = 0;
    const result = originalReset.apply(this, arguments);
    renderGuide(pid, '本题已重置。先重新观察线索，再按操作说明逐步完成。');
    annotatePuzzle(pid);
    return result;
  };

  const originalHintProgress = GAME.hintProgress;
  GAME.hintProgress = function (pid) {
    const state = this.state.puzzleState[pid] || {};
    if (pid === 'p03' || pid === 'p12') return `已执行 ${(state.steps || []).length}/3 个处理步骤。`;
    if (pid === 'p09') return `已判断 ${Object.values(state.ans || {}).filter(Boolean).length}/6 个影像层。`;
    return originalHintProgress.apply(this, arguments);
  };

  document.addEventListener('DOMContentLoaded', function () {
    const guide = getGuideElement();
    if (guide && !GAME.currentPuzzle) guide.hidden = true;

    document.getElementById('casefile-btn')?.addEventListener('click', showCaseFile);
    document.getElementById('focus-layout-btn')?.addEventListener('click', function () {
      layoutOverride = !document.querySelector('.game-layout').classList.contains('is-puzzle-focus');
      updateFocusLayout(GAME.currentPuzzle, false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth <= 900) document.querySelector('.game-layout')?.classList.remove('is-puzzle-focus');
      else updateFocusLayout(GAME.currentPuzzle, false);
    });
  });
})();
