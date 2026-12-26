---
layout: aidc-project
title: AIDC Studio
description: GPU 랙 배치부터 추론 처리량까지, AI 데이터 홀의 전력·냉각·네트워크를 검토하는 오픈소스 데스크톱 앱
lang: ko
studio_alternate: /en/aidc-studio/
permalink: /aidc-studio/
importance: 2
img: /assets/img/aidc/showcase/hall.webp
og_image: /assets/img/aidc/showcase/hall.webp
lead: 'AI 데이터 홀 설계부터<br class="aidc-wide-only"> 토큰 생산량 예측까지'
intro: 'AIDC Studio는 GPU 랙과 설비를 배치하고 학습·추론 성능과 소비전력을 추정하는 오픈소스 데스크톱 앱입니다. 수전 한도에서 설치 가능한 GPU 수를 산정하고, 주어진 전력 안에서 출력 토큰을 가장 많이 생성하는 구성을 비교합니다.'
download: '설치 파일'
manual: '매뉴얼'
examples: '예시 프로젝트'
result: DeepSeek-R1 예시 · 같은 피크 전력에서 출력 34.4% 증가
hall_alt: 'Helios 랙, 냉각수 배관과 통로 차폐를 배치한 데이터 홀'
hall_caption: '앱의 3D 보기에서 본 Helios 데이터 홀 · 그림을 누르면 확대됩니다.'
heading: '데이터 홀 설계와 시뮬레이션'
summary: 'MI355X 데이터 홀에 GPU 512개를 배치한 사례입니다. 전력과 냉각 용량을 검토하고, 네트워크 구성과 서버 장애가 출력 처리량에 어떤 영향을 주는지 살펴봅니다.'
tabs: 'AIDC Studio의 주요 화면'
footnote: '화면의 수치는 예시 설계와 워크로드를 바탕으로 계산한 계획 단계의 추정값입니다.'
views:
  - id: layout
    label: 배치
    sections:
      - title: 랙 사양과 SU 구성
        image: compute
        caption: MI355X 서버 사양과 랙 내부의 장착 위치
        text: 서버당 GPU 8개, 랙당 서버 8대로 구성하면 랙 한 대에 GPU 64개가 들어갑니다. 이 설계에서는 랙 4대를 묶어 32노드, 256 GPU의 증설 단위(SU)를 만듭니다.
        guide: compute
        link: 서버와 SU 구성
      - title: 2 SU 배치와 통로 폭
        image: plan
        caption: 9 × 16.8 m 데이터 홀에 컴퓨트 랙 8대를 배치한 평면도
        text: GPU 랙을 두 줄로 배치하고 네트워크 랙과 냉각 장비까지 놓습니다. 평면도에서 실제로 남은 통로 폭과 벽까지의 거리를 측정하고, 장비를 반입할 공간을 확인합니다.
        guide: hall
        link: 홀 면적과 통로 검토
      - title: 평면도와 3D 배치 대조
        image: dual-view
        caption: 같은 홀의 평면도와 3D 보기를 나란히 연 화면
        text: 평면도에서는 랙 열의 간격을, 3D에서는 랙과 공조기의 높이와 방향을 살핍니다. 두 화면을 함께 열면 도면에서 선택한 장비가 어느 통로를 바라보는지 확인하기 쉽습니다.
  - id: power
    label: 전력
    sections:
      - title: 수전 용량 2 MW 기준의 GPU 설치 규모
        image: budget
        caption: 가용 전력 2 MW에서 전력 예산 솔버가 제안한 1 Pod 구성
        text: 현재 배치를 Pod 단위로 늘려 계산하면 컴퓨트 랙 8대, GPU 512개가 들어갑니다. 설계 시설 부하는 1.18 MW입니다. IT 장비와 냉각 설비, 전력 손실을 합산해 다음 Pod를 추가할 여유가 있는지 판단합니다.
        note: 설계 부하와 운전 중 피크는 다를 수 있습니다. 이 예시에서도 워크로드의 IT 피크가 설계값을 넘는다는 경고가 나옵니다.
      - title: 수전부터 랙까지의 배전 경로
        image: line
        caption: 수전에서 UPS와 배전 설비를 거쳐 랙에 이르는 단선 결선도
        text: A·B 두 경로를 따라가며 어느 지점에서 전원이 갈라지고 어떤 장비를 공유하는지 확인합니다. 점검할 설비를 정하기 전에 해당 계통에 연결된 랙을 찾을 수 있습니다.
      - title: 시간대별 시설 소비전력
        guide: power
        link: 전력 예산과 배전 계통
        image: energy
        caption: 시간대별 부하와 외기온에 따른 시설 전력 및 열수지
        text: 시간대별로 GPU 부하와 외기온을 입력합니다. 그래프에서 시각을 고르면 IT 장비가 쓰는 전력과 냉각에 필요한 전력, 전기 손실을 나눠 볼 수 있습니다.
  - id: cooling
    label: 냉각
    sections:
      - title: 수랭 랙별 냉각수 공급 유량
        image: pipes
        caption: 냉각수 분배 장치(CDU)에서 랙으로 이어지는 배관망의 3D 해석 결과
        text: 공급관과 환수관을 따라 각 랙에 도달하는 유량을 확인합니다. 랙마다 필요한 유량과 계산값을 비교하면 어느 분기에서 공급이 부족한지 찾을 수 있습니다.
        guide: cooling
        link: 배관망과 냉각 용량
      - title: 공조기와 랙 사이의 기류
        image: air
        caption: MI355X 데이터 홀의 CFD 입자 경로와 수평 온도 분포
        text: 수랭 랙에서도 일부 열은 공기로 전달됩니다. 공조기에서 나온 찬 공기가 랙 앞으로 들어가는 경로와 뜨거워진 공기가 통로 위로 빠져나가는 경로를 따라갑니다.
      - title: 수평·수직 단면의 온도와 풍속
        id: aidc-cfd-analysis
        image: cfd
        caption: 바닥 위 1.35 m의 수평 온도와 X = 4.65 m의 수직 온도·풍속 단면
        text: 왼쪽 평면의 흰 점선이 오른쪽 두 단면의 위치입니다. 먼저 수평 단면에서 뜨거운 통로를 찾고, 수직 단면에서 열이 랙 상단으로 돌아오는지 풍속과 함께 살핍니다.
        note: 계산 격자 0.30 m · 온도 20–45 °C · 풍속 0–4 m/s
  - id: network
    label: 네트워크
    sections:
      - title: Rail 최적화 토폴로지
        image: wiring
        caption: MI355X 2 SU의 스파인·리프·서버를 잇는 전체 배선
        text: Rail 최적화 토폴로지(Rail-optimized topology)를 구성하고 Pod 안의 배선을 펼칩니다. 서버 64대가 각 Rail에 어떻게 연결되는지, 여러 SU가 어느 스파인을 공유하는지 한눈에 볼 수 있습니다.
        guide: network
        link: Rail과 공용 스파인 설계
      - title: 리프별 서버 배분
        image: rail
        caption: Rail 0의 리프 2대와 각 리프에 연결된 서버 32대
        text: Rail 0만 선택하면 나머지 Rail의 배선이 사라집니다. 이 구성에서는 서버가 리프마다 32대씩 연결됩니다. 장치 목록에서 랙과 장착 위치를 확인하고 다른 Rail과 비교합니다.
      - title: SU 간 물리 경로와 포트 추적
        image: path
        caption: 두 리프 사이에서 선택한 스파인의 포트 배열과 양쪽 링크
        text: 경로 시험에서 출발지와 도착지를 정합니다. 리프에서 공용 스파인을 거쳐 반대편 리프로 이어지는 경로를 선택하면 각 링크의 속도와 양 끝 포트 번호를 확인할 수 있습니다.
  - id: workloads
    label: 워크로드
    sections:
      - title: 사용자당 생성 속도와 전체 출력 처리량
        id: aidc-interactivity
        image: curve
        caption: DeepSeek-R1의 사용자당 생성 속도와 전체 출력 처리량
        text: 가로축은 사용자 한 명이 초당 받는 토큰 수(Interactivity), 세로축은 전체 출력 토큰 수입니다. 토큰당 지연 목표가 40 ms라면 사용자당 최소 25 tok/s가 필요합니다. 이 조건에서 통합형과 Prefill·Decode 분리형의 출력 곡선을 비교합니다.
        guide: inference
        link: 추론 성능과 지연 목표
      - title: GPU 96개의 Prefill·Decode 배분
        guide: workload
        link: 학습과 추론 설정
        image: split
        caption: 동시 요청 128개에서 P/D 구성별 출력 처리량과 평균 IT 전력
        text: 복제본마다 GPU 8개를 쓰면 12개 복제본을 두 단계에 나누는 방법은 11가지입니다. 이 부하에서는 Prefill 5개와 Decode 7개일 때 출력이 초당 71,390토큰으로 가장 높습니다. 평균 IT 전력은 145.8 kW입니다.
      - title: 지연 목표를 유지하는 전력과 출력 최적화
        id: aidc-pd-analysis
        image: output
        caption: 같은 출력에서의 평균 IT 전력과 같은 피크 상한에서의 최대 출력 비교
        text: 이번에는 첫 토큰 지연(TTFT) 1,500 ms와 토큰당 지연(TPOT) 40 ms를 상한으로 고정합니다. MI355X에서 DeepSeek-R1을 실행할 때 Prefill과 Decode의 병렬화 방식과 복제본 수를 각각 바꿔 19,374개 구성을 비교했습니다.
        metrics:
          - label: 같은 출력 · 65,536 tok/s
            value: 평균 IT 전력 −15.5%
            comparison: 90.5 → 76.4 kW
          - label: 같은 IT 피크 상한 · 140 kW
            value: 최대 출력 +34.4%
            comparison: 187,392 → 251,904 tok/s
        note: 비교 기준은 복제본당 GPU를 8개로 고정했을 때 각 조건에서 가장 좋은 구성입니다. 전력 상한 비교에서는 양쪽 모두 GPU 64개를 사용했고 1초 피크는 138.3 kW였습니다.
  - id: resilience
    label: 장애 대응
    sections:
      - title: 스파인 정지 후의 대체 경로
        image: alternate
        caption: Rail 0에서 스파인 한 대를 정지한 뒤 남은 대체 경로
        text: 네트워크 탭에서 살펴본 경로에 장애를 발생시키면 활성 업링크가 76개에서 61개로 줄어듭니다. 대체 경로로 통신은 이어지지만 리프에서 스파인으로 가는 단방향 용량은 30.4에서 24.4 Tb/s로 줄어듭니다.
        guide: training
        link: 학습 중 네트워크 장애
      - title: 개별 서버 장애와 출력 복구
        image: server-fault
        caption: 개발 버전 · DeepSeek-R1 추론 중 Prefill 서버 한 대를 정지한 화면
        text: Prefill 복제본이 3개에서 2개로 줄고 Decode는 2개를 유지했습니다. 출력은 65,536에서 56,099 tok/s로 14.4% 감소했고, 서버를 복구하자 다시 65,536 tok/s로 돌아왔습니다.
        note: 복제본을 다른 서버로 옮기지 않는 조건입니다. 개별 서버 정지·복구는 개발 버전에서 시험했습니다.
      - title: 전력·냉각 공급 중단의 영향
        image: bus
        caption: 버스웨이 회로 고장 후 남은 회로의 부하율과 단일 경로 랙 수
        extra: cdu
        extra_caption: CDU 정지와 복구에 따른 가용 GPU 수와 최고 환수 온도
        text: 버스웨이 회로 하나를 끊어도 전원이 꺼진 랙은 없었습니다. 다만 랙 10대가 단일 경로에 의존하게 됐고, 남은 회로의 최대 부하율은 95.9%까지 올랐습니다.
        note: 별도의 CDU 정지 시험에서는 냉각수 환수 온도와 가동할 수 있는 GPU 수를 시간순으로 비교합니다.
        guide: resilience
        link: 정지와 복구 시나리오
---
