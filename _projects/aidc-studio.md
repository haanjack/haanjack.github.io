---
layout: aidc-project
title: AIDC Studio
description: GPU 랙 배치부터 추론 처리량까지, AI 데이터 홀의 전력·냉각·네트워크를 검토하는 오픈소스 데스크톱 앱
lang: ko
permalink: /aidc-studio/
importance: 2
img: /assets/img/aidc/showcase/hall.webp
og_image: /assets/img/aidc/showcase/hall.webp
views:
  - id: layout
    label: 랙·배치
    heading: GPU를 두 배로 늘려도 통로가 남을까?
    summary: 증설할 때마다 반복할 장비와 홀 전체가 공유할 장비를 나눕니다. 증설 단위(SU)를 늘린 뒤 평면도에서 랙 앞뒤의 작업 공간을 확인하고, 3D 보기에서 상부 트레이와 배관 경로를 따라갑니다.
    image: compute.webp
    alt: Helios 컴퓨트 랙과 냉각 장비를 한 홀에 배치한 3D 화면
    caption: Helios 랙과 냉각 장비를 배치한 AIDC Studio 화면
    video: planning-ko
    time: 1분 40초
    guide: hall
  - id: cooling
    label: 냉각·열해석
    heading: 수랭 랙의 흡기 온도는 왜 올라갈까?
    summary: 수랭 랙에서도 전원장치와 팬이 공기로 열을 내보냅니다. 냉각수 분배 장치(CDU)에서 마지막 수랭 랙까지 공급·환수 경로와 유량을 살핀 뒤, CFD 단면에서 뜨거운 공기가 랙 앞으로 돌아오는 지점을 찾습니다.
    image: cooling.webp
    alt: 수랭 랙 위의 공급관과 환수관이 냉각수 분배 장치에 연결된 화면
    caption: 랙 상부의 공급·환수 헤더와 냉각수 분배 장치
    video: cooling-ko
    time: 1분 8초
    guide: cooling
    detail: aidc-cfd-analysis
  - id: network
    label: 네트워크
    heading: 리프 한 대가 멈추면 어느 서버가 영향을 받을까?
    summary: Pod 안의 SU를 더블클릭하면 서버와 스위치 사이의 배선이 펼쳐집니다. Rail 하나를 골라 포트를 추적하고, 학습 도중 스위치나 케이블, NIC에 장애를 넣어 대역폭과 학습 스텝 시간이 각각 얼마나 달라지는지 봅니다.
    image: topology.webp
    alt: MI355X의 Rail 0에서 한 SU 내부의 서버 연결과 리프 포트 배열을 펼친 화면
    caption: Rail 0을 선택해 SU 내부의 서버 링크와 업링크를 펼친 화면
    video: rail-topology-ko
    time: 36초
    guide: network
  - id: workloads
    label: 워크로드
    heading: 피크 140 kW 안에서 초당 몇 토큰까지 만들 수 있을까?
    summary: MI355X GPU 96개를 할당한 DeepSeek-R1 시뮬레이션에서 첫 토큰 지연(TTFT) 1,500 ms, 출력 토큰당 시간(TPOT) 40 ms를 상한으로 잡았습니다. Prefill과 Decode의 병렬화와 복제본 수를 바꿔 19,374개 구성을 비교했습니다.
    image: pd-power-study.webp
    width: 1920
    height: 1080
    alt: AIDC Studio의 P/D 비교 화면. 왼쪽은 동일 출력에서 평균 IT 전력 90.5에서 76.4 kW, 오른쪽은 동일 140 kW 피크 상한에서 출력 187,392에서 251,904 tok/s
    caption: 지연 목표를 고정한 P/D 구성 비교. 평균과 피크는 1초 간격 IT 전력 시뮬레이션으로 계산했습니다.
    metrics:
      - label: 같은 출력 · 65,536 tok/s
        value: 평균 IT 전력 −15.5%
        comparison: 90.5 → 76.4 kW
      - label: 같은 IT 피크 상한 · 140 kW
        value: 최대 출력 +34.4%
        comparison: 187,392 → 251,904 tok/s
    note: 비교 기준은 복제본당 GPU를 8개로 고정했을 때 각 조건에서 가장 좋은 구성입니다. 전력 상한 비교에서는 양쪽 모두 GPU 64개를 사용했고 1초 피크는 138.3 kW였습니다.
    video: workload-power-ko
    video_en: workload-power
    video_version: pd-power-slo
    time: 1분 2초
    guide: inference
---

시작 화면에서 **예시 프로젝트**를 열고 MI355X 512 GPU 구성을 선택하세요. 랙 위치를 확인한 뒤 1,024 GPU 예시와 비교하면 증설에 필요한 통로와 배관, 스위치 포트가 어떻게 달라지는지 볼 수 있습니다.

Windows, macOS, Linux에서 실행합니다. 동료에게는 프로젝트 JSON 파일을 전달하세요. 앱 안에서 자연어로 변경안을 검토하거나 MCP로 선택한 설계와 해석 결과를 공유할 수 있습니다.
