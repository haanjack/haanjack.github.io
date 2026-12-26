"""Reuse the Korean manual's versioned tables, URLs and package records."""
from pathlib import Path
import re

LABELS = dict(line.split('=', 1) for line in """공랭=Air cooling
관리 인터페이스=Management interfaces
랙 구조=Rack geometry
네트워크 카드=Network adapters
문서=Document
상태=Status
수랭=Liquid cooling
시설=Facilities
랙 전력=Rack power
전력=Power
컴퓨트=Compute
판본=Edition
건=
라이선스=Licenses
루트=Root
버전=Version
선언 위치=Declared in
전이 의존성=Transitive dependencies
직접 의존성=Direct dependencies
패키지=Package
가속기=Accelerators
GPU·가속기와 서버=GPUs, accelerators and servers
개요=Overview
결과=results
공조=Air handling
광모듈=Optics
구성=Configuration
구축 사례=Deployments
모델 구현=Model implementation
규격=Standards
글꼴=Fonts
기여자=contributors
냉각=Cooling
네트워크=Networking
8노드 MI355X 랙 제원=Eight-node MI355X rack specifications
논문=Paper
랙·전력·냉각=Racks, power and cooling
랙=Racks
렌더러=Renderer
매니폴드=Manifold
모델 카드와 구성 파일=Model cards and configuration files
모델 목록=Model index
모델 카드=Model card
모델=Model
문서 목록=Documentation
발행처 미확인=Publisher unknown
배선=Cabling
백서=White paper
벤치마크=Benchmarks
분류=Category
사진=Photo
색상=Color
서버=Server
설계=Design
설정=Settings
소유자·발행 주체=Owner or publisher
수전=Utility service
스위치=Switches
스토리지=Storage
시각화=Visualization
Mac에서 앱 안전하게 열기=Safely open apps on your Mac (Korean)
앱·인터페이스=App and interface
열교환기=Heat exchanger
영상=Video
 외= et al.
운영=Operations
원본=source
위치=Positioning
이용 조건=Terms of use
입력=Input
장비=Equipment
문서 제목=Title
참조 설계=Reference design
추론=Inference
커넥터=Connector
컴포넌트=Components
탭=Tabs
토폴로지=Topology
모델 파일 목록=Model files
파일 보기=file viewer
파일=file
패널=Panel
패브릭=Fabric
펌프=Pumps
표=Tables
학습·추론=Training and inference
학습=Training
환경광=Environment lighting""".splitlines())
PATTERN = re.compile('|'.join(map(re.escape, sorted(LABELS, key=len, reverse=True))))


def on_page_markdown(markdown, page, **kwargs):
    marker = '<!-- shared references -->'
    if marker not in markdown:
        return markdown
    source = (Path(__file__).parent / 'docs' / page.file.src_uri).read_text(encoding='utf-8')
    start = '- [usd-core' if page.file.src_uri == 'software.md' else '## '
    records = source[source.index(start):]
    translated = PATTERN.sub(lambda m: LABELS[m[0]], records)
    if re.search('[가-힣]', translated):
        raise ValueError('Missing English reference label in ' + page.file.src_uri)
    return markdown.replace(marker, translated)
