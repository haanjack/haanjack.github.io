# 숫자의 단위와 출처

그림에 제시된 최대 규모, 앱이 생성한 설계, 시뮬레이션에서 나온 값을 구분해 읽기 위한 자료입니다.

## 비교 목적별 예시 프로젝트

설치와 프로젝트 관리는 데스크톱 0.1.21 기준입니다. 기존 해석 화면에는 이전 버전에서 캡처한 예시도 있습니다. 같은 GPU 수라도 **MI3XX Reference**의 섀시형 구성과 범용 400G Rail 구성은 스위치 수와 전력 가정이 다릅니다. 비교 전에 프로젝트 파일과 장비 모델부터 확인합니다.

| 검토 대상 | 비교 기준과 파일 |
| --- | --- |
| 단일 스위치의 서버 수용 한계 | [MI355X 8·64·128 GPU](small.md) |
| 다중 리프 전환 조건 | [MI3XX 256~8,192 GPU](mi355x.md) |
| NIC 포트와 네트워크 평면의 대응 | [Helios 72·216·1,008 GPU](helios.md) |
| 네 SU가 스파인을 공유할 때의 장애 범위 | [400G Rail 1,024 GPU](network.md) |
| 같은 처리량을 내는 데 필요한 전력 | [DeepSeek-R1의 기준안과 후보안](inference.md) |

파일은 해당 글 끝의 접힌 목록에 있습니다. JSON에는 프로젝트의 입력과 배치가 들어 있습니다. 화면에서 선택한 필터나 장애를 재생하던 순간까지 저장한 영상과는 차이가 있습니다. 본문의 수치는 해당 설계 조건에서 계산한 값입니다.

## 용어와 단위

| 이름 | 집계 기준 |
| --- | --- |
| SU | 함께 증설하기로 한 장비 묶음. MI355X Rail 레퍼런스는 32~36노드. 앱 예제는 32노드와 컴퓨트 랙 4개 |
| 네트워크 그룹 | 같은 스위치 집합으로 연결하는 서버 묶음. MI3XX Rail 예제의 네트워크 그룹은 32노드 SU와 같은 범위 |
| Rail / Plane | 같은 NIC 순번을 묶은 경로 / 별도로 배선한 네트워크 평면 |
| Gb/s · GB/s | 초당 비트와 바이트. 400 Gb/s의 단방향 이론 상한은 50 GB/s |
| kW · kWh | 한 시점의 전력과 시간에 걸쳐 사용한 에너지 |
| CDU · TCS | 냉각수 분배 장치와 IT 장비 쪽 냉각 회로 |
| L/min | 1분 동안 지나는 유체의 부피. 랙마다 필요한 양과 계산 결과를 대조 |
| TTFT · TPOT | 첫 토큰까지 대기 시간과 후속 토큰 하나를 생성하는 시간 |
| TP · EP | 텐서를 나누는 병렬 크기와 전문가를 분산하는 병렬 크기 |

## 설계도와 제품 사양

- [AMD Instinct MI3XX Reference Design](https://instinct.docs.amd.com/projects/MI3XX-reference/latest/index.html#network-design-examples)의 망 구성도는 트리와 Rail, Ethernet과 scheduled fabric을 구분합니다. 표에 쓴 그림은 [MI355X 확장](mi355x.md)에서 규모별로 연결했습니다.
- [AMD·Arista 공동 백서 8~9쪽](https://docs.amd.com/api/khub/documents/5svVJKgHvyQcE2iFkT0AfA/content#page=8)의 그림 10~12는 Helios 팟의 랙 수와 포트 분기, 상위 스위치에 따른 규모를 보여줍니다.
- [Arista 7800R4 사양](https://www.arista.com/en/products/7800r4-series/specifications)에서 섀시 높이와 속도별 포트 수를 확인할 수 있습니다. 앱이 추산한 전력과 비용은 선택한 라인 카드의 견적과 구분합니다.
- [OCP Open Rack 규격](https://www.opencompute.org/documents/open-rack-base-specification-version-3-rev1-1-030524-pdf/)과 [미 에너지부의 데이터센터 설계 안내](https://www.energy.gov/cmei/femp/articles/best-practices-guide-energy-efficient-data-center-design)는 랙 구조와 시설 에너지 검토를 위한 참고 자료입니다.

## 실제 측정값과 비교할 때

[NVIDIA DSX MaxLPS](https://docs.nvidia.com/dsx/maxlps/overview)는 전력 제약 아래의 워크로드 성능을 검토할 때 참고한 자료입니다. AIDC Studio의 P/D 비교 수치는 자체 시뮬레이션 결과입니다.

[InferenceX](https://github.com/SemiAnalysisAI/InferenceX)와 비교할 때는 모델과 정밀도, 토큰 길이, 동시성, 지연 목표를 맞춰야 합니다. [NVIDIA의 DSX 소개](https://blogs.nvidia.com/blog/omniverse-dsx-blueprint/)는 설계와 운영 데이터를 함께 보는 다른 사례입니다. 두 자료를 AIDC Studio 계산의 검증 결과로 사용하지 않았습니다.

[프로젝트 매뉴얼](https://github.com/haanjack/AIDC-Studio/blob/main/docs/guides/USER-MANUAL.ko.md)과 [소스 저장소](https://github.com/haanjack/AIDC-Studio)는 계속 갱신됩니다. 실제 설계 검토에는 사용한 버전과 프로젝트 파일을 함께 남기는 편이 좋습니다.

## 전체 출처와 구성 요소

- [설계 규격과 해석 근거](standards.md)에는 랙, 전력, 냉각, 네트워크 등 분야별 문서와 등록 판본을 정리했습니다.
- [기술 문서와 외부 자료 색인](sources.md)은 제조사 문서, 모델 자료, 설계 사례, 개발 과정에서 비교한 도구와 해당 자료를 인용한 파일을 연결합니다.
- [오픈소스와 외부 자산](software.md)은 실행·개발 도구의 버전, 라이선스, 3D 자산과 글꼴의 출처를 수록합니다.
