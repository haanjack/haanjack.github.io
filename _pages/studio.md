---
layout: page
title: Studio
description: AI 엔지니어로 일하면서 직접 써 보고 싶은 도구와 서비스를 만들고 있습니다.
lang: ko
studio_alternate: /en/studio/
permalink: /studio/
nav: true
nav_order: 4
studio_entries:
  - title: IronCore
    url: /ironcore/
    img: /assets/img/aidc/ironcore-config.png
    alt: IronCore 학습 설정 파일
    description: LLM의 사전학습부터 정렬까지 직접 실험하는 학습 프레임워크
  - title: AIDC Studio
    url: /aidc-studio/
    img: /assets/img/aidc/studio.jpg
    alt: 랙과 냉각수 배관을 배치한 AI 데이터 홀
    description: AI 데이터 홀을 설계하고 전력, 냉각, 네트워크와 워크로드를 검토하는 도구
_styles: |
  .studio-index .studio-preview {
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    object-position: top;
  }
---


{% include studio-cards.liquid %}
