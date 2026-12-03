export const imageManifest = {
  "practice": {
    "src": "/images/practice-480.e854a73c.avif",
    "srcSet": "/images/practice-480.e854a73c.avif 480w, /images/practice-768.d21bb283.avif 768w, /images/practice-1200.605fc6c2.avif 1200w",
    "width": 1200,
    "height": 800
  },
  "community": {
    "src": "/images/community-480.683a9c43.avif",
    "srcSet": "/images/community-480.683a9c43.avif 480w, /images/community-768.cf6ad585.avif 768w, /images/community-1200.772200b4.avif 1200w",
    "width": 1200,
    "height": 800
  },
  "course100": {
    "src": "/images/course100-480.f0644713.avif",
    "srcSet": "/images/course100-480.f0644713.avif 480w, /images/course100-768.4478da40.avif 768w, /images/course100-1000.8c81eee7.avif 1000w",
    "width": 1000,
    "height": 700
  },
  "course200": {
    "src": "/images/course200-480.e681142d.avif",
    "srcSet": "/images/course200-480.e681142d.avif 480w, /images/course200-768.a45c8c99.avif 768w, /images/course200-1000.2a7c0abc.avif 1000w",
    "width": 1000,
    "height": 700
  },
  "course300": {
    "src": "/images/course300-480.82ca69b7.avif",
    "srcSet": "/images/course300-480.82ca69b7.avif 480w, /images/course300-768.7631209d.avif 768w, /images/course300-1000.2e441718.avif 1000w",
    "width": 1000,
    "height": 700
  },
  "journalCareer": {
    "src": "/images/journalCareer-320.e731047c.avif",
    "srcSet": "/images/journalCareer-320.e731047c.avif 320w, /images/journalCareer-640.06d51cb8.avif 640w",
    "width": 1600,
    "height": 1067
  },
  "journalBreath": {
    "src": "/images/journalBreath-320.36096b66.avif",
    "srcSet": "/images/journalBreath-320.36096b66.avif 320w, /images/journalBreath-640.7607f04b.avif 640w",
    "width": 1600,
    "height": 1194
  },
  "resortTraining": {
    "src": "/images/resortTraining-480.f3f89e62.avif",
    "srcSet": "/images/resortTraining-480.f3f89e62.avif 480w, /images/resortTraining-768.26b8f6e6.avif 768w, /images/resortTraining-1180.c2531119.avif 1180w",
    "width": 1180,
    "height": 787
  },
  "maskResort": {
    "src": "/images/maskResort-320.b41a623b.avif",
    "srcSet": "/images/maskResort-320.b41a623b.avif 320w, /images/maskResort-630.3b11742e.avif 630w",
    "width": 630,
    "height": 420
  },
  "heroPractice": {
    "src": "/images/heroPractice-400.2cfb818d.avif",
    "srcSet": "/images/heroPractice-400.2cfb818d.avif 400w, /images/heroPractice-600.e4278a52.avif 600w, /images/heroPractice-800.1b923e63.avif 800w",
    "width": 800,
    "height": 800
  },
  "heroDetail": {
    "src": "/images/heroDetail-480.c49f9645.avif",
    "srcSet": "/images/heroDetail-480.c49f9645.avif 480w",
    "width": 480,
    "height": 800
  },
  "heroCommunity": {
    "src": "/images/heroCommunity-480.52a70e67.avif",
    "srcSet": "/images/heroCommunity-480.52a70e67.avif 480w",
    "width": 480,
    "height": 683
  },
  "storiesPortrait": {
    "src": "/images/storiesPortrait-400.a1586787.avif",
    "srcSet": "/images/storiesPortrait-400.a1586787.avif 400w, /images/storiesPortrait-600.38d5f9f2.avif 600w, /images/storiesPortrait-850.72ad3a85.avif 850w",
    "width": 850,
    "height": 683
  },
  "communityPortrait": {
    "src": "/images/communityPortrait-400.fca093f5.avif",
    "srcSet": "/images/communityPortrait-400.fca093f5.avif 400w, /images/communityPortrait-600.44c4f615.avif 600w, /images/communityPortrait-800.a581074c.avif 800w",
    "width": 800,
    "height": 800
  },
  "journalPortrait": {
    "src": "/images/journalPortrait-480.46894728.avif",
    "srcSet": "/images/journalPortrait-480.46894728.avif 480w, /images/journalPortrait-768.ebb5b3c1.avif 768w, /images/journalPortrait-1100.284143a4.avif 1100w",
    "width": 1100,
    "height": 814
  },
  "logo": {
    "src": "/images/trimurti-logo-128.ad9313d1.webp",
    "srcSet": "/images/trimurti-logo-128.ad9313d1.webp 128w",
    "width": 128,
    "height": 128
  },
  "yogaAlliance": {
    "src": "/images/yoga-alliance.webp",
    "srcSet": "/images/yoga-alliance.webp 501w",
    "width": 501,
    "height": 155
  },
  "openGraph": {
    "src": "/images/og/trimurti-yoga-bali.80c1af66.jpg",
    "width": 1200,
    "height": 630
  }
} as const;

export type ImageName = Exclude<keyof typeof imageManifest, "openGraph">;
