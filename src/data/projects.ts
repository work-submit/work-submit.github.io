export interface Direction {
  id: string;
  title: string;
  kicker: string;
  description: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  icon: string;
}

export interface Project {
  id: string;
  /** Route slug for /projects/<slug>/ pages; null when the project has no detail page. */
  slug: string | null;
  title: string;
  /** Author list as HTML (bold PI, corresponding mark). */
  authorsHtml: string;
  direction: string;
  directionLabel: string;
  /** Venue badge, e.g. strong: 'arXiv', rest: '2026'. Omit for plain status text. */
  statusStrong?: string;
  statusRest?: string;
  /** Plain status label when there is no venue badge (datasets / resources). */
  status?: string;
  image: string;
  summary: string;
  tags: string[];
  links: ProjectLink[];
  /** Overrides the card link when the first link is not the destination. */
  cardHref?: string;
}

export const directions: Direction[] = [
  {
    id: 'ai-vision',
    title: 'Generative AI for Vision',
    kicker: 'Reconstruction with Generative Priors',
    description:
      'Advancing high-fidelity reconstruction and controllable perception by integrating physics-aware generative models.',
  },
  {
    id: 'intelligent-imaging',
    title: 'Intelligent Imaging',
    kicker: 'Learning to see beyond sensor limits',
    description:
      'Pushing the boundaries of imaging performance and scene perception through the fusion of physical sensing and AI.',
  },
  {
    id: 'ai-optics',
    title: 'Optics + AI',
    kicker: 'Co-designing hardware and algorithms',
    description:
      'Harnessing AI to solve fundamental scientific challenges through the joint optimization of optical systems and AI.',
  },
  {
    id: 'datasets',
    title: 'Datasets',
    kicker: 'Open-access datasets and benchmarks',
    description: 'Datasets and benchmarks.',
  },
  {
    id: 'resources',
    title: 'Resources & Teaching',
    kicker: 'Resources, tools, and teaching',
    description: 'Course projects, educational tools, and interactive mini-games.',
  },
];

const page = (slug: string) => `/projects/${slug}/`;
const pageLink = (slug: string): ProjectLink => ({ label: 'Project', href: page(slug), icon: 'fas fa-arrow-right' });
const arxiv = (id: string): ProjectLink => ({ label: 'arXiv', href: `https://arxiv.org/abs/${id}`, icon: 'ai ai-arxiv' });
const code = (href: string, label = 'Code'): ProjectLink => ({ label, href, icon: 'fab fa-github' });
const paper = (href: string, label = 'Paper'): ProjectLink => ({ label, href, icon: 'fas fa-file-pdf' });

const MAIL = '<span class="corresponding-mark">&#9993;</span>';
const MAIL2 = '<span class="corresponding-mark">✉</span>';

