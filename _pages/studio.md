---
layout: page
title: Studio
description: AI 엔지니어로 일하면서 직접 써 보고 싶은 도구와 서비스를 만들고 있습니다.
lang: ko
permalink: /studio/
nav: true
nav_order: 4
---

<div class="projects studio-index">
  <div class="row row-cols-1">
    {% assign projects = site.projects | sort: 'importance' %}
    {% for project in projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
</div>
