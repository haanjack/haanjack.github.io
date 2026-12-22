# AIDC Studio 매뉴얼

데이터 홀 도면에서 랙 한 열을 옮기면 전력 여유와 냉각수 분기, 케이블 길이까지 다시 봐야 합니다. 도면과 스프레드시트를 오가며 같은 숫자를 맞추는 일을 줄이고 싶었습니다. 그래서 제가 설계를 검토할 때 쓸 도구를 만들었습니다.

AIDC Studio에서는 랙을 옮긴 뒤 같은 모델에서 전력, 냉각과 네트워크를 다시 계산합니다. 이 매뉴얼에서는 빈 홀에서 시작해 랙과 SU를 배치하고, CDU나 스위치를 한 대 멈춰 봅니다. MI355X에서는 512 GPU·2 SU에서 1,024 GPU·4 SU로 늘릴 때 무엇을 다시 확인하는지 살펴봅니다.

[전체 영상 · 3분 43초](https://haanjack.github.io/AIDC-Studio-Media/videos/studio-tour-ko.mp4?v=mi3xx-su32) · [규모별 토폴로지 · 35초](https://haanjack.github.io/AIDC-Studio-Media/videos/scale-ko.mp4?v=mi3xx-su32) · [프로젝트 소개](/studio/aidc-studio/)

- 배치부터 시작하려면 [데이터 홀과 통로](hall.md)와 [Compute·SU 설계](compute.md)를 읽으세요.
- GPU 규모와 스위치를 정하려면 [소규모 클러스터](small.md), [MI355X](mi355x.md), [Helios](helios.md) 사례를 참고하세요.
- 가동 조건을 검토한다면 [냉각](cooling.md), [네트워크 장애](training.md), [추론과 토큰당 에너지](inference.md)로 바로 갈 수 있습니다.