export const projects: Project[] = [
  // ---------------------------------------------------------------- Intelligent Imaging
  {
    id: 'ledet',
    slug: 'ledet',
    title: 'LeDet: Low-Latency Event-Wise Detection of Small Objects',
    authorsHtml:
      'Feiyu Ji, Tianxiang Huang, Xiaojun Wei, Lei Han, Mengqi Ji, Xiaokang Yang, <b>Xiaoyun Yuan</b>' + MAIL,
    direction: 'intelligent-imaging',
    directionLabel: 'Intelligent Imaging',
    statusStrong: 'arXiv',
    statusRest: '2026',
    image: '/projects/LeDet_fig/teaser.webp',
    summary:
      'Event-wise small-object detection with local temporal encoding and time-aware gated memory, reaching 22 μs latency with only 0.16M parameters.',
    tags: ['Event Camera', 'Small-Object Detection', 'Asynchronous Vision'],
    links: [pageLink('ledet'), arxiv('2612.12418')],
  },
  {
    id: 'pags',
    slug: 'pags',
    title: 'PAGS: Autofocusing Photoacoustic Tomography via Speed-of-Sound-Adaptive Gaussian Splatting',
    authorsHtml:
      'Jiarui Ge, Jintao Ma, Bangxu Fan, Jinyan Zhang, Xiaokang Yang, Shuai Na' +
      MAIL +
      ', <b>Xiaoyun Yuan</b>' +
      MAIL,
    direction: 'intelligent-imaging',
    directionLabel: 'Photoacoustic Tomography',
    statusStrong: 'Visual Intelligence',
    statusRest: '(Accepted)',
    image: '/projects/PAGS_fig/teaser.webp',
    summary:
      'Blind PACT autofocusing with sparse Gaussian PA sources and a sparsely sampled spherical-harmonic probe grid that represents a continuous anisotropic path-averaged speed-of-sound field with few parameters.',
    tags: ['Photoacoustic Tomography', 'Gaussian Splatting', 'Autofocusing'],
    links: [pageLink('pags'), code('https://github.com/work-submit/PAGS'), arxiv('2608.25472')],
  },
  {
    id: 'fsdvs',
    slug: 'fsdvs',
    title: 'FS-DVS: A Frequency-Selective Dynamic Visual Sensing Paradigm for Enhancing Information Completeness',
    authorsHtml: 'Feiyu Ji, Xiaokang Yang, <b>Xiaoyun Yuan</b>' + MAIL2,
    direction: 'intelligent-imaging',
    directionLabel: 'Intelligent Imaging',
    statusStrong: 'arXiv',
    statusRest: '2026',
    image: '/projects/FS_DVS_fig/web/fs_dvs_logo_v2.png',
    summary:
      'FS-DVS inserts a learnable center-surround filter before event triggering, restoring mid-frequency structure for dynamic vision.',
    tags: ['Neuromorphic Vision', 'Event Camera'],
    links: [pageLink('fsdvs'), arxiv('2606.06856')],
  },
  {
    id: 'SkinSight',
    slug: 'skinsight',
    title: 'A skin-conformal rigid-in-soft array-based imaging system',
    authorsHtml: '<b>Xiaoyun Yuan*</b>, Jianing Zhang*, Youhai Liu, Yichen Wang, Lu Fang' + MAIL,
    direction: 'intelligent-imaging',
    directionLabel: 'Intelligent Imaging',
    statusStrong: 'Nature Communications',
    statusRest: '2026',
    image: '/projects/SkinSight_fig/teaser_transparent.png',
    summary:
      'SkinSight combines miniaturized imagers and stretchable interconnects in a rigid-in-soft array for skin-conformal visual sensing.',
    tags: ['Intelligent Imaging', 'Wearable Imaging', 'Embodied AI'],
    links: [pageLink('skinsight'), paper('https://www.nature.com/articles/s41467-026-74257-9')],
  },
  {
    id: 'brainpact',
    slug: 'brainpact',
    title: 'Massively parallel functional photoacoustic computed tomography of the human brain',
    authorsHtml:
      'Shuai Na*, Jonathan J. Russin*, Li Lin*, <b>Xiaoyun Yuan*</b>, Peng Hu, Kay B. Jann, Lirong Yan, Konstantin Maslov, Junhui Shi, Danny J. Wang, Charles Y. Liu' +
      MAIL +
      ', Lihong V. Wang' +
      MAIL,
    direction: 'intelligent-imaging',
    directionLabel: 'Photoacoustic Computed Tomography',
    statusStrong: 'Nature Biomedical Engineering',
    statusRest: '2022',
    image: '/projects/PACT_fig/nbme_2022_transparent.png',
    summary:
      'A hemispherical ultrasound array enables photoacoustic brain imaging with 350-micrometre resolution and 2-second updates.',
    tags: ['Functional Brain Imaging', 'Photoacoustic Computed Tomography'],
    links: [pageLink('brainpact'), paper('https://www.nature.com/articles/s41551-021-00735-8')],
  },
  {
    id: 'unstructuredcam',
    slug: 'unstructuredcam',
    title: 'A modular hierarchical array camera',
    authorsHtml: '<b>Xiaoyun Yuan*</b>, Mengqi Ji*, Jiamin Wu, David J. Brady, Qionghai Dai, Lu Fang' + MAIL,
    direction: 'intelligent-imaging',
    directionLabel: 'Gigapixel Imaging',
    statusStrong: 'Light: Science & Applications',
    statusRest: '2021',
    image: '/projects/Gigapixel_fig/light_2021_cover_index.jpg',
    summary:
      'An unstructured hierarchical array camera that adaptively combines multiscale hybrid cameras, reducing hardware cost while improving flexibility, robustness, and scalability.',
    tags: ['Gigapixel Videography', 'Unstructured Camera Arrays', 'Computational Imaging'],
    links: [pageLink('unstructuredcam'), paper('https://www.nature.com/articles/s41377-021-00485-x')],
  },
  {
    id: 'rafael',
    slug: null,
    title: 'Integrated lithium niobate photonics for sub-ångström snapshot spectroscopy',
    authorsHtml: 'Zhiyang Yao*, Shuyang Liu*, Yingce Wang*, <b>Xiaoyun Yuan</b>, Lu Fang' + MAIL,
    direction: 'intelligent-imaging',
    directionLabel: 'Hyperspectral Imaging',
    statusStrong: 'Nature',
    statusRest: '2025',
    image: 'https://pi.xiaoyunyuan.net/mypaper/paper_icon/nature_2025.jpg',
    summary: 'A sub-ångström snapshot spectroscopy method built on reconfigurable lithium-niobate photonics.',
    tags: ['Hyperspectral Imaging', 'Reconfigurable Imaging', 'Lithium Niobate Photonics'],
    links: [paper('https://www.nature.com/articles/s41586-025-09591-x')],
  },

  // ---------------------------------------------------------------- Generative AI for Vision
  {
    id: 'clemens',
    slug: 'clemens',
    title: 'CLEMENS: Controllable Learning for Multi-Degradation Image Restoration and Enhancement with Selectivity',
    authorsHtml:
      'Qiyu Yang, Fayang Liu, Tingyu Yang, Yuchen Zhang, Yuan Cheng, <b>Xiaoyun Yuan</b>' + MAIL,
    direction: 'ai-vision',
    directionLabel: 'Generative AI for Vision',
    statusStrong: 'arXiv',
    statusRest: '2026',
    image: '/projects/CLEMENS_fig/teaser.webp',
    summary:
      'Selective, strength-controllable multi-degradation image restoration via a decompose-recompose design with one-step diffusion and classifier-free guidance.',
    tags: ['Image Restoration', 'Diffusion', 'Controllable Restoration'],
    links: [pageLink('clemens'), arxiv('2612.12441')],
  },
  {
    id: 'lucid',
    slug: 'lucid',
    title: 'LUCID: Learning Unified Control for Image Deflaring and Exposure Mastery in Nighttime Photography',
    authorsHtml: 'Tingyu Yang, Yuan Cheng, <b>Xiaoyun Yuan</b>' + MAIL2,
    direction: 'ai-vision',
    directionLabel: 'Generative AI for Vision',
    statusStrong: 'Siggraph',
    statusRest: '2026',
    image: '/projects/LUCID_fig/LUCID_logo.png',
    summary: 'Controllable nighttime restoration for deflaring and exposure mastery.',
    tags: ['Night Photography', 'Image Restoration', 'Exposure Control', 'Diffusion'],
    links: [
      pageLink('lucid'),
      code('https://github.com/frakenation/LUCID'),
      { label: 'Model', href: 'https://huggingface.co/OpticAI/LUCID', icon: 'fas fa-database' },
      paper('https://dl.acm.org/doi/10.1145/3799902.3811133'),
      { label: 'HF Paper', href: 'https://huggingface.co/papers/2606.06901', icon: 'fas fa-smile' },
      arxiv('2606.06901'),
    ],
  },
  {
    id: '3m-ti',
    slug: '3m-ti',
    title: 'High-Quality Mobile Thermal Imaging via Calibration-free Multi-Camera Cross-Modal Diffusion',
    authorsHtml: 'Minchong Chen*, <b>Xiaoyun Yuan*</b>' + MAIL + ', Junzhe Wan, Jianing Zhang, Jun Zhang',
    direction: 'ai-vision',
    directionLabel: 'Generative AI for Vision',
    statusStrong: 'CVPR',
    statusRest: '2026',
    image: '/projects/3MTI_fig/fig_abs_square.jpg',
    summary: 'Calibration-free thermal enhancement with RGB guidance and diffusion priors for mobile perception.',
    tags: ['Thermal Imaging', 'Diffusion', 'Cross-Modal Fusion'],
    links: [
      pageLink('3m-ti'),
      code('https://github.com/work-submit/3MTI'),
      paper(
        'https://openaccess.thecvf.com/content/CVPR2026/html/Chen_3M-TI_High-Quality_Mobile_Thermal_Imaging_via_Calibration-free_Multi-Camera_Cross-Modal_Diffusion_CVPR_2026_paper.html',
      ),
      arxiv('2511.19117'),
    ],
  },
  {
    id: 'beyondfusion',
    slug: 'beyondfusion',
    title:
      'BeyondFusion: Self-Aligned Latent Diffusion for Calibration-Free Infrared Super-Resolution and Infrared-Visible Fusion',
    authorsHtml:
      'Minchong Chen*, <b>Xiaoyun Yuan*</b>' +
      MAIL +
      ', Minyu Cao, Jianing Zhang, Jun Zhang, Shuyang Liu' +
      MAIL +
      ', Xiaokang Yang',
    direction: 'ai-vision',
    directionLabel: 'Generative AI for Vision',
    statusStrong: 'TPAMI',
    statusRest: '(Accepted)',
    image: '/projects/BeyondFusion_fig/Fig1.png',
    summary:
      'Self-aligned latent diffusion for calibration-free infrared super-resolution and infrared-visible fusion under mobile cross-modal misalignment.',
    tags: ['Infrared Imaging', 'Image Fusion', 'Diffusion', 'Cross-Modal Alignment'],
    links: [
      pageLink('beyondfusion'),
      paper('https://ieeexplore.ieee.org/document/11857021/', 'IEEE'),
      code('https://github.com/work-submit/3MTI/tree/extension'),
      { label: 'Data and Model', href: 'https://pan.sjtu.edu.cn/web/share/365c881396aeeafd63269b1ca4ca1f6f', icon: 'fas fa-database' },
      arxiv('2607.24110'),
    ],
  },
  {
    id: 'engram-e2vid',
    slug: 'engram-e2vid',
    title: 'Engram-E2VID: Reference-Based Event-to-Video Reconstruction via Generative Activation of Appearance Engrams',
    authorsHtml:
      'Feiyu Ji, Xiang Li, Hao Ma, Tianxiang Huang, Qingxin Lu, Mengqi Ji, Lei Han, Xiaokang Yang, <b>Xiaoyun Yuan</b>' +
      MAIL,
    direction: 'ai-vision',
    directionLabel: 'Generative AI for Vision',
    statusStrong: 'arXiv',
    statusRest: '2026',
    image: '/projects/Engram_E2VID_fig/teaser_card.png',
    summary:
      'Reference-based event-to-video reconstruction through target-time structural scaffolds and generative activation of reference appearance engrams.',
    tags: ['Event Camera', 'Video Reconstruction', 'Diffusion', 'Reference-Based Reconstruction'],
    links: [pageLink('engram-e2vid'), code('https://github.com/work-submit/Engram-E2Vid'), arxiv('2608.05728')],
  },
  {
    id: 'shareverse',
    slug: 'shareverse',
    title: 'ShareVerse: Multi-Agent Consistent Video Generation for Shared World Modeling',
    authorsHtml: 'Jiayi Zhu, Jianing Zhang, Yiying Yang, Wei Cheng, <b>Xiaoyun Yuan</b>' + MAIL2,
    direction: 'ai-vision',
    directionLabel: 'Generative AI for Vision',
    statusStrong: 'arXiv',
    statusRest: '2026',
    image: '/projects/ShareVerse_fig/teaser_card.webp',
    summary:
      'Multi-agent video generation for globally consistent shared world modeling with cross-agent interaction and spatiotemporal memory.',
    tags: ['Video Generation', 'World Models', 'Multi-Agent', 'Diffusion'],
    links: [
      pageLink('shareverse'),
      code('https://github.com/sjbixiitu/shareverse'),
      { label: 'Model', href: 'https://huggingface.co/sjbixiitu/shareverse_model', icon: 'fas fa-database' },
      { label: 'Dataset', href: 'https://huggingface.co/datasets/sjbixiitu/shareverse_data', icon: 'fas fa-database' },
      arxiv('2603.02697'),
    ],
  },
  {
    id: 'dmdiff',
    slug: 'dmdiff',
    title: 'Degradation-Modeled Multipath Diffusion for Tunable Metalens Photography',
    authorsHtml: 'Jianing Zhang, Jiayi Zhu, Feiyu Ji, Xiaokang Yang, <b>Xiaoyun Yuan</b>' + MAIL2,
    direction: 'ai-vision',
    directionLabel: 'Generative AI for Vision',
    statusStrong: 'ICCV',
    statusRest: '2025',
    image: '/projects/DMDiff_fig/images/teaser_square_transparent.png',
    summary: 'A tunable diffusion framework for compact metalens photography.',
    tags: ['Metalens', 'Computational Optics', 'Generative Restoration', 'Diffusion'],
    links: [pageLink('dmdiff'), code('https://github.com/yuanxy92/DMDiff_ICCV2025'), arxiv('2506.22753')],
  },
  {
    id: 'gbr',
    slug: null,
    title: 'GBR: Generative Bundle Refinement for High-fidelity Gaussian Splatting with Enhanced Mesh Reconstruction',
    authorsHtml: 'Jianing Zhang, Yuchao Zheng, Ziwei Li, Qionghai Dai, <b>Xiaoyun Yuan</b>' + MAIL2,
    direction: 'ai-vision',
    directionLabel: 'Generative AI for Gaussian Splatting',
    statusStrong: 'IEEE TCSVT',
    statusRest: '2025',
    image: '/projects/GBR_fig/csvt2025_GBR_transparent.png',
    summary: 'High-fidelity Gaussian splatting and meshing from only 4-6 input views.',
    tags: ['Gaussian Splatting', 'Mesh Reconstruction', 'Diffusion'],
    links: [
      { label: 'Project', href: 'https://gbrnvs.github.io/', icon: 'fas fa-arrow-right' },
      paper('https://ieeexplore.ieee.org/document/11119723'),
      arxiv('2412.05908'),
    ],
  },

  // ---------------------------------------------------------------- Optics + AI
  {
    id: 'Dante',
    slug: 'dante',
    title: 'Training large-scale optoelectronic neural networks with dual-neuron optical-artificial learning',
    authorsHtml: '<b>Xiaoyun Yuan</b>, Yong Wang, Zhihao Xu, Tiankuang Zhou, Lu Fang' + MAIL,
    direction: 'ai-optics',
    directionLabel: 'Optical Neural Networks',
    statusStrong: 'Nature Communications',
    statusRest: '2023',
    image: '/projects/DANTE_fig/dante_logo_symbol.png',
    summary: 'Dual-neuron optical-artificial learning for large-scale diffractive neural networks.',
    tags: ['Optics + AI', 'Intelligent Computing', 'Optical Neural Networks'],
    links: [
      pageLink('dante'),
      paper('https://www.nature.com/articles/s41467-023-42984-y'),
      code('https://github.com/yuanxy92/DANTE/tree/dante_nc'),
    ],
  },
  {
    id: 'Monet',
    slug: null,
    title: 'A multichannel optical computing architecture for advanced machine vision',
    authorsHtml: 'Zhihao Xu*, <b>Xiaoyun Yuan*</b>, Tiankuang Zhou, Lu Fang' + MAIL,
    direction: 'ai-optics',
    directionLabel: 'Optical Neural Networks',
    statusStrong: 'Light: Science & Applications',
    statusRest: '2022',
    image: 'https://pi.xiaoyunyuan.net/mypaper/paper_icon/light_2022.jpg',
    summary: 'A multichannel optical computing architecture for efficient intelligent vision tasks.',
    tags: ['Optics + AI', 'Intelligent Computing', 'Optical Neural Networks'],
    links: [paper('https://www.nature.com/articles/s41377-022-00945-y')],
  },

  // ---------------------------------------------------------------- Datasets
  {
    id: 'metalens-dataset',
    slug: null,
    title: 'Metalens Dataset',
    authorsHtml: '<b>Xiaoyun Yuan</b>' + MAIL,
    direction: 'datasets',
    directionLabel: 'Metalens Datasets',
    status: 'Image Reconstruction',
    image: '/projects/DMDiff_fig/images/teaser_square_transparent.png',
    summary: 'A 10,000+ pair dataset for metalens image restoration.',
    tags: ['Optics + AI', 'Image Restoration', 'Metalens'],
    links: [
      { label: 'Project', href: page('dmdiff'), icon: 'fas fa-arrow-right' },
      { label: 'Dataset', href: 'https://pan.sjtu.edu.cn/web/share/ebafd0ff28a601db09b58744a5b914d1', icon: 'fas fa-database' },
      arxiv('2506.22753'),
    ],
  },
  {
    id: 'vir-dataset',
    slug: null,
    title: 'Visual-Infrared Dataset for Mobile Computational Imaging',
    authorsHtml: '<b>Xiaoyun Yuan</b>' + MAIL,
    direction: 'datasets',
    directionLabel: 'Mobile Vis-IR Datasets',
    status: 'Image Fusion and Reconstruction',
    image: '/projects/3MTI_fig/fig_abs_square.jpg',
    summary: 'A cross-resolution visible-infrared benchmark for mobile photography.',
    tags: ['Image Restoration', 'Visual-Infrared'],
    links: [
      { label: 'Project', href: page('3m-ti'), icon: 'fas fa-arrow-right' },
      { label: 'Dataset', href: 'https://pan.sjtu.edu.cn/web/share/7df7f0df32ac4cd4eecc243f5ff95483', icon: 'fas fa-database' },
      arxiv('2511.19117'),
    ],
  },
  {
    id: 'panda-dataset',
    slug: null,
    title: 'Panda: A gigapixel-level human-centric video dataset',
    authorsHtml: '<b>GigaVision</b>',
    direction: 'datasets',
    directionLabel: 'Gigapixel Dataset',
    status: 'Gigapixel Visual Analysis',
    image: 'https://yuanxy92.github.io/mypaper/paper_icon/cvpr_panda.jpg',
    summary: 'A gigapixel human-centric video dataset for large-scale visual analysis.',
    tags: ['Computer Vision', 'VLM', 'Gigapixel'],
    links: [
      {
        label: 'Project and Dataset',
        href: 'https://gigavision.cn/data/news?nav=DataSet%20Panda&type=nav&t=1731982080864',
        icon: 'fas fa-database',
      },
    ],
  },
  {
    id: 'gigamvs-dataset',
    slug: null,
    title: 'GigaMVS: A Benchmark for Ultra-Large-Scale Gigapixel-Level 3D Reconstruction',
    authorsHtml: '<b>GigaVision</b>',
    direction: 'datasets',
    directionLabel: 'Gigapixel Dataset',
    status: 'Gigapixel 3D Reconstruction',
    image: 'https://yuanxy92.github.io/mypaper/paper_icon/pami_gigamvs.jpg',
    summary: 'A gigapixel-image benchmark for ultra-large-scale 3D reconstruction.',
    tags: ['3D Reconstruction', 'Multi-View Stereo', 'Gigapixel'],
    links: [
      {
        label: 'Project and Dataset',
        href: 'https://gigavision.cn/data/news?nav=GigaMVS%20RAWDATA&type=nav&t=1731982252980',
        icon: 'fas fa-database',
      },
    ],
  },

  // ---------------------------------------------------------------- Resources & Teaching
  {
    id: 'rl-flappy-bird',
    slug: null,
    title: 'Playing Flappy Bird via Reinforcement Learning',
    authorsHtml: '<b>Xiaoyun Yuan</b>',
    direction: 'resources',
    directionLabel: 'Reinforcement Learning',
    status: 'Game AI',
    image: '/projects/RL_flappybird/flappy_bird.png',
    summary: 'An RL Flappy Bird demo using Q-learning.',
    tags: ['Reinforcement Learning', 'Game AI'],
    links: [
      { label: 'Online Game', href: 'https://rlbird.xiaoyunyuan.net', icon: 'fas fa-arrow-right' },
      { label: 'GitHub', href: 'https://github.com/yuanxy92/rl-flappybird', icon: 'fab fa-github' },
    ],
  },
  {
    id: 'rl-dp-vs-mc',
    slug: null,
    title: 'Dynamic Programming vs. Monte Carlo Methods in Reinforcement Learning',
    authorsHtml: '<b>Xiaoyun Yuan</b>',
    direction: 'resources',
    directionLabel: 'Reinforcement Learning',
    status: 'Educational Resources',
    image: '/projects/Resources/images/DP_vs_MC.png',
    summary: 'An interactive demo comparing dynamic programming and Monte Carlo methods.',
    tags: ['Reinforcement Learning'],
    links: [
      {
        label: 'Online Game',
        href: 'https://pi.xiaoyunyuan.net/resources/RL/DP_vs_MC.html',
        icon: 'fas fa-arrow-right',
      },
    ],
  },
  {
    id: 'cs0502',
    slug: null,
    title: 'CS0502 · Vibe Coding · Introduction to AI and Computer Science',
    authorsHtml: '<b>Xiaoyun Yuan</b>',
    direction: 'resources',
    directionLabel: 'Course Resources',
    status: 'Vibe Coding',
    image: '/projects/CS0502_fig/course-card-gpt.png',
    summary:
      'A Vibe Coding course: build, test, and explain computer science systems by directing modern AI coding agents.',
    tags: ['Vibe Coding', 'Computer Science', 'AI Agents'],
    cardHref: 'https://yuanxy92.github.io/sjtu-cs0502-vibe-coding/',
    links: [
      { label: 'Course Page', href: 'https://pi.xiaoyunyuan.net/sjtu-cs0502-vibe-coding/', icon: 'fas fa-arrow-right' },
      {
        label: 'Exam Review',
        href: 'https://pi.xiaoyunyuan.net/sjtu-cs0502-vibe-coding/exam-review/',
        icon: 'fas fa-arrow-right',
      },
    ],
  },
];

