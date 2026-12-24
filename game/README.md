# 알바 첫날 (개발용)

일본 편의점에서 일주일 동안 일하며 일본어를 듣고, 되묻고, 말하는 게임이에요. 지금 4일차까지 있어요.

- 테스터용으로 공개한 것은 `main`의 `/new/` 폴더(1일차)예요. 이 `dev` 브랜치는 공개 주소를 바꾸지 않아요.
- 이야기 설정: [STORY.md](STORY.md) (결말 스포일러가 있어요)

## 고치고 확인하기
```
cd game
pip install playwright fonttools brotli
python3 mkfont.py     # 손님 수첩이나 날짜 제목의 글자를 바꿨을 때만
python3 build.py      # css/ 를 합치고 dist.html 한 파일로 묶기
python3 tools/autoplay.py 2 easy .7 390 760 test light r   # 2일차를 끝까지 자동으로 해 보기
```
`site/` 폴더는 그대로 웹에 올려도 돌아가요. `dist.html`은 시험용이라 모든 날이 열려 있고, `site/`는 1일차부터 차례로 열려요.

## 파일
| 파일 | 하는 일 |
|---|---|
| `site/orders.js` | 손님, 주문, 말버릇. 후리가나는 `漢字{かな}` 로 적어요 |
| `site/rush.js` | 저녁 러시, 소리, 일시정지 |
| `site/day.js` | 장면 도구(`scene` `say` `choose`)와 1일차 |
| `site/days.js` | 하루 돌리기, 복습, 월급 명세서, 휴게실 |
| `site/story.js` | 놀이 중간의 이야기 |
| `site/book.js` | 손님 수첩 |
| `site/day2.js` `day3.js` `day4.js` | 택배 되묻기, 통하는 말 만들기, 맞장구 |
| `site/puppet.js` `actor.js` | 인물 움직임, 표정 섞기, 입 모양 |
| `css/skin.css` | 지금 디자인 (다른 css 위에 덮어써요) |
| `bgs.py` | 가게 그림으로 노을, 저녁, 한밤 배경 만들기 |

## 아직 남은 일
- 5~7일차
- 인물 12명 그림체 통일 (한 명당 5장: 평소, 웃음, 곤란, 화남, 눈 감음)
- 진짜 목소리, 배경 음악, 일본어 원어민 확인
- 실제 폰에서 확인

## 깜짝 이벤트 (`site/events.js`)
같은 일이 이어질 때 하루에 하나씩 끼어드는 짧은 놀이. 1일차 동전 지갑, 2일차 트럭 싣기, 3일차 이름 모르는 물건, 4일차 유통기한 확인.
듣고 고르는 놀이는 `pickOut`, 한 사람을 크게 세우는 틀은 `special`을 쓴다.

## 음성
`tools/collect_lines.py 14` 가 1~3일차를 여러 번 돌며 모든 대사를 `voice/lines_raw.json` 에 모은다. 대사를 고치면 다시 돌린다.
