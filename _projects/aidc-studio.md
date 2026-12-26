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
    heading: SU를 늘릴 때 어떤 장비가 함께 늘어날까?
    summary: GPU 서버와 랙을 묶어 증설 단위(SU)를 정합니다. 스토리지 랙을 SU마다 한 대씩 두고 홀 전체가 한 대를 공유한다면, 2 SU에는 세 대, 4 SU에는 다섯 대가 필요합니다.
    image: compute.webp
    alt: Helios 컴퓨트 랙과 냉각 장비를 한 홀에 배치한 3D 화면
    caption: Helios 랙과 냉각 장비를 배치한 AIDC Studio 화면
    guide: hall
    second:
      heading: 랙을 더 놓아도 작업 공간이 남을까?
      summary: 평면도에서 랙 열 사이의 통로 폭과 벽까지의 거리를 확인합니다. 같은 배치를 3D로 돌려 보면 랙 뒤쪽에 냉각 장비가 얼마나 가까이 놓였는지도 알 수 있습니다.
      image: manual-layout-ko.jpg
      width: 1440
      height: 1000
      caption: 같은 데이터 홀을 위에서 본 평면도와 3D 배치도
  - id: cooling
    label: 냉각·열해석
    heading: 수랭 랙의 흡기 온도는 왜 올라갈까?
    summary: 수랭 랙에서도 전원장치와 팬이 공기로 열을 내보냅니다. 냉각수 분배 장치(CDU)에서 마지막 수랭 랙까지 공급·환수 경로와 유량을 살핀 뒤, CFD 단면에서 뜨거운 공기가 랙 앞으로 돌아오는 지점을 찾습니다.
    image: cooling.webp
    alt: 수랭 랙 위의 공급관과 환수관이 냉각수 분배 장치에 연결된 화면
    caption: 랙 상부의 공급·환수 헤더와 냉각수 분배 장치
    guide: cooling
    detail: aidc-cfd-analysis
  - id: network
    label: 네트워크
    heading: Rail 최적화 토폴로지에서 서버는 어떻게 연결될까?
    summary: 서버마다 같은 순번의 NIC를 같은 Rail에 묶는 Rail-optimized topology를 구성합니다. Pod에서 SU를 더블클릭해 전체 배선을 펼치고, Rail 하나를 선택해 리프별 서버 수와 포트 점유를 비교합니다.
    image: topology.webp
    alt: MI355X의 Rail 0에서 한 SU 내부의 서버 연결과 리프 포트 배열을 펼친 화면
    caption: Rail 0을 선택해 SU 내부의 서버 링크와 업링크를 펼친 화면
    guide: network
    note: MI355X 4 SU 예시에서는 Rail마다 서버 128대가 리프 4대에 32대씩 연결됩니다.
    second:
      heading: 다른 SU로 가는 트래픽은 어디를 지날까?
      summary: 경로 시험에서 서로 다른 SU의 서버를 출발지와 도착지로 고릅니다. 양쪽 리프가 어떤 스파인을 공유하는지 확인하고, 경로 하나를 제외한 뒤에도 두 서버를 연결할 수 있는지 포트별로 추적합니다.
      image: rail.jpg
      caption: 스파인 경로 하나를 제외한 뒤 남은 연결과 포트 목록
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
    guide: inference
  - id: what-if
    label: What-if
    heading: 장애가 발생해도 학습을 이어갈 수 있을까?
    summary: MI355X 4 SU에서 학습을 재생하며 리프 스위치, 케이블, 서버 NIC를 하나씩 정지하고 복구합니다. Rail 전체의 대역폭과 학습에 참여한 서버의 통신 용량을 나란히 보면 어느 장애가 스텝 시간을 늘렸는지 알 수 있습니다.
    image: failure.jpg
    width: 1920
    height: 1080
    alt: 학습 중 케이블과 서버 NIC 장애를 재생하며 Rail별 대역폭과 기준 대비 학습 처리량을 비교하는 화면
    caption: 케이블과 서버 NIC 장애를 재생한 시점의 Rail별 잔여 용량과 학습 처리량
    note: 이 구성에서 Rail 0의 리프 한 대를 정지하면 업링크 용량은 60.8에서 45.6 Tb/s로 25% 줄어듭니다. 학습 처리량의 감소율은 작업에 참여한 서버와 통신 경로에 따라 달라집니다.
    guide: training
    second:
      heading: 서버 한 대가 멈추면 출력은 얼마나 줄어들까?
      summary: DeepSeek-R1 추론 중 Prefill 서버 한 대를 정지하자 Prefill 복제본이 3개에서 2개로 줄었습니다. Decode 복제본은 2개 그대로였지만 출력은 65,536에서 56,099 tok/s로 14.4% 줄었고, 서버를 복구하자 다시 65,536 tok/s로 돌아왔습니다.
      image: server-fault.png
      caption: 개발 버전 · MI355X 서버 한 대를 정지한 직후의 P/D 처리량
---
