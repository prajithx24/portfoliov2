/* global Chart */
// ── DATASET (representative sample of DOT Table 2 format) ────────
const RAW_DATA = [
  { rank:1,  origin:"New York, NY",      dest:"Los Angeles, CA",   passengers:3842, q1:218, q2:235, q3:261, q4:224, annual_fare:234, nsmiles:2451, year:2023 },
  { rank:2,  origin:"Los Angeles, CA",   dest:"San Francisco, CA", passengers:3710, q1:112, q2:118, q3:129, q4:115, annual_fare:118, nsmiles:337,  year:2023 },
  { rank:3,  origin:"New York, NY",      dest:"Miami, FL",         passengers:3521, q1:198, q2:205, q3:219, q4:202, annual_fare:206, nsmiles:1258, year:2023 },
  { rank:4,  origin:"Chicago, IL",       dest:"New York, NY",      passengers:3190, q1:185, q2:192, q3:208, q4:188, annual_fare:193, nsmiles:714,  year:2023 },
  { rank:5,  origin:"Los Angeles, CA",   dest:"Las Vegas, NV",     passengers:3085, q1:88,  q2:96,  q3:108, q4:91,  annual_fare:96,  nsmiles:236,  year:2023 },
  { rank:6,  origin:"Atlanta, GA",       dest:"New York, NY",      passengers:2980, q1:172, q2:179, q3:194, q4:175, annual_fare:180, nsmiles:865,  year:2023 },
  { rank:7,  origin:"Dallas, TX",        dest:"Los Angeles, CA",   passengers:2875, q1:159, q2:168, q3:182, q4:163, annual_fare:168, nsmiles:1235, year:2023 },
  { rank:8,  origin:"Chicago, IL",       dest:"Los Angeles, CA",   passengers:2742, q1:195, q2:204, q3:218, q4:198, annual_fare:204, nsmiles:1745, year:2023 },
  { rank:9,  origin:"New York, NY",      dest:"Chicago, IL",       passengers:2680, q1:178, q2:186, q3:200, q4:181, annual_fare:186, nsmiles:714,  year:2023 },
  { rank:10, origin:"Seattle, WA",       dest:"Los Angeles, CA",   passengers:2598, q1:148, q2:155, q3:169, q4:151, annual_fare:156, nsmiles:954,  year:2023 },
  { rank:11, origin:"Boston, MA",        dest:"New York, NY",      passengers:2510, q1:98,  q2:105, q3:118, q4:101, annual_fare:106, nsmiles:187,  year:2023 },
  { rank:12, origin:"Denver, CO",        dest:"Los Angeles, CA",   passengers:2430, q1:142, q2:150, q3:163, q4:145, annual_fare:150, nsmiles:862,  year:2023 },
  { rank:13, origin:"Phoenix, AZ",       dest:"Los Angeles, CA",   passengers:2380, q1:92,  q2:100, q3:112, q4:95,  annual_fare:100, nsmiles:370,  year:2023 },
  { rank:14, origin:"San Francisco, CA", dest:"New York, NY",      passengers:2290, q1:285, q2:298, q3:312, q4:289, annual_fare:296, nsmiles:2586, year:2023 },
  { rank:15, origin:"Miami, FL",         dest:"Los Angeles, CA",   passengers:2210, q1:258, q2:271, q3:285, q4:262, annual_fare:269, nsmiles:2757, year:2023 },
  { rank:16, origin:"Houston, TX",       dest:"New York, NY",      passengers:2150, q1:218, q2:226, q3:241, q4:221, annual_fare:227, nsmiles:1420, year:2023 },
  { rank:17, origin:"Washington, DC",    dest:"New York, NY",      passengers:2090, q1:115, q2:122, q3:136, q4:118, annual_fare:123, nsmiles:228,  year:2023 },
  { rank:18, origin:"Las Vegas, NV",     dest:"New York, NY",      passengers:1980, q1:228, q2:238, q3:252, q4:232, annual_fare:238, nsmiles:2246, year:2023 },
  { rank:19, origin:"Dallas, TX",        dest:"Chicago, IL",       passengers:1930, q1:145, q2:153, q3:166, q4:148, annual_fare:153, nsmiles:803,  year:2023 },
  { rank:20, origin:"New York, NY",      dest:"Seattle, WA",       passengers:1880, q1:298, q2:312, q3:328, q4:302, annual_fare:310, nsmiles:2408, year:2023 },
  { rank:21, origin:"Atlanta, GA",       dest:"Los Angeles, CA",   passengers:1840, q1:235, q2:244, q3:258, q4:238, annual_fare:244, nsmiles:1946, year:2023 },
  { rank:22, origin:"Chicago, IL",       dest:"Miami, FL",         passengers:1790, q1:205, q2:214, q3:228, q4:208, annual_fare:214, nsmiles:1197, year:2023 },
  { rank:23, origin:"Phoenix, AZ",       dest:"New York, NY",      passengers:1750, q1:255, q2:265, q3:279, q4:258, annual_fare:264, nsmiles:2402, year:2023 },
  { rank:24, origin:"Denver, CO",        dest:"New York, NY",      passengers:1710, q1:228, q2:238, q3:252, q4:231, annual_fare:237, nsmiles:1771, year:2023 },
  { rank:25, origin:"Seattle, WA",       dest:"New York, NY",      passengers:1670, q1:288, q2:298, q3:315, q4:292, annual_fare:298, nsmiles:2408, year:2023 },
  // 2022 data
  { rank:1,  origin:"New York, NY",      dest:"Los Angeles, CA",   passengers:3620, q1:202, q2:218, q3:244, q4:210, annual_fare:219, nsmiles:2451, year:2022 },
  { rank:2,  origin:"Los Angeles, CA",   dest:"San Francisco, CA", passengers:3480, q1:98,  q2:105, q3:116, q4:102, annual_fare:105, nsmiles:337,  year:2022 },
  { rank:3,  origin:"New York, NY",      dest:"Miami, FL",         passengers:3310, q1:178, q2:186, q3:201, q4:183, annual_fare:187, nsmiles:1258, year:2022 },
  { rank:4,  origin:"Chicago, IL",       dest:"New York, NY",      passengers:2980, q1:165, q2:174, q3:189, q4:168, annual_fare:174, nsmiles:714,  year:2022 },
  { rank:5,  origin:"Los Angeles, CA",   dest:"Las Vegas, NV",     passengers:2920, q1:78,  q2:86,  q3:98,  q4:82,  annual_fare:86,  nsmiles:236,  year:2022 },
  { rank:6,  origin:"San Francisco, CA", dest:"New York, NY",      passengers:2180, q1:262, q2:274, q3:290, q4:266, annual_fare:273, nsmiles:2586, year:2022 },
  { rank:7,  origin:"Atlanta, GA",       dest:"New York, NY",      passengers:2760, q1:155, q2:163, q3:178, q4:159, annual_fare:164, nsmiles:865,  year:2022 },
  // 2021 data
  { rank:1,  origin:"New York, NY",      dest:"Los Angeles, CA",   passengers:2890, q1:175, q2:192, q3:218, q4:182, annual_fare:192, nsmiles:2451, year:2021 },
  { rank:2,  origin:"Los Angeles, CA",   dest:"San Francisco, CA", passengers:2640, q1:82,  q2:90,  q3:102, q4:87,  annual_fare:90,  nsmiles:337,  year:2021 },
  { rank:3,  origin:"New York, NY",      dest:"Miami, FL",         passengers:2510, q1:148, q2:158, q3:172, q4:153, annual_fare:158, nsmiles:1258, year:2021 },
  { rank:4,  origin:"Chicago, IL",       dest:"New York, NY",      passengers:2280, q1:138, q2:148, q3:162, q4:141, annual_fare:147, nsmiles:714,  year:2021 },
  { rank:5,  origin:"San Francisco, CA", dest:"New York, NY",      passengers:1840, q1:240, q2:252, q3:268, q4:244, annual_fare:251, nsmiles:2586, year:2021 },
];