/** Detail pages: route slug → raw HTML fragment file (in src/fragments) and old static file name. */
export const projectPages: Record<string, { fragment: string; legacy: string; title: string }> = {
  ledet: { fragment: 'LeDet.html', legacy: 'LeDet.html', title: 'LeDet' },
  clemens: { fragment: 'CLEMENS.html', legacy: 'CLEMENS.html', title: 'CLEMENS' },
  pags: { fragment: 'PAGS.html', legacy: 'PAGS.html', title: 'PAGS' },
  fsdvs: { fragment: 'FS_DVS.html', legacy: 'FS_DVS.html', title: 'FS-DVS' },
  skinsight: { fragment: 'SkinSight.html', legacy: 'SkinSight.html', title: 'SkinSight' },
  brainpact: { fragment: 'PACT.html', legacy: 'PACT.html', title: 'Photoacoustic Tomography for Human Brain' },
  unstructuredcam: { fragment: 'Gigapixel.html', legacy: 'Gigapixel.html', title: 'A Modular Hierarchical Array Camera' },
  '3m-ti': { fragment: '3MTI.html', legacy: '3MTI.html', title: '3M-TI' },
  beyondfusion: { fragment: 'BeyondFusion.html', legacy: 'BeyondFusion.html', title: 'BeyondFusion' },
  'engram-e2vid': { fragment: 'Engram_E2VID.html', legacy: 'Engram_E2VID.html', title: 'Engram-E2VID' },
  shareverse: { fragment: 'ShareVerse.html', legacy: 'ShareVerse.html', title: 'ShareVerse' },
  dmdiff: { fragment: 'DMDiff.html', legacy: 'DMDiff.html', title: 'DMDiff' },
  dante: { fragment: 'DANTE.html', legacy: 'DANTE.html', title: 'DANTE' },
  lucid: { fragment: 'LUCID.html', legacy: 'LUCID.html', title: 'LUCID' },
};

export const COURSE_REDIRECT = 'https://yuanxy92.github.io/sjtu-cs0502-vibe-coding/';

/** Legacy `index.html?project=<key>` keys (lower-cased) → destination path. */
export const legacyProjectRoutes: Record<string, string> = {
  ledet: page('ledet'),
  clemens: page('clemens'),
  pags: page('pags'),
  fsdvs: page('fsdvs'),
  'ii-2606-06856': page('fsdvs'),
  skinsight: page('skinsight'),
  brainpact: page('brainpact'),
  pact: page('brainpact'),
  unstructuredcam: page('unstructuredcam'),
  gigapixel: page('unstructuredcam'),
  '3m-ti': page('3m-ti'),
  beyondfusion: page('beyondfusion'),
  'beyond-fusion': page('beyondfusion'),
  'engram-e2vid': page('engram-e2vid'),
  engram_e2vid: page('engram-e2vid'),
  engrame2vid: page('engram-e2vid'),
  dmdiff: page('dmdiff'),
  shareverse: page('shareverse'),
  'share-verse': page('shareverse'),
  dante: page('dante'),
  lucid: page('lucid'),
  about: '/about/',
  team: '/team/',
  cs0502: COURSE_REDIRECT,
};
