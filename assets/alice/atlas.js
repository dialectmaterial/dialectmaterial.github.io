(() => {
  'use strict';

  const root = document.getElementById('alice-atlas');
  if (!root) return;
  const byId = id => document.getElementById(id);
  const all = selector => [...root.querySelectorAll(selector)];
  const write = (id, value) => { byId(id).textContent = value; };
  const entry = (badge, title, desc, specs, tip) => ({ badge, title, desc, specs, tip });

  const queues = {
    'gpu-short': '23 nodes · 4 h maximum',
    'cpu-short': '48 nodes · 4 h maximum',
    interactive: '3 nodes · 8 h maximum',
    testing: '3 nodes · 30 min maximum'
  };

  const INSPECT_DATA = {
    electra: entry('Client', 'Electra · Example workstation',
      'A local desktop for writing scripts, testing a small input and viewing results.',
      { CPU: 'Ryzen 7 9800X3D · 8 cores', GPU: 'RTX 5090', Memory: '64 GB', Storage: '2 TB NVMe' },
      'Try a small run locally before submitting a batch of experiments.'),
    ood: entry('Access', 'Open OnDemand',
      'The web portal lets you start an interactive application on cluster resources.',
      { Interface: 'Browser over HTTPS', Examples: 'JupyterLab, RStudio', Scheduler: 'Slurm' },
      'Close the session when you finish to release its allocation.'),
    gateway: entry('Access', 'ALICE SSH gateway',
      'The gateway relays an SSH connection from your workstation to a login node.',
      { Client: 'OpenSSH', Route: 'ProxyJump via gateway', Destination: 'Login tier' },
      'Once connected, use the login shell to prepare your job.'),
    login: entry('Access', 'Four login nodes',
      'These shared machines provide a shell, access to files and a place to submit jobs.',
      { Model: 'Dell PowerEdge R7615', CPU: 'EPYC 9354P · 32 cores / 64 threads', RAM: '377 GB per node', GPU: 'NVIDIA L4', OS: 'RHEL 9.8' },
      'Request a compute allocation for sustained work.'),
    mgmt3: entry('Control', 'Slurm on the head node',
      'The scheduler matches job requests to available CPUs, memory and GPUs. Backfill can fit shorter jobs around higher-priority reservations.',
      { Controller: 'mgmt3', Scheduler: 'sched/backfill', Selection: 'select/cons_tres', Resources: 'CR_CPU_MEMORY', Management: 'TrinityX / OpenHPC' },
      'A realistic time limit helps the scheduler find a gap.'),
    compute_gpu: entry('Compute', 'GPU machines',
      'Four families combine CPUs with whole accelerators or individually schedulable GPU slices.',
      { Machines: '32', Cores: '2,400', 'Whole GPUs': '16 A100 · 32 L4 · 40 RTX 2080 Ti', 'MIG slices': '28 × 40 GB' },
      'Choose a device with enough memory for one copy of your workload.'),
    compute_cpu: entry('Compute', 'CPU and high-memory machines',
      'General-purpose machines cover most CPU jobs. Three larger machines hold datasets of several terabytes in memory.',
      { Machines: '36', Cores: '2,928', Families: '13 Zen 4 · 20 Skylake · 3 high-memory' },
      'Check peak memory on a small sample before sizing a large run.'),
    network: entry('Fabric', 'High-speed Ethernet fabric',
      'Compute and login machines reach shared storage over the private cluster network.',
      { Links: '100/200 GbE', Scope: 'Private cluster subnet', Storage: 'NFSv4 and BeeGFS' },
      'Link speed alone cannot predict how fast a job will read files.'),
    storage_home: entry('Storage', 'Shared home directory',
      'ZFS storage servers provide a persistent working directory across machines.',
      { Protocol: 'NFSv4', Home: '/zfsstore/user/$USER', Contents: 'Scripts, settings and small outputs' },
      'Keep a separate backup of important results.'),
    storage_beegfs: entry('Storage', 'Parallel scratch',
      'BeeGFS makes working datasets available to jobs across multiple compute nodes.',
      { Mount: '/data1', Scope: 'Shared', Retention: 'Subject to scratch policy' },
      'Move results to persistent storage before the retention period expires.'),
    storage_local: entry('Storage', 'Node-local scratch',
      'A local NVMe drive holds temporary files close to the process using them.',
      { Mount: '/scratchdata', Scope: 'One machine', Lifetime: 'Ephemeral' },
      'Copy outputs to shared storage while the job still has access to this node.'),
    storage_sw: entry('Software', 'Shared software',
      'Environment modules make installed tools available to a shell. EESSI distributes scientific software through CernVM-FS.',
      { Modules: 'Lmod', Filesystem: '/cvmfs', Personal: '~/.local/bin' },
      'Record the modules and versions used in each run.'),

    part_a100: entry('GPU family', 'A100 · 80 GB',
      'Five machines carry two A100s each. The other two carry three each.',
      { Machines: '7 · 448 cores', 'Per node': '64 cores · 252 GB RAM', GPUs: '16 × A100 80 GB', 'gpu-a100-80g': '6 nodes', 'gpu-short': '5 nodes' },
      'One machine is available only through gpu-short.'),
    part_mig: entry('GPU family', 'MIG · 40 GB',
      'Each node exposes four A100 slices. The two profiles have equal memory and different shares of compute capacity.',
      { Machines: '7 · 448 cores', 'Per node': '64 cores · 252 GB RAM', Profiles: '2 × 3g.40gb + 2 × 4g.40gb per node', 'gpu-mig-40g': '28 slices on 7 nodes', 'gpu-short': '5 nodes' },
      'Check the requested MIG profile as well as its memory capacity.'),
    part_l4: entry('GPU family', 'NVIDIA L4 · 24 GB',
      'Eight Zen 4 machines carry four L4 accelerators each. One belongs to both interactive and testing.',
      { Machines: '8 · 1,024 cores', 'Per node': '128 cores · 384 GB RAM', GPUs: '32 × L4 24 GB', 'gpu-l4-24g': '7 nodes', 'Short queues': '6 GPU · 7 CPU' },
      'A CPU allocation on a GPU machine does not itself reserve a GPU.'),
    part_2080: entry('GPU family', 'RTX 2080 Ti · 11 GB',
      'Ten machines each carry four GPUs. One machine participates in interactive sessions.',
      { Machines: '10 · 480 cores', 'Per node': '48 cores · 380 GB RAM', GPUs: '40 × RTX 2080 Ti 11 GB', 'gpu-2080ti-11g': '10 nodes', 'Short queues': '7 GPU · 5 CPU' },
      'Each GPU has its own memory. Four devices do not automatically form a single memory pool.'),
    part_zen4: entry('CPU family', 'Zen 4',
      'All thirteen machines accept short CPU jobs. The testing machine sits outside the main Zen 4 partition.',
      { Machines: '13 · 1,664 cores', 'Per node': '128 cores · 384 GB RAM', 'cpu-zen4': '12 nodes · 1,536 cores', 'cpu-short': '13 nodes', testing: '1 node' },
      'Match the thread count in your program to the CPUs you request.'),
    part_skylake: entry('CPU family', 'Xeon Skylake',
      'All twenty machines accept short CPU jobs. One also handles interactive sessions.',
      { Machines: '20 · 960 cores', 'Per node': '48 cores · 380 GB RAM', 'cpu-skylake': '19 nodes · 912 cores', 'cpu-short': '20 nodes', testing: '1 node' },
      'Compare how long the same workload takes with several CPU counts.'),
    part_mem: entry('CPU family', 'High-memory machines',
      'Three machines provide about 8.3 TB of RAM in total. The largest belongs to cpu-short alone.',
      { Machines: '3 · 304 cores', mem: '48 cores / 2.0 TB and 128 cores / 2.3 TB', 'mem limit': '14 days', 'cpu-short': 'All three, including 128 cores / 4.0 TB' },
      'Check both the memory requirement and the time limit when choosing a queue.'),
    part_overlays: entry('Slurm', 'Overlapping queues',
      'A partition groups machines under a scheduling policy. Several partitions can draw on the same hardware.',
      queues, 'Select a queue to see exactly which machines belong to it.'),

    step1: entry('Job · 01', 'Submit the request',
      'A batch script describes the work and the resources it needs. Slurm returns a job identifier.',
      { Command: 'sbatch', Partition: 'gpu-a100-80g', Request: '1 A100 · 16 CPUs · 64 GB', Limit: '4 hours' },
      'Keep the job identifier with your experiment notes.'),
    step2: entry('Job · 02', 'Wait for a slot',
      'The controller checks priority, queue policy and whether the requested resources can be allocated together.',
      { State: 'PD · Pending', Scheduler: 'Backfill', Monitor: 'squeue' },
      'The pending reason can change as other jobs finish.'),
    step3: entry('Job · 03', 'Receive an allocation',
      'Slurm assigns part of a compute node. Linux device cgroups can restrict which GPUs the process can open.',
      { Node: 'Example A100 node', Allocation: '1 GPU · 16 CPUs · 64 GB', Example: 'CUDA_VISIBLE_DEVICES=0' },
      'CUDA can number the assigned GPU from zero. The environment variable controls visibility, while the kernel enforces device access.'),
    step4: entry('Job · 04', 'Prepare the environment',
      'The batch script loads its software and activates the project environment on the compute node.',
      { Tools: 'Modules, virtual environments', Container: 'Apptainer', State: 'R · Running' },
      'Include setup commands in the script so the run is reproducible.'),
    step5: entry('Job · 05', 'Run the workload',
      'The program reads shared input, stages temporary files locally and runs calculations on the allocated GPU.',
      { Input: '/data1', Temporary: '/scratchdata', State: 'R · Running' },
      'Save checkpoints to shared storage at intervals.'),
    step6: entry('Job · 06', 'Save results and release resources',
      'In this successful example the script copies its results out before exiting. Slurm releases the allocation.',
      { State: 'CD · Completed', Accounting: 'sacct', Output: 'Persistent project storage' },
      'Verify the output files as well as the exit status.'),

    layer1: entry('Layer 01', 'Physical hardware',
      'This example shows one of the two machines with three A100 accelerators.',
      { CPU: '64 cores', GPUs: '3 × A100 80 GB', RAM: '252 GB', Storage: 'Local NVMe' },
      'Other jobs can use the resources outside your allocation.'),
    layer2: entry('Layer 02', 'Managed operating system',
      'Administrators maintain the operating system and drivers for cluster users.',
      { OS: 'RHEL 9.8 (Plow)', Kernel: 'Linux 5.14 family' },
      'Install personal tools under your home directory.'),
    layer3: entry('Layer 03', 'Slurm allocation',
      'Slurm assigns resources to a job. Kernel cgroups can enforce memory limits and device access.',
      { CPUs: '16 of 64', GPU: '1 of 3 A100s', RAM: '64 GB of 252 GB' },
      'CUDA_VISIBLE_DEVICES sets the devices CUDA sees. Kernel controls enforce access independently.'),
    layer4: entry('Layer 04', 'Software environment',
      'Combine shared modules with project dependencies or an Apptainer container.',
      { Shared: 'Lmod · EESSI', Images: 'Apptainer .sif', Python: 'uv or venv' },
      'Record a dependency lockfile alongside the script.'),
    layer5: entry('Layer 05', 'User processes',
      'Your program runs under your account within the requested allocation.',
      { UID: 'you', Tools: '~/.local/bin', Work: 'Scripts and notebooks' },
      'Keep job logs with the code and input parameters.')
  };

  const desktop = {
    layer1: INSPECT_DATA.electra,
    layer2: entry('Layer 02', 'Desktop operating system', 'You manage updates on this rolling distribution.',
      { OS: 'Arch Linux', Desktop: 'Omarchy' }, 'Record driver versions when comparing results.'),
    layer3: entry('Layer 03', 'No Slurm allocation', 'Applications compete for local resources.',
      { Scheduler: 'Linux', GPU: 'RTX 5090' }, 'Leave memory for the desktop and other applications.'),
    layer4: entry('Layer 04', 'Local packages', 'Install system packages and isolate project dependencies locally.',
      { Packages: 'pacman', Python: 'uv or venv' }, 'Keep project dependencies separate from system packages.'),
    layer5: entry('Layer 05', 'Desktop session', 'Launch scripts directly from a terminal or editor.',
      { Session: 'Local user', Storage: '2 TB NVMe' }, 'Check a small example here before moving the job to ALICE.')
  };

  const tabs = all('.tab-btn');
  const views = tabs.map(button => button.dataset.tab);
  const selected = { macro: 'mgmt3', fleet: 'part_a100', lifecycle: 'step1', node: 'layer3' };
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let view, step = 1, workstation = false, paused = motion.matches;
  let timer, frame, finishTimer;

  function showInspect(key) {
    const data = (workstation && desktop[key]) || INSPECT_DATA[key];
    if (!data) return;
    selected[view] = key;
    write('insp-badge', data.badge);
    write('insp-title', data.title);
    write('insp-desc', data.desc);
    write('insp-tip', data.tip);
    const specs = byId('insp-specs');
    specs.replaceChildren();
    for (const [label, value] of Object.entries(data.specs)) {
      const term = document.createElement('dt');
      const detail = document.createElement('dd');
      term.textContent = label;
      detail.textContent = value;
      specs.append(term, detail);
    }
    for (const node of all('.view-pane [data-inspect]')) {
      const active = node.dataset.inspect === key;
      node.classList.toggle('node-selected', active);
      node.setAttribute('aria-pressed', String(active));
    }
  }

  function press(button) {
    for (const sibling of button.parentElement.querySelectorAll('button')) {
      sibling.setAttribute('aria-pressed', String(button === sibling));
    }
  }

  function filterPath(button) {
    press(button);
    const mode = button.dataset.mode;
    for (const group of all('#svg-macro [data-macro-group]')) {
      group.classList.toggle('dimmed', mode !== 'all' && !group.dataset.macroGroup.split(/\s+/).includes(mode));
    }
    showInspect(mode === 'storage' ? 'storage_beegfs' : 'mgmt3');
  }

  function filterQueue(button) {
    press(button);
    const queue = button.dataset.q;
    write('queue-label', queues[queue] || '68 physical nodes');
    for (const hull of all('#svg-fleet .hull')) {
      hull.classList.toggle('is-active', hull.dataset.q === queue);
    }
    for (const node of all('#svg-fleet [data-node-queues], #svg-fleet .fleet-card[data-queues]')) {
      const memberships = node.dataset.nodeQueues ?? node.dataset.queues;
      const match = memberships.split(/\s+/).includes(queue);
      node.classList.toggle('dimmed', queue !== 'all' && !match);
      node.classList.toggle('is-active', match);
    }
    showInspect(queue === 'all' ? 'part_a100' : 'part_overlays');
  }

  const replacements = {
    'node-title': 'Electra · Example workstation',
    'node-subtitle': 'Local processes share one desktop.',
    'l5-a': 'Local apps and scripts',
    'l4-a': 'pacman · Python venv',
    'l3-a': 'No Slurm allocation',
    'l2-a': 'Arch Linux · Omarchy',
    'l1-cpu': 'Ryzen 7 9800X3D',
    'l1-gpu': '1 × RTX 5090',
    'l1-ram': '64 GB RAM',
    'l1-io': '2 TB NVMe'
  };
  const labels = Object.entries(replacements).filter(([id]) => byId(id))
    .map(([id, value]) => [byId(id), value, [...byId(id).childNodes]]);

  function compare(button) {
    press(button);
    workstation = button.dataset.nc === 'electra';
    byId('svg-node').classList.toggle('compare-workstation', workstation);
    for (const [element, value, original] of labels) {
      if (workstation) element.textContent = value;
      else element.replaceChildren(...original);
    }
    for (const plate of all('#svg-node .iso-plate')) {
      const key = plate.dataset.inspect;
      plate.setAttribute('aria-label', (workstation ? desktop : INSPECT_DATA)[key].title);
      const absent = workstation && key === 'layer3';
      plate.setAttribute('tabindex', absent ? '-1' : '0');
      plate.setAttribute('aria-hidden', String(absent));
    }
    showInspect(selected.node);
  }

  const stages = ['Requested', 'Pending', 'Allocated', 'Environment ready', 'Running', 'Resources released'];
  const track = byId('lifecycle-track');
  const ticket = byId('job-ticket');
  const stations = all('#svg-lifecycle .stage-node').sort((a, b) => a.dataset.step - b.dataset.step);
  let stops;

  // Project each station centre onto the curved track once the pane is visible.
  function measureStops(length) {
    if (stations.every(s => s.dataset.at)) {
      return stations.map(s => Number(s.dataset.at) * length);
    }
    const inverse = track.getCTM().inverse();
    return stations.map((station, i) => {
      const circle = station.querySelector('circle.node-frame, circle.station-ring') ||
        [...station.querySelectorAll('circle')].sort((a, b) => b.r.baseVal.value - a.r.baseVal.value)[0];
      if (!circle) return length * i / (stations.length - 1);
      const centre = new DOMPoint(circle.cx.baseVal.value, circle.cy.baseVal.value)
        .matrixTransform(inverse.multiply(circle.getCTM()));
      let best = 0, distance = Infinity;
      for (let stride = 8; stride >= 0.125; stride /= 4) {
        const start = stride === 8 ? 0 : Math.max(0, best - stride * 4);
        const end = stride === 8 ? length : Math.min(length, best + stride * 4);
        for (let s = start; s <= end; s += stride) {
          const point = track.getPointAtLength(s);
          const d = Math.hypot(point.x - centre.x, point.y - centre.y);
          if (d < distance) { best = s; distance = d; }
        }
      }
      return best;
    });
  }

  function finishMove() {
    cancelAnimationFrame(frame);
    clearTimeout(finishTimer);
    ticket.style.removeProperty('transform');
  }

  function moveTicket(previous) {
    finishMove();
    const length = track.getTotalLength();
    stops ??= measureStops(length);
    const from = stops[previous - 1], to = stops[step - 1];
    const end = track.getPointAtLength(to);
    ticket.setAttribute('transform', `translate(${end.x} ${end.y})`);
    ticket.dataset.state = step < 3 ? 'pd' : step < 6 ? 'r' : 'cd';
    const progress = byId('lifecycle-progress');
    const scale = Number(progress.getAttribute('pathLength')) || length;
    progress.style.strokeDasharray = String(scale);
    progress.style.strokeDashoffset = String(scale * (1 - to / length));
    const bar = byId('lifecycle-bar');
    const width = Number(bar.dataset.width) || 920 - 2 * bar.x.baseVal.value;
    bar.setAttribute('width', String(width * step / 6));

    // The SVG attribute already holds the destination, even without animation frames.
    if (paused || motion.matches || from === to) return;
    const start = performance.now();
    function tick(now) {
      const t = Math.max(0, (now - start) / 850);
      if (t >= 1) return finishMove();
      const p = track.getPointAtLength(from + (to - from) * (1 - Math.cos(Math.PI * t)) / 2);
      ticket.style.transform = `translate(${p.x}px, ${p.y}px)`;
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    finishTimer = setTimeout(finishMove, 900);
  }

  function updatePlay() {
    byId('step-play').setAttribute('aria-pressed', String(Boolean(timer)));
    write('step-play', timer ? 'Stop Auto-Play' : step === 6 ? 'Replay' : 'Auto-Play Trace');
  }

  function stopPlay() {
    clearInterval(timer);
    timer = null;
    updatePlay();
  }

  function setStep(next, manual = true) {
    const previous = step;
    step = Math.max(1, Math.min(6, next));
    if (manual || step === 6) stopPlay();
    stations.forEach((station, i) => {
      station.classList.toggle('is-complete', i + 1 < step);
      station.classList.toggle('is-active', i + 1 === step);
      station.setAttribute('aria-current', i + 1 === step ? 'step' : 'false');
    });
    write('step-label', `Stage ${step} of 6 · ${stages[step - 1]}`);
    byId('step-prev').disabled = step === 1;
    byId('step-next').disabled = step === 6;
    moveTicket(previous);
    showInspect('step' + step);
  }

  byId('step-prev').onclick = () => setStep(step - 1);
  byId('step-next').onclick = () => setStep(step + 1);
  byId('step-play').onclick = () => {
    if (timer) return stopPlay();
    if (step === 6) setStep(1);
    timer = setInterval(() => setStep(step + 1, false), 6000);
    updatePlay();
  };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { stopPlay(); finishMove(); }
  });

  function pauseFlow(value) {
    paused = value;
    root.classList.toggle('flow-paused', paused);
    byId('toggle-anim').setAttribute('aria-pressed', String(paused));
    write('toggle-anim', paused ? 'Resume Flow' : 'Pause Flow');
    if (paused) { finishMove(); stopPlay(); }
  }
  byId('toggle-anim').onclick = () => pauseFlow(!paused);
  motion.addEventListener('change', () => pauseFlow(motion.matches));

  function switchTab(name, route = true) {
    stopPlay();
    finishMove();
    view = name;
    tabs.forEach(button => {
      const active = button.dataset.tab === view;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
    });
    for (const pane of all('.view-pane')) pane.hidden = pane.id !== 'view-' + view;
    for (const group of all('[data-controls]')) group.hidden = group.dataset.controls !== view;
    if (view === 'lifecycle') setStep(step);
    else showInspect(selected[view]);
    if (route && location.hash !== '#' + view) history.pushState(null, '', '#' + view);
  }

  function jump(name) {
    switchTab(name);
    byId('tab-' + name).focus({ preventScroll: true });
    root.querySelector('.alice-scale-nav').scrollIntoView({ block: 'start' });
  }

  tabs.forEach(button => button.onclick = () => switchTab(button.dataset.tab));
  all('.macro-btn').forEach(button => button.onclick = () => filterPath(button));
  all('.q-btn').forEach(button => button.onclick = () => filterQueue(button));
  all('.nc-btn').forEach(button => button.onclick = () => compare(button));
  all('.clickable-node').forEach(node => {
    node.addEventListener('click', () => {
      if (node.dataset.step) setStep(Number(node.dataset.step));
      else showInspect(node.dataset.inspect);
    });
  });

  const caption = byId('hero-caption').textContent;
  for (const cluster of all('.hero-cluster')) {
    const describe = () => write('hero-caption', cluster.dataset.caption);
    const reset = () => write('hero-caption', caption);
    cluster.addEventListener('mouseenter', describe);
    cluster.addEventListener('focus', describe);
    cluster.addEventListener('mouseleave', reset);
    cluster.addEventListener('blur', reset);
    cluster.addEventListener('click', () => {
      const key = cluster.dataset.jumpInspect;
      const local = key === 'electra';
      jump(local ? 'macro' : 'fleet');
      if (local) filterPath(root.querySelector('.macro-btn[data-mode="all"]'));
      else filterQueue(root.querySelector('.q-btn[data-q="all"]'));
      showInspect(key);
    });
  }

  document.addEventListener('keydown', event => {
    const { key, target } = event;
    if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented ||
        target.isContentEditable || target.closest('input, textarea, select')) return;
    if (!root.contains(target) && target !== document.body) return;
    const button = target.closest('.clickable-node, .hero-cluster');
    const direction = key === 'ArrowRight' ? 1 : key === 'ArrowLeft' ? -1 : 0;
    if (button && (key === 'Enter' || key === ' ')) {
      event.preventDefault();
      if (!event.repeat) button.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    } else if (/^[1-4]$/.test(key)) {
      jump(views[Number(key) - 1]);
    } else if (target.closest('.tab-btn') && (direction || key === 'Home' || key === 'End')) {
      event.preventDefault();
      const index = key === 'Home' ? 0 : key === 'End' ? 3 : (views.indexOf(view) + direction + 4) % 4;
      switchTab(views[index]);
      tabs[index].focus();
    } else if (direction && view === 'lifecycle' && target.closest('.alice-stage')) {
      event.preventDefault();
      setStep(step + direction);
      if (button) stations[step - 1].focus();
    }
  });

  const properties = [
    'color', 'fill', 'fill-opacity', 'fill-rule', 'stroke', 'stroke-width', 'stroke-opacity',
    'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray', 'stroke-dashoffset', 'paint-order',
    'opacity', 'visibility', 'display', 'vector-effect', 'font-family', 'font-size', 'font-weight',
    'font-style', 'letter-spacing', 'text-anchor', 'dominant-baseline', 'alignment-baseline',
    'marker-start', 'marker-mid', 'marker-end', 'clip-path', 'mask', 'filter', 'stop-color',
    'stop-opacity', 'transform', 'transform-origin', 'transform-box'
  ];

  function downloadSheet() {
    finishMove();
    const source = byId('svg-' + view);
    const copy = source.cloneNode(true);
    const nodes = [source, ...source.querySelectorAll('*')];
    const clones = [copy, ...copy.querySelectorAll('*')];
    const theme = getComputedStyle(root);
    nodes.forEach((element, index) => {
      const clone = clones[index];
      const style = getComputedStyle(element);
      for (const attr of [...clone.attributes]) {
        if (/^(class$|style$|role$|tabindex$|aria-|data-|on)/i.test(attr.name)) {
          clone.removeAttribute(attr.name);
        } else if (attr.value.includes('var(')) {
          attr.value = attr.value.replace(/var\((--[\w-]+)(?:,\s*([^)]+))?\)/g, (_, token, fb) => theme.getPropertyValue(token).trim() || (fb || '').trim());
        }
      }
      for (const prop of properties) {
        const value = style.getPropertyValue(prop);
        // Keep marker and pattern references local even if the browser expanded the URL.
        if (value) clone.style.setProperty(prop, value.replace(/url\(["']?[^#)]*#([^"')]+)["']?\)/g, 'url(#$1)'));
      }
    });
    copy.querySelectorAll('script, style, animate, animateTransform, :scope > title, :scope > desc').forEach(el => el.remove());
    const { x, y, width, height } = source.viewBox.baseVal;
    copy.setAttribute('width', width);
    copy.setAttribute('height', height);
    const create = tag => document.createElementNS(source.namespaceURI, tag);
    const paper = create('rect');
    for (const [key, value] of Object.entries({ x, y, width, height })) paper.setAttribute(key, value);
    paper.setAttribute('fill', theme.getPropertyValue('--background').trim() || getComputedStyle(document.body).backgroundColor);
    const title = create('title');
    title.textContent = 'Inside ALICE · ' + byId('tab-' + view).textContent.trim().replace(/\s+/g, ' ');
    const desc = create('desc');
    const control = root.querySelector('#subcontrols [data-controls]:not([hidden]) [aria-pressed="true"]');
    const context = view === 'lifecycle' ? byId('step-label').textContent : control.textContent;
    desc.textContent = `Architecture snapshot · December 2026 · ${context} · ${byId('insp-title').textContent}`;
    copy.prepend(title, desc, paper);
    const xml = new XMLSerializer().serializeToString(copy);
    if (new DOMParser().parseFromString(xml, 'image/svg+xml').querySelector('parsererror')) {
      write('download-svg', 'SVG export failed');
      return;
    }
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([xml], { type: 'image/svg+xml;charset=utf-8' }));
    link.download = 'alice-' + view + '.svg';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  }

  byId('download-svg').onclick = downloadSheet;
  function route() {
    const name = location.hash.slice(1);
    switchTab(views.includes(name) ? name : 'macro', false);
    if (views.includes(name)) root.querySelector('.alice-scale-nav').scrollIntoView();
  }
  window.addEventListener('hashchange', route);
  pauseFlow(paused);
  route();
})();