// derive fare_per_mile
RAW_DATA.forEach(d => {
  d.fare_per_mile = +(d.annual_fare / d.nsmiles * 100).toFixed(2);
});

// ── STATE ────────────────────────────────────────────────────────
let filtered = [...RAW_DATA];
let sortCol = 'rank';
let sortDir = 1;
let currentPage = 1;
const PAGE_SIZE = 10;
let barChartInst, histChartInst, lineChartInst;
let highlightedRank = null;
const recordKey = record => `${record.year}-${record.rank}`;

// ── CHART DEFAULTS ───────────────────────────────────────────────
Chart.defaults.color = '#55556a';
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.font.size = 11;

// ── INIT FILTERS ─────────────────────────────────────────────────
function initFilters() {
  const years = [...new Set(RAW_DATA.map(d => d.year))].sort((a,b)=>b-a);
  const sel = document.getElementById('yearFilter');
  sel.innerHTML = '<option value="all">All Years</option>' +
    years.map(y => `<option value="${y}">${y}</option>`).join('');
}

// ── APPLY FILTERS ─────────────────────────────────────────────────
function applyFilters() {
  const year = document.getElementById('yearFilter').value;
  const maxFare = +document.getElementById('fareRange').value;
  const dist = document.getElementById('distanceFilter').value;
  const search = document.getElementById('tableSearch').value.toLowerCase().trim();

  filtered = RAW_DATA.filter(d => {
    if (year !== 'all' && d.year !== +year) return false;
    if (d.annual_fare > maxFare) return false;
    if (dist === 'short' && d.nsmiles >= 500) return false;
    if (dist === 'mid'   && (d.nsmiles < 500 || d.nsmiles > 1500)) return false;
    if (dist === 'long'  && d.nsmiles <= 1500) return false;
    if (search && !`${d.origin} ${d.dest}`.toLowerCase().includes(search)) return false;
    return true;
  });

  // re-sort
  filtered.sort((a,b) => sortDir * (a[sortCol] > b[sortCol] ? 1 : -1));

  currentPage = 1;
  updateAll();
}

