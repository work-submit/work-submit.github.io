const contentPaths = {
        'ledet': './projects/LeDet.html?v=20261219-concise',
        'Ledet': './projects/LeDet.html?v=20261219-concise',
        'clemens': './projects/CLEMENS.html?v=20261219-concise',
        'Clemens': './projects/CLEMENS.html?v=20261219-concise',
        'pags': './projects/PAGS.html?v=20261219-vi',
        'PAGS': './projects/PAGS.html?v=20261219-vi',
        'fsdvs': './projects/FS_DVS.html',
        // backward-compatible old id
        'ii-2606-06856': './projects/FS_DVS.html',
        'SkinSight': './projects/SkinSight.html',
        'skinsight': './projects/SkinSight.html',
        'brainpact': './projects/PACT.html',
        'pact': './projects/PACT.html',
        'unstructuredcam': './projects/Gigapixel.html',
        'gigapixel': './projects/Gigapixel.html',
        '3m-ti': './projects/3MTI.html',
        'beyondfusion': './projects/BeyondFusion.html',
        'beyond-fusion': './projects/BeyondFusion.html',
        'engram-e2vid': './projects/Engram_E2VID.html',
        'engram_e2vid': './projects/Engram_E2VID.html',
        'engrame2vid': './projects/Engram_E2VID.html',
        'dmdiff': './projects/DMDiff.html',
        'shareverse': './projects/ShareVerse.html?v=20260703-overview',
        'share-verse': './projects/ShareVerse.html?v=20260703-overview',
        'Dante': './projects/DANTE.html',
        'dante': './projects/DANTE.html',
        'lucid': './projects/LUCID.html',
        'about': './about.html',
        'team': './team.html',
    };

