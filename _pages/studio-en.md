---
layout: page
title: Studio
description: Tools for training language models and planning the data halls they run in.
lang: en
studio_alternate: /studio/
permalink: /en/studio/
nav: false
nav_order: 4
studio_entries:
  - title: IronCore
    url: /ironcore/
    img: /assets/img/aidc/ironcore-config.png
    alt: IronCore training configuration
    description: A framework for running language model experiments from pretraining through alignment.
  - title: AIDC Studio
    url: /en/aidc-studio/
    img: /assets/img/aidc/studio.jpg
    alt: An AI data hall with racks and coolant pipes
    description: Design a GPU cluster and check its power, cooling and network capacity against a training or inference workload.
_styles: |
  .studio-index .studio-preview {
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    object-position: top;
  }
---


{% include studio-cards.liquid %}