// ── UPDATE ALL ────────────────────────────────────────────────────
function updateAll() {
  updateKPIs();
  updateBarChart();
  updateHistChart();
  updateLineChart();
  renderTable();
  renderMap();
}

// ── KPI ───────────────────────────────────────────────────────────
function updateKPIs() {
  const fares = filtered.map(d => d.annual_fare);
  const maxFare = Math.max(...fares);
  const minFare = Math.min(...fares);
  const avgFare = fares.length ? (fares.reduce((s,v)=>s+v,0)/fares.length).toFixed(0) : 0;
  const maxRoute = filtered.find(d => d.annual_fare === maxFare);
  const minRoute = filtered.find(d => d.annual_fare === minFare);

  document.getElementById('kpiRoutes').textContent = RAW_DATA.length.toLocaleString();
  document.getElementById('kpiRouteDelta').textContent = `${filtered.length} visible after filters`;
  document.getElementById('kpiAvgFare').textContent = fares.length ? `$${avgFare}` : '—';
  document.getElementById('kpiFareDelta').textContent = 'Unweighted sample average';
  document.getElementById('kpiMaxFare').textContent = fares.length ? `$${maxFare}` : '—';
  document.getElementById('kpiMaxRoute').textContent = maxRoute ? `${maxRoute.origin} → ${maxRoute.dest}` : '—';
  document.getElementById('kpiMinFare').textContent = fares.length ? `$${minFare}` : '—';
  document.getElementById('kpiMinRoute').textContent = minRoute ? `${minRoute.origin} → ${minRoute.dest}` : '—';
}

// ── BAR CHART ─────────────────────────────────────────────────────
function updateBarChart() {
  const top20 = [...filtered].sort((a,b)=>b.annual_fare - a.annual_fare).slice(0,20);
  const labels = top20.map(d => {
    const o = d.origin.split(',')[0];
    const de = d.dest.split(',')[0];
    return `${o}→${de}`;
  });
  const values = top20.map(d => d.annual_fare);
  const highlights = top20.map(d =>
    recordKey(d) === highlightedRank ? 'rgba(129,140,248,0.9)' : 'rgba(99,102,241,0.6)'
  );

  if (barChartInst) barChartInst.destroy();
  barChartInst = new Chart(document.getElementById('barChart'), {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: highlights,
        borderRadius: 6,
        borderSkipped: false,
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ` $${ctx.parsed.x} avg fare`,
          }
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: { callback: v => `$${v}` }
        },
        y: {
          grid: { display: false },
          ticks: { font: { size: 10 } }
        }
      },
      onClick: (e, els) => {
        if (els.length) {
          const item = top20[els[0].index];
          highlightedRank = recordKey(item);
          scrollToRow(recordKey(item));
          updateBarChart();
        }
      }
    }
  });
}

