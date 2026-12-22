---
layout: page
title: Studio
description: AI 엔지니어로 일하면서 직접 써 보고 싶은 도구와 서비스를 만들고 있습니다.
lang: ko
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

<div class="projects studio-index">
  <div class="row">
    {% for project in page.studio_entries %}
      <div class="col-12 col-md-6 mb-4">
        <a href="{{ project.url | relative_url }}" class="d-block h-100">
          <div class="card h-100 hoverable">
            <img class="card-img-top studio-preview" src="{{ project.img | relative_url }}" alt="{{ project.alt | escape }}">
            <div class="card-body">
              <h2 class="card-title">{{ project.title }}</h2>
              <p class="card-text">{{ project.description }}</p>
            </div>
          </div>
        </a>
      </div>
    {% endfor %}
  </div>
</div>