const directions = [
    {
    id: 'ai-vision',
    title: 'Generative AI for Vision',
    kicker: 'Reconstruction with Generative Priors',
    description: 'Advancing high-fidelity reconstruction and controllable perception by integrating physics-aware generative models.'
    },
    {
    id: 'intelligent-imaging',
    title: 'Intelligent Imaging',
    kicker: 'Learning to see beyond sensor limits',
    description: 'Pushing the boundaries of imaging performance and scene perception through the fusion of physical sensing and AI.'
    },
    {
    id: 'ai-optics',
    title: 'Optics + AI',
    kicker: 'Co-designing hardware and algorithms',
    description: 'Harnessing AI to solve fundamental scientific challenges through the joint optimization of optical systems and AI.'
    },
    {
    id: 'datasets',
    title: 'Datasets',
    kicker: 'Open-access datasets and benchmarks',
    description: 'Datasets and benchmarks.'
    },
    {
    id: 'resources',
    title: 'Resources & Teaching',
    kicker: 'Resources, tools, and teaching',
    description: 'Course projects, educational tools, and interactive mini-games.'
    }
];

    const projects = [
    // Intelligent Imaging
    {
        id: 'ledet',
        title: 'LeDet: Low-Latency Event-Wise Detection of Small Objects',
        fullTitle: 'Feiyu Ji, Tianxiang Huang, Xiaojun Wei, Lei Han, Mengqi Ji, Xiaokang Yang, <b>Xiaoyun Yuan</b><span class="corresponding-mark">&#9993;</span>',
        direction: 'intelligent-imaging',
        directionLabel: 'Intelligent Imaging',
        status: '<b style="color: #1a202c; border-bottom: 1.5px solid #438993; padding-bottom: 1px;">arXiv</b> 2026',
        image: './projects/LeDet_fig/teaser.webp',
        summary: 'Event-wise small-object detection with local temporal encoding and time-aware gated memory, reaching 22 μs latency with only 0.16M parameters.',
        tags: ['Event Camera', 'Small-Object Detection', 'Asynchronous Vision'],
        links: [
        { label: 'Project', href: './index.html?project=ledet', icon: 'fas fa-arrow-right' },
        { label: 'arXiv', href: 'https://arxiv.org/abs/2612.12418', icon: 'ai ai-arxiv' }
        ]
    },
    {
        id: 'pags',
        title: 'PAGS: Autofocusing Photoacoustic Tomography via Speed-of-Sound-Adaptive Gaussian Splatting',
        fullTitle: 'Jiarui Ge, Jintao Ma, Bangxu Fan, Jinyan Zhang, Xiaokang Yang, Shuai Na<span class="corresponding-mark">&#9993;</span>, <b>Xiaoyun Yuan</b><span class="corresponding-mark">&#9993;</span>',
        direction: 'intelligent-imaging',
        directionLabel: 'Photoacoustic Tomography',
        status: '<b style="color: #1a202c; border-bottom: 1.5px solid #438993; padding-bottom: 1px;">Visual Intelligence</b> (Accepted)',
        image: './projects/PAGS_fig/teaser.webp',
        summary: 'Blind PACT autofocusing with sparse Gaussian PA sources and a sparsely sampled spherical-harmonic probe grid that represents a continuous anisotropic path-averaged speed-of-sound field with few parameters.',
        tags: ['Photoacoustic Tomography', 'Gaussian Splatting', 'Autofocusing'],
        links: [
        { label: 'Project', href: './index.html?project=pags', icon: 'fas fa-arrow-right' },
        { label: 'Code', href: 'https://github.com/work-submit/PAGS', icon: 'fab fa-github' },
        { label: 'arXiv', href: 'https://arxiv.org/abs/2608.25472', icon: 'ai ai-arxiv' }
        ]
    },
    {
        id: 'fsdvs',
        title: 'FS-DVS: A Frequency-Selective Dynamic Visual Sensing Paradigm for Enhancing Information Completeness',
        fullTitle: 'Feiyu Ji, Xiaokang Yang, <b>Xiaoyun Yuan</b><span class="corresponding-mark">✉</span>',
        direction: 'intelligent-imaging',
        directionLabel: 'Intelligent Imaging',
        status: '<b style="color: #1a202c; border-bottom: 1.5px solid #438993; padding-bottom: 1px;">arXiv</b> 2026',
        image: './projects/FS_DVS_fig/web/fs_dvs_logo_v2.png',
        summary: 'FS-DVS inserts a learnable center-surround filter before event triggering, restoring mid-frequency structure for dynamic vision.',
        tags: ['Neuromorphic Vision', 'Event Camera'],
        links: [
        { label: 'Project', href: './index.html?project=fsdvs', icon: 'fas fa-arrow-right' },
        { label: 'arXiv', href: 'https://arxiv.org/abs/2606.06856', icon: 'ai ai-arxiv' }
        ]
    },
    {
        id: 'SkinSight',
        title: 'A skin-conformal rigid-in-soft array-based imaging system',
        fullTitle: '<b>Xiaoyun Yuan*</b>, Jianing Zhang*, Youhai Liu, Yichen Wang, Lu Fang<span class="corresponding-mark">✉</span>',
        direction: 'intelligent-imaging',
        directionLabel: 'Intelligent Imaging',
        status: '<b style="color: #1a202c; border-bottom: 1.5px solid #438993; padding-bottom: 1px;">Nature Communications</b> 2026',
        image: './projects/SkinSight_fig/teaser_transparent.png',
        summary: 'SkinSight combines miniaturized imagers and stretchable interconnects in a rigid-in-soft array for skin-conformal visual sensing.',
        tags: ['Intelligent Imaging', 'Wearable Imaging', 'Embodied AI'],
        links: [
        { label: 'Project', href: './index.html?project=SkinSight', icon: 'fas fa-arrow-right' },
        { label: 'Paper', href: 'https://www.nature.com/articles/s41467-026-74257-9', icon: 'fas fa-file-pdf' }
        ]
    },
    {
        id: 'brainpact',
        title: 'Massively parallel functional photoacoustic computed tomography of the human brain',
        fullTitle: 'Shuai Na*, Jonathan J. Russin*, Li Lin*, <b>Xiaoyun Yuan*</b>, Peng Hu, Kay B. Jann, Lirong Yan, Konstantin Maslov, Junhui Shi, Danny J. Wang, Charles Y. Liu<span class="corresponding-mark">✉</span>, Lihong V. Wang<span class="corresponding-mark">✉</span>',
        direction: 'intelligent-imaging',
        directionLabel: 'Photoacoustic Computed Tomography',
        status: '<b style="color: #1a202c; border-bottom: 1.5px solid #438993; padding-bottom: 1px;">Nature Biomedical Engineering</b> 2022',
        image: './projects/PACT_fig/nbme_2022_transparent.png',
        summary: 'A hemispherical ultrasound array enables photoacoustic brain imaging with 350-micrometre resolution and 2-second updates.',
        tags: ['Functional Brain Imaging', 'Photoacoustic Computed Tomography'],
        links: [
        { label: 'Project', href: './index.html?project=brainpact', icon: 'fas fa-arrow-right' },
        { label: 'Paper', href: 'https://www.nature.com/articles/s41551-021-00735-8', icon: 'fas fa-file-pdf' }
        ]
    },
    {
        id: 'unstructuredcam',
        title: 'A modular hierarchical array camera',
        fullTitle: '<b>Xiaoyun Yuan*</b>, Mengqi Ji*, Jiamin Wu, David J. Brady, Qionghai Dai, Lu Fang<span class="corresponding-mark">✉</span>',
        direction: 'intelligent-imaging',
        directionLabel: 'Gigapixel Imaging',
        status: '<b style="color: #1a202c; border-bottom: 1.5px solid #438993; padding-bottom: 1px;">Light: Science & Applications</b> 2021',
        image: './projects/Gigapixel_fig/light_2021_cover_index.jpg',
        summary: 'An unstructured hierarchical array camera that adaptively combines multiscale hybrid cameras, reducing hardware cost while improving flexibility, robustness, and scalability.',
        tags: ['Gigapixel Videography', 'Unstructured Camera Arrays', 'Computational Imaging'],
        links: [
        { label: 'Project', href: './index.html?project=unstructuredcam', icon: 'fas fa-arrow-right' },
        { label: 'Paper', href: 'https://www.nature.com/articles/s41377-021-00485-x', icon: 'fas fa-file-pdf' }
        ]
    },
    {
        id: 'rafael',
        title: 'Integrated lithium niobate photonics for sub-ångström snapshot spectroscopy',
        fullTitle: 'Zhiyang Yao*, Shuyang Liu*, Yingce Wang*, <b>Xiaoyun Yuan</b>, Lu Fang<span class="corresponding-mark">✉</span>',
        direction: 'intelligent-imaging',
        directionLabel: 'Hyperspectral Imaging',
        status: '<b style="color: #1a202c; border-bottom: 1.5px solid #438993; padding-bottom: 1px;">Nature</b> 2025',
        image: 'https://pi.xiaoyunyuan.net/mypaper/paper_icon/nature_2025.jpg',
        summary: 'A sub-ångström snapshot spectroscopy method built on reconfigurable lithium-niobate photonics.',
        tags: ['Hyperspectral Imaging', 'Reconfigurable Imaging', 'Lithium Niobate Photonics'],
        links: [
        { label: 'Paper', href: 'https://www.nature.com/articles/s41586-025-09591-x', icon: 'fas fa-file-pdf' }
        ]
    },
    
    // Generative AI for Vision
    {
        id: 'clemens',
        title: 'CLEMENS: Controllable Learning for Multi-Degradation Image Restoration and Enhancement with Selectivity',
        fullTitle: 'Qiyu Yang, Fayang Liu, Tingyu Yang, Yuchen Zhang, Yuan Cheng, <b>Xiaoyun Yuan</b><span class="corresponding-mark">&#9993;</span>',
        direction: 'ai-vision',
        directionLabel: 'Generative AI for Vision',
        status: '<b style="color: #1a202c; border-bottom: 1.5px solid #438993; padding-bottom: 1px;">arXiv</b> 2026',
        image: './projects/CLEMENS_fig/teaser.webp',
        summary: 'Selective, strength-controllable multi-degradation image restoration via a decompose-recompose design with one-step diffusion and classifier-free guidance.',
        tags: ['Image Restoration', 'Diffusion', 'Controllable Restoration'],
        links: [
        { label: 'Project', href: './index.html?project=clemens', icon: 'fas fa-arrow-right' },
        { label: 'arXiv', href: 'https://arxiv.org/abs/2612.12441', icon: 'ai ai-arxiv' }
        ]
    },
    {
        id: 'lucid',
        title: 'LUCID: Learning Unified Control for Image Deflaring and Exposure Mastery in Nighttime Photography',
        fullTitle: 'Tingyu Yang, Yuan Cheng, <b>Xiaoyun Yuan</b><span class="corresponding-mark">✉</span>',
        direction: 'ai-vision',
        directionLabel: 'Generative AI for Vision',
        status: '<b style="color: #1a202c; border-bottom: 1.5px solid #438993; padding-bottom: 1px;">Siggraph</b> 2026',
        image: './projects/LUCID_fig/LUCID_logo.png',
        summary: 'Controllable nighttime restoration for deflaring and exposure mastery.',
        tags: ['Night Photography', 'Image Restoration', 'Exposure Control', 'Diffusion'],
        links: [
        { label: 'Project', href: './index.html?project=lucid', icon: 'fas fa-arrow-right' },
        { label: 'Code', href: 'https://github.com/frakenation/LUCID', icon: 'fab fa-github' },
        { label: 'Model', href: 'https://huggingface.co/OpticAI/LUCID', icon: 'fas fa-database' },
        { label: 'Paper', href: 'https://dl.acm.org/doi/10.1145/3799902.3811133', icon: 'fas fa-file-pdf' },
        { label: 'HF Paper', href: 'https://huggingface.co/papers/2606.06901', icon: 'fas fa-smile' },
        { label: 'arXiv', href: 'https://arxiv.org/abs/2606.06901', icon: 'ai ai-arxiv' }
        ]
    },
    {
        id: '3m-ti',
        title: 'High-Quality Mobile Thermal Imaging via Calibration-free Multi-Camera Cross-Modal Diffusion',
        fullTitle: 'Minchong Chen*, <b>Xiaoyun Yuan*</b><span class="corresponding-mark">✉</span>, Junzhe Wan, Jianing Zhang, Jun Zhang',
        direction: 'ai-vision',
        directionLabel: 'Generative AI for Vision',
        status: '<b style="color: #1a202c; border-bottom: 1.5px solid #438993; padding-bottom: 1px;">CVPR</b> 2026',
        image: './projects/3MTI_fig/fig_abs_square.jpg',
        summary: 'Calibration-free thermal enhancement with RGB guidance and diffusion priors for mobile perception.',
        tags: ['Thermal Imaging', 'Diffusion', 'Cross-Modal Fusion', 'Diffusion'],
        links: [
        { label: 'Project', href: './index.html?project=3m-ti', icon: 'fas fa-arrow-right' },
        { label: 'Code', href: 'https://github.com/work-submit/3MTI', icon: 'fab fa-github' },
        { label: 'Paper', href: 'https://openaccess.thecvf.com/content/CVPR2026/html/Chen_3M-TI_High-Quality_Mobile_Thermal_Imaging_via_Calibration-free_Multi-Camera_Cross-Modal_Diffusion_CVPR_2026_paper.html', icon: 'fas fa-file-pdf' },
        { label: 'arXiv', href: 'https://arxiv.org/abs/2511.19117', icon: 'ai ai-arxiv' }
        ]
    },
    {
        id: 'beyondfusion',
        title: 'BeyondFusion: Self-Aligned Latent Diffusion for Calibration-Free Infrared Super-Resolution and Infrared-Visible Fusion',
        fullTitle: 'Minchong Chen*, <b>Xiaoyun Yuan*</b><span class="corresponding-mark">&#9993;</span>, Minyu Cao, Jianing Zhang, Jun Zhang, Shuyang Liu<span class="corresponding-mark">&#9993;</span>, Xiaokang Yang',
        direction: 'ai-vision',
        directionLabel: 'Generative AI for Vision',
        status: '<b style="color: #1a202c; border-bottom: 1.5px solid #438993; padding-bottom: 1px;">TPAMI</b> (Accepted)',
        image: './projects/BeyondFusion_fig/Fig1.png',
        summary: 'Self-aligned latent diffusion for calibration-free infrared super-resolution and infrared-visible fusion under mobile cross-modal misalignment.',
        tags: ['Infrared Imaging', 'Image Fusion', 'Diffusion', 'Cross-Modal Alignment'],
        links: [
        { label: 'Project', href: './index.html?project=beyondfusion', icon: 'fas fa-arrow-right' },
        { label: 'Code', href: 'https://github.com/work-submit/3MTI/tree/extension', icon: 'fab fa-github' },
        { label: 'Data and Model', href: 'https://pan.sjtu.edu.cn/web/share/365c881396aeeafd63269b1ca4ca1f6f', icon: 'fas fa-database' },
        { label: 'arXiv', href: 'https://arxiv.org/abs/2607.24110', icon: 'ai ai-arxiv' }
        ]
    },
    {
    id: 'engram-e2vid',
    title: 'Engram-E2VID: Reference-Based Event-to-Video Reconstruction via Generative Activation of Appearance Engrams',
    fullTitle: 'Feiyu Ji, Xiang Li, Hao Ma, Tianxiang Huang, Qingxin Lu, Mengqi Ji, Lei Han, Xiaokang Yang, <b>Xiaoyun Yuan</b><span class="corresponding-mark">&#9993;</span>',
    direction: 'ai-vision',
    directionLabel: 'Generative AI for Vision',
    status: '<b style="color: #1a202c; border-bottom: 1.5px solid #438993; padding-bottom: 1px;">arXiv</b> 2026',
    image: './projects/Engram_E2VID_fig/teaser_card.png',
    summary: 'Reference-based event-to-video reconstruction through target-time structural scaffolds and generative activation of reference appearance engrams.',
    tags: ['Event Camera', 'Video Reconstruction', 'Diffusion', 'Reference-Based Reconstruction'],
    links: [
    { label: 'Project', href: './index.html?project=engram-e2vid', icon: 'fas fa-arrow-right' },
    { label: 'Code', href: 'https://github.com/work-submit/Engram-E2Vid', icon: 'fab fa-github' },
    { label: 'arXiv', href: 'https://arxiv.org/abs/2608.05728', icon: 'ai ai-arxiv' }
    ]
    },
    {
        id: 'shareverse',
        title: 'ShareVerse: Multi-Agent Consistent Video Generation for Shared World Modeling',
        fullTitle: 'Jiayi Zhu, Jianing Zhang, Yiying Yang, Wei Cheng, <b>Xiaoyun Yuan</b><span class="corresponding-mark">✉</span>',
        direction: 'ai-vision',
        directionLabel: 'Generative AI for Vision',
        status: '<b style="color: #1a202c; border-bottom: 1.5px solid #438993; padding-bottom: 1px;">arXiv</b> 2026',
        image: './projects/ShareVerse_fig/teaser_card.webp',
        summary: 'Multi-agent video generation for globally consistent shared world modeling with cross-agent interaction and spatiotemporal memory.',
        tags: ['Video Generation', 'World Models', 'Multi-Agent', 'Diffusion'],
        links: [
        { label: 'Project', href: './index.html?project=shareverse', icon: 'fas fa-arrow-right' },
        { label: 'Code', href: 'https://github.com/sjbixiitu/shareverse', icon: 'fab fa-github' },
        { label: 'Model', href: 'https://huggingface.co/sjbixiitu/shareverse_model', icon: 'fas fa-database' },
        { label: 'Dataset', href: 'https://huggingface.co/datasets/sjbixiitu/shareverse_data', icon: 'fas fa-database' },
        { label: 'arXiv', href: 'https://arxiv.org/abs/2603.02697', icon: 'ai ai-arxiv' }
        ]
    },
    {
        id: 'dmdiff',
        title: 'Degradation-Modeled Multipath Diffusion for Tunable Metalens Photography',
        fullTitle: 'Jianing Zhang, Jiayi Zhu, Feiyu Ji, Xiaokang Yang, <b>Xiaoyun Yuan</b><span class="corresponding-mark">✉</span>',
        direction: 'ai-vision',
        directionLabel: 'Generative AI for Vision',
        status: '<b style="color: #1a202c; border-bottom: 1.5px solid #438993; padding-bottom: 1px;">ICCV</b> 2025',
        image: './projects/DMDiff_fig/images/teaser_square_transparent.png',
        summary: 'A tunable diffusion framework for compact metalens photography.',
        tags: ['Metalens', 'Computational Optics', 'Generative Restoration', 'Diffusion'],
        links: [
        { label: 'Project', href: './index.html?project=dmdiff', icon: 'fas fa-arrow-right' },
        { label: 'Code', href: 'https://github.com/yuanxy92/DMDiff_ICCV2025', icon: 'fab fa-github' },
        { label: 'arXiv', href: 'https://arxiv.org/abs/2506.22753', icon: 'ai ai-arxiv' }
        ]
    },
    {
        id: 'gbr',
        title: 'GBR: Generative Bundle Refinement for High-fidelity Gaussian Splatting with Enhanced Mesh Reconstruction',
        fullTitle: 'Jianing Zhang, Yuchao Zheng, Ziwei Li, Qionghai Dai, <b>Xiaoyun Yuan</b><span class="corresponding-mark">✉</span>',
        direction: 'ai-vision',
        directionLabel: 'Generative AI for Gaussian Splatting',
        status: '<b style="color: #1a202c; border-bottom: 1.5px solid #438993; padding-bottom: 1px;">IEEE TCSVT</b> 2025',
        image: './projects/GBR_fig/csvt2025_GBR_transparent.png',
        summary: 'High-fidelity Gaussian splatting and meshing from only 4-6 input views.',
        tags: ['Gaussian Splatting', 'Mesh Reconstruction', 'Diffusion'],
        links: [
        { label: 'Project', href: 'https://gbrnvs.github.io/', icon: 'fas fa-arrow-right' },
        { label: 'Paper', href: 'https://ieeexplore.ieee.org/document/11119723', icon: 'fas fa-file-pdf' },
        { label: 'arXiv', href: 'https://arxiv.org/abs/2412.05908', icon: 'ai ai-arxiv' }
        ]
    },

    // Optics + AI
    {
        id: 'Dante',
        title: 'Training large-scale optoelectronic neural networks with dual-neuron optical-artificial learning',
        fullTitle: '<b>Xiaoyun Yuan</b>, Yong Wang, Zhihao Xu, Tiankuang Zhou, Lu Fang<span class="corresponding-mark">✉</span>',
        direction: 'ai-optics',
        directionLabel: 'Optical Neural Networks',
        status: '<b style="color: #1a202c; border-bottom: 1.5px solid #438993; padding-bottom: 1px;">Nature Communications</b> 2023',
        image: './projects/DANTE_fig/dante_logo_symbol.png',
        summary: 'Dual-neuron optical-artificial learning for large-scale diffractive neural networks.',
        tags: ['Optics + AI', 'Intelligent Computing', 'Optical Neural Networks'],
        links: [
        { label: 'Project', href: './index.html?project=dante', icon: 'fas fa-arrow-right' },
        { label: 'Paper', href: 'https://www.nature.com/articles/s41467-023-42984-y', icon: 'fas fa-file-pdf' },
        { label: 'Code', href: 'https://github.com/yuanxy92/DANTE/tree/dante_nc', icon: 'fab fa-github' }
        ]
    },
    {
        id: 'Monet',
        title: 'A multichannel optical computing architecture for advanced machine vision',
        fullTitle: 'Zhihao Xu*, <b>Xiaoyun Yuan*</b>, Tiankuang Zhou, Lu Fang<span class="corresponding-mark">✉</span>',
        direction: 'ai-optics',
        directionLabel: 'Optical Neural Networks',
        status: '<b style="color: #1a202c; border-bottom: 1.5px solid #438993; padding-bottom: 1px;">Light: Science & Applications</b> 2022',
        image: 'https://pi.xiaoyunyuan.net/mypaper/paper_icon/light_2022.jpg',
        summary: 'A multichannel optical computing architecture for efficient intelligent vision tasks.',
        tags: ['Optics + AI', 'Intelligent Computing', 'Optical Neural Networks'],
        links: [
        { label: 'Paper', href: 'https://www.nature.com/articles/s41377-022-00945-y', icon: 'fas fa-file-pdf' }
        ]
    },

    // Datasets
    {
        id: 'metalens-dataset',
        title: 'Metalens Dataset',
        fullTitle: '<b>Xiaoyun Yuan</b><span class="corresponding-mark">✉</span>',
        direction: 'datasets',
        directionLabel: 'Metalens Datasets',
        status: 'Image Reconstruction',
        image: './projects/DMDiff_fig/images/teaser_square_transparent.png',
        summary: 'A 10,000+ pair dataset for metalens image restoration.',
        tags: ['Optics + AI', 'Image Restoration', 'Metalens'],
        links: [
        { label: 'Project', href: './index.html?project=dmdiff', icon: 'fas fa-arrow-right' },
        { label: 'Dataset', href: 'https://pan.sjtu.edu.cn/web/share/ebafd0ff28a601db09b58744a5b914d1', icon: 'fas fa-database' },
        { label: 'arXiv', href: 'https://arxiv.org/abs/2506.22753', icon: 'ai ai-arxiv' }
        ]
    },
    {
        id: 'vir-dataset',
        title: 'Visual-Infrared Dataset for Mobile Computational Imaging',
        fullTitle: '<b>Xiaoyun Yuan</b><span class="corresponding-mark">✉</span>',
        direction: 'datasets',
        directionLabel: 'Mobile Vis-IR Datasets',
        status: 'Image Fusion and Reconstruction',
        image: './projects/3MTI_fig/fig_abs_square.jpg',
        summary: 'A cross-resolution visible-infrared benchmark for mobile photography.',
        tags: ['Image Restoration', 'Visual-Infrared'],
        links: [
        { label: 'Project', href: './index.html?project=3m-ti', icon: 'fas fa-arrow-right' },
        { label: 'Dataset', href: 'https://pan.sjtu.edu.cn/web/share/7df7f0df32ac4cd4eecc243f5ff95483', icon: 'fas fa-database' },
        { label: 'arXiv', href: 'https://arxiv.org/abs/2511.19117', icon: 'ai ai-arxiv' }
        ]
    },
    {
        id: 'panda-dataset',
        title: 'Panda: A gigapixel-level human-centric video dataset',
        fullTitle: '<b>GigaVision</b>',
        direction: 'datasets',
        directionLabel: 'Gigapixel Dataset',
        status: 'Gigapixel Visual Analysis',
        image: 'https://yuanxy92.github.io/mypaper/paper_icon/cvpr_panda.jpg',
        summary: 'A gigapixel human-centric video dataset for large-scale visual analysis.',
        tags: ['Computer Vision', 'VLM', 'Gigapixel'],
        links: [
        { label: 'Project and Dataset', href: 'https://gigavision.cn/data/news?nav=DataSet%20Panda&type=nav&t=1731982080864', icon: 'fas fa-database' },
        ]
    },
    {
        id: 'gigamvs-dataset',
        title: 'GigaMVS: A Benchmark for Ultra-Large-Scale Gigapixel-Level 3D Reconstruction',
        fullTitle: '<b>GigaVision</b>',
        direction: 'datasets',
        directionLabel: 'Gigapixel Dataset',
        status: 'Gigapixel 3D Reconstruction',
        image: 'https://yuanxy92.github.io/mypaper/paper_icon/pami_gigamvs.jpg',
        summary: 'A gigapixel-image benchmark for ultra-large-scale 3D reconstruction.',
        tags: ['3D Reconstruction', 'Multi-View Stereo', 'Gigapixel'],
        links: [
        { label: 'Project and Dataset', href: 'https://gigavision.cn/data/news?nav=GigaMVS%20RAWDATA&type=nav&t=1731982252980', icon: 'fas fa-database' }
        ]
    },

    // Resources
    {
        id: 'rl-flappy-bird',
        title: 'Playing Flappy Bird via Reinforcement Learning',
        fullTitle: '<b>Xiaoyun Yuan</b>',
        direction: 'resources',
        directionLabel: 'Reinforcement Learning',
        status: 'Game AI',
        image: './projects/RL_flappybird/flappy_bird.png',
        summary: 'An RL Flappy Bird demo using Q-learning.',
        tags: ['Reinforcement Learning', 'Game AI'],
        links: [
        { label: 'Online Game', href: 'https://rlbird.xiaoyunyuan.net', icon: 'fas fa-arrow-right' },
        { label: 'GitHub', href: 'https://github.com/yuanxy92/rl-flappybird', icon: 'fab fa-github' }
        ]
    },
    {
        id: 'rl-dp-vs-mc',
        title: 'Dynamic Programming vs. Monte Carlo Methods in Reinforcement Learning',
        fullTitle: '<b>Xiaoyun Yuan</b>',
        direction: 'resources',
        directionLabel: 'Reinforcement Learning',
        status: 'Educational Resources',
        image: './projects/Resources/images/DP_vs_MC.png',
        summary: 'An interactive demo comparing dynamic programming and Monte Carlo methods.',
        tags: ['Reinforcement Learning'],
        links: [
        { label: 'Online Game', href: 'https://pi.xiaoyunyuan.net/resources/RL/DP_vs_MC.html', icon: 'fas fa-arrow-right' },
        ]
    },
    {
        id: 'cs0502',
        title: 'CS0502 · Vibe Coding · Introduction to AI and Computer Science',
        fullTitle: '<b>Xiaoyun Yuan</b>',
        direction: 'resources',
        directionLabel: 'Course Resources',
        status: 'Vibe Coding',
        image: './projects/CS0502_fig/course-card-gpt.png',
        summary: 'A Vibe Coding course: build, test, and explain computer science systems by directing modern AI coding agents.',
        tags: ['Vibe Coding', 'Computer Science', 'AI Agents'],
        cardHref: 'https://yuanxy92.github.io/sjtu-cs0502-vibe-coding/',
        links: [
        { label: 'Course Page', href: 'https://pi.xiaoyunyuan.net/sjtu-cs0502-vibe-coding/', icon: 'fas fa-arrow-right' },
        { label: 'Exam Review', href: 'https://pi.xiaoyunyuan.net/sjtu-cs0502-vibe-coding/exam-review/', icon: 'fas fa-arrow-right' },
        ]
    },
    ];