// ── HISTOGRAM ─────────────────────────────────────────────────────
function updateHistChart() {
  const buckets = {};
  const step = 50;
  filtered.forEach(d => {
    const b = Math.floor(d.annual_fare / step) * step;
    buckets[b] = (buckets[b] || 0) + 1;
  });
  const keys = Object.keys(buckets).map(Number).sort((a,b)=>a-b);
  const labels = keys.map(k => `$${k}–${k+step}`);
  const values = keys.map(k => buckets[k]);

  if (histChartInst) histChartInst.destroy();
  histChartInst = new Chart(document.getElementById('histChart'), {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: 'rgba(99,102,241,0.55)',
        borderColor: 'rgba(99,102,241,0.9)',
        borderWidth: 1,
        borderRadius: 4,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { font:{ size:9 } } },
        y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { precision:0 } }
      }
    }
  });
}

// ── LINE CHART ────────────────────────────────────────────────────
function updateLineChart() {
  const years = [...new Set(RAW_DATA.map(d=>d.year))].sort();
  const avgs = years.map(y => {
    const rows = RAW_DATA.filter(d=>d.year===y);
    return +(rows.reduce((s,d)=>s+d.annual_fare,0)/rows.length).toFixed(0);
  });

  if (lineChartInst) lineChartInst.destroy();
  lineChartInst = new Chart(document.getElementById('lineChart'), {
    type: 'line',
    data: {
      labels: years,
      datasets: [{
        data: avgs,
        borderColor: '#6366f1',
        pointBackgroundColor: '#6366f1',
        pointHoverBackgroundColor: '#818cf8',
        pointRadius: 5,
        pointHoverRadius: 7,
        tension: 0.4,
        fill: false
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: ctx => ` $${ctx.parsed.y} avg fare` } }
      },
      scales: {
        x: { grid: { color:'rgba(255,255,255,0.04)' } },
        y: {
          grid: { color:'rgba(255,255,255,0.04)' },
          ticks: { callback: v=>`$${v}` }
        }
      }
    }
  });
}

// ── TABLE ─────────────────────────────────────────────────────────
function renderTable() {
  const tbody = document.getElementById('tableBody');
  const total = filtered.length;
  const totalPages = Math.ceil(total / PAGE_SIZE);
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageData = filtered.slice(start, start + PAGE_SIZE);

  const fares = filtered.map(d=>d.annual_fare);
  const maxF = Math.max(...fares);
  const minF = Math.min(...fares);

  tbody.innerHTML = pageData.map(d => {
    const isMax = d.annual_fare === maxF;
    const isMin = d.annual_fare === minF;
    const fareClass = isMax ? 'fare-pill fare-high' : isMin ? 'fare-pill fare-low' : 'fare-pill';
    const highlighted = recordKey(d) === highlightedRank ? 'highlighted' : '';
    return `
      <tr class="${highlighted}" data-rank="${recordKey(d)}">
        <td>${d.rank}</td>
        <td class="city">${d.origin}</td>
        <td class="city">${d.dest}</td>
        <td>${d.passengers.toLocaleString()}</td>
        <td>$${d.q1}</td>
        <td>$${d.q2}</td>
        <td>$${d.q3}</td>
        <td>$${d.q4}</td>
        <td><span class="${fareClass}">$${d.annual_fare}</span></td>
        <td>${d.nsmiles.toLocaleString()}</td>
        <td>${d.fare_per_mile}</td>
        <td>${d.year}</td>
      </tr>`;
  }).join('');

  // row click → highlight bar
  tbody.querySelectorAll('tr').forEach(tr => {
    tr.addEventListener('click', () => {
      highlightedRank = tr.dataset.rank;
      updateBarChart();
      renderTable();
    });
  });

  // pagination info
  document.getElementById('pageInfo').textContent =
    total ? `Showing ${start+1}–${Math.min(start+PAGE_SIZE,total)} of ${total} records` : 'No records match these filters';

  // pagination buttons
  const btns = document.getElementById('pageBtns');
  btns.innerHTML = '';
  const addBtn = (label, pg, active=false) => {
    const b = document.createElement('button');
    b.className = 'page-btn' + (active ? ' active' : '');
    b.textContent = label;
    b.addEventListener('click', () => { currentPage = pg; renderTable(); });
    btns.appendChild(b);
  };
  if (currentPage > 1) addBtn('‹', currentPage-1);
  for (let p=1; p<=totalPages; p++) {
    if (p===1||p===totalPages||Math.abs(p-currentPage)<=1) addBtn(p, p, p===currentPage);
    else if (Math.abs(p-currentPage)===2) {
      const dots = document.createElement('span');
      dots.className='page-btn'; dots.textContent='…'; dots.style.cursor='default';
      btns.appendChild(dots);
    }
  }
  if (currentPage < totalPages) addBtn('›', currentPage+1);
}

