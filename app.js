document.addEventListener('DOMContentLoaded', () => {
  // 1. Navigation & Page Switching
  const navItems = document.querySelectorAll('.nav-item');
  const pageSections = document.querySelectorAll('.page-section');

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      // Remove active from all nav items
      navItems.forEach(nav => nav.classList.remove('active'));
      // Add active to clicked nav item
      item.classList.add('active');

      // Hide all pages
      pageSections.forEach(page => page.classList.remove('active'));
      
      // Show targeted page
      const targetPageId = 'page-' + item.getAttribute('data-page');
      const targetPage = document.getElementById(targetPageId);
      if (targetPage) {
        targetPage.classList.add('active');
        
        // Trigger specific init if needed
        if (targetPageId === 'page-dashboard') {
          animateCounters();
          drawDashboardCharts();
        }
      }
    });
  });

  // 2. Animated Counters
  function animateCounters() {
    const counters = document.querySelectorAll('.metric-value[data-count]');
    const duration = 1500; // 1.5s
    
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-count'), 10);
      const start = 0;
      let startTime = null;
      
      function formatNumber(num) {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
        if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
        return num;
      }

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        
        // easeOutQuart
        const ease = 1 - Math.pow(1 - progress, 4);
        const current = Math.floor(ease * target);
        
        counter.textContent = formatNumber(current);
        
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          counter.textContent = formatNumber(target);
        }
      }
      
      requestAnimationFrame(step);
    });
  }

  // 3. Charts Drawing
  function drawDashboardCharts() {
    drawPerformanceChart();
    drawTokenChart();
    drawRequestVolumeChart();
    drawCostChart();
  }

  function drawPerformanceChart() {
    const canvas = document.getElementById('performanceChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Set actual size
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    
    const w = canvas.width;
    const h = canvas.height;
    const padding = 40;
    
    ctx.clearRect(0, 0, w, h);
    
    // Draw Grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i <= 5; i++) {
      const y = padding + (h - padding * 2) * (i / 5);
      ctx.moveTo(padding, y);
      ctx.lineTo(w - padding, y);
    }
    ctx.stroke();

    // Data points
    const points = 7;
    const xStep = (w - padding * 2) / (points - 1);
    
    // Colors: cyan, violet, green
    const colors = ['#00d4ff', '#7c3aed', '#10b981'];
    
    function drawLine(color, index, baseValue) {
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      
      let prevX = padding;
      let prevY = h - padding - Math.random() * baseValue;
      ctx.moveTo(prevX, prevY);
      
      const gradient = ctx.createLinearGradient(0, 0, 0, h);
      gradient.addColorStop(0, color + '66'); // 40% opacity
      gradient.addColorStop(1, color + '00'); // 0% opacity
      
      const pathPoints = [{x: prevX, y: prevY}];
      
      for (let i = 1; i < points; i++) {
        const x = padding + i * xStep;
        // Ascending trend
        const y = h - padding - (baseValue * (i/points)) - Math.random() * 20;
        
        // Bezier curve
        const cpX = (prevX + x) / 2;
        ctx.bezierCurveTo(cpX, prevY, cpX, y, x, y);
        
        pathPoints.push({x, y});
        prevX = x;
        prevY = y;
      }
      ctx.stroke();
      
      // Fill gradient
      ctx.lineTo(w - padding, h - padding);
      ctx.lineTo(padding, h - padding);
      ctx.fillStyle = gradient;
      ctx.fill();
    }
    
    drawLine(colors[0], 0, 100);
    drawLine(colors[1], 1, 80);
    drawLine(colors[2], 2, 60);
    
    // X-axis labels
    const labels = ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'];
    ctx.fillStyle = '#64748b';
    ctx.font = '11px Inter';
    ctx.textAlign = 'center';
    for (let i = 0; i < points; i++) {
      ctx.fillText(labels[i], padding + i * xStep, h - padding + 20);
    }
  }

  function drawTokenChart() {
    const canvas = document.getElementById('tokenChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const radius = Math.min(cx, cy) - 20;
    
    const data = [
      { val: 40, color: '#00d4ff', label: 'GPT-4' },
      { val: 25, color: '#7c3aed', label: 'Claude' },
      { val: 20, color: '#10b981', label: 'Gemini' },
      { val: 15, color: '#f59e0b', label: 'Llama' }
    ];
    
    let startAngle = -Math.PI / 2;
    
    data.forEach(item => {
      const sliceAngle = (item.val / 100) * 2 * Math.PI;
      
      ctx.beginPath();
      ctx.arc(cx, cy, radius, startAngle, startAngle + sliceAngle);
      ctx.arc(cx, cy, radius * 0.6, startAngle + sliceAngle, startAngle, true);
      ctx.fillStyle = item.color;
      ctx.fill();
      
      startAngle += sliceAngle;
    });
    
    // Center text
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 20px Inter';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('18.7M', cx, cy - 10);
    ctx.font = '12px Inter';
    ctx.fillStyle = '#64748b';
    ctx.fillText('Tokens', cx, cy + 10);
  }

  function drawRequestVolumeChart() {
    const canvas = document.getElementById('requestVolumeChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    
    const w = canvas.width;
    const h = canvas.height;
    const padding = 30;
    
    const data = [30, 50, 45, 60, 80, 70, 90];
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    
    const barWidth = (w - padding * 2) / data.length * 0.6;
    const spacing = (w - padding * 2) / data.length;
    
    ctx.clearRect(0, 0, w, h);
    
    data.forEach((val, i) => {
      const barHeight = (val / 100) * (h - padding * 2);
      const x = padding + i * spacing + (spacing - barWidth) / 2;
      const y = h - padding - barHeight;
      
      const gradient = ctx.createLinearGradient(0, y, 0, h - padding);
      gradient.addColorStop(0, '#00d4ff');
      gradient.addColorStop(1, 'rgba(0,212,255,0.1)');
      
      ctx.fillStyle = gradient;
      // Rounded top rectangle
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth, barHeight, [4, 4, 0, 0]);
      ctx.fill();
      
      // Labels
      ctx.fillStyle = '#64748b';
      ctx.font = '11px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(days[i], x + barWidth / 2, h - padding + 15);
    });
  }

  function drawCostChart() {
    const canvas = document.getElementById('costChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const radius = Math.min(cx, cy) - 30;
    
    const data = [
      { val: 2100, color: '#00d4ff', label: 'Inference' },
      { val: 1200, color: '#7c3aed', label: 'Fine-tuning' },
      { val: 580, color: '#10b981', label: 'Embeddings' },
      { val: 400, color: '#f59e0b', label: 'Storage' }
    ];
    
    const total = data.reduce((sum, item) => sum + item.val, 0);
    let startAngle = -Math.PI / 2;
    
    data.forEach(item => {
      const sliceAngle = (item.val / total) * 2 * Math.PI;
      
      ctx.beginPath();
      ctx.arc(cx, cy, radius, startAngle, startAngle + sliceAngle);
      ctx.arc(cx, cy, radius * 0.7, startAngle + sliceAngle, startAngle, true);
      ctx.fillStyle = item.color;
      ctx.fill();
      
      startAngle += sliceAngle;
    });
    
    // Center text
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 24px Inter';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('$' + (total/1000).toFixed(1) + 'K', cx, cy - 10);
    ctx.font = '12px Inter';
    ctx.fillStyle = '#64748b';
    ctx.fillText('Total', cx, cy + 15);
  }

  // Handle window resize for charts
  window.addEventListener('resize', () => {
    if (document.getElementById('page-dashboard').classList.contains('active')) drawDashboardCharts();
  });

  // 4. Populate Agents Grid
  const agentsGrid = document.getElementById('agentsGrid');
  let agentsData = [];

  async function fetchAgents() {
    try {
      const response = await fetch('/api/agents');
      if (!response.ok) throw new Error('Network response was not ok');
      agentsData = await response.json();
      renderAgentsGrid();
      renderTopAgentsTable();
    } catch (error) {
      console.error('Error fetching agents:', error);
      showToast('Error loading agents from database', 'error');
    }
  }

  function renderAgentsGrid() {
    if (!agentsGrid) return;
    agentsGrid.innerHTML = '';
    agentsData.forEach(agent => {
      let statusClass = 'running';
      let statusText = 'Running';
      if (agent.status === 'idle') { statusClass = 'paused'; statusText = 'Idle'; }
      if (agent.status === 'error') { statusClass = 'failed'; statusText = 'Error'; }

      const card = document.createElement('div');
      card.className = 'agent-card card';
      card.innerHTML = `
        <div class="agent-card-header">
          <div class="agent-avatar" style="background:${agent.color}1a;color:${agent.color}">${agent.icon}</div>
          <div>
            <div class="agent-name">${agent.name} <span class="status-dot ${agent.status}"></span></div>
            <div class="agent-type">${agent.type} · ${agent.model}</div>
          </div>
          <span style="margin-left:auto"><span class="status-badge ${statusClass}">${statusText}</span></span>
        </div>
        <div style="font-size:12px;color:#94a3b8;margin-bottom:12px">Last active: ${Math.floor(Math.random()*15)+1}m ago</div>
        <div class="agent-stats">
          <div><div class="agent-stat-value">${agent.tasks}</div><div class="agent-stat-label">Tasks</div></div>
          <div><div class="agent-stat-value">${agent.accuracy}</div><div class="agent-stat-label">Accuracy</div></div>
          <div><div class="agent-stat-value">${agent.uptime}</div><div class="agent-stat-label">Uptime</div></div>
        </div>
      `;
      agentsGrid.appendChild(card);
    });
  }

  // 5. Activity Feed
  const activityList = document.getElementById('activityList');
  const activities = [
    { icon: '🤖', iconBg: 'rgba(0,212,255,0.1)', title: 'Sentinel completed security scan — 0 threats detected', time: '2 min ago' },
    { icon: '⚡', iconBg: 'rgba(124,58,237,0.1)', title: 'Workflow "Data ETL Pipeline" executed successfully', time: '5 min ago' },
    { icon: '🧠', iconBg: 'rgba(16,185,129,0.1)', title: 'Model gemini-2.5-pro fine-tune job completed', time: '12 min ago' },
    { icon: '⚠️', iconBg: 'rgba(245,158,11,0.1)', title: 'Prism agent encountering high latency — investigating', time: '18 min ago' },
    { icon: '📊', iconBg: 'rgba(0,212,255,0.1)', title: 'Analytics report generated for Q2 2025', time: '25 min ago' },
    { icon: '🔗', iconBg: 'rgba(124,58,237,0.1)', title: 'Nexus processed 1.2M records in data pipeline', time: '32 min ago' },
    { icon: '✍️', iconBg: 'rgba(245,158,11,0.1)', title: 'Scribe generated 24 content drafts — pending review', time: '45 min ago' },
    { icon: '🛡️', iconBg: 'rgba(0,212,255,0.1)', title: 'API rate limiter updated — new threshold: 10K/min', time: '1 hour ago' }
  ];

  if (activityList) {
    activities.forEach(act => {
      const item = document.createElement('div');
      item.className = 'activity-item';
      item.innerHTML = `
        <div class="activity-icon" style="background:${act.iconBg}">${act.icon}</div>
        <div class="activity-content">
          <div class="activity-title">${act.title}</div>
          <div class="activity-time">${act.time}</div>
        </div>
      `;
      activityList.appendChild(item);
    });
  }

  // 6. System Health
  const sysHealth = document.getElementById('systemHealth');
  const healthData = [
    { name: 'LLM Gateway', status: 'Operational', value: 99.9, color: '#10b981' },
    { name: 'Vector Database', status: 'Operational', value: 98.7, color: '#10b981' },
    { name: 'Agent Scheduler', status: 'Operational', value: 99.5, color: '#10b981' },
    { name: 'Message Queue', status: 'Degraded', value: 87.2, color: '#f59e0b' },
    { name: 'Model Registry', status: 'Operational', value: 99.1, color: '#10b981' }
  ];

  if (sysHealth) {
    healthData.forEach(h => {
      const dotClass = h.value > 90 ? 'active' : 'idle';
      const item = document.createElement('div');
      item.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06)';
      item.innerHTML = `
        <div style="display:flex;align-items:center;gap:8px">
          <span class="status-dot ${dotClass}"></span>
          <span style="font-size:13px">${h.name}</span>
        </div>
        <div style="display:flex;align-items:center;gap:12px">
          <div class="progress-bar" style="width:120px">
            <div class="progress-fill" style="width:${h.value}%;background:${h.color}"></div>
          </div>
          <span style="font-size:12px;color:#94a3b8;min-width:50px;text-align:right">${h.value}%</span>
        </div>
      `;
      sysHealth.appendChild(item);
    });
  }

  // 7. Model Registry
  const modelsGrid = document.getElementById('modelsGrid');
  const modelsData = [
    { provider: 'Google', name: 'Gemini 2.5 Pro', context: '1M tokens', params: '---', pricing: '$3.50/M', latency: '0.8s', successRate: '99.8%', monthlyReqs: '847K', status: 'Deployed', color: '#00d4ff' },
    { provider: 'OpenAI', name: 'GPT-4 Turbo', context: '128K tokens', params: '1.8T', pricing: '$10/M', latency: '1.2s', successRate: '99.5%', monthlyReqs: '523K', status: 'Deployed', color: '#10b981' },
    { provider: 'Anthropic', name: 'Claude 3.5 Sonnet', context: '200K tokens', params: '---', pricing: '$3/M', latency: '0.9s', successRate: '99.6%', monthlyReqs: '612K', status: 'Deployed', color: '#7c3aed' },
    { provider: 'Meta', name: 'Llama 3.1 70B', context: '128K tokens', params: '70B', pricing: '$0.50/M', latency: '0.6s', successRate: '98.2%', monthlyReqs: '234K', status: 'Self-hosted', color: '#f59e0b' },
    { provider: 'Google', name: 'Gemini Flash 2.5', context: '1M tokens', params: '---', pricing: '$0.15/M', latency: '0.3s', successRate: '99.1%', monthlyReqs: '1.2M', status: 'Deployed', color: '#00d4ff' },
    { provider: 'Mistral', name: 'Mixtral 8x22B', context: '64K tokens', params: '176B', pricing: '$0.65/M', latency: '0.5s', successRate: '97.8%', monthlyReqs: '156K', status: 'Testing', color: '#f43f5e' }
  ];

  if (modelsGrid) {
    modelsData.forEach(model => {
      let sClass = 'active';
      if (model.status === 'Self-hosted') sClass = 'running';
      if (model.status === 'Testing') sClass = 'paused';

      const card = document.createElement('div');
      card.className = 'model-card card';
      card.innerHTML = `
        <div class="model-card-header">
          <span class="model-provider">${model.provider}</span>
          <span class="status-badge ${sClass}">${model.status}</span>
        </div>
        <div class="model-name">${model.name}</div>
        <div class="model-specs">
          <span class="spec-tag">${model.context}</span>
          <span class="spec-tag">${model.params} params</span>
          <span class="spec-tag">${model.pricing} input</span>
        </div>
        <div class="model-metrics">
          <div><div class="model-metric-value">${model.latency}</div><div class="model-metric-label">Latency</div></div>
          <div><div class="model-metric-value">${model.successRate}</div><div class="model-metric-label">Success</div></div>
          <div><div class="model-metric-value">${model.monthlyReqs}</div><div class="model-metric-label">Monthly</div></div>
        </div>
      `;
      modelsGrid.appendChild(card);
    });
  }

  // 11. Top Agents Table
  const topAgentsTable = document.getElementById('topAgentsTable');
  function renderTopAgentsTable() {
    if (!topAgentsTable) return;
    topAgentsTable.innerHTML = '';
    agentsData.slice(0, 5).forEach(agent => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><div style="display:flex;align-items:center;gap:8px"><span>${agent.icon}</span><span style="font-weight:600">${agent.name}</span></div></td>
        <td>${agent.type}</td>
        <td>${agent.tasks}</td>
        <td>0.${Math.floor(Math.random()*9)+1}s</td>
        <td><span class="status-badge active">${agent.accuracy}</span></td>
        <td>${Math.floor(Math.random()*500)+100}K</td>
        <td>$${(Math.random()*50).toFixed(2)}</td>
        <td><span style="color:#10b981">↑ ${(Math.random()*5).toFixed(1)}%</span></td>
      `;
      topAgentsTable.appendChild(tr);
    });
  }

  // 8. Workflow Builder (Simple implementation)
  const workflowCanvas = document.getElementById('workflowCanvas');
  const workflowSvg = document.getElementById('workflowSvg');
  let workflowNodes = [];
  let isDragging = false;
  let dragNode = null;
  let dragOffset = { x: 0, y: 0 };

  window.addWorkflowNode = function(type) {
    const config = {
      'input': { color: '#10b981', label: 'Data Input' },
      'llm': { color: '#7c3aed', label: 'LLM Agent' },
      'tool': { color: '#00d4ff', label: 'Tool Node' },
      'condition': { color: '#f59e0b', label: 'Conditional' },
      'output': { color: '#f43f5e', label: 'Output' },
      'memory': { color: '#00d4ff', label: 'Memory Store' },
      'api': { color: '#10b981', label: 'API Endpoint' }
    };
    
    const nodeConf = config[type];
    const node = document.createElement('div');
    node.className = 'workflow-node';
    // Position staggered
    const offset = workflowNodes.length * 20;
    node.style.left = (100 + offset) + 'px';
    node.style.top = (100 + offset) + 'px';
    
    node.innerHTML = `
      <div class="workflow-node-header" style="color:${nodeConf.color}">
        <div style="width:10px;height:10px;border-radius:50%;background:${nodeConf.color}"></div>
        ${nodeConf.label}
      </div>
      <div class="workflow-node-type">${type.toUpperCase()}</div>
      ${type !== 'input' ? '<div class="node-port input"></div>' : ''}
      ${type !== 'output' ? '<div class="node-port output"></div>' : ''}
    `;
    
    // Drag events
    node.addEventListener('mousedown', (e) => {
      if (e.target.classList.contains('node-port')) return;
      isDragging = true;
      dragNode = node;
      const rect = node.getBoundingClientRect();
      const parentRect = workflowCanvas.getBoundingClientRect();
      dragOffset = {
        x: e.clientX - (rect.left - parentRect.left),
        y: e.clientY - (rect.top - parentRect.top)
      };
      
      // visual select
      document.querySelectorAll('.workflow-node').forEach(n => n.classList.remove('selected'));
      node.classList.add('selected');
    });
    
    workflowCanvas.appendChild(node);
    workflowNodes.push({ element: node, id: workflowNodes.length });
  };

  if (workflowCanvas) {
    workflowCanvas.addEventListener('mousemove', (e) => {
      if (!isDragging || !dragNode) return;
      const rect = workflowCanvas.getBoundingClientRect();
      let x = e.clientX - rect.left - dragOffset.x;
      let y = e.clientY - rect.top - dragOffset.y;
      
      // bounds
      x = Math.max(0, Math.min(x, rect.width - dragNode.offsetWidth));
      y = Math.max(0, Math.min(y, rect.height - dragNode.offsetHeight));
      
      dragNode.style.left = x + 'px';
      dragNode.style.top = y + 'px';
      drawConnections();
    });
    
    window.addEventListener('mouseup', () => {
      isDragging = false;
      dragNode = null;
    });
  }

  function drawConnections() {
    if (!workflowSvg) return;
    workflowSvg.innerHTML = '';
    // Simple demo connections for pre-populated nodes
    if (workflowNodes.length >= 5) {
      const connections = [
        [0, 1], [0, 2], [1, 3], [2, 3], [3, 4]
      ];
      
      connections.forEach(([from, to]) => {
        if (!workflowNodes[from] || !workflowNodes[to]) return;
        const fromEl = workflowNodes[from].element;
        const toEl = workflowNodes[to].element;
        
        const fromRect = { left: parseInt(fromEl.style.left), top: parseInt(fromEl.style.top), width: fromEl.offsetWidth, height: fromEl.offsetHeight };
        const toRect = { left: parseInt(toEl.style.left), top: parseInt(toEl.style.top), width: toEl.offsetWidth, height: toEl.offsetHeight };
        
        const x1 = fromRect.left + fromRect.width;
        const y1 = fromRect.top + fromRect.height / 2;
        const x2 = toRect.left;
        const y2 = toRect.top + toRect.height / 2;
        
        const cp = Math.max(Math.abs(x2 - x1) / 2, 50);
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', `M ${x1} ${y1} C ${x1 + cp} ${y1}, ${x2 - cp} ${y2}, ${x2} ${y2}`);
        path.setAttribute('stroke', 'rgba(0,212,255,0.4)');
        path.setAttribute('stroke-width', '2');
        path.setAttribute('fill', 'none');
        workflowSvg.appendChild(path);
      });
    }
  }

  window.resetWorkflow = function() {
    workflowNodes.forEach(n => n.element.remove());
    workflowNodes = [];
    if (workflowSvg) workflowSvg.innerHTML = '';
  };

  // Prepopulate workflow
  if (workflowCanvas) {
    addWorkflowNode('input');
    addWorkflowNode('llm');
    addWorkflowNode('tool');
    addWorkflowNode('condition');
    addWorkflowNode('output');
    
    workflowNodes[0].element.style.left = '60px'; workflowNodes[0].element.style.top = '180px';
    workflowNodes[1].element.style.left = '320px'; workflowNodes[1].element.style.top = '100px';
    workflowNodes[2].element.style.left = '320px'; workflowNodes[2].element.style.top = '280px';
    workflowNodes[3].element.style.left = '560px'; workflowNodes[3].element.style.top = '180px';
    workflowNodes[4].element.style.left = '780px'; workflowNodes[4].element.style.top = '180px';
    
    // allow layout calc
    setTimeout(drawConnections, 100);
  }

  // 9. Prompt Studio
  const runBtn = document.getElementById('runPromptBtn');
  const promptStatus = document.getElementById('promptStatus');
  const promptOutput = document.getElementById('promptOutput');
  const promptTextarea = document.getElementById('promptTextarea');
  
  if (runBtn) {
    runBtn.addEventListener('click', async () => {
      promptStatus.style.display = 'block';
      promptOutput.innerHTML = '';
      
      const template = promptTextarea.value;
      
      // Extract variables from UI (simplified)
      const variables = {};
      document.querySelectorAll('.prompt-sidebar-panel input[data-var], .prompt-sidebar-panel textarea[data-var]').forEach(el => {
        variables[el.getAttribute('data-var')] = el.value;
      });

      try {
        const res = await fetch('/api/prompt/execute', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ template, variables })
        });
        
        const data = await res.json();
        const responseText = data.response;
        
        let i = 0;
        function typeChar() {
          if (i < responseText.length) {
            promptOutput.innerHTML += responseText.charAt(i) === '\n' ? '<br>' : responseText.charAt(i);
            i++;
            setTimeout(typeChar, 20);
          } else {
            promptStatus.style.display = 'none';
          }
        }
        typeChar();
      } catch (error) {
        console.error("Error executing prompt:", error);
        promptOutput.innerHTML = '<span style="color:#f43f5e">Error connecting to the backend. Is the FastAPI server running?</span>';
        promptStatus.style.display = 'none';
      }
    });
  }

  window.loadTemplate = function(type) {
    const templates = {
      'cot': "You are an expert logical reasoning agent.\n\nTask: {{user_input}}\n\nPlease think step-by-step. First outline your reasoning, then provide the final answer.\n\nReasoning:\n1. ...",
      'rag': "Use the following context to answer the user's query.\n\nContext:\n{{retrieved_context}}\n\nQuery:\n{{user_input}}\n\nIf the context does not contain the answer, say 'I don't have enough information'.",
      'react': "You run in a loop of Thought, Action, PAUSE, Observation.\nAt the end of the loop you output an Answer.\n\nUse this tool: Search [query]\n\nExample:\nThought: I need to find the capital of France.\nAction: Search [Capital of France]\nPAUSE\n\nYour turn:\n{{user_input}}",
      'eval': "You are an impartial judge evaluating an AI response.\n\nInput Prompt:\n{{prompt}}\n\nAI Response:\n{{response}}\n\nScore the response from 1-10 on:\n- Accuracy\n- Clarity\n- Tone\n\nProvide a justification for your scores."
    };
    if (promptTextarea && templates[type]) {
      promptTextarea.value = templates[type];
      showToast('Template loaded', 'info');
    }
  };

  // 10. Logs
  const logConsole = document.getElementById('logConsole');
  let logInterval;
  let autoScroll = true;

  const logMessages = [
    { level: 'info', msg: 'Agent Scheduler: Scaling up Sentinel workers to 4.' },
    { level: 'warn', msg: 'API Gateway: Rate limit nearing threshold for tenant xyz-123.' },
    { level: 'success', msg: 'Model Registry: Deployed gemini-2.5-pro successfully to cluster-A.' },
    { level: 'info', msg: 'Nexus Pipeline: Processed batch 4920 - 10,000 records.' },
    { level: 'error', msg: 'Prism: Connection timeout to vector DB at 10.4.2.19.' },
    { level: 'info', msg: 'Memory Store: Garbage collection reclaimed 1.2GB.' }
  ];

  function addLog() {
    if (!logConsole) return;
    const log = logMessages[Math.floor(Math.random() * logMessages.length)];
    const time = new Date().toLocaleTimeString('en-US', { hour12: false });
    
    const div = document.createElement('div');
    div.className = 'log-entry';
    div.innerHTML = `
      <span class="log-time">[${time}]</span>
      <span class="log-level ${log.level}">${log.level}</span>
      <span class="log-message">${log.msg}</span>
    `;
    logConsole.appendChild(div);
    
    if (logConsole.children.length > 100) {
      logConsole.removeChild(logConsole.firstChild);
    }
    
    if (autoScroll) {
      logConsole.scrollTop = logConsole.scrollHeight;
    }
  }

  if (logConsole) {
    logInterval = setInterval(addLog, 2500);
    for(let i=0; i<5; i++) addLog(); // initial logs
  }

  window.clearLogs = function() {
    if (logConsole) logConsole.innerHTML = '';
  };

  const autoScrollBtn = document.getElementById('toggleAutoScroll');
  if (autoScrollBtn) {
    autoScrollBtn.addEventListener('click', () => {
      autoScroll = !autoScroll;
      autoScrollBtn.textContent = `Auto-scroll: ${autoScroll ? 'ON' : 'OFF'}`;
    });
  }

  // 12. Modals
  window.openModal = function(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.add('active');
  };

  window.closeModal = function(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.remove('active');
  };

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('active');
      }
    });
  });

  // 13. Toast
  const toastContainer = document.getElementById('toastContainer');
  window.showToast = function(message, type = 'info') {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = message;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  };

  // 14. Tabs inside pages
  document.querySelectorAll('.tabs').forEach(tabGroup => {
    const items = tabGroup.querySelectorAll('.tab-item');
    items.forEach(item => {
      item.addEventListener('click', () => {
        items.forEach(t => t.classList.remove('active'));
        item.classList.add('active');
      });
    });
  });

  // 15. Create Agent integration
  window.createNewAgent = async function() {
    const modal = document.getElementById('createAgentModal');
    const nameInput = modal.querySelector('input[placeholder*="Research Analyst"]');
    const typeSelect = modal.querySelector('select');
    const modelSelect = modal.querySelectorAll('select')[1]; // Second select

    if (!nameInput.value) {
      showToast('Agent name is required', 'error');
      return;
    }

    try {
      const res = await fetch('/api/agents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: nameInput.value,
          type: typeSelect.value.replace(/[^a-zA-Z\s]/g, '').trim(), // Remove emojis
          model: modelSelect.value,
          status: 'active'
        })
      });
      
      if (res.ok) {
        showToast('Agent created successfully!', 'success');
        closeModal('createAgentModal');
        nameInput.value = ''; // Reset form
        fetchAgents(); // Refresh the grid
      }
    } catch(e) {
      showToast('Failed to create agent', 'error');
    }
  };

  // Init dashboard immediately
  animateCounters();
  fetchAgents();
  setTimeout(drawDashboardCharts, 100);

});
