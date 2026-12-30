export interface FeaturedResult {
  title: string;
  venue: string;
  caption: string;
  mediaType: 'video' | 'image';
  media: string;
  poster?: string;
  href: string;
}

export const featuredResults: FeaturedResult[] = [
  {
    title: 'LUCID Nighttime Restoration',
    venue: 'SIGGRAPH 2026',
    caption: 'Controllable nighttime deflaring and exposure control from a single image.',
    mediaType: 'video',
    media: '/projects/LUCID_fig/video_lucid.mp4',
    poster: '/projects/LUCID_fig/teaser.png',
    href: '/projects/lucid/',
  },
  {
    title: 'SkinSight Wearable Vision',
    venue: 'Nature Communications 2026',
    caption: 'A skin-conformal visual array enables augmented visual sensing on the palm.',
    mediaType: 'video',
    media: '/projects/SkinSight_fig/Movie/skinsight.mp4',
    poster: '/projects/SkinSight_fig/skinsight_cover_wide.png',
    href: '/projects/skinsight/',
  },
  {
    title: 'Functional Photoacoustic Brain Imaging',
    venue: 'Nature Biomedical Engineering 2022',
    caption: 'Massively parallel photoacoustic tomography captures human brain function.',
    mediaType: 'video',
    media: 'https://github.com/yuanxy92/yuanxy92.github.io/raw/refs/heads/master/videos/PACT/Comparisons_fPACT_fMRI.mp4',
    poster: '/projects/PACT_fig/teaser.webp',
    href: '/projects/brainpact/',
  },
  {
    title: 'Gigapixel Interactive Videography',
    venue: 'Light: Science & Applications 2021',
    caption: 'A modular camera array enables wide-field capture with zoom-in detail inspection.',
    mediaType: 'video',
    media: 'https://github.com/yuanxy92/yuanxy92.github.io/raw/refs/heads/master/videos/gigapixel/realtime_demo.mp4',
    poster: '/projects/Gigapixel_fig/light_teaser2.jpg',
    href: '/projects/unstructuredcam/',
  },
  {
    title: 'Mobile Thermal Imaging',
    venue: 'CVPR 2026 / TPAMI (Accepted)',
    caption: '3M-TI and BeyondFusion advance calibration-free RGB-thermal mobile perception.',
    mediaType: 'image',
    media: '/projects/3MTI_fig/fig_abs.jpg',
    href: '/projects/3m-ti/',
  },
  {
    title: 'Tunable Metalens Photography',
    venue: 'ICCV 2025',
    caption:
      'A tunable reconstruction algorithm balances fidelity and sharpness for severely degraded compact metalens images.',
    mediaType: 'image',
    media: '/projects/DMDiff_fig/images/teaser.jpg',
    href: '/projects/dmdiff/',
  },
  {
    title: 'PAGS Autofocusing PACT',
    venue: 'Visual Intelligence (Accepted)',
    caption:
      'Sparse Gaussian sources and a compact spherical-harmonic probe grid continuously model the pressure and anisotropic propagation fields for blind PACT autofocus.',
    mediaType: 'video',
    media: '/projects/PAGS_video/video.mp4',
    poster: '/projects/PAGS_fig/teaser.webp',
    href: '/projects/pags/',
  },
];