function scrollToRow(rank) {
  const found = filtered.findIndex(d=>recordKey(d)===rank);
  if (found === -1) return;
  currentPage = Math.floor(found / PAGE_SIZE) + 1;
  renderTable();
  setTimeout(() => {
    const row = document.querySelector(`tr[data-rank="${rank}"]`);
    if (row) row.scrollIntoView({ behavior:'smooth', block:'center' });
  }, 50);
}

// ── SORT ──────────────────────────────────────────────────────────
document.getElementById('dataTable').querySelector('thead').addEventListener('click', e => {
  const th = e.target.closest('th');
  if (!th) return;
  const col = th.dataset.col;
  if (sortCol === col) sortDir *= -1;
  else { sortCol = col; sortDir = 1; }
  document.querySelectorAll('thead th').forEach(t => t.classList.remove('active-sort'));
  th.classList.add('active-sort');
  th.querySelector('.sort-icon').textContent = sortDir===1 ? '↑' : '↓';
  filtered.sort((a,b) => sortDir*(a[col]>b[col]?1:-1));
  currentPage = 1;
  renderTable();
});

// ── CSV EXPORT ────────────────────────────────────────────────────
document.getElementById('exportBtn').addEventListener('click', () => {
  const headers = ['Rank','Origin','Destination','Passengers(k)','Q1','Q2','Q3','Q4','AnnualAvgFare','Distance(mi)','FarePerMile(c)','Year'];
  const rows = filtered.map(d=>[d.rank,`"${d.origin}"`,`"${d.dest}"`,d.passengers,d.q1,d.q2,d.q3,d.q4,d.annual_fare,d.nsmiles,d.fare_per_mile,d.year]);
  const csv = [headers, ...rows].map(r=>r.join(',')).join('\n');
  const blob = new Blob([csv], {type:'text/csv'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href=url; a.download='airfare_illustrative_sample.csv'; a.click();
  URL.revokeObjectURL(url);
});

// ── SVG MAP ───────────────────────────────────────────────────────
// Simplified US state paths + hardcoded city coordinates for demo
const CITY_COORDS = {
  "New York, NY":      [800, 135],
  "Los Angeles, CA":   [125, 290],
  "San Francisco, CA": [80,  200],
  "Chicago, IL":       [590, 150],
  "Miami, FL":         [680, 380],
  "Dallas, TX":        [490, 320],
  "Atlanta, GA":       [650, 300],
  "Seattle, WA":       [120, 90],
  "Boston, MA":        [830, 120],
  "Denver, CO":        [380, 210],
  "Phoenix, AZ":       [250, 310],
  "Houston, TX":       [500, 360],
  "Washington, DC":    [770, 175],
  "Las Vegas, NV":     [190, 265],
};

function renderMap() {
  const svg = document.getElementById('routeMap');
  svg.innerHTML = '';

  // — simple US outline rectangle as background (simplified)
  const bg = document.createElementNS('http://www.w3.org/2000/svg','rect');
  bg.setAttribute('x',0); bg.setAttribute('y',0);
  bg.setAttribute('width',960); bg.setAttribute('height',560);
  bg.setAttribute('fill','#0e0e1a');
  svg.appendChild(bg);

  // — draw a simplified continental US polygon
  const usPath = document.createElementNS('http://www.w3.org/2000/svg','path');
  usPath.setAttribute('d',
    'M 70 80 L 160 55 L 200 65 L 280 55 L 350 70 L 420 60 L 500 70 L 560 60 L 580 75 ' +
    'L 700 80 L 760 70 L 830 90 L 870 130 L 880 170 L 850 200 L 860 240 L 840 280 ' +
    'L 800 310 L 780 350 L 740 380 L 700 410 L 660 420 L 620 400 L 580 410 L 540 430 ' +
    'L 500 440 L 460 420 L 420 430 L 380 410 L 340 420 L 300 400 L 260 380 L 230 360 ' +
    'L 200 380 L 170 360 L 150 330 L 130 310 L 110 280 L 90 250 L 70 220 L 60 180 L 70 140 Z'
  );
  usPath.setAttribute('fill','#10101e');
  usPath.setAttribute('stroke','#1e1e30');
  usPath.setAttribute('stroke-width','1');
  svg.appendChild(usPath);

  // — draw arcs for top 10 routes by passengers
  const top10 = [...filtered].sort((a,b)=>b.passengers-a.passengers).slice(0,10);
  const maxPax = Math.max(...top10.map(d=>d.passengers));

  top10.forEach((d, i) => {
    const o = CITY_COORDS[d.origin];
    const de = CITY_COORDS[d.dest];
    if (!o || !de) return;

    const opacity = 0.3 + 0.7*(d.passengers/maxPax);
    const mx = (o[0]+de[0])/2;
    const my = Math.min(o[1],de[1]) - 60 - i*5;

    const path = document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d', `M ${o[0]} ${o[1]} Q ${mx} ${my} ${de[0]} ${de[1]}`);
    path.setAttribute('class','map-arc');
    path.setAttribute('opacity', opacity);
    path.setAttribute('stroke-width', 0.8+1.5*(d.passengers/maxPax));

    const title = document.createElementNS('http://www.w3.org/2000/svg','title');
    title.textContent = `${d.origin} → ${d.dest} · ${d.passengers.toLocaleString()}k pax · $${d.annual_fare}`;
    path.appendChild(title);
    svg.appendChild(path);
  });

  // — city dots
  const cities = new Set();
  top10.forEach(d => { cities.add(d.origin); cities.add(d.dest); });
  cities.forEach(city => {
    const c = CITY_COORDS[city];
    if (!c) return;
    const g = document.createElementNS('http://www.w3.org/2000/svg','g');

    const circle = document.createElementNS('http://www.w3.org/2000/svg','circle');
    circle.setAttribute('cx',c[0]); circle.setAttribute('cy',c[1]); circle.setAttribute('r',4);
    circle.setAttribute('fill','#6366f1'); circle.setAttribute('stroke','#0e0e1a'); circle.setAttribute('stroke-width','1.5');

    const label = document.createElementNS('http://www.w3.org/2000/svg','text');
    label.setAttribute('x',c[0]+7); label.setAttribute('y',c[1]+4);
    label.setAttribute('font-size','8'); label.setAttribute('fill','#8888aa');
    label.setAttribute('font-family','Inter,sans-serif');
    label.textContent = city.split(',')[0];

    g.appendChild(circle); g.appendChild(label);
    svg.appendChild(g);
  });

  // legend
  const legend = document.createElementNS('http://www.w3.org/2000/svg','text');
  legend.setAttribute('x',12); legend.setAttribute('y', 530);
  legend.setAttribute('font-size','9'); legend.setAttribute('fill','#55556a');
  legend.setAttribute('font-family','Inter,sans-serif');
  legend.textContent = 'Arc thickness & opacity = relative passenger volume · Hover arc for route detail';
  svg.appendChild(legend);
}

// ── WIRE UP FILTERS ───────────────────────────────────────────────
document.getElementById('yearFilter').addEventListener('change', applyFilters);
document.getElementById('distanceFilter').addEventListener('change', applyFilters);
document.getElementById('fareRange').addEventListener('input', function() {
  document.getElementById('fareRangeLabel').textContent = `$${this.value}`;
  applyFilters();
});
document.getElementById('tableSearch').addEventListener('input', applyFilters);

// ── BOOT ──────────────────────────────────────────────────────────
initFilters();
applyFilters();
