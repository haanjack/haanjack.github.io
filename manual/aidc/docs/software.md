# 라이선스와 외부 자산

현재 소스와 [v0.1.25 데스크톱 배포본](https://github.com/haanjack/AIDC-Studio/releases/tag/v0.1.25)에는 [Apache License 2.0](https://github.com/haanjack/AIDC-Studio/blob/main/LICENSE)이 적용됩니다. [v0.1.24](https://github.com/haanjack/AIDC-Studio/blob/v0.1.24/LICENSE)를 비롯한 기존 설치 파일은 동봉된 조건을 따릅니다. 외부 소프트웨어와 별도 라이선스가 있는 자산에는 각 조건이 계속 적용됩니다.

아래 목록은 [v0.1.22의 의존성 잠금 파일](https://github.com/haanjack/AIDC-Studio/blob/v0.1.22/package-lock.json)에 기록된 외부 패키지를 이름과 버전으로 구분합니다. 직접 의존성과 전이 의존성, 빌드와 시험 도구, 플랫폼별 선택 패키지를 포함합니다. 실제 배포 항목의 저작권과 이용 조건은 [제3자 고지 전문](https://github.com/haanjack/AIDC-Studio/blob/v0.1.22/THIRD_PARTY_NOTICES.md)과 [NOTICE](https://github.com/haanjack/AIDC-Studio/blob/v0.1.22/NOTICE)에 수록했습니다.

## 실행 환경과 시각화 자산

- Electron에 포함된 Node.js와 Chromium은 데스크톱 실행 환경을 구성합니다. [Node.js 고지](https://github.com/nodejs/node/blob/main/LICENSE)와 설치본에 포함된 고지를 함께 확인합니다.
- 3D 장비 모델은 NVIDIA DGX GB300 NVL72와 Vertiv CoolChip XDU2300의 SimReady 원본과 해상도별 파생 모델을 사용합니다. 원저작자와 가공 방식은 [외부 자산별 고지](https://github.com/haanjack/AIDC-Studio/blob/v0.1.22/THIRD_PARTY_NOTICES.md#c-other-shipped-components)에 명시했습니다.
- 색상표는 Google Turbo, 환경광은 Poly Haven의 Autumn Field (Pure Sky), 랙 글자는 Noto Sans SemiBold의 일부 글리프를 사용합니다. [3D 자산 출처 목록](https://github.com/haanjack/AIDC-Studio/blob/v0.1.22/apps/web/public/assets/CREDITS.json)에서 항목별 출처를 확인할 수 있습니다.
- 문서 사이트에는 [Jekyll](https://jekyllrb.com/), [MkDocs](https://www.mkdocs.org/), [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/)를 사용합니다.

영상과 스크린샷에 나온 자산의 원본, 라이선스, 변경 내용은 [영상 자산 고지](https://github.com/haanjack/AIDC-Studio-Media/blob/main/NOTICE)에 정리했습니다.

## 3D 자산 가공 도구

[Python 환경 요구 사항](https://github.com/haanjack/AIDC-Studio/blob/v0.1.22/tools/asset-pipeline/requirements.txt)에 지정된 최소 버전입니다.

- [usd-core&gt;=25.0](https://pypi.org/project/usd-core/)
- [numpy&gt;=1.26](https://pypi.org/project/numpy/)
- [scipy&gt;=1.12](https://pypi.org/project/scipy/)
- [pygltflib&gt;=1.16](https://pypi.org/project/pygltflib/)
- [fast-simplification&gt;=0.1.7](https://pypi.org/project/fast-simplification/)
- [pyfqmr&gt;=0.2](https://pypi.org/project/pyfqmr/)
- [pillow&gt;=10.0](https://pypi.org/project/pillow/)
- [opencv-python-headless&gt;=4.9](https://pypi.org/project/opencv-python-headless/)

## 직접 의존성 · 32건

| 패키지 | 버전 | 라이선스 | 선언 위치 |
|---|---|---|---|
| [@electron/packager](https://www.npmjs.com/package/@electron/packager/v/20.3.0) | 20.3.0 | BSD-2-Clause |루트 |
| [@fastify/cors](https://www.npmjs.com/package/@fastify/cors/v/11.3.0) | 11.3.0 | MIT |apps/server |
| [@fastify/static](https://www.npmjs.com/package/@fastify/static/v/10.1.12) | 10.1.12 | MIT |apps/server |
| [@floating-ui/dom](https://www.npmjs.com/package/@floating-ui/dom/v/1.8.1) | 1.8.1 | MIT |apps/web |
| [@modelcontextprotocol/client](https://www.npmjs.com/package/@modelcontextprotocol/client/v/2.6.0) | 2.6.0 | Apache-2.0 |루트 |
| [@modelcontextprotocol/server](https://www.npmjs.com/package/@modelcontextprotocol/server/v/2.6.0) | 2.6.0 | Apache-2.0 |apps/server |
| [@react-three/drei](https://www.npmjs.com/package/@react-three/drei/v/10.7.8) | 10.7.8 | MIT |apps/web |
| [@react-three/fiber](https://www.npmjs.com/package/@react-three/fiber/v/9.7.0) | 9.7.0 | MIT |apps/web |
| [@react-three/postprocessing](https://www.npmjs.com/package/@react-three/postprocessing/v/3.1.1) | 3.1.1 | MIT |apps/web |
| [@testing-library/react](https://www.npmjs.com/package/@testing-library/react/v/16.3.3) | 16.3.3 | MIT |루트 |
| [@types/node](https://www.npmjs.com/package/@types/node/v/22.20.2) | 22.20.2 | MIT |루트 |
| [@types/react](https://www.npmjs.com/package/@types/react/v/19.3.0) | 19.3.0 | MIT |apps/web |
| [@types/react-dom](https://www.npmjs.com/package/@types/react-dom/v/19.3.0) | 19.3.0 | MIT |apps/web |
| [@types/three](https://www.npmjs.com/package/@types/three/v/0.186.0) | 0.186.0 | MIT |apps/web |
| [@vitejs/plugin-react](https://www.npmjs.com/package/@vitejs/plugin-react/v/6.1.1) | 6.1.1 | MIT |apps/web |
| [cmdk](https://www.npmjs.com/package/cmdk/v/1.1.1) | 1.1.1 | MIT |apps/web |
| [fastify](https://www.npmjs.com/package/fastify/v/5.12.6) | 5.12.6 | MIT |apps/server |
| [happy-dom](https://www.npmjs.com/package/happy-dom/v/21.0.4) | 21.0.4 | MIT |루트 |
| [jszip](https://www.npmjs.com/package/jszip/v/3.10.2) | 3.10.2 | MIT |apps/server, apps/web |
| [playwright](https://www.npmjs.com/package/playwright/v/1.65.0) | 1.65.0 | Apache-2.0 |루트 |
| [postprocessing](https://www.npmjs.com/package/postprocessing/v/6.39.5) | 6.39.5 | Zlib |apps/web |
| [react](https://www.npmjs.com/package/react/v/19.3.0) | 19.3.0 | MIT |apps/web |
| [react-dom](https://www.npmjs.com/package/react-dom/v/19.3.0) | 19.3.0 | MIT |apps/web |
| [three](https://www.npmjs.com/package/three/v/0.170.0) | 0.170.0 | MIT |apps/web |
| [three](https://www.npmjs.com/package/three/v/0.186.0) | 0.186.0 | MIT |apps/web |
| [tsx](https://www.npmjs.com/package/tsx/v/4.23.13) | 4.23.13 | MIT |루트 |
| [typescript](https://www.npmjs.com/package/typescript/v/5.9.3) | 5.9.3 | Apache-2.0 |루트 |
| [vite](https://www.npmjs.com/package/vite/v/8.3.8) | 8.3.8 | MIT |apps/web |
| [vitest](https://www.npmjs.com/package/vitest/v/5.0.5) | 5.0.5 | MIT |루트 |
| [zod](https://www.npmjs.com/package/zod/v/4.6.7) | 4.6.7 | MIT |apps/server |
| [zustand](https://www.npmjs.com/package/zustand/v/4.5.7) | 4.5.7 | MIT |apps/web |
| [zustand](https://www.npmjs.com/package/zustand/v/5.0.15) | 5.0.15 | MIT |apps/web |

## 전이 의존성 · 310건

| 패키지 | 버전 | 라이선스 |
|---|---|---|
| [@babel/code-frame](https://www.npmjs.com/package/@babel/code-frame/v/7.29.7) | 7.29.7 | MIT |
| [@babel/helper-validator-identifier](https://www.npmjs.com/package/@babel/helper-validator-identifier/v/7.29.7) | 7.29.7 | MIT |
| [@babel/runtime](https://www.npmjs.com/package/@babel/runtime/v/7.29.7) | 7.29.7 | MIT |
| [@dimforge/rapier3d-compat](https://www.npmjs.com/package/@dimforge/rapier3d-compat/v/0.12.0) | 0.12.0 | Apache-2.0 |
| [@electron-internal/extract-zip](https://www.npmjs.com/package/@electron-internal/extract-zip/v/1.0.5) | 1.0.5 | BSD-2-Clause |
| [@electron/asar](https://www.npmjs.com/package/@electron/asar/v/4.3.4) | 4.3.4 | MIT |
| [@electron/get](https://www.npmjs.com/package/@electron/get/v/5.1.0) | 5.1.0 | MIT |
| [@electron/notarize](https://www.npmjs.com/package/@electron/notarize/v/3.1.1) | 3.1.1 | MIT |
| [@electron/osx-sign](https://www.npmjs.com/package/@electron/osx-sign/v/2.7.1) | 2.7.1 | BSD-2-Clause |
| [@electron/universal](https://www.npmjs.com/package/@electron/universal/v/3.0.6) | 3.0.6 | MIT |
| [@electron/windows-sign](https://www.npmjs.com/package/@electron/windows-sign/v/2.1.0) | 2.1.0 | BSD-2-Clause |
| [@emnapi/core](https://www.npmjs.com/package/@emnapi/core/v/2.0.0-beta.2) | 2.0.0-beta.2 | MIT |
| [@emnapi/runtime](https://www.npmjs.com/package/@emnapi/runtime/v/2.0.0-beta.2) | 2.0.0-beta.2 | MIT |
| [@emnapi/wasi-threads](https://www.npmjs.com/package/@emnapi/wasi-threads/v/2.2.0) | 2.2.0 | MIT |
| [@esbuild/aix-ppc64](https://www.npmjs.com/package/@esbuild/aix-ppc64/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/android-arm](https://www.npmjs.com/package/@esbuild/android-arm/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/android-arm64](https://www.npmjs.com/package/@esbuild/android-arm64/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/android-x64](https://www.npmjs.com/package/@esbuild/android-x64/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/darwin-arm64](https://www.npmjs.com/package/@esbuild/darwin-arm64/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/darwin-x64](https://www.npmjs.com/package/@esbuild/darwin-x64/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/freebsd-arm64](https://www.npmjs.com/package/@esbuild/freebsd-arm64/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/freebsd-x64](https://www.npmjs.com/package/@esbuild/freebsd-x64/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/linux-arm](https://www.npmjs.com/package/@esbuild/linux-arm/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/linux-arm64](https://www.npmjs.com/package/@esbuild/linux-arm64/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/linux-ia32](https://www.npmjs.com/package/@esbuild/linux-ia32/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/linux-loong64](https://www.npmjs.com/package/@esbuild/linux-loong64/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/linux-mips64el](https://www.npmjs.com/package/@esbuild/linux-mips64el/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/linux-ppc64](https://www.npmjs.com/package/@esbuild/linux-ppc64/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/linux-riscv64](https://www.npmjs.com/package/@esbuild/linux-riscv64/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/linux-s390x](https://www.npmjs.com/package/@esbuild/linux-s390x/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/linux-x64](https://www.npmjs.com/package/@esbuild/linux-x64/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/netbsd-arm64](https://www.npmjs.com/package/@esbuild/netbsd-arm64/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/netbsd-x64](https://www.npmjs.com/package/@esbuild/netbsd-x64/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/openbsd-arm64](https://www.npmjs.com/package/@esbuild/openbsd-arm64/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/openbsd-x64](https://www.npmjs.com/package/@esbuild/openbsd-x64/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/openharmony-arm64](https://www.npmjs.com/package/@esbuild/openharmony-arm64/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/sunos-x64](https://www.npmjs.com/package/@esbuild/sunos-x64/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/win32-arm64](https://www.npmjs.com/package/@esbuild/win32-arm64/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/win32-ia32](https://www.npmjs.com/package/@esbuild/win32-ia32/v/0.28.2) | 0.28.2 | MIT |
| [@esbuild/win32-x64](https://www.npmjs.com/package/@esbuild/win32-x64/v/0.28.2) | 0.28.2 | MIT |
| [@fastify/accept-negotiator](https://www.npmjs.com/package/@fastify/accept-negotiator/v/2.1.0) | 2.1.0 | MIT |
| [@fastify/ajv-compiler](https://www.npmjs.com/package/@fastify/ajv-compiler/v/4.0.6) | 4.0.6 | MIT |
| [@fastify/error](https://www.npmjs.com/package/@fastify/error/v/4.2.0) | 4.2.0 | MIT |
| [@fastify/fast-json-stringify-compiler](https://www.npmjs.com/package/@fastify/fast-json-stringify-compiler/v/5.1.0) | 5.1.0 | MIT |
| [@fastify/forwarded](https://www.npmjs.com/package/@fastify/forwarded/v/3.0.2) | 3.0.2 | MIT |
| [@fastify/merge-json-schemas](https://www.npmjs.com/package/@fastify/merge-json-schemas/v/0.2.1) | 0.2.1 | MIT |
| [@fastify/proxy-addr](https://www.npmjs.com/package/@fastify/proxy-addr/v/5.1.0) | 5.1.0 | MIT |
| [@fastify/send](https://www.npmjs.com/package/@fastify/send/v/4.2.1) | 4.2.1 | MIT |
| [@floating-ui/core](https://www.npmjs.com/package/@floating-ui/core/v/1.8.1) | 1.8.1 | MIT |
| [@floating-ui/utils](https://www.npmjs.com/package/@floating-ui/utils/v/0.2.13) | 0.2.13 | MIT |
| [@isaacs/nonrecursive-glob-match](https://www.npmjs.com/package/@isaacs/nonrecursive-glob-match/v/1.1.0) | 1.1.0 | BlueOak-1.0.0 |
| [@jridgewell/resolve-uri](https://www.npmjs.com/package/@jridgewell/resolve-uri/v/3.1.2) | 3.1.2 | MIT |
| [@jridgewell/sourcemap-codec](https://www.npmjs.com/package/@jridgewell/sourcemap-codec/v/1.6.0) | 1.6.0 | MIT |
| [@jridgewell/trace-mapping](https://www.npmjs.com/package/@jridgewell/trace-mapping/v/0.3.31) | 0.3.31 | MIT |
| [@lukeed/ms](https://www.npmjs.com/package/@lukeed/ms/v/2.0.2) | 2.0.2 | MIT |
| [@malept/cross-spawn-promise](https://www.npmjs.com/package/@malept/cross-spawn-promise/v/2.0.0) | 2.0.0 | Apache-2.0 |
| [@mediapipe/tasks-vision](https://www.npmjs.com/package/@mediapipe/tasks-vision/v/0.10.17) | 0.10.17 | Apache-2.0 |
| [@modelcontextprotocol/core](https://www.npmjs.com/package/@modelcontextprotocol/core/v/2.6.0) | 2.6.0 | Apache-2.0 |
| [@monogrid/gainmap-js](https://www.npmjs.com/package/@monogrid/gainmap-js/v/3.4.0) | 3.4.0 | MIT |
| [@napi-rs/wasm-runtime](https://www.npmjs.com/package/@napi-rs/wasm-runtime/v/1.2.6) | 1.2.6 | MIT |
| [@opentelemetry/api](https://www.npmjs.com/package/@opentelemetry/api/v/1.9.1) | 1.9.1 | Apache-2.0 |
| [@oxc-project/types](https://www.npmjs.com/package/@oxc-project/types/v/0.156.0) | 0.156.0 | MIT |
| [@pinojs/redact](https://www.npmjs.com/package/@pinojs/redact/v/0.4.0) | 0.4.0 | MIT |
| [@radix-ui/react-compose-refs](https://www.npmjs.com/package/@radix-ui/react-compose-refs/v/1.1.7) | 1.1.7 | MIT |
| [@radix-ui/react-context](https://www.npmjs.com/package/@radix-ui/react-context/v/1.3.2) | 1.3.2 | MIT |
| [@radix-ui/react-dialog](https://www.npmjs.com/package/@radix-ui/react-dialog/v/1.3.7) | 1.3.7 | MIT |
| [@radix-ui/react-dismissable-layer](https://www.npmjs.com/package/@radix-ui/react-dismissable-layer/v/1.3.0) | 1.3.0 | MIT |
| [@radix-ui/react-focus-guards](https://www.npmjs.com/package/@radix-ui/react-focus-guards/v/1.2.3) | 1.2.3 | MIT |
| [@radix-ui/react-focus-scope](https://www.npmjs.com/package/@radix-ui/react-focus-scope/v/1.4.0) | 1.4.0 | MIT |
| [@radix-ui/react-id](https://www.npmjs.com/package/@radix-ui/react-id/v/1.1.8) | 1.1.8 | MIT |
| [@radix-ui/react-portal](https://www.npmjs.com/package/@radix-ui/react-portal/v/1.3.2) | 1.3.2 | MIT |
| [@radix-ui/react-presence](https://www.npmjs.com/package/@radix-ui/react-presence/v/1.1.16) | 1.1.16 | MIT |
| [@radix-ui/react-primitive](https://www.npmjs.com/package/@radix-ui/react-primitive/v/2.2.5) | 2.2.5 | MIT |
| [@radix-ui/react-slot](https://www.npmjs.com/package/@radix-ui/react-slot/v/1.5.5) | 1.5.5 | MIT |
| [@radix-ui/react-use-callback-ref](https://www.npmjs.com/package/@radix-ui/react-use-callback-ref/v/1.1.8) | 1.1.8 | MIT |
| [@radix-ui/react-use-controllable-state](https://www.npmjs.com/package/@radix-ui/react-use-controllable-state/v/1.3.5) | 1.3.5 | MIT |
| [@radix-ui/react-use-effect-event](https://www.npmjs.com/package/@radix-ui/react-use-effect-event/v/0.0.8) | 0.0.8 | MIT |
| [@radix-ui/react-use-layout-effect](https://www.npmjs.com/package/@radix-ui/react-use-layout-effect/v/1.1.7) | 1.1.7 | MIT |
| [@radix-ui/utils](https://www.npmjs.com/package/@radix-ui/utils/v/0.0.7) | 0.0.7 | MIT |
| [@rolldown/binding-android-arm-eabi](https://www.npmjs.com/package/@rolldown/binding-android-arm-eabi/v/1.2.19) | 1.2.19 | MIT |
| [@rolldown/binding-android-arm64](https://www.npmjs.com/package/@rolldown/binding-android-arm64/v/1.2.19) | 1.2.19 | MIT |
| [@rolldown/binding-darwin-arm64](https://www.npmjs.com/package/@rolldown/binding-darwin-arm64/v/1.2.19) | 1.2.19 | MIT |
| [@rolldown/binding-darwin-x64](https://www.npmjs.com/package/@rolldown/binding-darwin-x64/v/1.2.19) | 1.2.19 | MIT |
| [@rolldown/binding-freebsd-x64](https://www.npmjs.com/package/@rolldown/binding-freebsd-x64/v/1.2.19) | 1.2.19 | MIT |
| [@rolldown/binding-linux-arm-gnueabihf](https://www.npmjs.com/package/@rolldown/binding-linux-arm-gnueabihf/v/1.2.19) | 1.2.19 | MIT |
| [@rolldown/binding-linux-arm64-gnu](https://www.npmjs.com/package/@rolldown/binding-linux-arm64-gnu/v/1.2.19) | 1.2.19 | MIT |
| [@rolldown/binding-linux-arm64-musl](https://www.npmjs.com/package/@rolldown/binding-linux-arm64-musl/v/1.2.19) | 1.2.19 | MIT |
| [@rolldown/binding-linux-ppc64-gnu](https://www.npmjs.com/package/@rolldown/binding-linux-ppc64-gnu/v/1.2.19) | 1.2.19 | MIT |
| [@rolldown/binding-linux-s390x-gnu](https://www.npmjs.com/package/@rolldown/binding-linux-s390x-gnu/v/1.2.19) | 1.2.19 | MIT |
| [@rolldown/binding-linux-x64-gnu](https://www.npmjs.com/package/@rolldown/binding-linux-x64-gnu/v/1.2.19) | 1.2.19 | MIT |
| [@rolldown/binding-linux-x64-musl](https://www.npmjs.com/package/@rolldown/binding-linux-x64-musl/v/1.2.19) | 1.2.19 | MIT |
| [@rolldown/binding-openharmony-arm64](https://www.npmjs.com/package/@rolldown/binding-openharmony-arm64/v/1.2.19) | 1.2.19 | MIT |
| [@rolldown/binding-wasm32-wasi](https://www.npmjs.com/package/@rolldown/binding-wasm32-wasi/v/1.2.19) | 1.2.19 | MIT |
| [@rolldown/binding-win32-arm64-msvc](https://www.npmjs.com/package/@rolldown/binding-win32-arm64-msvc/v/1.2.19) | 1.2.19 | MIT |
| [@rolldown/binding-win32-x64-msvc](https://www.npmjs.com/package/@rolldown/binding-win32-x64-msvc/v/1.2.19) | 1.2.19 | MIT |
| [@rolldown/pluginutils](https://www.npmjs.com/package/@rolldown/pluginutils/v/1.0.1) | 1.0.1 | MIT |
| [@testing-library/dom](https://www.npmjs.com/package/@testing-library/dom/v/10.4.2) | 10.4.2 | MIT |
| [@tweenjs/tween.js](https://www.npmjs.com/package/@tweenjs/tween.js/v/23.1.3) | 23.1.3 | MIT |
| [@tybys/wasm-util](https://www.npmjs.com/package/@tybys/wasm-util/v/0.10.5) | 0.10.5 | MIT |
| [@types/aria-query](https://www.npmjs.com/package/@types/aria-query/v/5.0.4) | 5.0.4 | MIT |
| [@types/chai](https://www.npmjs.com/package/@types/chai/v/5.2.3) | 5.2.3 | MIT |
| [@types/deep-eql](https://www.npmjs.com/package/@types/deep-eql/v/4.0.2) | 4.0.2 | MIT |
| [@types/draco3d](https://www.npmjs.com/package/@types/draco3d/v/1.4.10) | 1.4.10 | MIT |
| [@types/estree](https://www.npmjs.com/package/@types/estree/v/1.0.9) | 1.0.9 | MIT |
| [@types/offscreencanvas](https://www.npmjs.com/package/@types/offscreencanvas/v/2019.7.3) | 2019.7.3 | MIT |
| [@types/react-reconciler](https://www.npmjs.com/package/@types/react-reconciler/v/0.28.9) | 0.28.9 | MIT |
| [@types/stats.js](https://www.npmjs.com/package/@types/stats.js/v/0.17.4) | 0.17.4 | MIT |
| [@types/webxr](https://www.npmjs.com/package/@types/webxr/v/0.5.24) | 0.5.24 | MIT |
| [@types/whatwg-mimetype](https://www.npmjs.com/package/@types/whatwg-mimetype/v/3.0.2) | 3.0.2 | MIT |
| [@types/ws](https://www.npmjs.com/package/@types/ws/v/8.18.2) | 8.18.2 | MIT |
| [@use-gesture/core](https://www.npmjs.com/package/@use-gesture/core/v/10.3.1) | 10.3.1 | MIT |
| [@use-gesture/react](https://www.npmjs.com/package/@use-gesture/react/v/10.3.1) | 10.3.1 | MIT |
| [@vitest/mocker](https://www.npmjs.com/package/@vitest/mocker/v/5.0.5) | 5.0.5 | MIT |
| [@vitest/spy](https://www.npmjs.com/package/@vitest/spy/v/5.0.5) | 5.0.5 | MIT |
| [@xmldom/xmldom](https://www.npmjs.com/package/@xmldom/xmldom/v/0.9.12) | 0.9.12 | MIT |
| [abstract-logging](https://www.npmjs.com/package/abstract-logging/v/2.0.1) | 2.0.1 | MIT |
| [ajv](https://www.npmjs.com/package/ajv/v/8.20.0) | 8.20.0 | MIT |
| [ajv-formats](https://www.npmjs.com/package/ajv-formats/v/3.0.1) | 3.0.1 | MIT |
| [ansi-regex](https://www.npmjs.com/package/ansi-regex/v/5.0.1) | 5.0.1 | MIT |
| [ansi-styles](https://www.npmjs.com/package/ansi-styles/v/5.2.0) | 5.2.0 | MIT |
| [aria-query](https://www.npmjs.com/package/aria-query/v/5.3.0) | 5.3.0 | Apache-2.0 |
| [assertion-error](https://www.npmjs.com/package/assertion-error/v/2.0.1) | 2.0.1 | MIT |
| [atomic-sleep](https://www.npmjs.com/package/atomic-sleep/v/1.0.0) | 1.0.0 | MIT |
| [avvio](https://www.npmjs.com/package/avvio/v/9.3.0) | 9.3.0 | MIT |
| [balanced-match](https://www.npmjs.com/package/balanced-match/v/4.0.4) | 4.0.4 | MIT |
| [base64-js](https://www.npmjs.com/package/base64-js/v/1.5.1) | 1.5.1 | MIT |
| [bidi-js](https://www.npmjs.com/package/bidi-js/v/1.1.0) | 1.1.0 | MIT |
| [brace-expansion](https://www.npmjs.com/package/brace-expansion/v/5.1.2) | 5.1.2 | MIT |
| [buffer](https://www.npmjs.com/package/buffer/v/6.0.3) | 6.0.3 | MIT |
| [buffer-image-size](https://www.npmjs.com/package/buffer-image-size/v/0.6.4) | 0.6.4 | MIT |
| [camera-controls](https://www.npmjs.com/package/camera-controls/v/3.1.2) | 3.1.2 | MIT |
| [chai](https://www.npmjs.com/package/chai/v/6.3.0) | 6.3.0 | MIT |
| [commander](https://www.npmjs.com/package/commander/v/9.5.0) | 9.5.0 | MIT |
| [content-disposition](https://www.npmjs.com/package/content-disposition/v/3.1.0) | 3.1.0 | MIT |
| [cookie](https://www.npmjs.com/package/cookie/v/1.1.1) | 1.1.1 | MIT |
| [core-util-is](https://www.npmjs.com/package/core-util-is/v/1.0.3) | 1.0.3 | MIT |
| [cross-env](https://www.npmjs.com/package/cross-env/v/7.0.3) | 7.0.3 | MIT |
| [cross-spawn](https://www.npmjs.com/package/cross-spawn/v/7.1.2) | 7.1.2 | MIT |
| [csstype](https://www.npmjs.com/package/csstype/v/3.2.3) | 3.2.3 | MIT |
| [debug](https://www.npmjs.com/package/debug/v/4.4.3) | 4.4.3 | MIT |
| [depd](https://www.npmjs.com/package/depd/v/2.0.0) | 2.0.0 | MIT |
| [dequal](https://www.npmjs.com/package/dequal/v/2.0.3) | 2.0.3 | MIT |
| [detect-gpu](https://www.npmjs.com/package/detect-gpu/v/5.0.70) | 5.0.70 | MIT |
| [detect-libc](https://www.npmjs.com/package/detect-libc/v/2.1.2) | 2.1.2 | Apache-2.0 |
| [detect-node-es](https://www.npmjs.com/package/detect-node-es/v/1.1.0) | 1.1.0 | MIT |
| [dom-accessibility-api](https://www.npmjs.com/package/dom-accessibility-api/v/0.5.16) | 0.5.16 | MIT |
| [draco3d](https://www.npmjs.com/package/draco3d/v/1.5.7) | 1.5.7 | Apache-2.0 |
| [entities](https://www.npmjs.com/package/entities/v/7.0.1) | 7.0.1 | BSD-2-Clause |
| [env-paths](https://www.npmjs.com/package/env-paths/v/3.0.0) | 3.0.0 | MIT |
| [err-code](https://www.npmjs.com/package/err-code/v/2.0.3) | 2.0.3 | MIT |
| [es-module-lexer](https://www.npmjs.com/package/es-module-lexer/v/2.3.2) | 2.3.2 | MIT |
| [esbuild](https://www.npmjs.com/package/esbuild/v/0.28.2) | 0.28.2 | MIT |
| [escape-html](https://www.npmjs.com/package/escape-html/v/1.0.3) | 1.0.3 | MIT |
| [estree-walker](https://www.npmjs.com/package/estree-walker/v/3.0.3) | 3.0.3 | MIT |
| [eventsource](https://www.npmjs.com/package/eventsource/v/3.0.7) | 3.0.7 | MIT |
| [eventsource-parser](https://www.npmjs.com/package/eventsource-parser/v/3.1.1) | 3.1.1 | MIT |
| [expect-type](https://www.npmjs.com/package/expect-type/v/1.4.0) | 1.4.0 | Apache-2.0 |
| [fast-decode-uri-component](https://www.npmjs.com/package/fast-decode-uri-component/v/1.0.1) | 1.0.1 | MIT |
| [fast-deep-equal](https://www.npmjs.com/package/fast-deep-equal/v/3.1.3) | 3.1.3 | MIT |
| [fast-json-stringify](https://www.npmjs.com/package/fast-json-stringify/v/7.0.1) | 7.0.1 | MIT |
| [fast-querystring](https://www.npmjs.com/package/fast-querystring/v/1.1.2) | 1.1.2 | MIT |
| [fast-uri](https://www.npmjs.com/package/fast-uri/v/3.1.9) | 3.1.9 | BSD-3-Clause |
| [fast-uri](https://www.npmjs.com/package/fast-uri/v/4.2.3) | 4.2.3 | BSD-3-Clause |
| [fastify-plugin](https://www.npmjs.com/package/fastify-plugin/v/6.0.0) | 6.0.0 | MIT |
| [fastq](https://www.npmjs.com/package/fastq/v/1.20.3) | 1.20.3 | ISC |
| [fdir](https://www.npmjs.com/package/fdir/v/6.5.0) | 6.5.0 | MIT |
| [fflate](https://www.npmjs.com/package/fflate/v/0.6.11) | 0.6.11 | MIT |
| [fflate](https://www.npmjs.com/package/fflate/v/0.8.3) | 0.8.3 | MIT |
| [filename-reserved-regex](https://www.npmjs.com/package/filename-reserved-regex/v/3.0.0) | 3.0.0 | MIT |
| [filenamify](https://www.npmjs.com/package/filenamify/v/6.0.0) | 6.0.0 | MIT |
| [find-my-way](https://www.npmjs.com/package/find-my-way/v/9.9.0) | 9.9.0 | MIT |
| [flora-colossus](https://www.npmjs.com/package/flora-colossus/v/3.0.2) | 3.0.2 | MIT |
| [fsevents](https://www.npmjs.com/package/fsevents/v/2.3.3) | 2.3.3 | MIT |
| [galactus](https://www.npmjs.com/package/galactus/v/2.0.2) | 2.0.2 | MIT |
| [get-nonce](https://www.npmjs.com/package/get-nonce/v/1.0.1) | 1.0.1 | MIT |
| [glob](https://www.npmjs.com/package/glob/v/14.0.7) | 14.0.7 | BlueOak-1.0.0 |
| [glsl-noise](https://www.npmjs.com/package/glsl-noise/v/0.0.0) | 0.0.0 | MIT |
| [graceful-fs](https://www.npmjs.com/package/graceful-fs/v/4.2.11) | 4.2.11 | ISC |
| [hls.js](https://www.npmjs.com/package/hls.js/v/1.7.3) | 1.7.3 | Apache-2.0 |
| [http-errors](https://www.npmjs.com/package/http-errors/v/2.0.1) | 2.0.1 | MIT |
| [ieee754](https://www.npmjs.com/package/ieee754/v/1.2.1) | 1.2.1 | BSD-3-Clause |
| [immediate](https://www.npmjs.com/package/immediate/v/3.0.6) | 3.0.6 | MIT |
| [inherits](https://www.npmjs.com/package/inherits/v/2.0.4) | 2.0.4 | ISC |
| [ipaddr.js](https://www.npmjs.com/package/ipaddr.js/v/2.5.0) | 2.5.0 | MIT |
| [is-promise](https://www.npmjs.com/package/is-promise/v/2.2.2) | 2.2.2 | MIT |
| [isarray](https://www.npmjs.com/package/isarray/v/1.0.0) | 1.0.0 | MIT |
| [isbinaryfile](https://www.npmjs.com/package/isbinaryfile/v/4.0.10) | 4.0.10 | MIT |
| [isexe](https://www.npmjs.com/package/isexe/v/2.0.0) | 2.0.0 | ISC |
| [its-fine](https://www.npmjs.com/package/its-fine/v/2.0.0) | 2.0.0 | MIT |
| [jose](https://www.npmjs.com/package/jose/v/6.3.1) | 6.3.1 | MIT |
| [js-tokens](https://www.npmjs.com/package/js-tokens/v/4.0.0) | 4.0.0 | MIT |
| [json-schema-ref-resolver](https://www.npmjs.com/package/json-schema-ref-resolver/v/3.0.0) | 3.0.0 | MIT |
| [json-schema-traverse](https://www.npmjs.com/package/json-schema-traverse/v/1.0.0) | 1.0.0 | MIT |
| [junk](https://www.npmjs.com/package/junk/v/4.0.1) | 4.0.1 | MIT |
| [lie](https://www.npmjs.com/package/lie/v/3.3.0) | 3.3.0 | MIT |
| [light-my-request](https://www.npmjs.com/package/light-my-request/v/6.6.0) | 6.6.0 | BSD-3-Clause |
| [lightningcss](https://www.npmjs.com/package/lightningcss/v/1.33.0) | 1.33.0 | MPL-2.0 |
| [lightningcss-android-arm64](https://www.npmjs.com/package/lightningcss-android-arm64/v/1.33.0) | 1.33.0 | MPL-2.0 |
| [lightningcss-darwin-arm64](https://www.npmjs.com/package/lightningcss-darwin-arm64/v/1.33.0) | 1.33.0 | MPL-2.0 |
| [lightningcss-darwin-x64](https://www.npmjs.com/package/lightningcss-darwin-x64/v/1.33.0) | 1.33.0 | MPL-2.0 |
| [lightningcss-freebsd-x64](https://www.npmjs.com/package/lightningcss-freebsd-x64/v/1.33.0) | 1.33.0 | MPL-2.0 |
| [lightningcss-linux-arm-gnueabihf](https://www.npmjs.com/package/lightningcss-linux-arm-gnueabihf/v/1.33.0) | 1.33.0 | MPL-2.0 |
| [lightningcss-linux-arm64-gnu](https://www.npmjs.com/package/lightningcss-linux-arm64-gnu/v/1.33.0) | 1.33.0 | MPL-2.0 |
| [lightningcss-linux-arm64-musl](https://www.npmjs.com/package/lightningcss-linux-arm64-musl/v/1.33.0) | 1.33.0 | MPL-2.0 |
| [lightningcss-linux-x64-gnu](https://www.npmjs.com/package/lightningcss-linux-x64-gnu/v/1.33.0) | 1.33.0 | MPL-2.0 |
| [lightningcss-linux-x64-musl](https://www.npmjs.com/package/lightningcss-linux-x64-musl/v/1.33.0) | 1.33.0 | MPL-2.0 |
| [lightningcss-win32-arm64-msvc](https://www.npmjs.com/package/lightningcss-win32-arm64-msvc/v/1.33.0) | 1.33.0 | MPL-2.0 |
| [lightningcss-win32-x64-msvc](https://www.npmjs.com/package/lightningcss-win32-x64-msvc/v/1.33.0) | 1.33.0 | MPL-2.0 |
| [lru-cache](https://www.npmjs.com/package/lru-cache/v/11.5.4) | 11.5.4 | BlueOak-1.0.0 |
| [lz-string](https://www.npmjs.com/package/lz-string/v/1.5.0) | 1.5.0 | MIT |
| [maath](https://www.npmjs.com/package/maath/v/0.10.8) | 0.10.8 | MIT |
| [magic-string](https://www.npmjs.com/package/magic-string/v/1.4.3) | 1.4.3 | MIT |
| [meshline](https://www.npmjs.com/package/meshline/v/3.3.1) | 3.3.1 | MIT |
| [meshoptimizer](https://www.npmjs.com/package/meshoptimizer/v/1.1.1) | 1.1.1 | MIT |
| [mime](https://www.npmjs.com/package/mime/v/3.0.0) | 3.0.0 | MIT |
| [minimatch](https://www.npmjs.com/package/minimatch/v/11.0.10) | 11.0.10 | BlueOak-1.0.0 |
| [minipass](https://www.npmjs.com/package/minipass/v/7.1.3) | 7.1.3 | BlueOak-1.0.0 |
| [ms](https://www.npmjs.com/package/ms/v/2.1.3) | 2.1.3 | MIT |
| [n8ao](https://www.npmjs.com/package/n8ao/v/2.0.1) | 2.0.1 | CC0-1.0 |
| [nanoid](https://www.npmjs.com/package/nanoid/v/3.3.20) | 3.3.20 | MIT |
| [obug](https://www.npmjs.com/package/obug/v/3.0.0) | 3.0.0 | MIT |
| [on-exit-leak-free](https://www.npmjs.com/package/on-exit-leak-free/v/2.1.2) | 2.1.2 | MIT |
| [pako](https://www.npmjs.com/package/pako/v/1.0.11) | 1.0.11 | (MIT AND Zlib) |
| [path-key](https://www.npmjs.com/package/path-key/v/3.1.1) | 3.1.1 | MIT |
| [path-scurry](https://www.npmjs.com/package/path-scurry/v/3.0.3) | 3.0.3 | BlueOak-1.0.0 |
| [pe-library](https://www.npmjs.com/package/pe-library/v/1.0.1) | 1.0.1 | MIT |
| [picocolors](https://www.npmjs.com/package/picocolors/v/1.1.1) | 1.1.1 | ISC |
| [picomatch](https://www.npmjs.com/package/picomatch/v/4.0.7) | 4.0.7 | MIT |
| [pino](https://www.npmjs.com/package/pino/v/10.3.1) | 10.3.1 | MIT |
| [pino-abstract-transport](https://www.npmjs.com/package/pino-abstract-transport/v/3.0.0) | 3.0.0 | MIT |
| [pino-std-serializers](https://www.npmjs.com/package/pino-std-serializers/v/7.1.0) | 7.1.0 | MIT |
| [pkce-challenge](https://www.npmjs.com/package/pkce-challenge/v/5.0.2) | 5.0.2 | MIT |
| [playwright-core](https://www.npmjs.com/package/playwright-core/v/1.65.0) | 1.65.0 | Apache-2.0 |
| [plist](https://www.npmjs.com/package/plist/v/3.1.1) | 3.1.1 | MIT |
| [postcss](https://www.npmjs.com/package/postcss/v/8.5.33) | 8.5.33 | MIT |
| [postject](https://www.npmjs.com/package/postject/v/1.0.0-alpha.6) | 1.0.0-alpha.6 | MIT |
| [potpack](https://www.npmjs.com/package/potpack/v/1.0.2) | 1.0.2 | ISC |
| [pretty-format](https://www.npmjs.com/package/pretty-format/v/27.5.1) | 27.5.1 | MIT |
| [process-nextick-args](https://www.npmjs.com/package/process-nextick-args/v/2.0.1) | 2.0.1 | MIT |
| [process-warning](https://www.npmjs.com/package/process-warning/v/4.0.1) | 4.0.1 | MIT |
| [process-warning](https://www.npmjs.com/package/process-warning/v/5.1.0) | 5.1.0 | MIT |
| [progress](https://www.npmjs.com/package/progress/v/2.0.3) | 2.0.3 | MIT |
| [promise-retry](https://www.npmjs.com/package/promise-retry/v/2.0.1) | 2.0.1 | MIT |
| [promise-worker-transferable](https://www.npmjs.com/package/promise-worker-transferable/v/1.0.4) | 1.0.4 | Apache-2.0 |
| [quick-format-unescaped](https://www.npmjs.com/package/quick-format-unescaped/v/4.0.4) | 4.0.4 | MIT |
| [react-is](https://www.npmjs.com/package/react-is/v/17.0.2) | 17.0.2 | MIT |
| [react-remove-scroll](https://www.npmjs.com/package/react-remove-scroll/v/2.7.2) | 2.7.2 | MIT |
| [react-remove-scroll-bar](https://www.npmjs.com/package/react-remove-scroll-bar/v/2.3.9) | 2.3.9 | MIT |
| [react-style-singleton](https://www.npmjs.com/package/react-style-singleton/v/2.2.3) | 2.2.3 | MIT |
| [react-use-measure](https://www.npmjs.com/package/react-use-measure/v/2.1.7) | 2.1.7 | MIT |
| [readable-stream](https://www.npmjs.com/package/readable-stream/v/2.3.8) | 2.3.8 | MIT |
| [real-require](https://www.npmjs.com/package/real-require/v/0.2.0) | 0.2.0 | MIT |
| [real-require](https://www.npmjs.com/package/real-require/v/1.0.0) | 1.0.0 | MIT |
| [require-from-string](https://www.npmjs.com/package/require-from-string/v/2.0.2) | 2.0.2 | MIT |
| [resedit](https://www.npmjs.com/package/resedit/v/2.0.3) | 2.0.3 | MIT |
| [ret](https://www.npmjs.com/package/ret/v/0.5.0) | 0.5.0 | MIT |
| [retry](https://www.npmjs.com/package/retry/v/0.12.0) | 0.12.0 | MIT |
| [reusify](https://www.npmjs.com/package/reusify/v/1.1.0) | 1.1.0 | MIT |
| [rfdc](https://www.npmjs.com/package/rfdc/v/1.4.1) | 1.4.1 | MIT |
| [rolldown](https://www.npmjs.com/package/rolldown/v/1.2.19) | 1.2.19 | MIT |
| [safe-buffer](https://www.npmjs.com/package/safe-buffer/v/5.1.2) | 5.1.2 | MIT |
| [safe-regex2](https://www.npmjs.com/package/safe-regex2/v/5.1.1) | 5.1.1 | MIT |
| [safe-stable-stringify](https://www.npmjs.com/package/safe-stable-stringify/v/2.5.0) | 2.5.0 | MIT |
| [scheduler](https://www.npmjs.com/package/scheduler/v/0.27.0) | 0.27.0 | MIT |
| [scheduler](https://www.npmjs.com/package/scheduler/v/0.28.0) | 0.28.0 | MIT |
| [secure-json-parse](https://www.npmjs.com/package/secure-json-parse/v/4.1.0) | 4.1.0 | BSD-3-Clause |
| [semver](https://www.npmjs.com/package/semver/v/7.8.6) | 7.8.6 | ISC |
| [set-cookie-parser](https://www.npmjs.com/package/set-cookie-parser/v/2.7.2) | 2.7.2 | MIT |
| [setimmediate](https://www.npmjs.com/package/setimmediate/v/1.0.5) | 1.0.5 | MIT |
| [setprototypeof](https://www.npmjs.com/package/setprototypeof/v/1.2.0) | 1.2.0 | ISC |
| [shebang-command](https://www.npmjs.com/package/shebang-command/v/2.0.0) | 2.0.0 | MIT |
| [shebang-regex](https://www.npmjs.com/package/shebang-regex/v/3.0.0) | 3.0.0 | MIT |
| [sonic-boom](https://www.npmjs.com/package/sonic-boom/v/4.2.1) | 4.2.1 | MIT |
| [source-map-js](https://www.npmjs.com/package/source-map-js/v/1.2.2) | 1.2.2 | BSD-3-Clause |
| [split2](https://www.npmjs.com/package/split2/v/4.2.0) | 4.2.0 | ISC |
| [stats-gl](https://www.npmjs.com/package/stats-gl/v/2.4.2) | 2.4.2 | MIT |
| [stats.js](https://www.npmjs.com/package/stats.js/v/0.17.0) | 0.17.0 | MIT |
| [statuses](https://www.npmjs.com/package/statuses/v/2.0.2) | 2.0.2 | MIT |
| [std-env](https://www.npmjs.com/package/std-env/v/4.3.0) | 4.3.0 | MIT |
| [string&#95;decoder](https://www.npmjs.com/package/string_decoder/v/1.1.1) | 1.1.1 | MIT |
| [sumchecker](https://www.npmjs.com/package/sumchecker/v/3.0.1) | 3.0.1 | Apache-2.0 |
| [suspend-react](https://www.npmjs.com/package/suspend-react/v/0.1.3) | 0.1.3 | MIT |
| [thread-stream](https://www.npmjs.com/package/thread-stream/v/4.2.0) | 4.2.0 | MIT |
| [three-mesh-bvh](https://www.npmjs.com/package/three-mesh-bvh/v/0.8.3) | 0.8.3 | MIT |
| [three-stdlib](https://www.npmjs.com/package/three-stdlib/v/2.36.1) | 2.36.1 | MIT |
| [tinybench](https://www.npmjs.com/package/tinybench/v/6.2.2) | 6.2.2 | MIT |
| [tinyexec](https://www.npmjs.com/package/tinyexec/v/1.3.1) | 1.3.1 | MIT |
| [tinyglobby](https://www.npmjs.com/package/tinyglobby/v/0.2.17) | 0.2.17 | MIT |
| [toad-cache](https://www.npmjs.com/package/toad-cache/v/3.7.4) | 3.7.4 | MIT |
| [toidentifier](https://www.npmjs.com/package/toidentifier/v/1.0.1) | 1.0.1 | MIT |
| [troika-three-text](https://www.npmjs.com/package/troika-three-text/v/0.52.5) | 0.52.5 | MIT |
| [troika-three-utils](https://www.npmjs.com/package/troika-three-utils/v/0.52.5) | 0.52.5 | MIT |
| [troika-worker-utils](https://www.npmjs.com/package/troika-worker-utils/v/0.52.0) | 0.52.0 | MIT |
| [tslib](https://www.npmjs.com/package/tslib/v/2.9.1) | 2.9.1 | 0BSD |
| [tunnel-rat](https://www.npmjs.com/package/tunnel-rat/v/0.1.2) | 0.1.2 | MIT |
| [undici](https://www.npmjs.com/package/undici/v/7.30.1) | 7.30.1 | MIT |
| [undici-types](https://www.npmjs.com/package/undici-types/v/6.21.0) | 6.21.0 | MIT |
| [use-callback-ref](https://www.npmjs.com/package/use-callback-ref/v/1.3.3) | 1.3.3 | MIT |
| [use-sidecar](https://www.npmjs.com/package/use-sidecar/v/1.1.3) | 1.1.3 | MIT |
| [use-sync-external-store](https://www.npmjs.com/package/use-sync-external-store/v/1.7.0) | 1.7.0 | MIT |
| [util-deprecate](https://www.npmjs.com/package/util-deprecate/v/1.0.2) | 1.0.2 | MIT |
| [utility-types](https://www.npmjs.com/package/utility-types/v/3.11.0) | 3.11.0 | MIT |
| [webgl-constants](https://www.npmjs.com/package/webgl-constants/v/1.1.1) | 1.1.1 | MIT (패키지 LICENSE) |
| [webgl-sdf-generator](https://www.npmjs.com/package/webgl-sdf-generator/v/1.1.1) | 1.1.1 | MIT |
| [whatwg-mimetype](https://www.npmjs.com/package/whatwg-mimetype/v/3.0.0) | 3.0.0 | MIT |
| [which](https://www.npmjs.com/package/which/v/2.0.2) | 2.0.2 | ISC |
| [why-is-node-running](https://www.npmjs.com/package/why-is-node-running/v/3.2.1) | 3.2.1 | MIT |
| [ws](https://www.npmjs.com/package/ws/v/8.23.1) | 8.23.1 | MIT |
| [xmlbuilder](https://www.npmjs.com/package/xmlbuilder/v/15.1.1) | 15.1.1 | MIT |
| [yargs-parser](https://www.npmjs.com/package/yargs-parser/v/22.0.0) | 22.0.0 | ISC |
