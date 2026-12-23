---
layout: aidc-project
title: AIDC Studio
description: AI 데이터 홀을 설계하고, 전력·냉각·네트워크·워크로드를 한 모델에서 검토하는 오픈소스 도구
lang: ko
permalink: /aidc-studio/
importance: 2
img: /assets/img/aidc/showcase/hall.webp
og_image: /assets/img/aidc/showcase/hall.webp
views:
  - id: layout
    label: 랙·배치
    heading: GPU 수가 정해지면, 랙과 설비가 들어갈 자리를 잡습니다
    summary: GPU·CPU·스토리지 랙과 스위치, 냉각 장비를 SU(증설 단위)로 묶습니다. 평면도에서 통로 폭과 랙 위치를 정하고 3D에서 장비와 배선이 들어갈 공간을 살핍니다.
    image: compute.webp
    alt: Helios 컴퓨트 랙과 냉각 장비를 한 홀에 배치한 3D 화면
    caption: Helios 랙과 냉각 장비를 배치한 AIDC Studio 화면
    video: planning-ko
    time: 1분 40초
    guide: hall
  - id: cooling
    label: 냉각·열해석
    heading: 냉각수 경로와 공기 흐름을 함께 확인합니다
    summary: CDU 포트에서 냉각수 공급·환수 경로와 계산 유량을 확인합니다. 같은 배치에서 랙 흡기 온도와 높은 온도가 나타나는 구역을 CFD로 살펴봅니다.
    image: cooling.webp
    alt: 수랭 랙 위의 공급관과 환수관이 냉각수 분배 장치에 연결된 화면
    caption: 랙 상부의 공급·환수 헤더와 냉각수 분배 장치
    video: cooling-ko
    time: 1분 8초
    guide: cooling
    detail: aidc-cfd-analysis
  - id: network
    label: 네트워크
    heading: 포트 한 개에서 다른 SU까지 연결을 따라갑니다
    summary: Pod과 SU로 묶인 토폴로지에서 하나를 펼치고 Rail을 골라 배선을 좁혀 봅니다. 리프를 정지하거나 케이블·NIC 장애를 넣어 가용 용량과 학습 처리량 변화를 비교합니다.
    image: topology.webp
    alt: MI355X의 Rail 0에서 한 SU 내부의 서버 연결과 리프 포트 배열을 펼친 화면
    caption: Rail 0을 선택해 SU 내부의 서버 링크와 업링크를 펼친 화면
    video: rail-topology-ko
    time: 36초
    guide: network
  - id: workloads
    label: 워크로드
    heading: 같은 출력에 필요한 전력과 같은 전력에서 낼 수 있는 출력을 비교합니다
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
    note: 기준은 복제본당 GPU 8개 안에서 각 조건에 가장 유리한 구성입니다. 전력 상한 비교에서는 양쪽 모두 GPU 64개를 사용했고 1초 피크는 138.3 kW였습니다.
    video: workload-power-ko
    video_en: workload-power
    video_version: pd-power-slo
    time: 1분 2초
    guide: inference
---

데이터 홀 도면에서 랙 한 열을 옮기면 전력 여유, 냉각수 분기, 케이블 길이까지 다시 봐야 합니다. 도면과 스프레드시트를 오가며 같은 숫자를 맞추는 일을 줄이고 싶었습니다. 그래서 제가 설계를 검토할 때 쓸 도구를 만들었습니다.
